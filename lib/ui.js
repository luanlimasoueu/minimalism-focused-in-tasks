export const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export function focusHeading(root) {
  requestAnimationFrame(() => {
    const heading = root.querySelector("h1");
    heading?.setAttribute("tabindex", "-1");
    heading?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });
}
export function validPhone(value) {
  if (/[^\d\s()+.-]/.test(value)) return false;
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("55") && [12, 13].includes(digits.length))
    digits = digits.slice(2);
  return /^[1-9]\d\d{8,9}$/.test(digits);
}
export function validateContact(data, requireNeighborhood = false) {
  const errors = {};
  if (!data.name?.trim()) errors.name = "Informe seu nome.";
  if (!data.phone?.trim()) errors.phone = "Informe um telefone para contato.";
  else if (!validPhone(data.phone))
    errors.phone = "Use DDD e 8 ou 9 dígitos, com +55 opcional.";
  if (requireNeighborhood && !data.neighborhood?.trim())
    errors.neighborhood = "Informe o bairro.";
  return errors;
}
