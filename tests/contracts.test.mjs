import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateContract, withScenario } from "../lib/contracts.js";
import { assessEvidence } from "../lib/evidence.js";
import { validPhone } from "../lib/ui.js";
import {
  setQuantity,
  totalCents,
  matchingProducts,
} from "../pilotos/supermercado/prototipo/state.js";
import { imageFileError } from "../pilotos/marcenaria/prototipo/state.js";
const mar = JSON.parse(
  await readFile(new URL("../contratos/marcenaria.json", import.meta.url)),
);
const sup = JSON.parse(
  await readFile(new URL("../contratos/supermercado.json", import.meta.url)),
);
test("ambos os contratos e a mudança de bairro têm ligações válidas", () => {
  assert.deepEqual(validateContract(mar), []);
  assert.deepEqual(validateContract(sup), []);
  assert.deepEqual(validateContract(withScenario(mar, "bairro")), []);
});
test("validador identifica referência quebrada e justificativa vazia", () => {
  const c = structuredClone(mar);
  c.elements[0].sourceIds = ["INEXISTENTE"];
  c.elements[0].rationale = "";
  const errors = validateContract(c);
  assert(errors.some((e) => e.includes("INEXISTENTE")));
  assert(errors.some((e) => e.includes("justificativa")));
});
test("validador identifica IDs duplicados e tarefa sem tela", () => {
  const c = structuredClone(mar);
  c.elements[1].id = c.elements[0].id;
  c.tasks.push({
    id: "TAR-ORFA",
    actorId: c.actors[0].id,
    goal: "Teste",
    completion: "Teste",
  });
  assert(validateContract(c).some((e) => e.includes("duplicado")));
  assert(validateContract(c).some((e) => e.includes("sem tela")));
});
test("mudança controlada é isolada da base e cria critério novo", () => {
  const snapshot = JSON.stringify(mar);
  const changed = withScenario(mar, "bairro");
  assert.equal(JSON.stringify(mar), snapshot);
  assert.equal(changed.fields.neighborhoodRequired, true);
  assert(changed.criteria.some((c) => c.id === "ACE-MAR-07"));
  assert.equal(changed.revision, "2.0.0-bairro");
});
test("tema não pertence ao contrato de negócio", () => {
  for (const c of [mar, sup]) assert.equal(c.themes, undefined);
  assert.notDeepEqual(
    mar.screens.map((s) => s.route),
    sup.screens.map((s) => s.route),
  );
});
test("evidência sem execução ou de revisão diferente não passa", () => {
  assert.equal(assessEvidence(null, mar, "a").status, "não verificado");
  const record = {
    contractRevision: mar.revision,
    sourceDigest: "a",
    status: "atende",
  };
  assert.equal(assessEvidence(record, mar, "a").status, "atende");
  assert.equal(assessEvidence(record, mar, "b").status, "desatualizada");
  assert.equal(
    assessEvidence(record, { ...mar, revision: "nova" }, "a").status,
    "desatualizada",
  );
});
test("formato de telefone aceita DDD e prefixo opcional, rejeitando texto e valores incompletos", () => {
  for (const value of [
    "11 00000-0000",
    "(21) 0000-0000",
    "+55 (11) 00000-0000",
  ])
    assert.equal(validPhone(value), true);
  for (const value of ["abc", "123", "+1 2345", "11 00000-0000 ramal"])
    assert.equal(validPhone(value), false);
});
test("anexo vazio, tipo indevido ou tamanho excessivo são recusados", () => {
  assert(imageFileError({ type: "image/png", size: 0 }));
  assert(imageFileError({ type: "image/png", size: 5242881 }));
  assert(imageFileError({ type: "text/html", size: 20 }));
  assert.equal(imageFileError({ type: "image/png", size: 1024 }), "");
});
test("carrinho limita estoque e usa centavos após remoção", () => {
  let cart = setQuantity({}, "arroz", 500);
  assert.equal(cart.arroz, 5);
  cart = setQuantity(cart, "leite", 2);
  assert.equal(totalCents(cart), 5490);
  cart = setQuantity(cart, "arroz", 0);
  assert.equal(totalCents(cart), 1040);
  assert.deepEqual(setQuantity(cart, "inexistente", 5), cart);
});
test("busca sem acentos localiza produto e não altera quantidades", () => {
  assert.equal(matchingProducts("feijao")[0].id, "feijao");
  const cart = { arroz: 2 };
  matchingProducts("leite");
  assert.deepEqual(cart, { arroz: 2 });
});
