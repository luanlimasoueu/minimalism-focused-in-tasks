import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { criteria, capture, contact, noOverflow } from "./helpers.js";
async function toContact(page) {
  await page
    .getByRole("button", { name: "Adicionar Arroz integral", exact: true })
    .click();
  await page.getByRole("link", { name: /Ver carrinho/ }).click();
  await page
    .getByRole("link", { name: "Escolher retirada", exact: true })
    .click();
}
test("busca, disponibilidade, estoque e total em centavos", async ({
  page,
}, info) => {
  criteria(info, "ACE-SUP-01", "ACE-SUP-02");
  await page.goto("/pilotos/supermercado/prototipo/");
  await capture(page, info, "catalogo");
  await expect(
    page.getByRole("button", { name: "Adicionar Iogurte natural" }),
  ).toBeDisabled();
  await page.getByLabel("Buscar produtos").fill("arroz");
  await expect(page.locator(".product")).toHaveCount(1);
  await page.getByRole("button", { name: "Adicionar Arroz integral" }).click();
  await page.getByLabel("Buscar produtos").fill("leite");
  await page.getByRole("button", { name: "Adicionar Leite integral" }).click();
  await page.getByRole("link", { name: /Ver carrinho/ }).click();
  await expect(page.locator(".total-row strong")).toHaveText("R$\u00a014,10");
  for (let i = 0; i < 4; i++)
    await page.getByRole("button", { name: "Aumentar Arroz integral" }).click();
  await expect(
    page.getByRole("button", { name: "Aumentar Arroz integral" }),
  ).toBeDisabled();
  await capture(page, info, "carrinho");
  for (let i = 0; i < 5; i++)
    await page.getByRole("button", { name: "Diminuir Arroz integral" }).click();
  await page.getByRole("button", { name: "Diminuir Leite integral" }).click();
  await expect(
    page.getByRole("heading", { name: "A lista está vazia." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Escolher retirada", exact: true }),
  ).toHaveCount(0);
});
test("retirada, revisão, falha e conclusão sem pagamento", async ({
  page,
}, info) => {
  criteria(info, "ACE-SUP-03", "ACE-SUP-04");
  await page.goto("/pilotos/supermercado/prototipo/?falhaEnvio=1");
  await toContact(page);
  await page
    .getByRole("button", { name: "Revisar pedido", exact: true })
    .click();
  await expect(page.locator("#slot-error")).toHaveText(
    "Escolha um horário de retirada.",
  );
  await contact(page);
  await page.getByRole("radio", { name: "14h–16h", exact: true }).check();
  await capture(page, info, "retirada");
  await page
    .getByRole("button", { name: "Revisar pedido", exact: true })
    .click();
  await expect(page.getByText("14h–16h", { exact: true })).toBeVisible();
  await capture(page, info, "revisao-supermercado");
  await page
    .getByRole("link", { name: "Editar carrinho", exact: true })
    .click();
  await page.getByRole("button", { name: "Aumentar Arroz integral" }).click();
  await page
    .getByRole("link", { name: "Escolher retirada", exact: true })
    .click();
  await expect(page.getByLabel("Seu nome", { exact: true })).toHaveValue(
    "Pessoa de teste",
  );
  await page
    .getByRole("button", { name: "Revisar pedido", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Concluir pedido", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Registrando…" }),
  ).toBeDisabled();
  await expect(
    page.getByText("Não foi possível registrar o pedido.", { exact: true }),
  ).toBeVisible();
  await capture(page, info, "erro-supermercado");
  await expect(page.locator(".total-row strong")).toHaveText("R$\u00a017,80");
  await page
    .getByRole("button", { name: "Tentar novamente", exact: true })
    .click();
  await expect(
    page.getByText(
      "Pedido registrado no protótipo. Nenhuma compra foi realizada.",
      { exact: true },
    ),
  ).toBeVisible();
  await capture(page, info, "confirmacao-supermercado");
});
test("teclado, reflow e acessibilidade automatizada do mercado", async ({
  page,
}, info) => {
  criteria(info, "ACE-SUP-05");
  await page.goto("/pilotos/supermercado/prototipo/");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Ver carrinho/ })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Buscar produtos")).toBeFocused();
  await page.keyboard.type("arroz");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Adicionar Arroz integral" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await page.getByRole("link", { name: /Ver carrinho/ }).click();
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  for (const width of [320, 390, 720, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await noOverflow(page);
  }
  await page
    .getByRole("link", { name: "Escolher retirada", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Quando você retira?" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.type("Pessoa de teste");
  await page.keyboard.press("Tab");
  await page.keyboard.type("11 00000-0000");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("radio", { name: "10h–12h", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Space");
  await expect(
    page.getByRole("radio", { name: "10h–12h", exact: true }),
  ).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Revisar pedido", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Confira sua lista." }),
  ).toBeVisible();
});
