import {
  validateProject,
  validateContact,
  escapeHTML as esc,
  imageFileError,
  validateImageFile,
} from "./state.js";
import { roomArt } from "./illustration.js";
import { createInspector } from "../../../lib/inspector.js";
import { focusHeading as focusPageHeading } from "../../../lib/ui.js";
const inspector = await createInspector("marcenaria");
const environments = inspector.contract.fields.environmentOptions;
const requireNeighborhood = inspector.contract.fields.neighborhoodRequired;
const main = document.querySelector("#main");
const live = document.querySelector("#announcements");
const params = new URLSearchParams(location.search);
const data = {
  environment: "",
  description: "",
  name: "",
  phone: "",
  neighborhood: "",
};
let photo = null,
  photoURL = "",
  photoState = "empty",
  fileError = "";
let projectErrors = {},
  contactErrors = {},
  uploadFailOnce = params.get("falhaUpload") === "1";
let submitFailOnce = params.get("falhaEnvio") === "1",
  submitting = false,
  submitError = false,
  submitted = false;
let uploadAttempt = 0;
const shapes = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  Cozinha:
    '<path d="M3 9h18v12H3zM3 14h18M9 14v7m6-7v7M5 9V3h6v6m4 0V3h5v6M6 17h0m12 0h0"/>',
  Quarto:
    '<path d="M3 20V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11M3 17h18M6 7V4h12v3M3 12h18M7 9h3m4 0h3"/>',
  Sala: '<path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 17V11a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3Zm2 0v3m14-3v3"/>',
  Outro:
    '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M9 12v2m6-2v2"/>',
};
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes[name] || shapes.plus}</svg>`;
}
function announce(text) {
  live.textContent = text;
}
function navigate(route) {
  if (location.hash === `#${route}`) render();
  else location.hash = route;
}
function stepper(step) {
  return `<aside class="aside"><p class="aside-label">Seu projeto começa aqui</p><ol class="steps">${["O projeto", "Seu contato", "Revisão"].map((name, i) => `<li class="${i === step ? "current" : i < step ? "done" : ""}" ${i === step ? 'aria-current="step"' : ""}><span class="step-num">${i < step ? icon("check") : `0${i + 1}`}</span>${name}</li>`).join("")}</ol><div class="aside-note"><strong>Uma conversa antes das medidas.</strong>Você não precisa ter tudo definido. Comece contando a sua ideia.</div></aside>`;
}
function frame(step, back, content) {
  return `<section class="flow"><a class="back" href="#${back}">${icon("back")} ${step === 0 ? "Voltar ao início" : "Voltar"}</a><div class="flow-grid">${stepper(step)}<div class="form-panel">${content}</div></div></section>`;
}

function home() {
  return `<section class="home"><div class="hero-copy"><p class="eyebrow">Feito para o seu espaço</p><h1>Móveis sob medida.<br>Uma casa mais <em>sua.</em></h1><p class="lead">O próximo capítulo da sua casa começa com uma ideia. Conte o que você imagina para o seu espaço.</p><div class="hero-actions"><a class="primary" href="#projeto">Começar meu projeto ${icon("arrow")}</a><button class="text-button" id="how-button" aria-expanded="false" aria-controls="how">Como funciona</button></div><p class="small-note">${icon("check")} Você pode começar sem fotos ou medidas.</p></div><figure class="hero-art">${roomArt()}<figcaption><span>Madeira, luz e espaço.</span><span>Estudo ilustrativo · Cozinha</span></figcaption></figure></section><section class="how" id="how" hidden><h2 class="how-title">Da sua ideia à primeira conversa.</h2><div class="how-grid"><div><span class="number">01</span><strong>Conte o que imagina</strong><p>Escolha o ambiente e descreva o móvel. Uma referência é bem-vinda, mas opcional.</p></div><div><span class="number">02</span><strong>Deixe seu contato</strong><p>Informe por qual telefone a equipe poderia conversar com você.</p></div><div><span class="number">03</span><strong>Confira seu pedido</strong><p>Revise os detalhes antes de concluir a solicitação de demonstração.</p></div></div></section>`;
}
function errorAttr(name, errors) {
  return errors[name]
    ? `aria-invalid="true" aria-describedby="${name}-error"`
    : "";
}
function project() {
  return frame(
    0,
    "inicio",
    `<h1 class="form-heading" tabindex="-1">O que vamos criar?</h1><p class="intro">Comece pela ideia. As medidas podem ficar para depois.</p><form id="project-form" novalidate><fieldset aria-describedby="environment-error"><legend>Em qual ambiente?</legend><div class="environments">${environments.map((env) => `<label class="environment"><input type="radio" name="environment" value="${env}" ${data.environment === env ? "checked" : ""} required ${projectErrors.environment ? 'aria-invalid="true"' : ""}><span class="environment-box">${icon(env)}${env}</span></label>`).join("")}</div><p class="error-text" id="environment-error">${projectErrors.environment || ""}</p></fieldset><div class="field"><label for="description">Conte o que você precisa</label><textarea id="description" name="description" placeholder="Ex.: um armário para a cozinha, com espaço para o forno." required ${errorAttr("description", projectErrors)}>${esc(data.description)}</textarea><p class="error-text" id="description-error">${projectErrors.description || ""}</p><p class="hint">Pode ser uma ideia inicial. Não precisa ter tudo definido.</p></div><details class="disclosure" ${photoState !== "empty" || fileError ? "open" : ""}><summary>Adicionar uma referência <span class="optional">(opcional)</span></summary><p class="hint">Uma imagem pode ajudar a explicar sua ideia. JPEG ou PNG, até 5 MB.</p><div id="photo-area">${photoArea()}</div></details><div class="form-actions"><p class="hint">Próximo: seus dados de contato.</p><button type="submit" class="primary">Continuar ${icon("arrow")}</button></div></form>`,
  );
}
function photoArea() {
  if (photoState === "loading")
    return '<div class="attachment" role="status"><span class="spinner"></span><span class="attachment-info">Preparando referência…</span></div>';
  if (photoState === "failed")
    return `<div class="alert" role="alert"><strong>Não foi possível adicionar a imagem.</strong>Seu projeto continua preenchido. Tente novamente ou siga sem a foto.<div class="alert-actions"><button type="button" id="retry-upload">Tentar novamente</button><button type="button" id="skip-upload">Continuar sem foto</button></div></div>`;
  if (photoState === "ready")
    return `<div class="attachment"><img src="${photoURL}" alt="Sua imagem de referência"><span class="attachment-info">${esc(photo.name)}<small>Referência adicionada nesta aba.</small></span><button type="button" class="remove" id="remove-photo" aria-label="Remover imagem de referência">${icon("x")}</button></div>`;
  return `<div class="upload">${icon("upload")}<span class="upload-title">Escolher uma imagem</span><p class="hint">Do seu celular ou computador</p><input type="file" id="photo" accept="image/jpeg,image/png" aria-label="Escolher imagem de referência, JPEG ou PNG" aria-describedby="file-error"></div><p class="error-text" id="file-error" role="alert">${esc(fileError)}</p>`;
}
function contact() {
  return frame(
    1,
    "projeto",
    `<h1 class="form-heading" tabindex="-1">Como falar com você?</h1><p class="intro">Deixe um contato para conversar sobre a sua ideia.</p><form id="contact-form" novalidate><div class="field"><label for="name">Seu nome</label><input id="name" name="name" type="text" autocomplete="name" value="${esc(data.name)}" required ${errorAttr("name", contactErrors)}><p class="error-text" id="name-error">${contactErrors.name || ""}</p></div><div class="field"><label for="phone">Telefone com DDD</label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" value="${esc(data.phone)}" required ${errorAttr("phone", contactErrors)}><p class="error-text" id="phone-error">${contactErrors.phone || ""}</p><p class="hint">Use um número fictício para experimentar o protótipo.</p></div>${requireNeighborhood ? `<div class="field"><label for="neighborhood">Bairro</label><input id="neighborhood" name="neighborhood" type="text" value="${esc(data.neighborhood)}" required ${errorAttr("neighborhood", contactErrors)}><p class="error-text" id="neighborhood-error">${contactErrors.neighborhood || ""}</p></div>` : ""}<p class="privacy">${icon("lock")} Estes dados ficam apenas nesta aba e não são enviados.</p><div class="form-actions"><p class="hint">Você vai conferir tudo antes de concluir.</p><button type="submit" class="primary">Revisar projeto ${icon("arrow")}</button></div></form>`,
  );
}
function detailsList(includeContact = true) {
  return `<dl class="review-data"><dt>Ambiente</dt><dd>${esc(data.environment)}</dd><dt>Sua ideia</dt><dd>${esc(data.description)}</dd><dt>Referência</dt><dd>${photoState === "ready" ? esc(photo.name) : "Sem imagem"}</dd>${includeContact ? `<dt>Nome</dt><dd>${esc(data.name)}</dd><dt>Telefone</dt><dd>${esc(data.phone)}</dd>${requireNeighborhood ? `<dt>Bairro</dt><dd>${esc(data.neighborhood)}</dd>` : ""}` : ""}</dl>`;
}
function review() {
  return frame(
    2,
    "contato",
    `<h1 class="form-heading" tabindex="-1">Tudo do seu jeito?</h1><p class="intro">Confira os detalhes antes de concluir.</p><section class="review-group"><div class="review-group-head"><h2>Seu projeto</h2><a href="#projeto" class="edit">Editar projeto</a></div>${detailsList(false)}</section><section class="review-group"><div class="review-group-head"><h2>Seu contato</h2><a href="#contato" class="edit">Editar contato</a></div><dl class="review-data"><dt>Nome</dt><dd>${esc(data.name)}</dd><dt>Telefone</dt><dd>${esc(data.phone)}</dd>${requireNeighborhood ? `<dt>Bairro</dt><dd>${esc(data.neighborhood)}</dd>` : ""}</dl></section><div class="next-step"><strong>E depois?</strong>Em um serviço real, a equipe entraria em contato pelo telefone indicado para conversar sobre o projeto.</div><div id="submit-error">${submitError ? '<div class="alert" role="alert"><strong>Não foi possível registrar a solicitação.</strong>Seus dados continuam aqui. Tente novamente.</div>' : ""}</div><div class="form-actions"><p class="hint">Demonstração. Nenhum pedido será enviado.</p>${submitted ? '<a class="primary" href="#concluido">Ver confirmação</a>' : `<button class="primary" id="submit-request" ${submitting ? 'disabled aria-busy="true"' : ""}>${submitting ? '<span class="spinner"></span> Registrando…' : `${submitError ? "Tentar novamente" : "Concluir solicitação"} ${icon("arrow")}`}</button>`}</div>`,
  );
}
function success() {
  return `<section class="success"><div class="success-mark">${icon("check")}</div><h1 tabindex="-1">Sua ideia já tem<br>um começo.</h1><p class="intro">Solicitação registrada no protótipo.</p><div class="success-summary">${detailsList()}</div><div class="next-step"><strong>Próximo passo</strong>Em um serviço real, a equipe entraria em contato pelo telefone ${esc(data.phone)} para conversar sobre seu projeto. Esta é uma demonstração; nenhum pedido foi enviado.</div><button class="secondary" id="restart">Começar outro projeto ${icon("plus")}</button></section>`;
}
function focusHeading() {
  focusPageHeading(main);
}
function render() {
  let route = location.hash.slice(1) || "inicio";
  if (submitting) {
    if (route !== "revisao") {
      location.hash = "revisao";
      return;
    }
  }
  if (route === "concluido" && !submitted) {
    navigate("inicio");
    return;
  }
  if (
    ["contato", "revisao"].includes(route) &&
    Object.keys(validateProject(data)).length
  ) {
    navigate("projeto");
    return;
  }
  if (
    route === "revisao" &&
    Object.keys(validateContact(data, requireNeighborhood)).length
  ) {
    navigate("contato");
    return;
  }
  const screens = {
    inicio: home,
    projeto: project,
    contato: contact,
    revisao: review,
    concluido: success,
  };
  if (!screens[route]) {
    navigate("inicio");
    return;
  }
  main.innerHTML = screens[route]();
  document.title = `${{ inicio: "Móveis sob medida", projeto: "Seu projeto", contato: "Seu contato", revisao: "Revise seu projeto", concluido: "Solicitação registrada" }[route]} — Oficina Clara`;
  bind(route);
  markElements(route);
  focusHeading();
}
function bind(route) {
  if (route === "inicio")
    document.querySelector("#how-button").addEventListener("click", (event) => {
      const section = document.querySelector("#how");
      section.hidden = !section.hidden;
      event.currentTarget.setAttribute(
        "aria-expanded",
        String(!section.hidden),
      );
      if (!section.hidden)
        section.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "nearest",
        });
    });
  if (route === "projeto") {
    document.querySelectorAll('[name="environment"]').forEach((el) =>
      el.addEventListener("change", () => {
        data.environment = el.value;
        submitted = false;
        delete projectErrors.environment;
        document.querySelector("#environment-error").textContent = "";
        document
          .querySelectorAll('[name="environment"]')
          .forEach((radio) => radio.removeAttribute("aria-invalid"));
      }),
    );
    document
      .querySelector("#description")
      .addEventListener("input", (event) => {
        data.description = event.target.value;
        submitted = false;
        if (data.description.trim()) clearError("description", projectErrors);
      });
    document
      .querySelector("#project-form")
      .addEventListener("submit", (event) => {
        event.preventDefault();
        projectErrors = validateProject(data);
        if (Object.keys(projectErrors).length) {
          render();
          announce("Confira o ambiente e a descrição do projeto.");
          requestAnimationFrame(() =>
            main.querySelector('[aria-invalid="true"]')?.focus(),
          );
        } else if (photoState === "loading") {
          announce("Aguarde a preparação da imagem antes de continuar.");
        } else navigate("contato");
      });
    bindPhoto();
  }
  if (route === "contato") {
    for (const key of [
      "name",
      "phone",
      ...(requireNeighborhood ? ["neighborhood"] : []),
    ])
      document.querySelector(`#${key}`).addEventListener("input", (event) => {
        data[key] = event.target.value;
        submitted = false;
        if (!validateContact(data, requireNeighborhood)[key])
          clearError(key, contactErrors);
      });
    document
      .querySelector("#contact-form")
      .addEventListener("submit", (event) => {
        event.preventDefault();
        contactErrors = validateContact(data, requireNeighborhood);
        if (Object.keys(contactErrors).length) {
          render();
          announce("Preencha seu nome e um telefone para contato.");
          requestAnimationFrame(() =>
            main.querySelector('[aria-invalid="true"]')?.focus(),
          );
        } else navigate("revisao");
      });
  }
  if (route === "revisao")
    document
      .querySelector("#submit-request")
      ?.addEventListener("click", submit);
  if (route === "concluido")
    document.querySelector("#restart").addEventListener("click", () => {
      Object.keys(data).forEach((key) => (data[key] = ""));
      clearPhoto();
      projectErrors = {};
      contactErrors = {};
      submitted = false;
      submitError = false;
      navigate("projeto");
    });
}
function clearError(key, errors) {
  delete errors[key];
  document.querySelector(`#${key}-error`).textContent = "";
  const control = document.querySelector(`#${key}`);
  control.removeAttribute("aria-invalid");
  control.removeAttribute("aria-describedby");
}
function refreshPhoto(focus) {
  const area = document.querySelector("#photo-area");
  if (!area) return;
  area.innerHTML = photoArea();
  bindPhoto();
  if (focus)
    requestAnimationFrame(() => document.querySelector(focus)?.focus());
}
function clearPhoto() {
  submitted = false;
  uploadAttempt++;
  if (photoURL) URL.revokeObjectURL(photoURL);
  photo = null;
  photoURL = "";
  photoState = "empty";
  fileError = "";
}
function bindPhoto() {
  document.querySelector("#photo")?.addEventListener("change", (event) => {
    const selected = event.target.files[0];
    if (!selected) return;
    clearPhoto();
    const validationError = imageFileError(selected);
    if (validationError) {
      fileError = validationError;
      refreshPhoto("#photo");
      announce(fileError);
      return;
    }
    photo = selected;
    preparePhoto();
  });
  document
    .querySelector("#retry-upload")
    ?.addEventListener("click", preparePhoto);
  for (const id of ["remove-photo", "skip-upload"])
    document.querySelector(`#${id}`)?.addEventListener("click", () => {
      clearPhoto();
      refreshPhoto("#photo");
      announce("Referência removida. Você pode continuar sem foto.");
    });
}
function preparePhoto() {
  const attempt = ++uploadAttempt;
  photoState = "loading";
  refreshPhoto();
  announce("Preparando referência.");
  setTimeout(async () => {
    if (attempt !== uploadAttempt) return;
    if (uploadFailOnce) {
      uploadFailOnce = false;
      photoState = "failed";
      announce(
        "Falha ao adicionar imagem. Tente novamente ou continue sem foto.",
      );
      refreshPhoto("#retry-upload");
    } else {
      const validationError = await validateImageFile(photo);
      if (attempt !== uploadAttempt) return;
      if (validationError) {
        photoState = "empty";
        photo = null;
        fileError = validationError;
        refreshPhoto("#photo");
        return;
      }
      photoURL = URL.createObjectURL(photo);
      photoState = "ready";
      announce("Referência adicionada.");
      refreshPhoto("#remove-photo");
    }
  }, 650);
}
function submit() {
  if (submitting || submitted) return;
  submitting = true;
  submitError = false;
  const button = document.querySelector("#submit-request");
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  button.innerHTML = '<span class="spinner"></span> Registrando…';
  document.querySelector("#submit-error").innerHTML = "";
  announce("Registrando a solicitação no protótipo.");
  setTimeout(() => {
    submitting = false;
    if (submitFailOnce) {
      submitFailOnce = false;
      submitError = true;
      render();
      announce(
        "Não foi possível registrar a solicitação. Seus dados foram mantidos.",
      );
      requestAnimationFrame(() =>
        document.querySelector("#submit-request")?.focus(),
      );
    } else {
      submitted = true;
      navigate("concluido");
      announce(
        "Solicitação registrada no protótipo. Nenhum pedido foi enviado.",
      );
    }
  }, 1000);
}
window.addEventListener("hashchange", render);
render();

function markElements(route) {
  const targets = {
    inicio: [
      ["START", ".hero-actions .primary"],
      ["HOW", "#how-button"],
    ],
    projeto: [
      ["ROOM", "fieldset"],
      ["DESCRIPTION", ".field"],
      ["PHOTO", ".disclosure"],
      ["NEXT", 'button[type="submit"]'],
    ],
    contato: [
      ["NAME", "#name"],
      ["PHONE", "#phone"],
      ["PRIVACY", ".privacy"],
      ["CONTACT-NEXT", 'button[type="submit"]'],
      ["BAIRRO", "#neighborhood"],
    ],
    revisao: [
      ["PROJECT-REVIEW", ".review-group:nth-of-type(1)"],
      ["CONTACT-REVIEW", ".review-group:nth-of-type(2)"],
      ["NEXT-STEP", ".next-step"],
      ["SUBMIT", "#submit-request"],
    ],
    concluido: [
      ["CONFIRMATION", ".success"],
      ["RESTART", "#restart"],
    ],
  };
  for (const [id, selector] of targets[route] || [])
    inspector.mark(`ELM-MAR-${id}`, selector);
  main.dataset.screenId =
    inspector.contract.screens.find((screen) => screen.route === route)?.id ||
    "";
}
