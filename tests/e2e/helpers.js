import { expect } from "@playwright/test";
export function criteria(info, ...ids) {
  for (const description of ids)
    info.annotations.push({ type: "criterion", description });
}
export async function capture(page, info, name) {
  await info.attach(name, {
    body: await page.screenshot({ fullPage: true }),
    contentType: "image/png",
  });
}
export async function project(page) {
  await page
    .getByRole("radio", { name: "Cozinha", exact: true })
    .check({ force: true });
  await page
    .getByLabel("Conte o que você precisa")
    .fill("Armário para cozinha com espaço para forno.");
}
export async function contact(page) {
  await page.getByLabel("Seu nome", { exact: true }).fill("Pessoa de teste");
  await page.getByLabel("Telefone com DDD").fill("11 00000-0000");
}
export async function marReview(page) {
  await page.goto("/pilotos/marcenaria/prototipo/#projeto");
  await project(page);
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await contact(page);
  await page.getByRole("button", { name: "Revisar projeto" }).click();
  await expect(
    page.getByRole("heading", { name: "Tudo do seu jeito?" }),
  ).toBeFocused();
}
export async function validPNG(page) {
  return Buffer.from(
    await page.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 2;
      c.height = 2;
      c.getContext("2d").fillRect(0, 0, 2, 2);
      return c.toDataURL("image/png").split(",")[1];
    }),
    "base64",
  );
}
export async function noOverflow(page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
}
