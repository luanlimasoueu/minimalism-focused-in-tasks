import { readFile } from "node:fs/promises";
const plan = JSON.parse(await readFile("experimentos/comparacao.json", "utf8"));
console.log(plan.status);
for (const condition of plan.conditions)
  console.log(
    `${condition.id}: ${condition.status}; execuções comparáveis: ${condition.runs.length}`,
  );
console.log(
  "Não há dados para estimar vantagem entre métodos. Consulte plano-de-validacao.md e templates/relatorio-piloto.md.",
);
