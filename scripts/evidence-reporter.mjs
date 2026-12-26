import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { projectState } from "./project-state.mjs";
export default class EvidenceReporter {
  records = [];
  onTestEnd(test, result) {
    this.records.push({
      title: test.title,
      project: test.parent.project()?.name || "",
      status: result.status,
      durationMs: result.duration,
      criteria: test.annotations
        .filter((a) => a.type === "criterion")
        .map((a) => a.description),
      attachments: result.attachments
        .filter((a) => (a.path || a.body) && a.contentType === "image/png")
        .map((a) => ({ name: a.name, path: a.path, body: a.body })),
      errors: result.errors.map((e) => e.message),
    });
  }
  async onEnd(result) {
    const runId = process.env.EVIDENCE_RUN_ID || `manual-${Date.now()}`;
    const dir = `evidencias/execucoes/${runId}`;
    await mkdir(dir, { recursive: true });
    const snapshot = await projectState(process.cwd());
    const at = new Date().toISOString();
    const contracts = {};
    for (const domain of ["marcenaria", "supermercado"])
      contracts[domain] = JSON.parse(
        await readFile(`contratos/${domain}.json`, "utf8"),
      );
    for (const [i, record] of this.records.entries()) {
      const artifacts = [];
      for (const [j, attachment] of record.attachments.entries()) {
        const dest = `${dir}/${i}-${j}.png`;
        if (attachment.path) await copyFile(attachment.path, dest);
        else await writeFile(dest, attachment.body);
        artifacts.push(dest);
      }
      record.attachments = artifacts;
    }
    let gitCommit = null;
    try {
      gitCommit = execFileSync("git", ["rev-parse", "HEAD"], {
        encoding: "utf8",
      }).trim();
    } catch {}
    const manifest = {
      runId,
      at,
      status: result.status,
      gitCommit,
      ...snapshot,
      environment: {
        node: process.version,
        platform: process.platform,
        chromePath: process.env.CHROME_PATH ? "explicit" : "playwright-managed",
      },
      tests: this.records,
      note: "Verificação automatizada local. Sem participantes reais, comparação independente ou conformidade completa de acessibilidade.",
    };
    const artifact = `${dir}/manifest.json`;
    await writeFile(artifact, JSON.stringify(manifest, null, 2) + "\n");
    const criteria = {};
    for (const [domain, contract] of Object.entries(contracts))
      for (const criterion of [
        ...contract.criteria,
        ...(domain === "marcenaria"
          ? [{ id: "ACE-MAR-07", method: "automated" }]
          : []),
      ]) {
        if (criterion.method === "manual") continue;
        const tests = this.records.filter((record) =>
          record.criteria.includes(criterion.id),
        );
        if (!tests.length) continue;
        criteria[`${domain}/${criterion.id}`] = {
          runId,
          at,
          artifact,
          sourceDigest: snapshot.sourceDigest,
          contractRevision:
            contract.revision +
            (criterion.id === "ACE-MAR-07" ? "-bairro" : ""),
          status: tests.some((t) =>
            ["failed", "timedOut", "interrupted"].includes(t.status),
          )
            ? "precisa de ajuste"
            : tests.every((t) => t.status === "passed")
              ? "atende"
              : "não verificado",
          scope: `${tests.length} verificações automatizadas. Condições e limitações no registro; não representa observação com pessoas.`,
        };
      }
    await writeFile(
      "evidencias/indice.json",
      JSON.stringify(
        {
          runId,
          at,
          sourceFiles: snapshot.sourceFiles,
          sourceDigest: snapshot.sourceDigest,
          criteria,
        },
        null,
        2,
      ) + "\n",
    );
    console.log(`Evidências preservadas em ${artifact}`);
  }
}
