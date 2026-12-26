import products from "../../../config/products.json" with { type: "json" };
export { products };
export function quantity(cart, id) {
  return cart[id] || 0;
}
export function setQuantity(cart, id, value) {
  const product = products.find((item) => item.id === id);
  if (!product || !Number.isInteger(value)) return { ...cart };
  const next = { ...cart };
  const count = Math.max(0, Math.min(product.stock, value));
  if (count) next[id] = count;
  else delete next[id];
  return next;
}
export function totalCents(cart) {
  return products.reduce(
    (sum, p) => sum + p.priceCents * quantity(cart, p.id),
    0,
  );
}
export function itemCount(cart) {
  return products.reduce((sum, p) => sum + quantity(cart, p.id), 0);
}
export function matchingProducts(query) {
  const normalize = (value) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  return products.filter((p) =>
    normalize(p.name + " " + p.category).includes(normalize(query.trim())),
  );
}
