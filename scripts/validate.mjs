import { readFile, access } from "node:fs/promises";
import { validateContract, withScenario } from "../lib/contracts.js";
let count = 0;
for (const domain of ["marcenaria", "supermercado"]) {
  const contract = JSON.parse(
    await readFile(`contratos/${domain}.json`, "utf8"),
  );
  const variants =
    domain === "marcenaria"
      ? [contract, withScenario(contract, "bairro")]
      : [contract];
  for (const variant of variants) {
    const errors = validateContract(variant);
    if (errors.length) throw new Error(errors.join("\n"));
    count++;
  }
  for (const source of contract.sources) await access(source.url.split("#")[0]);
}
console.log(`${count} contratos/cenários válidos; fontes locais existentes.`);
