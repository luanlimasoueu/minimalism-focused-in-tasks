export function assessEvidence(record, contract, sourceDigest) {
  if (!record)
    return {
      status: "não verificado",
      reason: "Sem execução registrada para este critério.",
    };
  if (
    record.contractRevision !== contract.revision ||
    !sourceDigest ||
    record.sourceDigest !== sourceDigest
  )
    return {
      status: "desatualizada",
      reason:
        "A revisão ou os arquivos atuais diferem da execução. Reexecutar antes de usar esta evidência.",
    };
  return {
    status: record.status,
    reason:
      record.scope || "Verificação automatizada, sem participantes reais.",
  };
}
export async function digestSources(sourceFiles) {
  const records = await Promise.all(
    sourceFiles.map(async (entry) => {
      const response = await fetch(`/${entry.path}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`Arquivo indisponível: ${entry.path}`);
      const digest = await crypto.subtle.digest(
        "SHA-256",
        await response.arrayBuffer(),
      );
      const hex = Array.from(new Uint8Array(digest), (b) =>
        b.toString(16).padStart(2, "0"),
      ).join("");
      return `${entry.path}:${hex}`;
    }),
  );
  const bytes = new TextEncoder().encode(records.sort().join("\n"));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}
