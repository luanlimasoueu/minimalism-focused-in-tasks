import { environments, validateProject, validateContact, escapeHTML as esc, acceptsImage } from './state.js';
const main = document.querySelector('#main');
const live = document.querySelector('#announcements');
const params = new URLSearchParams(location.search);
const data = { environment: '', description: '', name: '', phone: '' };
let photo = null, photoURL = '', photoState = 'empty', fileError = '';
let projectErrors = {}, contactErrors = {}, uploadFailOnce = params.get('falhaUpload') === '1';
let submitFailOnce = params.get('falhaEnvio') === '1', submitting = false, submitError = false, submitted = false;
let uploadAttempt = 0;
const shapes = {
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>', back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
  check:'<path d="m5 12 4 4L19 6"/>', plus:'<path d="M12 5v14M5 12h14"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>', x:'<path d="m6 6 12 12M6 18 18 6"/>',
  Cozinha:'<path d="M3 9h18v12H3zM3 14h18M9 14v7m6-7v7M5 9V3h6v6m4 0V3h5v6M6 17h0m12 0h0"/>',
  Quarto:'<path d="M3 20V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11M3 17h18M6 7V4h12v3M3 12h18M7 9h3m4 0h3"/>',
  Sala:'<path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 17V11a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3Zm2 0v3m14-3v3"/>',
  Outro:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M9 12v2m6-2v2"/>'
};
function icon(name) { return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes[name] || shapes.plus}</svg>`; }
function announce(text) { live.textContent = text; }
function navigate(route) { if (location.hash === `#${route}`) render(); else location.hash = route; }
function stepper(step) {
  return `<aside class="aside"><p class="aside-label">Seu projeto começa aqui</p><ol class="steps">${['O projeto', 'Seu contato', 'Revisão'].map((name, i) => `<li class="${i === step ? 'current' : i < step ? 'done' : ''}" ${i === step ? 'aria-current="step"' : ''}><span class="step-num">${i < step ? icon('check') : `0${i + 1}`}</span>${name}</li>`).join('')}</ol><div class="aside-note"><strong>Uma conversa antes das medidas.</strong>Você não precisa ter tudo definido. Comece contando a sua ideia.</div></aside>`;
}
function frame(step, back, content) {
  return `<section class="flow"><a class="back" href="#${back}">${icon('back')} ${step === 0 ? 'Voltar ao início' : 'Voltar'}</a><div class="flow-grid">${stepper(step)}<div class="form-panel">${content}</div></div></section>`;
}
function roomArt() {
  return `<svg class="room" viewBox="0 0 600 650" role="img" aria-label="Ilustração de uma cozinha com armários de madeira clara, bancada verde e luz natural">
  <defs><linearGradient id="wall" x1="0" x2="1"><stop stop-color="#e4dfd1"/><stop offset="1" stop-color="#f2eee2"/></linearGradient><linearGradient id="wood" x1="0" x2="1"><stop stop-color="#b3895b"/><stop offset=".45" stop-color="#c49b6d"/><stop offset="1" stop-color="#ae8255"/></linearGradient><linearGradient id="floor" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d7cbb6"/><stop offset="1" stop-color="#bdb09a"/></linearGradient><linearGradient id="side" x1="0" x2="1"><stop stop-color="#345244"/><stop offset="1" stop-color="#263f35"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="8"/></filter><pattern id="grain" width="9" height="90" patternUnits="userSpaceOnUse"><path d="M2 0v90M6 0c-3 20 3 50 0 90" stroke="#755234" stroke-width=".5" opacity=".22" fill="none"/></pattern></defs>
  <path fill="url(#wall)" d="M0 0h600v650H0z"/><path fill="#ddd7c9" d="m0 0 94 41v422L0 541z"/><path fill="url(#floor)" d="m0 541 94-78 506 57v130H0z"/>
  <path d="m100 530 349 120m-244-170 395 139M0 590l500 60m-50-123-49 123m-166-147-71 147" stroke="#a99d87" stroke-width="1" opacity=".4"/>
  <path fill="#fff9e9" opacity=".48" d="m0 50 230 158v211L0 477z"/><path fill="#bdb7a7" d="M0 71h49v300H0z"/><path fill="#eaf0df" d="M0 80h40v282H0z"/><path d="M0 214h40" stroke="#faf8ef" stroke-width="6"/>
  <ellipse cx="357" cy="531" rx="221" ry="24" fill="#6f6955" opacity=".17" filter="url(#shadow)"/>
  <path fill="url(#wood)" d="M126 168h431v151H126z"/><path fill="url(#grain)" d="M126 168h431v151H126z"/><path d="M233 168v151m109-151v151m108-151v151" stroke="#8d6845" stroke-width="2"/><path d="M223 289v12m108-12v12m108-12v12m108-12v12" stroke="#725b3e" stroke-width="2"/>
  <path fill="#d6d0bd" d="M126 319h431v10H126z"/><path fill="#e9e3d5" d="M126 329h431v81H126z"/><path d="M126 370h431m-359-41v81m145-81v81m143-81v81" stroke="#d5cebc" stroke-width="1"/>
  <path fill="#273f35" d="M114 412h454v109H114z"/><path fill="#20372f" d="M114 511h454v11H114z"/><path fill="#d8d6c5" d="m105 402 452-1 20 15H114z"/><path fill="#a2a997" d="M114 416h463v6H114z"/><path d="M226 423v87m115-87v87m115-87v87M119 464h107m117 0h113" stroke="#10291f" stroke-width="1.5"/><path d="M144 435h52m175 0h51m49 0h52" stroke="#a9b5a2" stroke-width="2"/>
  <ellipse cx="378" cy="405" rx="41" ry="5" fill="#9aa18f"/><ellipse cx="378" cy="404" rx="31" ry="3" fill="#707f6e"/><path d="M394 399v-24c0-17-23-17-23-1v5" stroke="#8c947f" stroke-width="5" fill="none"/>
  <path fill="#c5ad8c" d="M151 365h29v38h-29z"/><path d="m155 366-8-39m15 39-4-46m14 46 10-35" stroke="#69735c" stroke-width="3"/><ellipse cx="148" cy="336" rx="5" ry="14" fill="#758168" transform="rotate(-28 148 336)"/><ellipse cx="176" cy="337" rx="5" ry="15" fill="#78866a" transform="rotate(31 176 337)"/>
  <path fill="url(#side)" d="m119 477 272 1 92 52-273 2z"/><path fill="#244033" d="m210 532 273-2v120H210z"/><path fill="#345342" d="m119 477 91 55v118h-91z"/><path d="M119 484 210 540h273" stroke="#71836a" opacity=".4"/>
  <path fill="#d0b185" d="m113 470 282 1 99 55-284 1z"/><path fill="#b99a70" d="M210 527h284v7H210z"/><path fill="#ae8f65" d="m113 470 97 57v7l-97-57z"/>
  <ellipse cx="308" cy="497" rx="34" ry="9" fill="#b69b76"/><path fill="#e1d7bd" d="M279 476h57l-5 19c-7 7-38 7-45 0z"/><ellipse cx="307" cy="476" rx="28" ry="7" fill="#c7b797"/>
  <path d="M465 0v92" stroke="#4c5142" stroke-width="2"/><path fill="#585b49" d="M441 118c0-35 49-35 49 0z"/><ellipse cx="465" cy="118" rx="25" ry="4" fill="#d0c6a7"/>
  <path fill="#f7f3e8" opacity=".17" d="m0 108 600 287v35L0 143z"/>
  </svg>`;
}
function home() {
  return `<section class="home"><div class="hero-copy"><p class="eyebrow">Feito para o seu espaço</p><h1>Móveis sob medida.<br>Uma casa mais <em>sua.</em></h1><p class="lead">O próximo capítulo da sua casa começa com uma ideia. Conte o que você imagina para o seu espaço.</p><div class="hero-actions"><a class="primary" href="#projeto">Começar meu projeto ${icon('arrow')}</a><button class="text-button" id="how-button" aria-expanded="false" aria-controls="how">Como funciona</button></div><p class="small-note">${icon('check')} Você pode começar sem fotos ou medidas.</p></div><figure class="hero-art">${roomArt()}<figcaption><span>Madeira, luz e espaço.</span><span>Estudo ilustrativo · Cozinha</span></figcaption></figure></section><section class="how" id="how" hidden><h2 class="how-title">Da sua ideia à primeira conversa.</h2><div class="how-grid"><div><span class="number">01</span><strong>Conte o que imagina</strong><p>Escolha o ambiente e descreva o móvel. Uma referência é bem-vinda, mas opcional.</p></div><div><span class="number">02</span><strong>Deixe seu contato</strong><p>Informe por qual telefone a equipe poderia conversar com você.</p></div><div><span class="number">03</span><strong>Confira seu pedido</strong><p>Revise os detalhes antes de concluir a solicitação de demonstração.</p></div></div></section>`;
}
function errorAttr(name, errors) { return errors[name] ? `aria-invalid="true" aria-describedby="${name}-error"` : ''; }
function project() {
  return frame(0, 'inicio', `<h1 class="form-heading" tabindex="-1">O que vamos criar?</h1><p class="intro">Comece pela ideia. As medidas podem ficar para depois.</p><form id="project-form" novalidate><fieldset aria-describedby="environment-error"><legend>Em qual ambiente?</legend><div class="environments">${environments.map(env => `<label class="environment"><input type="radio" name="environment" value="${env}" ${data.environment === env ? 'checked' : ''} required ${projectErrors.environment ? 'aria-invalid="true"' : ''}><span class="environment-box">${icon(env)}${env}</span></label>`).join('')}</div><p class="error-text" id="environment-error">${projectErrors.environment || ''}</p></fieldset><div class="field"><label for="description">Conte o que você precisa</label><textarea id="description" name="description" placeholder="Ex.: um armário para a cozinha, com espaço para o forno." required ${errorAttr('description', projectErrors)}>${esc(data.description)}</textarea><p class="error-text" id="description-error">${projectErrors.description || ''}</p><p class="hint">Pode ser uma ideia inicial. Não precisa ter tudo definido.</p></div><details class="disclosure" ${photoState !== 'empty' || fileError ? 'open' : ''}><summary>Adicionar uma referência <span class="optional">(opcional)</span></summary><p class="hint">Uma imagem pode ajudar a explicar sua ideia. JPEG ou PNG.</p><div id="photo-area">${photoArea()}</div></details><div class="form-actions"><p class="hint">Próximo: seus dados de contato.</p><button type="submit" class="primary">Continuar ${icon('arrow')}</button></div></form>`);
}
function photoArea() {
  if (photoState === 'loading') return '<div class="attachment" role="status"><span class="spinner"></span><span class="attachment-info">Preparando referência…</span></div>';
  if (photoState === 'failed') return `<div class="alert" role="alert"><strong>Não foi possível adicionar a imagem.</strong>Seu projeto continua preenchido. Tente novamente ou siga sem a foto.<div class="alert-actions"><button type="button" id="retry-upload">Tentar novamente</button><button type="button" id="skip-upload">Continuar sem foto</button></div></div>`;
  if (photoState === 'ready') return `<div class="attachment"><img src="${photoURL}" alt="Sua imagem de referência"><span class="attachment-info">${esc(photo.name)}<small>Referência adicionada nesta aba.</small></span><button type="button" class="remove" id="remove-photo" aria-label="Remover imagem de referência">${icon('x')}</button></div>`;
  return `<div class="upload">${icon('upload')}<span class="upload-title">Escolher uma imagem</span><p class="hint">Do seu celular ou computador</p><input type="file" id="photo" accept="image/jpeg,image/png" aria-label="Escolher imagem de referência, JPEG ou PNG" aria-describedby="file-error"></div><p class="error-text" id="file-error" role="alert">${esc(fileError)}</p>`;
}
function contact() {
  return frame(1, 'projeto', `<h1 class="form-heading" tabindex="-1">Como falar com você?</h1><p class="intro">Deixe um contato para conversar sobre a sua ideia.</p><form id="contact-form" novalidate><div class="field"><label for="name">Seu nome</label><input id="name" name="name" type="text" autocomplete="name" value="${esc(data.name)}" required ${errorAttr('name', contactErrors)}><p class="error-text" id="name-error">${contactErrors.name || ''}</p></div><div class="field"><label for="phone">Telefone com DDD</label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" value="${esc(data.phone)}" required ${errorAttr('phone', contactErrors)}><p class="error-text" id="phone-error">${contactErrors.phone || ''}</p><p class="hint">Use um número fictício para experimentar o protótipo.</p></div><p class="privacy">${icon('lock')} Estes dados ficam apenas nesta aba e não são enviados.</p><div class="form-actions"><p class="hint">Você vai conferir tudo antes de concluir.</p><button type="submit" class="primary">Revisar projeto ${icon('arrow')}</button></div></form>`);
}
function detailsList(includeContact = true) {
  return `<dl class="review-data"><dt>Ambiente</dt><dd>${esc(data.environment)}</dd><dt>Sua ideia</dt><dd>${esc(data.description)}</dd><dt>Referência</dt><dd>${photoState === 'ready' ? esc(photo.name) : 'Sem imagem'}</dd>${includeContact ? `<dt>Nome</dt><dd>${esc(data.name)}</dd><dt>Telefone</dt><dd>${esc(data.phone)}</dd>` : ''}</dl>`;
}
function review() {
  return frame(2, 'contato', `<h1 class="form-heading" tabindex="-1">Tudo do seu jeito?</h1><p class="intro">Confira os detalhes antes de concluir.</p><section class="review-group"><div class="review-group-head"><h2>Seu projeto</h2><a href="#projeto" class="edit">Editar projeto</a></div>${detailsList(false)}</section><section class="review-group"><div class="review-group-head"><h2>Seu contato</h2><a href="#contato" class="edit">Editar contato</a></div><dl class="review-data"><dt>Nome</dt><dd>${esc(data.name)}</dd><dt>Telefone</dt><dd>${esc(data.phone)}</dd></dl></section><div class="next-step"><strong>E depois?</strong>Em um serviço real, a equipe entraria em contato pelo telefone indicado para conversar sobre o projeto.</div><div id="submit-error">${submitError ? '<div class="alert" role="alert"><strong>Não foi possível registrar a solicitação.</strong>Seus dados continuam aqui. Tente novamente.</div>' : ''}</div><div class="form-actions"><p class="hint">Demonstração. Nenhum pedido será enviado.</p><button class="primary" id="submit-request" ${submitting ? 'disabled aria-busy="true"' : ''}>${submitting ? '<span class="spinner"></span> Registrando…' : `${submitError ? 'Tentar novamente' : 'Concluir solicitação'} ${icon('arrow')}`}</button></div>`);
}
function success() {
  return `<section class="success"><div class="success-mark">${icon('check')}</div><h1 tabindex="-1">Sua ideia já tem<br>um começo.</h1><p class="intro">Solicitação registrada no protótipo.</p><div class="success-summary">${detailsList()}</div><div class="next-step"><strong>Próximo passo</strong>Em um serviço real, a equipe entraria em contato pelo telefone ${esc(data.phone)} para conversar sobre seu projeto. Esta é uma demonstração; nenhum pedido foi enviado.</div><button class="secondary" id="restart">Começar outro projeto ${icon('plus')}</button></section>`;
}
function focusHeading() { requestAnimationFrame(() => { const heading = main.querySelector('h1'); heading?.setAttribute('tabindex', '-1'); heading?.focus({ preventScroll: true }); window.scrollTo(0, 0); }); }
function render() {
  let route = location.hash.slice(1) || 'inicio';
  if (submitting) { if (route !== 'revisao') { location.hash = 'revisao'; return; } }
  if (route === 'concluido' && !submitted) { navigate('inicio'); return; }
  if (['contato','revisao'].includes(route) && Object.keys(validateProject(data)).length) { navigate('projeto'); return; }
  if (route === 'revisao' && Object.keys(validateContact(data)).length) { navigate('contato'); return; }
  const screens = { inicio: home, projeto: project, contato: contact, revisao: review, concluido: success };
  if (!screens[route]) { navigate('inicio'); return; }
  main.innerHTML = screens[route]();
  document.title = `${({inicio:'Móveis sob medida',projeto:'Seu projeto',contato:'Seu contato',revisao:'Revise seu projeto',concluido:'Solicitação registrada'})[route]} — Oficina Clara`;
  bind(route); focusHeading();
}
function bind(route) {
  if (route === 'inicio') document.querySelector('#how-button').addEventListener('click', event => { const section = document.querySelector('#how'); section.hidden = !section.hidden; event.currentTarget.setAttribute('aria-expanded', String(!section.hidden)); if (!section.hidden) section.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); });
  if (route === 'projeto') {
    document.querySelectorAll('[name="environment"]').forEach(el => el.addEventListener('change', () => { data.environment = el.value; delete projectErrors.environment; document.querySelector('#environment-error').textContent = ''; document.querySelectorAll('[name="environment"]').forEach(radio => radio.removeAttribute('aria-invalid')); }));
    document.querySelector('#description').addEventListener('input', event => { data.description = event.target.value; if (data.description.trim()) clearError('description', projectErrors); });
    document.querySelector('#project-form').addEventListener('submit', event => { event.preventDefault(); projectErrors = validateProject(data); if (Object.keys(projectErrors).length) { render(); announce('Confira o ambiente e a descrição do projeto.'); requestAnimationFrame(() => main.querySelector('[aria-invalid="true"]')?.focus()); } else if (photoState === 'loading') { announce('Aguarde a preparação da imagem antes de continuar.'); } else navigate('contato'); });
    bindPhoto();
  }
  if (route === 'contato') {
    for (const key of ['name', 'phone']) document.querySelector(`#${key}`).addEventListener('input', event => { data[key] = event.target.value; if (data[key].trim()) clearError(key, contactErrors); });
    document.querySelector('#contact-form').addEventListener('submit', event => { event.preventDefault(); contactErrors = validateContact(data); if (Object.keys(contactErrors).length) { render(); announce('Preencha seu nome e um telefone para contato.'); requestAnimationFrame(() => main.querySelector('[aria-invalid="true"]')?.focus()); } else navigate('revisao'); });
  }
  if (route === 'revisao') document.querySelector('#submit-request').addEventListener('click', submit);
  if (route === 'concluido') document.querySelector('#restart').addEventListener('click', () => { Object.keys(data).forEach(key => data[key] = ''); clearPhoto(); projectErrors = {}; contactErrors = {}; submitted = false; submitError = false; navigate('projeto'); });
}
function clearError(key, errors) { delete errors[key]; document.querySelector(`#${key}-error`).textContent = ''; const control = document.querySelector(`#${key}`); control.removeAttribute('aria-invalid'); control.removeAttribute('aria-describedby'); }
function refreshPhoto(focus) { const area = document.querySelector('#photo-area'); if (!area) return; area.innerHTML = photoArea(); bindPhoto(); if (focus) requestAnimationFrame(() => document.querySelector(focus)?.focus()); }
function clearPhoto() { uploadAttempt++; if (photoURL) URL.revokeObjectURL(photoURL); photo = null; photoURL = ''; photoState = 'empty'; fileError = ''; }
function bindPhoto() {
  document.querySelector('#photo')?.addEventListener('change', event => {
    const selected = event.target.files[0]; if (!selected) return;
    clearPhoto();
    if (!acceptsImage(selected)) { fileError = 'Escolha uma imagem JPEG ou PNG. Seu projeto continua preenchido.'; refreshPhoto('#photo'); announce(fileError); return; }
    photo = selected; preparePhoto();
  });
  document.querySelector('#retry-upload')?.addEventListener('click', preparePhoto);
  for (const id of ['remove-photo', 'skip-upload']) document.querySelector(`#${id}`)?.addEventListener('click', () => { clearPhoto(); refreshPhoto('#photo'); announce('Referência removida. Você pode continuar sem foto.'); });
}
function preparePhoto() {
  const attempt = ++uploadAttempt; photoState = 'loading'; refreshPhoto(); announce('Preparando referência.');
  setTimeout(() => {
    if (attempt !== uploadAttempt) return;
    if (uploadFailOnce) { uploadFailOnce = false; photoState = 'failed'; announce('Falha ao adicionar imagem. Tente novamente ou continue sem foto.'); refreshPhoto('#retry-upload'); }
    else { photoURL = URL.createObjectURL(photo); photoState = 'ready'; announce('Referência adicionada.'); refreshPhoto('#remove-photo'); }
  }, 650);
}
function submit() {
  if (submitting || submitted) return;
  submitting = true; submitError = false;
  const button = document.querySelector('#submit-request'); button.disabled = true; button.setAttribute('aria-busy', 'true'); button.innerHTML = '<span class="spinner"></span> Registrando…';
  document.querySelector('#submit-error').innerHTML = ''; announce('Registrando a solicitação no protótipo.');
  setTimeout(() => {
    submitting = false;
    if (submitFailOnce) { submitFailOnce = false; submitError = true; render(); announce('Não foi possível registrar a solicitação. Seus dados foram mantidos.'); requestAnimationFrame(() => document.querySelector('#submit-request')?.focus()); }
    else { submitted = true; navigate('concluido'); announce('Solicitação registrada no protótipo. Nenhum pedido foi enviado.'); }
  }, 1000);
}
window.addEventListener('hashchange', render);
render();
