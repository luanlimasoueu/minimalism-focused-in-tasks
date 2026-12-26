import { applyTheme, themes } from "../config/themes.js";
import { withScenario, validateContract } from "./contracts.js";
import { assessEvidence, digestSources } from "./evidence.js";
import { escapeHTML as esc } from "./ui.js";

export async function createInspector(domain) {
  const params = new URLSearchParams(location.search);
  const response = await fetch(`/contratos/${domain}.json`, {
    cache: "no-store",
  });
  if (!response.ok)
    throw new Error(
      "Contrato indisponível. Abra o protótipo pelo servidor na raiz do repositório.",
    );
  const contract = withScenario(await response.json(), params.get("mudanca"));
  const errors = validateContract(contract);
  if (errors.length) throw new Error(errors.join("\n"));
  let theme = applyTheme(
    params.get("estilo") || (domain === "supermercado" ? "azul" : "natural"),
  );
  const enabled = params.get("metodo") === "1";
  if (!enabled) return { contract, mark };
  const bar = document.createElement("nav");
  bar.className = "method-bar";
  bar.setAttribute("aria-label", "Laboratório do método");
  bar.innerHTML = `<a href="/">Pilotos</a><label for="method-theme">Estilo</label><select id="method-theme">${Object.entries(
    themes,
  )
    .map(
      ([id, item]) =>
        `<option value="${id}" ${theme === id ? "selected" : ""}>${item.label}</option>`,
    )
    .join(
      "",
    )}</select><button id="inspect-toggle" aria-pressed="false">Inspecionar elementos</button><button id="open-trace">Consultar rastreabilidade</button><span class="method-note">Laboratório · não faz parte da jornada do cliente</span>`;
  document.querySelector("header").after(bar);
  const dialog = document.createElement("dialog");
  dialog.className = "trace-dialog";
  dialog.setAttribute("aria-labelledby", "trace-title");
  document.body.append(dialog);
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const targets = [
      ...dialog.querySelectorAll(
        'button:not([disabled]), a[href], select, input, textarea, [tabindex="0"]',
      ),
    ].filter((node) => node.getClientRects().length);
    const first = targets[0],
      last = targets.at(-1);
    if (!first) {
      event.preventDefault();
      return;
    }
    if (
      event.shiftKey &&
      (document.activeElement === first ||
        !dialog.contains(document.activeElement))
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last ||
        !dialog.contains(document.activeElement))
    ) {
      event.preventDefault();
      first.focus();
    }
  });
  let inspecting = false,
    returnTarget = null;
  let evidence = { criteria: {}, sourceFiles: [] },
    digest = null;
  try {
    const result = await fetch("/evidencias/indice.json", {
      cache: "no-store",
    });
    if (result.ok) evidence = await result.json();
    if (evidence.sourceFiles?.length)
      digest = await digestSources(evidence.sourceFiles);
  } catch {
    /* O painel permanece utilizável sem evidência disponível. */
  }
  bar.querySelector("#method-theme").addEventListener("change", (event) => {
    theme = applyTheme(event.target.value);
    const url = new URL(location);
    url.searchParams.set("estilo", theme);
    history.replaceState(null, "", url);
  });
  bar.querySelector("#inspect-toggle").addEventListener("click", (event) => {
    inspecting = !inspecting;
    document.body.classList.toggle("inspect-enabled", inspecting);
    event.currentTarget.setAttribute("aria-pressed", String(inspecting));
  });
  bar
    .querySelector("#open-trace")
    .addEventListener("click", (event) =>
      open(
        contract.elements.find((el) => document.querySelector(el.selector)) ||
          contract.elements[0],
        event.currentTarget,
      ),
    );
  document.addEventListener(
    "click",
    (event) => {
      if (!inspecting || dialog.open) return;
      const target = event.target.closest("[data-element-id]");
      const element =
        target &&
        contract.elements.find((item) => item.id === target.dataset.elementId);
      if (element) {
        event.preventDefault();
        event.stopImmediatePropagation();
        open(element, target);
      }
    },
    true,
  );
  dialog.addEventListener("close", () => {
    document
      .querySelectorAll(".trace-highlight")
      .forEach((el) => el.classList.remove("trace-highlight"));
    if (returnTarget?.isConnected) {
      if (
        !returnTarget.matches(
          "button,a,input,textarea,select,summary,[tabindex]",
        )
      )
        returnTarget.setAttribute("tabindex", "-1");
      returnTarget.focus();
    }
  });
  function open(element, target) {
    returnTarget = target;
    paint(element);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector(".trace-close").focus();
  }
  function paint(element) {
    const screen = contract.screens.find(
      (item) => item.id === element.screenId,
    );
    const task = contract.tasks.find((item) => item.id === element.taskIds[0]);
    const actor = contract.actors.find((item) => item.id === task.actorId);
    const sources = element.sourceIds.map((id) =>
      contract.sources.find((item) => item.id === id),
    );
    const criteria = element.criterionIds.map((id) =>
      contract.criteria.find((item) => item.id === id),
    );
    dialog.innerHTML = `<button class="trace-close">Fechar</button><span class="trace-id">${esc(contract.id)} · ${esc(contract.revision)}</span><h2 id="trace-title">Por que este elemento existe?</h2><label for="trace-element">Elemento</label><select id="trace-element">${contract.elements.map((item) => `<option value="${item.id}" ${item.id === element.id ? "selected" : ""}>${esc(item.label)}</option>`).join("")}</select><span class="trace-id">${esc(element.id)}</span><h3>Pessoa → tarefa</h3><p>${esc(actor.name)} <span class="trace-id">${esc(actor.id)} · ${actor.evidenceStatus === "provisional" ? "Público provisório, sem pesquisa com participantes" : "Baseado em observação registrada"}</span></p><p>${esc(task.goal)}<span class="trace-id">${esc(task.id)}</span></p><h3>Tela</h3><p>${esc(screen.label)}<span class="trace-id">${esc(screen.id)}</span></p><h3>Justificativa</h3><p>${esc(element.rationale)}</p><h3>Fontes</h3>${sources.map((source) => `<div class="trace-source"><a href="/${esc(source.url)}" target="_blank" rel="noopener">${esc(source.id)}</a><p>${esc(source.excerpt)}</p><span class="trace-id">${esc(source.kind)}</span></div>`).join("")}<h3>Critérios e evidências</h3>${criteria
      .map((criterion) => {
        const record = evidence.criteria?.[`${contract.id}/${criterion.id}`];
        const status = assessEvidence(record, contract, digest);
        return `<div class="trace-evidence"><strong>${esc(criterion.title)}</strong><span class="trace-id">${esc(criterion.id)}</span><p>${esc(criterion.procedure)}</p><span class="trace-status">${esc(status.status)}</span><p>${esc(status.reason)}</p>${record ? `<a href="/${esc(record.artifact)}" target="_blank" rel="noopener">Ver registro da execução ${esc(record.runId)}</a><span class="trace-id">${esc(record.at)} · revisão ${esc(record.contractRevision)}</span>` : ""}</div>`;
      })
      .join(
        "",
      )}<p class="trace-id">A revisão automatizada não representa teste com pessoas ou conformidade completa de acessibilidade.</p>`;
    dialog.querySelector(".trace-close").onclick = () => dialog.close();
    dialog.querySelector("#trace-element").onchange = (event) => {
      paint(contract.elements.find((item) => item.id === event.target.value));
      dialog.querySelector("#trace-element").focus();
    };
    document
      .querySelectorAll(".trace-highlight")
      .forEach((el) => el.classList.remove("trace-highlight"));
    document.querySelector(element.selector)?.classList.add("trace-highlight");
  }
  return { contract, mark };
  function mark(id, selector) {
    const node = document.querySelector(selector);
    if (node) node.dataset.elementId = id;
  }
}
