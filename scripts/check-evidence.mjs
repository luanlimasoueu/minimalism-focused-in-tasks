import { readFile } from "node:fs/promises";
import { projectState } from "./project-state.mjs";
const index = JSON.parse(await readFile("evidencias/indice.json", "utf8"));
const current = await projectState(process.cwd());
if (index.sourceDigest !== current.sourceDigest)
  throw new Error(
    "Evidências desatualizadas: os arquivos atuais diferem da execução.",
  );
let count = 0;
for (const domain of ["marcenaria", "supermercado"]) {
  const contract = JSON.parse(
    await readFile(`contratos/${domain}.json`, "utf8"),
  );
  for (const criterion of contract.criteria) {
    const entry = index.criteria[`${domain}/${criterion.id}`];
    if (criterion.method === "manual") {
      if (entry)
        throw new Error(
          "Critério manual não pode ser concluído por esta suíte.",
        );
      continue;
    }
    if (
      !entry ||
      entry.status !== "atende" ||
      entry.contractRevision !== contract.revision
    )
      throw new Error(`${criterion.id}: sem evidência atual aprovada.`);
    const manifest = JSON.parse(await readFile(entry.artifact, "utf8"));
    if (manifest.sourceDigest !== current.sourceDigest)
      throw new Error("Manifesto divergente do índice.");
    count++;
  }
}
const changed = index.criteria["marcenaria/ACE-MAR-07"];
if (
  !changed ||
  changed.status !== "atende" ||
  changed.contractRevision !== "2.0.0-bairro"
)
  throw new Error("Mudança de bairro não tem evidência atual.");
console.log(
  `${count} critérios técnicos + mudança de bairro com evidência atual. Critérios com pessoas continuam não verificados.`,
);
