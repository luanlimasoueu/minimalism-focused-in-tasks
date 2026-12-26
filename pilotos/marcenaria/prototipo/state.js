export const environments = ['Cozinha', 'Quarto', 'Sala', 'Outro'];
export function validateProject(data) {
  const errors = {};
  if (!environments.includes(data.environment)) errors.environment = 'Escolha o ambiente do seu projeto.';
  if (!data.description.trim()) errors.description = 'Conte o que você gostaria de criar.';
  return errors;
}
export function validateContact(data) {
  const errors = {};
  if (!data.name.trim()) errors.name = 'Informe como podemos chamar você.';
  if (!data.phone.trim()) errors.phone = 'Informe um telefone para contato.';
  return errors;
}
export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
}
export function acceptsImage(file) {
  return ['image/jpeg', 'image/png'].includes(file.type);
}
