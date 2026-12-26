import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {
  criteria,
  capture,
  project,
  contact,
  marReview,
  validPNG,
  noOverflow,
} from "./helpers.js";
test("pedido sem foto, edição e retorno após concluir", async ({
  page,
}, info) => {
  criteria(info, "ACE-MAR-01", "ACE-MAR-03", "ACE-MAR-05");
  await page.goto("/pilotos/marcenaria/prototipo/");
  await capture(page, info, "inicio");
  await page.getByRole("link", { name: "Começar meu projeto" }).click();
  await project(page);
  await capture(page, info, "projeto");
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await contact(page);
  await capture(page, info, "contato");
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await capture(page, info, "revisao");
  await page.getByRole("button", { name: "Concluir solicitação" }).click();
  await expect(
    page.getByRole("button", { name: "Registrando…" }),
  ).toBeDisabled();
  await expect(
    page.getByText("Solicitação registrada no protótipo.", { exact: true }),
  ).toBeVisible();
  await capture(page, info, "confirmacao");
  await page.goBack();
  await expect(
    page.getByRole("link", { name: "Ver confirmação" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Editar projeto", exact: true }).click();
  await page
    .getByLabel("Conte o que você precisa")
    .fill("Armário com gavetas.");
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(page.getByLabel("Seu nome", { exact: true })).toHaveValue(
    "Pessoa de teste",
  );
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await expect(
    page.getByText("Armário com gavetas.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Concluir solicitação" }).click();
  await expect(
    page.getByText("Solicitação registrada no protótipo.", { exact: true }),
  ).toBeVisible();
});
test("validação de campos, telefone, tamanho e imagem corrompida", async ({
  page,
}, info) => {
  criteria(info, "ACE-MAR-04");
  await page.goto("/pilotos/marcenaria/prototipo/#projeto");
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(page.locator("#environment-error")).toHaveText(
    "Escolha o ambiente do seu projeto.",
  );
  await project(page);
  await page.getByText("Adicionar uma referência", { exact: false }).click();
  await page.locator("#photo").setInputFiles({
    name: "arquivo.png",
    mimeType: "image/png",
    buffer: Buffer.from("imagem corrompida"),
  });
  await expect(page.locator("#file-error")).toContainText(
    "Não foi possível abrir",
  );
  await page.locator("#photo").setInputFiles({
    name: "arquivo.png",
    mimeType: "image/png",
    buffer: Buffer.alloc(5242881),
  });
  await expect(page.locator("#file-error")).toContainText("até 5 MB");
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await contact(page);
  await page.getByLabel("Telefone com DDD").fill("abc");
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await expect(page.locator("#phone-error")).toContainText("DDD");
});
test("falhas recuperáveis e opção de continuar sem foto", async ({
  page,
}, info) => {
  criteria(info, "ACE-MAR-02", "ACE-MAR-05");
  await page.goto(
    "/pilotos/marcenaria/prototipo/?falhaUpload=1&falhaEnvio=1#projeto",
  );
  await project(page);
  await page.getByText("Adicionar uma referência", { exact: false }).click();
  await page.locator("#photo").setInputFiles({
    name: "referencia.png",
    mimeType: "image/png",
    buffer: await validPNG(page),
  });
  await expect(
    page.getByRole("button", { name: "Tentar novamente", exact: true }),
  ).toBeVisible();
  await capture(page, info, "erro-anexo");
  await page
    .getByRole("button", { name: "Tentar novamente", exact: true })
    .click();
  await expect(
    page.getByText("Referência adicionada nesta aba.", { exact: true }),
  ).toBeVisible();
  await expect(page.getByLabel("Conte o que você precisa")).toHaveValue(
    "Armário para cozinha com espaço para forno.",
  );
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await contact(page);
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await page.getByRole("button", { name: "Concluir solicitação" }).click();
  await expect(
    page.getByText("Não foi possível registrar a solicitação.", {
      exact: true,
    }),
  ).toBeVisible();
  await capture(page, info, "erro-registro");
  await expect(page.getByText("11 00000-0000", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Tentar novamente", exact: true })
    .click();
  await expect(
    page.getByText("Solicitação registrada no protótipo.", { exact: true }),
  ).toBeVisible();
  await page.goto("/pilotos/marcenaria/prototipo/?falhaUpload=1#projeto");
  await project(page);
  await page.getByText("Adicionar uma referência", { exact: false }).click();
  await page.locator("#photo").setInputFiles({
    name: "referencia.png",
    mimeType: "image/png",
    buffer: await validPNG(page),
  });
  await page
    .getByRole("button", { name: "Continuar sem foto", exact: true })
    .click();
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await expect(page.getByLabel("Seu nome", { exact: true })).toBeVisible();
});
test("mudança controlada inclui bairro e preserva após falha e retorno", async ({
  page,
}, info) => {
  criteria(info, "ACE-MAR-07");
  await page.goto(
    "/pilotos/marcenaria/prototipo/?mudanca=bairro&falhaEnvio=1#projeto",
  );
  await project(page);
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await contact(page);
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await expect(page.locator("#neighborhood-error")).toHaveText(
    "Informe o bairro.",
  );
  await page.getByLabel("Bairro", { exact: true }).fill("Bairro de teste");
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await expect(
    page.getByText("Bairro de teste", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Concluir solicitação" }).click();
  await expect(
    page.getByText("Não foi possível registrar a solicitação.", {
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Editar contato", exact: true }).click();
  await expect(page.getByLabel("Bairro", { exact: true })).toHaveValue(
    "Bairro de teste",
  );
});
test("percurso por teclado, reflow e acessibilidade automatizada", async ({
  page,
}, info) => {
  criteria(info, "ACE-MAR-06");
  await page.goto("/pilotos/marcenaria/prototipo/#projeto");
  await expect(
    page.getByRole("heading", { name: "O que vamos criar?" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("radio", { name: "Cozinha", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.type("Armário de teste");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Continuar", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Como falar com você?" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.type("Pessoa de teste");
  await page.keyboard.press("Tab");
  await page.keyboard.type("11 00000-0000");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Revisar projeto" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Tudo do seu jeito?" }),
  ).toBeVisible();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  for (const width of [320, 360, 390, 720, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await noOverflow(page);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addStyleTag({
    content:
      "html {font-size:200%} input,textarea,button,a,p,label,dt,dd {font-size:1rem!important}",
  });
  await noOverflow(page);
  await marReview(page);
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Editar projeto", exact: true }),
  ).toBeFocused();
});
