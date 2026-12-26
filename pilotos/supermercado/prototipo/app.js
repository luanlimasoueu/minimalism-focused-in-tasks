import {
  products,
  quantity,
  setQuantity,
  totalCents,
  itemCount,
  matchingProducts,
} from "./state.js";
import { createInspector } from "../../../lib/inspector.js";
import {
  escapeHTML as esc,
  validateContact,
  focusHeading,
} from "../../../lib/ui.js";
const inspector = await createInspector("supermercado");
const main = document.querySelector("#main"),
  live = document.querySelector("#announcements");
let cart = {},
  query = "",
  contact = { name: "", phone: "", slot: "" },
  errors = {},
  busy = false,
  submitted = false,
  failed = false;
let failOnce = new URLSearchParams(location.search).get("falhaEnvio") === "1";
const money = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value / 100,
  );
const trace = (id) => `data-element-id="ELM-SUP-${id}"`;
const say = (text) => (live.textContent = text);
function go(route) {
  if (location.hash === `#${route}`) render();
  else location.hash = route;
}
function art(kind) {
  const images = {
    grain:
      '<path d="M30 18h40l8 67H22z" fill="#e2c796"/><path d="M30 18h40M27 44h46" stroke="#8a7046" stroke-width="3"/><path d="M48 54v22m0-14-7-7m7 14 8-8" fill="none" stroke="#6d8052" stroke-width="3"/>',
    bean: '<path d="M30 18h40l8 67H22z" fill="#b78972"/><rect x="28" y="41" width="44" height="26" rx="3" fill="#faf1db"/><ellipse cx="43" cy="54" rx="5" ry="8" fill="#84654d"/><ellipse cx="58" cy="54" rx="5" ry="8" fill="#84654d"/>',
    banana:
      '<path d="M26 23c-7 43 27 65 56 39-36 7-45-13-46-40z" fill="#e3c45c"/><path d="M35 21c2 32 18 46 43 40" fill="none" stroke="#a98e31" stroke-width="2"/>',
    tomato:
      '<ellipse cx="50" cy="57" rx="29" ry="26" fill="#c97659"/><path d="m50 35-13-9 10 2 4-13 4 13 13-2-13 9" fill="#658054"/>',
    milk: '<path d="m31 28 8-15h25l8 15v58H31z" fill="#f9f4e7"/><path d="m31 28 8-15v15h33" stroke="#8d9da9" fill="none" stroke-width="2"/><path d="M31 48h41v20H31z" fill="#91aec9"/>',
    yogurt:
      '<path d="M26 32h48l-8 48H34z" fill="#e6ddcb"/><ellipse cx="50" cy="32" rx="26" ry="7" fill="#91a68e"/><path d="M33 48h34v18H33z" fill="#f7f6ed"/>',
  };
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${images[kind]}</svg>`;
}
function tiles() {
  const filtered = matchingProducts(query);
  return filtered.length
    ? filtered
        .map(
          (p) =>
            `<article class="product"><div class="product-art">${art(p.art)}</div><div class="product-copy"><h2>${esc(p.name)}</h2><p class="unit">${esc(p.unit)}</p><span class="price">${money(p.priceCents)}</span><button class="primary" data-add="${p.id}" ${quantity(cart, p.id) >= p.stock ? "disabled" : ""} aria-label="Adicionar ${esc(p.name)}">${p.stock === 0 ? "Indisponível" : quantity(cart, p.id) >= p.stock ? "Limite atingido" : "Adicionar"}</button><p class="stock-note">${p.stock === 0 ? "Sem estoque no exercício" : quantity(cart, p.id) ? `${quantity(cart, p.id)} no carrinho` : "Disponível para retirada"}</p></div></article>`,
        )
        .join("")
    : '<div class="empty"><h2>Nenhum produto encontrado.</h2><p>Tente outro nome. Sua lista continua no carrinho.</p></div>';
}
function catalog() {
  return `<section class="market"><div class="market-top"><div><p class="eyebrow">O essencial para sua casa</p><h1>Sua lista começa aqui.</h1><p class="intro">Escolha seus itens e um horário para retirar.</p></div><a class="primary" href="#carrinho" ${trace("BASKET-LINK")}>Ver carrinho <span id="cart-count">(${itemCount(cart)})</span></a></div><div class="field market-search" ${trace("SEARCH")}><label for="search">Buscar produtos</label><input type="text" id="search" value="${esc(query)}" placeholder="Ex.: arroz, tomate…" autocomplete="off"></div><div class="product-grid" id="products" ${trace("PRODUCTS")}>${tiles()}</div></section>`;
}
function items(editable) {
  return `<ul class="basket-list">${products
    .filter((p) => quantity(cart, p.id))
    .map(
      (p) =>
        `<li class="basket-item"><div class="item-info"><h2>${esc(p.name)}</h2><p class="hint">${esc(p.unit)} · ${money(p.priceCents)} cada${editable ? "" : ` · Quantidade: ${quantity(cart, p.id)}`}</p></div>${editable ? `<div class="quantity"><button data-quantity="${p.id}" data-delta="-1" aria-label="Diminuir ${esc(p.name)}">−</button><output aria-label="Quantidade de ${esc(p.name)}">${quantity(cart, p.id)}</output><button data-quantity="${p.id}" data-delta="1" aria-label="Aumentar ${esc(p.name)}" ${quantity(cart, p.id) >= p.stock ? "disabled" : ""}>+</button></div>` : ""}<strong class="line-total">${money(p.priceCents * quantity(cart, p.id))}</strong></li>`,
    )
    .join("")}</ul>`;
}
function total(traced = true) {
  return `<div class="total-row" ${traced ? trace("TOTAL") : ""}><span>Total</span><strong>${money(totalCents(cart))}</strong></div>`;
}
function steps(current) {
  return `<nav class="market-steps" aria-label="Etapas do pedido"><ol class="steps">${["Carrinho", "Retirada", "Revisão"].map((label, i) => `<li class="${i === current ? "current" : i < current ? "done" : ""}" ${i === current ? 'aria-current="step"' : ""}><span class="step-num">${i + 1}</span>${label}</li>`).join("")}</ol></nav>`;
}
function basket() {
  return `<section class="market market-flow"><a class="back" href="#catalogo">← Voltar aos produtos</a>${steps(0)}<h1>Seu carrinho.</h1>${itemCount(cart) ? `<div ${trace("BASKET")}>${items(true)}</div>${total()}<div class="form-actions"><p class="hint">Preços ilustrativos. Nenhuma cobrança será feita.</p><a class="primary" href="#contato" ${trace("CHECKOUT")}>Escolher retirada</a></div>` : `<div class="empty" ${trace("BASKET")}><h2>A lista está vazia.</h2><p>Escolha o que falta em casa para começar.</p><a class="primary" href="#catalogo">Escolher produtos</a></div>`}</section>`;
}
function field(key, label) {
  return `<div class="field"><label for="${key}">${label}</label><input id="${key}" name="${key}" type="${key === "phone" ? "tel" : "text"}" autocomplete="${key === "phone" ? "tel" : "name"}" value="${esc(contact[key])}" required ${errors[key] ? `aria-invalid="true" aria-describedby="${key}-error"` : ""} ${trace(key.toUpperCase())}><p id="${key}-error" class="error-text">${errors[key] || ""}</p></div>`;
}
function contactView() {
  return `<section class="market market-flow"><a class="back" href="#carrinho">← Voltar ao carrinho</a>${steps(1)}<h1>Quando você retira?</h1><p class="intro">Use dados fictícios para experimentar o pedido.</p><form id="contact-form" novalidate>${field("name", "Seu nome")}${field("phone", "Telefone com DDD")}<fieldset class="field" id="slot" aria-describedby="slot-error" ${trace("SLOT")}><legend>Horário de retirada</legend><div class="pickup-options">${inspector.contract.fields.pickupSlots.map((slot) => `<label><input type="radio" name="slot" value="${esc(slot)}" ${contact.slot === slot ? "checked" : ""} required ${errors.slot ? 'aria-invalid="true"' : ""}><span>${esc(slot)}</span></label>`).join("")}</div><p class="error-text" id="slot-error">${errors.slot || ""}</p></fieldset><div class="form-actions"><p class="hint">Sem pagamento, endereço ou envio real.</p><button type="submit" class="primary" ${trace("CONTACT-NEXT")}>Revisar pedido</button></div></form></section>`;
}
function review() {
  return `<section class="market market-flow"><a class="back" href="#contato">← Voltar à retirada</a>${steps(2)}<h1>Confira sua lista.</h1><div ${trace("REVIEW")}><div class="review-group-head"><h2>Produtos</h2><a class="edit" href="#carrinho">Editar carrinho</a></div>${items(false)}${total(false)}<div class="review-group-head"><h2>Retirada e contato</h2><a class="edit" href="#contato">Editar retirada</a></div><dl class="review-data"><dt>Nome</dt><dd>${esc(contact.name)}</dd><dt>Telefone</dt><dd>${esc(contact.phone)}</dd><dt>Horário</dt><dd>${esc(contact.slot)}</dd></dl></div><div id="submit-error">${failed ? '<div class="alert" role="alert"><strong>Não foi possível registrar o pedido.</strong>Seu carrinho e seus dados foram mantidos. Tente novamente.</div>' : ""}</div><div class="form-actions"><p class="hint">Pedido de demonstração. Nenhum item será reservado.</p>${submitted ? '<a href="#concluido" class="primary">Ver confirmação</a>' : `<button id="submit-request" class="primary" ${trace("SUBMIT")} ${busy ? 'disabled aria-busy="true"' : ""}>${busy ? "Registrando…" : failed ? "Tentar novamente" : "Concluir pedido"}</button>`}</div></section>`;
}
function success() {
  return `<section class="market market-flow"><h1>Lista registrada.</h1><p class="intro">Pedido registrado no protótipo. Nenhuma compra foi realizada.</p><div ${trace("CONFIRMATION")}>${items(false)}${total(false)}<div class="next-step"><strong>Retirada simulada · ${esc(contact.slot)}</strong>Em um serviço real, o mercado confirmaria a disponibilidade pelo telefone ${esc(contact.phone)}. Não compareça a uma loja por causa desta demonstração.</div></div><button class="secondary" id="restart" ${trace("RESTART")} style="margin-top:25px">Começar nova lista</button></section>`;
}
function checkContact() {
  const next = validateContact(contact);
  if (!inspector.contract.fields.pickupSlots.includes(contact.slot))
    next.slot = "Escolha um horário de retirada.";
  return next;
}
function render() {
  let route = location.hash.slice(1) || "catalogo";
  if (busy && route !== "revisao") {
    go("revisao");
    return;
  }
  if (["contato", "revisao"].includes(route) && !itemCount(cart)) {
    go("carrinho");
    return;
  }
  if (route === "revisao" && Object.keys(checkContact()).length) {
    go("contato");
    return;
  }
  if (route === "concluido" && !submitted) {
    go("catalogo");
    return;
  }
  const views = {
    catalogo: catalog,
    carrinho: basket,
    contato: contactView,
    revisao: review,
    concluido: success,
  };
  if (!views[route]) {
    go("catalogo");
    return;
  }
  main.innerHTML = views[route]();
  main.dataset.screenId = inspector.contract.screens.find(
    (s) => s.route === route,
  ).id;
  document.title = `${inspector.contract.screens.find((s) => s.route === route).label} — Mercado do Bairro`;
  bind(route);
  focusHeading(main);
}
function bindProducts() {
  main.querySelectorAll("[data-add]").forEach(
    (button) =>
      (button.onclick = () => {
        const p = products.find((p) => p.id === button.dataset.add);
        cart = setQuantity(cart, p.id, quantity(cart, p.id) + 1);
        submitted = false;
        say(`${p.name}: ${quantity(cart, p.id)} no carrinho.`);
        document.querySelector("#products").innerHTML = tiles();
        document.querySelector("#cart-count").textContent =
          `(${itemCount(cart)})`;
        bindProducts();
        main.querySelector(`[data-add="${p.id}"]`)?.focus();
      }),
  );
}
function bind(route) {
  if (route === "catalogo") {
    bindProducts();
    main.querySelector("#search").oninput = (event) => {
      query = event.target.value;
      document.querySelector("#products").innerHTML = tiles();
      bindProducts();
      say(`${matchingProducts(query).length} produtos encontrados.`);
    };
  }
  if (route === "carrinho")
    main.querySelectorAll("[data-quantity]").forEach(
      (button) =>
        (button.onclick = () => {
          const id = button.dataset.quantity;
          cart = setQuantity(
            cart,
            id,
            quantity(cart, id) + Number(button.dataset.delta),
          );
          submitted = false;
          render();
          requestAnimationFrame(() => {
            const control = main.querySelector(
              `[data-quantity="${id}"][data-delta="${button.dataset.delta}"]`,
            );
            if (control && !control.disabled) control.focus();
            else
              main
                .querySelector(".quantity button:not([disabled]),.empty a")
                ?.focus();
          });
          say(`Carrinho atualizado. Total: ${money(totalCents(cart))}.`);
        }),
    );
  if (route === "contato") {
    for (const key of ["name", "phone", "slot"])
      main
        .querySelector(`#${key}`)
        .addEventListener(key === "slot" ? "change" : "input", (event) => {
          contact[key] = event.target.value;
          submitted = false;
          if (!checkContact()[key]) {
            delete errors[key];
            event.target.removeAttribute("aria-invalid");
            event.target.removeAttribute("aria-describedby");
            main.querySelector(`#${key}-error`).textContent = "";
          }
        });
    main.querySelector("form").onsubmit = (event) => {
      event.preventDefault();
      errors = checkContact();
      if (Object.keys(errors).length) {
        render();
        requestAnimationFrame(() =>
          main.querySelector("[aria-invalid=true]")?.focus(),
        );
        say("Confira nome, telefone e horário.");
      } else go("revisao");
    };
  }
  if (route === "revisao")
    main.querySelector("#submit-request")?.addEventListener("click", () => {
      if (busy || submitted) return;
      busy = true;
      failed = false;
      render();
      say("Registrando pedido no protótipo.");
      setTimeout(() => {
        busy = false;
        if (failOnce) {
          failOnce = false;
          failed = true;
          render();
          requestAnimationFrame(() =>
            main.querySelector("#submit-request")?.focus(),
          );
        } else {
          submitted = true;
          go("concluido");
          say("Pedido registrado no protótipo.");
        }
      }, 700);
    });
  if (route === "concluido")
    main.querySelector("#restart").onclick = () => {
      cart = {};
      contact = { name: "", phone: "", slot: "" };
      query = "";
      errors = {};
      submitted = false;
      failed = false;
      go("catalogo");
    };
}
window.addEventListener("hashchange", render);
render();
