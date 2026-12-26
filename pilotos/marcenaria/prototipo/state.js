import domain from "../../../contratos/marcenaria.json" with { type: "json" };
export { validateContact, escapeHTML } from "../../../lib/ui.js";
export const environments = domain.fields.environmentOptions;
export function validateProject(data) {
  const errors = {};
  if (!environments.includes(data.environment))
    errors.environment = "Escolha o ambiente do seu projeto.";
  if (!data.description.trim())
    errors.description = "Conte o que você gostaria de criar.";
  return errors;
}
export function acceptsImage(file) {
  return ["image/jpeg", "image/png"].includes(file.type);
}
export function imageFileError(file) {
  if (!acceptsImage(file))
    return "Escolha uma imagem JPEG ou PNG. Seu projeto continua preenchido.";
  if (!file.size || file.size > domain.fields.maxImageBytes)
    return "Escolha uma imagem de até 5 MB, com conteúdo válido.";
  return "";
}
export async function validateImageFile(file) {
  const error = imageFileError(file);
  if (error) return error;
  try {
    const bitmap = await createImageBitmap(file);
    bitmap.close();
    return "";
  } catch {
    return "Não foi possível abrir esta imagem. Escolha outro arquivo JPEG ou PNG.";
  }
}
