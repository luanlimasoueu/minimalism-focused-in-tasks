import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { capture, noOverflow } from "./helpers.js";
test("elemento liga pessoa, tarefa, fonte, critério e evidência; modal devolve foco", async ({
  page,
}, info) => {
  await page.goto("/pilotos/marcenaria/prototipo/?metodo=1#projeto");
  await page
    .getByRole("button", { name: "Inspecionar elementos", exact: true })
    .click();
  await page.locator('[data-element-id="ELM-MAR-DESCRIPTION"]').click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("PES-MAR-01");
  await expect(dialog).toContainText("TAR-MAR-01");
  await expect(dialog).toContainText("ELM-MAR-DESCRIPTION");
  await expect(dialog).toContainText("SRC-MAR-01");
  await expect(dialog).toContainText("ACE-MAR-04");
  await expect(dialog).toContainText("Critérios e evidências");
  await capture(page, info, "rastreabilidade");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() =>
        document.querySelector("dialog").contains(document.activeElement),
      ),
    ).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(
    page.locator('[data-element-id="ELM-MAR-DESCRIPTION"]'),
  ).toBeFocused();
  await page
    .getByRole("button", { name: "Consultar rastreabilidade", exact: true })
    .click();
  await dialog
    .getByLabel("Elemento", { exact: true })
    .selectOption("ELM-MAR-NEXT-STEP");
  await expect(dialog).toContainText("ACE-MAR-USO");
  await expect(dialog).toContainText("não verificado");
});
test("troca de estilo preserva tarefa e dados em ambos os negócios", async ({
  page,
}) => {
  for (const domain of ["marcenaria", "supermercado"]) {
    await page.goto(
      `/pilotos/${domain}/prototipo/?metodo=1${domain === "marcenaria" ? "#projeto" : ""}`,
    );
    await expect(page.locator("main")).toHaveAttribute(
      "data-screen-id",
      /SCR-/,
    );
    await expect(page.locator("[data-element-id]").first()).toBeVisible();
    const elements = await page
      .locator("[data-element-id]")
      .evaluateAll((els) => els.map((el) => el.dataset.elementId));
    const screen = await page.locator("main").getAttribute("data-screen-id");
    if (domain === "marcenaria")
      await page
        .getByLabel("Conte o que você precisa")
        .fill("Ideia preservada");
    else
      await page
        .getByRole("button", { name: "Adicionar Arroz integral" })
        .click();
    await page.getByLabel("Estilo", { exact: true }).selectOption("azul");
    await page.getByLabel("Estilo", { exact: true }).selectOption("natural");
    expect(
      await page
        .locator("[data-element-id]")
        .evaluateAll((els) => els.map((el) => el.dataset.elementId)),
    ).toEqual(elements);
    await expect(page.locator("main")).toHaveAttribute(
      "data-screen-id",
      screen,
    );
    if (domain === "marcenaria")
      await expect(page.getByLabel("Conte o que você precisa")).toHaveValue(
        "Ideia preservada",
      );
    else
      await expect(
        page.getByRole("link", { name: /Ver carrinho/ }),
      ).toContainText("(1)");
    await noOverflow(page);
  }
});
test("telas não exibem controles do laboratório fora do modo método", async ({
  page,
}) => {
  await page.goto("/pilotos/marcenaria/prototipo/");
  await expect(
    page.getByRole("button", {
      name: "Consultar rastreabilidade",
      exact: true,
    }),
  ).toHaveCount(0);
});
