// Funzionamento del sito. Per modificare i contenuti usa i file nella cartella dati.
"use strict";

const $ = selector => document.querySelector(selector);
const TIPO = { radio: "Radio", cinema: "Cinema", palco: "Palcoscenico" };

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
const esc = escapeHTML;

function safePath(value) {
  const path = String(value || "").trim();
  // Consente percorsi relativi e URL web, ma non URL eseguibili.
  return path && !/^(?:javascript|data|vbscript):/i.test(path) ? esc(path) : "";
}

function image(path, label, extra = "") {
  const src = safePath(path);
  return src
    ? `<div class="ph media-slot has-image ${extra}"><img class="foto" src="${src}" alt="${esc(label)}" loading="lazy"></div>`
    : `<div class="ph media-slot ${extra}">${esc(label)}</div>`;
}

function video(path, label) {
  const src = safePath(path);
  return src
    ? `<video controls preload="metadata" playsinline src="${src}" aria-label="${esc(label)}">Video non supportato.</video>`
    : `<div class="ph vid">${esc(label)}</div>`;
}

function byYear(list) {
  return [...list].sort((a, b) => Number(b.year) - Number(a.year));
}

function card(work) {
  return `
    <button class="card" type="button" data-id="${esc(work.id)}">
      <div class="imgw">${image(work.image, "Locandina / foto — " + work.title)}</div>
      <h3>${esc(work.title)}</h3>
      <div class="meta"><span class="tag">${esc(work.role)}</span>${esc(work.year)} · ${esc(TIPO[work.cat])}</div>
    </button>`;
}

function row(work) {
  return `
    <button class="rowitem" type="button" data-id="${esc(work.id)}">
      <span class="y">${esc(work.year)}</span>
      <span><b>${esc(work.title)}</b><br><span class="meta">${esc([work.by, work.prod].filter(Boolean).join(" · "))}</span></span>
      <span class="tg"><span class="tag">${esc(work.role)}</span></span>
    </button>`;
}

function render(selector, entries, template) {
  const target = $(selector);
  if (target) target.innerHTML = entries.map(template).join("") || "<p>Nessun progetto in questa categoria.</p>";
}

// Profilo, contatti e media comuni.
document.querySelectorAll("[data-profilo]").forEach(node => {
  node.textContent = PROFILO[node.dataset.profilo] || node.textContent;
});
document.querySelectorAll("[data-foto]").forEach(node => {
  const path = safePath(PROFILO.foto[node.dataset.foto]);
  if (!path) return;
  const label = node.textContent.trim();
  node.classList.add("has-image");
  node.innerHTML = `<img class="foto" src="${path}" alt="${esc(label)}">`;
});
document.querySelectorAll("[data-video]").forEach(node => {
  const path = PROFILO.video[node.dataset.video];
  if (path) node.outerHTML = video(path, node.textContent.trim());
});

$("#anno").textContent = new Date().getFullYear();
const contacts = [];
if (PROFILO.email) contacts.push(`<a href="mailto:${esc(PROFILO.email)}">${esc(PROFILO.email)}</a>`);
if (PROFILO.agenzia) contacts.push(esc(PROFILO.agenzia));
$("#contatti").innerHTML = contacts.join(" · ") || "[Email e contatto professionale da inserire]";
$("#social").innerHTML = Object.entries(PROFILO.social)
  .filter(([, url]) => safePath(url))
  .map(([name, url]) => `<a href="${safePath(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`)
  .join("");

// Menu accessibile.
const menu = $("#menu");
const burger = $("#bg");
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Chiudi menu" : "Apri menu");
  menu.inert = !open;
}
burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
menu.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});

// Home e pagina Regia.
render("#in-evidenza", LAVORI.filter(work => work.featured), card);
render("#lista-regia", byYear(LAVORI.filter(work => work.directed)), card);
render("#ultime-novita", NOVITA.slice(0, 3), project => `
  <div class="rowitem" style="cursor: default; grid-template-columns: 1fr auto">
    <span><b>${esc(project.title)}</b><br>${esc(project.type)}</span>
    <span>${esc(project.status)}</span>
  </div>`);

// Portfolio: filtri.
function activate(buttons, active) {
  buttons.forEach(button => {
    const selected = button === active;
    button.classList.toggle("on", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}
const filters = document.querySelectorAll("[data-filter]");
function filterPortfolio(filter) {
  render("#lista-portfolio", byYear(LAVORI.filter(work =>
    work.portfolio && (filter === "all" || work.cat === filter || work.by === filter)
  )), card);
}
filters.forEach(button => {
  button.addEventListener("click", () => {
    activate(filters, button);
    filterPortfolio(button.dataset.filter);
  });
});
if (filters.length) {
  activate(filters, filters[0]);
  filterPortfolio("all");
}

// Archivio: categorie e ordinamento.
if ($("#categorie")) {
  const requested = new URLSearchParams(location.search).get("cat");
  let category = Object.hasOwn(TIPO, requested) ? requested : "radio";
  let sort = "desc";
  function archive() {
    $("#categorie").innerHTML = Object.entries(TIPO).map(([key, name], i) => `
      <button class="area ${key === category ? "active" : ""}" type="button"
        style="min-height: 30vh" data-n="0${i + 1}" data-cat="${key}" aria-pressed="${key === category}">
        <h3>${name}</h3><span>${LAVORI.filter(work => work.cat === key).length} lavori</span>
      </button>`).join("");
    $("#categoria-attiva").textContent = TIPO[category];
    const list = byYear(LAVORI.filter(work => work.cat === category));
    render("#lista-lavori", sort === "asc" ? list.reverse() : list, row);
  }
  $("#categorie").addEventListener("click", event => {
    const selected = event.target.closest("[data-cat]");
    if (selected) {
      category = selected.dataset.cat;
      archive();
      $("#categorie").querySelector(`[data-cat="${category}"]`).focus();
    }
  });
  const sorts = document.querySelectorAll("[data-sort]");
  sorts.forEach(button => button.addEventListener("click", () => {
    sort = button.dataset.sort;
    activate(sorts, button);
    archive();
  }));
  activate(sorts, sorts[0]);
  archive();
}

// Curriculum: attiva il pulsante solo quando il percorso è configurato.
if ($("#pdf") && safePath(PROFILO.curriculumPDF)) {
  $("#pdf").href = PROFILO.curriculumPDF;
  $("#pdf").hidden = false;
  $("#pdfn").hidden = true;
}

// Novità: raggruppa automaticamente per stato.
if ($("#lista-novita")) {
  const statuses = [...new Set(NOVITA.map(project => project.status))];
  $("#lista-novita").innerHTML = statuses.map((status, i) => `
    <section class="${i % 2 ? "soft" : ""}" style="padding-top: 40px; padding-bottom: 40px">
      <h2 class="h2 section-title" style="color: var(--g)">${esc(status)}</h2>
      ${NOVITA.filter(project => project.status === status).map(project => `
        <div class="split rev" style="margin-bottom: 30px">
          ${image(project.image, "Locandina / teaser")}
          <div>
            <span class="tag">${esc(project.type)}</span>
            ${project.date ? `<span class="tag o">${esc(project.date)}</span>` : ""}
            <h3 style="font-size: 2.2rem; margin: 12px 0">${esc(project.title)}</h3>
            <p>${esc(project.desc)}</p>
          </div>
        </div>`).join("")}
    </section>`).join("") || "<section>Nessun nuovo progetto pubblicato.</section>";
}

// Schede di dettaglio: riproduzione con i controlli reali del browser.
const modal = $("#modal");
let lastFocus;
function openDetail(id) {
  const work = LAVORI.find(item => String(item.id) === String(id));
  if (!work) return;
  lastFocus = document.activeElement;
  const fields = [
    ["Tipologia", work.by], ["Ruolo", work.role], ["Anno", work.year],
    ["Regia", work.director], ["Produzione", work.prod], ["Genere", work.genre], ["Teatro", work.venue]
  ].filter(([, value]) => value);
  const audio = safePath(work.audio);
  const link = safePath(work.link);
  $("#mb").innerHTML = `
    <button class="x" type="button" aria-label="Chiudi scheda">×</button>
    <div class="eyebrow">${esc(TIPO[work.cat])}</div>
    <h2 class="h2">${esc(work.title)}</h2>
    <dl>${fields.map(([name, value]) => `<dt>${esc(name)}</dt><dd>${esc(value)}</dd>`).join("")}</dl>
    <p>${esc(work.desc)}</p>
    ${work.cat === "radio"
      ? (audio ? `<audio controls preload="metadata" src="${audio}"></audio>` : "<p class='meta'>Audio non ancora disponibile.</p>")
      : video(work.video, "Trailer / video non ancora disponibile")}
    ${link ? `<p><a class="btn" href="${link}" target="_blank" rel="noopener noreferrer">Link al progetto</a></p>` : ""}
    <div class="grid" style="margin-top: 14px">
      ${(work.photos?.length ? work.photos : ["", ""]).map((path, i) => image(path, "Foto di scena " + (i + 1))).join("")}
    </div>`;
  modal.classList.add("on");
  document.body.style.overflow = "hidden";
  document.querySelectorAll("header, main, footer").forEach(node => node.inert = true);
  $("#mb .x").focus();
  $("#mb .x").addEventListener("click", closeDetail);
}

function closeDetail() {
  if (!modal.classList.contains("on")) return;
  modal.classList.remove("on");
  $("#mb").innerHTML = ""; // Arresta audio e video quando si chiude.
  document.body.style.overflow = "";
  document.querySelectorAll("header, main, footer").forEach(node => node.inert = false);
  lastFocus?.focus();
}

document.addEventListener("click", event => {
  const trigger = event.target.closest("[data-id]");
  if (trigger) openDetail(trigger.dataset.id);
});
modal.addEventListener("click", event => {
  if (event.target === modal) closeDetail();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (modal.classList.contains("on")) closeDetail();
    else if (document.body.classList.contains("menu-open")) {
      setMenu(false);
      burger.focus();
    }
  }
  if (event.key === "Tab" && modal.classList.contains("on")) {
    const focusable = [...$("#mb").querySelectorAll("button, a[href], audio[controls], video[controls]")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
