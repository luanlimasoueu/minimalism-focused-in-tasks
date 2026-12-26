export function validateContract(contract) {
  const issues = [];
  const groups = [
    "actors",
    "tasks",
    "screens",
    "sources",
    "criteria",
    "elements",
  ];
  if (!contract.id || !contract.revision)
    issues.push("Contrato sem id ou revisão.");
  const ids = new Set();
  for (const group of groups) {
    if (!Array.isArray(contract[group]) || !contract[group].length) {
      issues.push(`${group}: lista ausente ou vazia.`);
      continue;
    }
    for (const item of contract[group]) {
      if (!item.id || ids.has(item.id))
        issues.push(`${group}: ID ausente ou duplicado: ${item.id}`);
      ids.add(item.id);
    }
  }
  const has = (group, id) => contract[group]?.some((item) => item.id === id);
  const refs = (owner, key, group) => {
    if (!Array.isArray(owner[key]) || !owner[key].length)
      issues.push(`${owner.id}: ${key} vazio.`);
    else
      for (const id of owner[key])
        if (!has(group, id))
          issues.push(`${owner.id}: referência inexistente em ${key}: ${id}`);
  };
  for (const actor of contract.actors || [])
    if (!["provisional", "observed"].includes(actor.evidenceStatus))
      issues.push(`${actor.id}: origem da pessoa não identificada.`);
  for (const task of contract.tasks || []) {
    if (!has("actors", task.actorId))
      issues.push(`${task.id}: pessoa inexistente.`);
    if (!task.goal?.trim() || !task.completion?.trim())
      issues.push(`${task.id}: objetivo ou conclusão ausente.`);
    if (
      !(contract.screens || []).some((screen) =>
        screen.taskIds?.includes(task.id),
      )
    )
      issues.push(`${task.id}: tarefa sem tela.`);
  }
  for (const screen of contract.screens || []) refs(screen, "taskIds", "tasks");
  for (const source of contract.sources || [])
    if (!source.url || !source.excerpt || !source.kind)
      issues.push(`${source.id}: fonte incompleta.`);
  for (const criterion of contract.criteria || []) {
    refs(criterion, "sourceIds", "sources");
    if (!criterion.procedure?.trim())
      issues.push(`${criterion.id}: procedimento ausente.`);
    if (!["automated", "manual"].includes(criterion.method))
      issues.push(`${criterion.id}: método de verificação ausente.`);
    if (
      !(contract.elements || []).some((element) =>
        element.criterionIds?.includes(criterion.id),
      )
    )
      issues.push(`${criterion.id}: critério sem elemento.`);
  }
  for (const element of contract.elements || []) {
    if (!has("screens", element.screenId))
      issues.push(`${element.id}: tela inexistente.`);
    refs(element, "taskIds", "tasks");
    refs(element, "sourceIds", "sources");
    refs(element, "criterionIds", "criteria");
    if (!element.rationale?.trim())
      issues.push(`${element.id}: justificativa ausente.`);
    if (!element.selector) issues.push(`${element.id}: seletor ausente.`);
    const screen = contract.screens?.find(
      (item) => item.id === element.screenId,
    );
    if (screen && element.taskIds?.some((id) => !screen.taskIds?.includes(id)))
      issues.push(`${element.id}: tarefa divergente da tela.`);
  }
  return issues;
}

export function withScenario(base, scenario) {
  const contract = structuredClone(base);
  if (scenario !== "bairro" || contract.id !== "marcenaria") return contract;
  contract.revision += "-bairro";
  contract.fields.neighborhoodRequired = true;
  contract.sources.push({
    id: "SRC-MAR-BAIRRO",
    kind: "fixture",
    url: "pilotos/marcenaria/brief.md#alteração-controlada-após-a-primeira-entrega",
    excerpt:
      "MUD-MAR-01: bairro obrigatório, visível na revisão e preservado após retorno ou falha.",
  });
  contract.criteria.push({
    id: "ACE-MAR-07",
    title: "Bairro obrigatório e preservado",
    method: "automated",
    sourceIds: ["SRC-MAR-BAIRRO"],
    procedure:
      "Informar bairro, voltar, conferir o resumo e simular falha de registro; bairro permanece e campo vazio impede revisão.",
  });
  contract.elements.push({
    id: "ELM-MAR-BAIRRO",
    label: "Bairro",
    screenId: "SCR-MAR-03",
    taskIds: ["TAR-MAR-01"],
    sourceIds: ["SRC-MAR-BAIRRO"],
    criterionIds: ["ACE-MAR-07"],
    selector: '[data-element-id="ELM-MAR-BAIRRO"]',
    rationale:
      "A alteração controlada exige contexto de localização no primeiro contato.",
  });
  return contract;
}
