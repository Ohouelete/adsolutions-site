/* AD SOLUTIONS · Studio. Le cœur : une seule boucle qui lit la position de défilement
   et donne à chaque bloc sa progression --p (0 à 1). Le CSS fait le reste. */
"use strict";

const CONFIG = {
  whatsapp: "",                 // numéro international sans + ni espaces, ex. "22900000000". Vide : envoi par e-mail.
  email: "contact@adsolutions.bj",
  accent: "#4B45D6",            // couleur d'accent du site (une des 12 de la palette)
  style: "studio",              // "studio" ou "ktui"
  accentPicker: false,           // réglage provisoire pour essayer les couleurs : mettre false avant la mise en ligne
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
/* ---------- Icônes parlantes (remplacent les numéros 01, 02…) ---------- */
const ICONS = {
  browser: "M3 5h18v14H3z M3 9h18 M6 7h.01 M8.5 7h.01 M11 7h.01",
  bag: "M5 8h14l-1.2 12H6.2z M9 8V6.5a3 3 0 0 1 6 0V8",
  dash: "M3 4h18v16H3z M9 4v16 M12 9h6 M12 13h6 M12 17h3",
  phone: "M7 2.5h10v19H7z M11 18.5h2",
  pen: "M4 20l4.5-1L19 8.5 15.5 5 5 15.5z M13.5 7l3.5 3.5",
  card: "M3 6h18v12H3z M3 10h18 M7 15h4",
  wallet: "M4 7.5h15.5v12H4z M4 7.5L15 4v3.5 M16 13.5h.01",
  rocket: "M12 3c3.6 2 5.5 5.6 4.7 10.5L15 17H9l-1.7-3.5C6.5 8.6 8.4 5 12 3z M12 9.5a1.5 1.5 0 1 0 0 .01 M9.5 17L8 21 M14.5 17L16 21",
  shield: "M12 3l8 3v6c0 4.8-3.6 7.9-8 9-4.4-1.1-8-4.2-8-9V6z M8.5 12l2.5 2.5 4.5-5",
  chat: "M4 5h16v11H10l-6 4z M8 9.5h8 M8 12.5h5",
  doc: "M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 14l2 2 4-4",
  layers: "M12 3l9 5-9 5-9-5z M3 12.5l9 5 9-5 M3 16.5l9 5 9-5",
  tag: "M3 11.5V4h7.5L21 14.5 13.5 22z M7.5 8h.01",
  route: "M6 19a2 2 0 1 0 0-.01 M18 5a2 2 0 1 0 0-.01 M8 19h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16",
  buoy: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M5.6 5.6l3.6 3.6 M14.8 14.8l3.6 3.6 M18.4 5.6l-3.6 3.6 M9.2 14.8l-3.6 3.6",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9",
  help: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6 M12 17h.01",
  plus: "M12 5v14 M5 12h14",
  food: "M7 3v7a2 2 0 0 0 4 0V3 M9 3v18 M17 3c-2.2 1.6-3 4.4-3 7h3v11",
  heart: "M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z M7.5 12.5h2.5l1-2 2 4 1-2h2.5",
  case: "M3 8h18v12H3z M9 8V5h6v3 M3 13.5h18 M12 12.5v2",
  cap: "M2 9.5L12 5l10 4.5L12 14z M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5 M22 9.5v5",
  lock: "M5.5 11h13v9.5h-13z M8.5 11V8a3.5 3.5 0 0 1 7 0v3 M12 15v2",
  search: "M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z M15.3 15.3L20 20",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6z",
  grow: "M4 18l6-6 4 4 6-7 M15 9h5v5",
};
const ico = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[n] || ICONS.plus}"/></svg>`;
const SVC_IC = ["browser", "bag", "dash", "phone", "pen", "rocket", "shield"];
const STEP_IC = ["chat", "doc", "pen", "rocket"];
const root = document.documentElement;
if (RM) root.classList.add("rm");
$$("[data-year]").forEach((e) => (e.textContent = new Date().getFullYear()));

const send = (text) => {
  if (CONFIG.whatsapp) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  else location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Demande de devis")}&body=${encodeURIComponent(text)}`;
};
if (CONFIG.whatsapp) {
  $$("[data-wa]").forEach((a) => { a.href = `https://wa.me/${CONFIG.whatsapp}`; a.target = "_blank"; a.rel = "noopener"; a.textContent = "ÉCRIRE SUR WHATSAPP"; });
  const row = $("[data-wa-row]"); if (row) { row.hidden = false; const l = $("[data-wa-link]"); l.href = `https://wa.me/${CONFIG.whatsapp}`; l.target = "_blank"; l.rel = "noopener"; }
}
const toast = (t) => { const e = $(".toast"); e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2600); };

/* ---------- Contenus construits ---------- */
const HI = new Set(["Google,", "confiance.", "projet.", "ressemble,", "démarque."]);
// découpe en mots en gardant les balises internes (ex. <span class="dim">)
$$("[data-split]").forEach((el) => {
  let i = 0;
  const label = el.textContent.replace(/\s+/g, " ").trim();
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(" "); return; }
        const w = document.createElement("span"); w.className = "w" + (HI.has(part) ? " hi" : ""); w.style.setProperty("--i", i++); w.setAttribute("aria-hidden", "true");
        const s = document.createElement("span"); s.textContent = part; w.append(s); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
  el.setAttribute("aria-label", label);
  el.style.setProperty("--n", i);
});
// titre du héros : lettre par lettre, chaque mot dans sa fenêtre
$$("[data-hsplit]").forEach((el) => {
  let i = 0;
  el.setAttribute("aria-label", el.textContent);
  el.innerHTML = el.textContent.split(" ").map((w) => `<span class="hw" aria-hidden="true">${[...w].map((c) => `<span class="hc" style="--i:${i++}">${c}</span>`).join("")}</span>`).join(" ");
});
$$("[data-letters]").forEach((el) => { el.innerHTML = [...el.textContent].map((c, i) => `<span style="--i:${i}">${c === " " ? "&nbsp;" : c}</span>`).join(""); });
$$("[data-bars]").forEach((b) => { b.innerHTML = Array.from({ length: 36 }, (_, j) => `<i style="--j:${j};--h:${40 + ((j * 37 + 11) % 60)}%"></i>`).join(""); });

const SERVICES = [
  ["Sites vitrines", "Un design qui inspire confiance et un référencement Google soigné.", "site"],
  ["E-commerce", "Catalogue, panier, Mobile Money ou carte, suivi des commandes.", "shop"],
  ["Applications web", "Espaces clients, réservations, paiements en ligne par Mobile Money ou carte.", "web"],
  ["Applications mobiles", "Android et iPhone, publiées sur les stores, paiement intégré si besoin.", "app"],
  ["Design", "Un rendu soigné, à vos couleurs, qui vous ressemble.", "site"],
  ["Mise en ligne", "Votre site hébergé à l'adresse de votre choix, avec vos e-mails pro.", "site"],
  ["Maintenance et évolution", "Premières modifications offertes, puis mises à jour et nouveautés quand votre activité grandit.", "site"],
];
const COLS = ["var(--acc)", "var(--acc-l)"];
if ($("[data-svcs]")) $("[data-svcs]").innerHTML = SERVICES.map(([t, d, ty], i) => `<button class="row" type="button" data-view data-cursor="DEVIS →" data-devis="${ty}" style="--c:${COLS[i % 2]}"><span class="row-n">${ico(SVC_IC[i])}</span><span class="row-t">${t}</span><span class="row-d">${d}</span><span class="row-go">DEVIS →</span></button>`).join("");

/* la fiche du projet s'écrit au rythme du défilement */
const SRC = "Votre entreprise\n\nMon activité : …\nMes clients : …\nCe que je veux : plus de demandes\nCe qui compte : être pris au sérieux\n\n→ une solution claire";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const hl = (s) => esc(s).replace(/^([^\n:]+ :)/gm, '<span class="c">$1</span>').replace(/^(✓[^\n]*)/gm, '<span class="k">$1</span>');
const codeEl = $("[data-code]"); let codeN = -1;
const typeCode = (l) => { if (!codeEl) return; const n = Math.round(clamp(l) * SRC.length); if (n === codeN) return; codeN = n; codeEl.innerHTML = hl(SRC.slice(0, n)) + '<span class="cur"></span>'; };
typeCode(0);

/* ---------- Défilement fluide ---------- */
let lenis = null;
if (!RM && window.Lenis) lenis = new Lenis({ lerp: 0.09, smoothWheel: true, autoRaf: false });
const goTo = (el) => { if (!el) return; lenis ? lenis.scrollTo(el, { duration: 1.4 }) : el.scrollIntoView({ behavior: RM ? "auto" : "smooth" }); };

/* ---------- Mesures (mises en cache, refaites si la page change) ---------- */
const views = [], pins = [], themes = [];
const heroKey = $(".key-float"), heroWrap = $(".key-wrap");
let VH = innerHeight, docH = 0;
function measure() {
  VH = innerHeight;
  const y = scrollY;
  // dans un bloc épinglé, la position se calcule depuis la section (le bloc collant fausserait la mesure)
  const box = (el) => { const r = el.getBoundingClientRect(), st = el.closest(".pin > .stage"); if (st && st !== el) { const s = st.getBoundingClientRect(), sec = st.parentElement.getBoundingClientRect(); return { top: sec.top + y + (r.top - s.top), h: el.offsetHeight }; } return { top: r.top + y, h: el.offsetHeight }; };
  views.length = 0; pins.length = 0; themes.length = 0;
  $$("[data-view]").forEach((el) => views.push({ el, ...box(el), p: -1 }));
  $$("[data-pin]").forEach((el) => { const st = $(".stage", el); pins.push({ el, ...box(el), sh: st.offsetHeight, p: -1 }); });
  $$("[data-bg]").forEach((el) => {
    const stg = $(".stage", el), pinned = stg && getComputedStyle(stg).position === "sticky";
    const b = box(el), sh = pinned ? +el.dataset.tshift || 0 : 0;
    if (sh) b.top += sh * (b.h - VH) + VH * 0.5;   // la couleur bascule quand le cercle a couvert l'écran
    themes.push({ el, ...b });
  });
  // la touche du héros rejoint le centre de l'écran
  if (heroWrap && heroKey && $(".hero .stage")) { const s = $(".hero .stage").getBoundingClientRect(), k = heroWrap.getBoundingClientRect();
  heroKey.style.setProperty("--kdx", (s.left + s.width / 2 - (k.left + k.width / 2)).toFixed(0) + "px");
  heroKey.style.setProperty("--kdy", (s.top + s.height * 0.42 - (k.top + k.height / 2)).toFixed(0) + "px");
  }
  if ($(".contact")) $(".contact").style.setProperty("--max", (Math.hypot(innerWidth, VH) / 140 + 1).toFixed(2));
  measureTrack();
  docH = document.documentElement.scrollHeight;
  last = -1;
}

/* ---------- Comportements particuliers des blocs épinglés ---------- */
const cards = $$(".scard");
function stackFx(p) {
  const S = p * 4.4 - 0.4;
  cards.forEach((c, i) => {
    const e = i === 0 ? 1 : clamp((S - i + 0.8) / 0.8);
    const l = clamp((S - i + 0.4) / 1.0);
    const cv = i === cards.length - 1 ? 0 : clamp(S - i - 0.2, 0, 3);
    c.style.setProperty("--e", e.toFixed(4)); c.style.setProperty("--l", l.toFixed(4)); c.style.setProperty("--c", cv.toFixed(4));
    if (i === 0) typeCode(l);
  });
}
const track = $(".track"), works = $$(".work"), wn = $("[data-wn]");
// galerie : tout est mesuré une fois (measure), plus aucune lecture de mise en page pendant le défilement
let trackDist = 0, trackTx = 0, workC = [], workBase = 0, wnCur = "";
function measureTrack() {
  if (!track) return;
  trackDist = Math.max(0, track.scrollWidth - innerWidth);
  const tr = track.getBoundingClientRect();
  workC = works.map((w) => { const r = w.getBoundingClientRect(); return r.left - tr.left + r.width / 2; });
  workBase = tr.left - trackTx;
}
function hFx(p) {
  if (!track) return;
  trackTx = -clamp((p - 0.04) / 0.92) * trackDist;
  track.style.setProperty("--tx", trackTx.toFixed(1) + "px");
  worksParallax();
}
function worksParallax() {
  if (!workC.length) return; let best = 0, bd = 1e9;
  works.forEach((w, i) => { const c = workBase + trackTx + workC[i] - innerWidth / 2; w.style.setProperty("--o", (c / innerWidth).toFixed(3)); if (i < 3 && Math.abs(c) < bd) { bd = Math.abs(c); best = i; } });
  const n = String(best + 1); if (wn && n !== wnCur) { wnCur = n; wn.textContent = n; }
}
const steps = $$(".steps li"), stL = $("[data-step-l]"), term = $(".term");
let curStep = -1;
function methodFx(p) {
  const N = steps.length, q = clamp(p * 1.15 - 0.05); const cur = Math.min(N, Math.floor(q * N + 0.0001));
  if (term) term.style.setProperty("--mp", q.toFixed(4));
  if (cur === curStep) return; curStep = cur;
  if (stL) stL.textContent = "ÉTAPE " + Math.min(cur + 1, N) + " SUR " + N;
  steps.forEach((li, i) => { const st = i < cur ? "done" : i === cur ? "now" : "wait"; li.className = st; const sEl = $("[data-st]", li); if (sEl) sEl.textContent = st === "done" ? "✓ OK" : st === "now" ? "● EN COURS" : "○ EN ATTENTE"; });
}
const counters = $$("[data-count]");

/* ---------- Couleur de fond et chapitre ---------- */
const chapEl = $("[data-chap]"), meta = $('meta[name="theme-color"]');
const accHex = () => getComputedStyle(root).getPropertyValue("--acc").trim();
let curTheme = null;
function themeFx(y) {
  const mid = y + VH * 0.5; let t = themes[0];
  for (const th of themes) if (th.top <= mid) t = th;
  if (!t || t === curTheme) return; curTheme = t;
  const kt = root.dataset.style === "ktui", onAcc = !kt && t.el.dataset.bg === "accent", ink0 = t.el.dataset.bg === "accent" ? (kt ? "light" : root.dataset.accInk || "dark") : (t.el.dataset.ink || "light");
  const bg = kt ? (ink0 === "dark" ? "#FAFAFA" : t.el.dataset.bg === "#161618" ? "#0C0C0F" : "#09090B") : onAcc ? accHex() : t.el.dataset.bg;
  root.style.setProperty("--bg", bg); root.toggleAttribute("data-onacc", onAcc); root.dataset.ink = ink0; meta.setAttribute("content", bg);
  const ch = t.el.dataset.chap;
  if (ch && chapEl.dataset.t !== ch) { chapEl.dataset.t = ch; scramble(chapEl, ch, 560); chapEl.classList.remove("swap"); void chapEl.offsetWidth; chapEl.classList.add("swap"); }
}

/* ---------- La boucle ---------- */
const topEl = $(".top"), prog = $(".progress i");
let last = -1, lastY = 0;
function update() {
  const y = scrollY;
  if (y === last) return; last = y;
  for (const v of views) {
    const p = RM ? 0.6 : clamp((y + VH - v.top) / (VH + v.h));
    if (Math.abs(p - v.p) < 0.0004) continue; v.p = p;
    v.el.style.setProperty("--p", p.toFixed(4));
    if (v.el.classList.contains("stat")) countFx(v.el, p);
  }
  for (const pn of pins) {
    let p = clamp((y - pn.top) / Math.max(1, pn.h - pn.sh));
    if (RM) p = pn.el.classList.contains("hero") ? 0 : 1;
    if (Math.abs(p - pn.p) < 0.0002) continue; pn.p = p;
    pn.el.style.setProperty("--p", p.toFixed(4));
    if ("stack" in pn.el.dataset) stackFx(p);
    else if ("hscroll" in pn.el.dataset) hFx(p);
    else if ("method" in pn.el.dataset) methodFx(p);
  }
  themeFx(y);
  const max = docH - VH;   // hauteur mise en cache : la relire ici forcerait un recalcul complet à chaque image
  prog.style.setProperty("--sp", max > 0 ? (y / max).toFixed(4) : 0);
  topEl.classList.toggle("solid", y > 12);
  if (!menuOpen) topEl.classList.toggle("hide", y > 300 && y > lastY + 2);
  if (y < lastY - 2) topEl.classList.remove("hide");
  lastY = y;
}
function raf(t) { if (lenis) lenis.raf(t); update(); frame(); requestAnimationFrame(raf); }

/* ---------- Héros : la touche suit la souris ---------- */
const key = $(".key");
if (FINE && key && $(".hero")) {
  $(".hero").addEventListener("pointermove", (e) => { key.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); key.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3)); });
  $(".hero").addEventListener("pointerleave", () => { key.style.setProperty("--mx", 0); key.style.setProperty("--my", 0); });
}

/* ---------- Menu ---------- */
const burger = $(".burger"), menu = $("#menu");
let menuOpen = false;
const setMenu = (o) => { menuOpen = o; menu.hidden = !o; burger.setAttribute("aria-expanded", String(o)); burger.setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu"); topEl.classList.remove("hide"); if (lenis) o ? lenis.stop() : lenis.start(); };
burger.addEventListener("click", () => setMenu(!menuOpen));
addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false); });
$$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => { const t = $(a.getAttribute("href")); if (!t) return; e.preventDefault(); if (menuOpen) setMenu(false); goTo(t); }));

/* ---------- Apparitions simples ---------- */
const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
$$(".rv").forEach((e) => io.observe(e));

/* ---------- Devis : l'idée d'abord, le reste facultatif ---------- */
(() => {
  const dlg = $("#devis"); if (!dlg) return;
  const f = $(".dv", dlg), err = $("[data-err]", dlg);
  const TY = { site: "un site vitrine", shop: "une boutique en ligne", web: "une application web", app: "une application mobile", redo: "refaire un site existant" };
  const WHEN = { soon: "dès que possible", months: "dans les prochains mois", open: "je n'ai pas encore de date" };
  const val = (n) => (f.elements[n] ? f.elements[n].value.trim() : "");
  const msg = () => {
    const tys = $$('input[name="ty"]:checked', f).map((x) => x.value), when = ($('input[name="when"]:checked', f) || {}).value;
    const who = val("who"), org = val("nom"), reach = val("reach"), note = val("note");
    const L = ["Bonjour AD SOLUTIONS,", ""];
    L.push(who ? `Je m'appelle ${who}${org ? ` (${org})` : ""}.` : org ? `Je vous écris pour ${org}.` : "Je vous écris au sujet d'un projet.");
    if (note) L.push("", note);
    const k = tys.filter((t) => TY[t]).map((t) => TY[t]);
    if (k.length) L.push("", `Ça ressemble plutôt à : ${k.join(", ")}.`);
    else if (tys.includes("unsure")) L.push("", "Je ne sais pas encore quelle forme ça doit prendre.");
    if (when) L.push(`Pour quand : ${WHEN[when]}.`);
    if (reach) L.push("", `Pour me répondre : ${reach}`);
    L.push("", "Pouvez-vous me recontacter pour en parler ?");
    return L.join("\n");
  };
  const ok = () => { const good = val("note").length > 3; err.hidden = good; if (!good) f.elements.note.focus(); return good; };
  f.addEventListener("input", () => { if (!err.hidden && val("note").length > 3) err.hidden = true; });
  f.addEventListener("change", (e) => {
    const t = e.target; if (t.name !== "ty" || !t.checked) return;
    if (t.value === "unsure") $$('input[name="ty"]', f).forEach((x) => { if (x !== t) x.checked = false; });
    else { const u = $('input[name="ty"][value="unsure"]', f); if (u) u.checked = false; }
  });
  const sendBtn = $("[data-send]", dlg);
  sendBtn.textContent = CONFIG.whatsapp ? "ENVOYER SUR WHATSAPP →" : "ENVOYER PAR E-MAIL →";
  sendBtn.addEventListener("click", () => { if (ok()) send(msg()); });
  $("[data-copy]", dlg).addEventListener("click", () => { if (!ok()) return; (navigator.clipboard ? navigator.clipboard.writeText(msg()) : Promise.reject()).then(() => toast("MESSAGE COPIÉ"), () => toast("COPIE IMPOSSIBLE")); });
  const open = (b) => {
    const ty = b.dataset.devis;
    if (ty) { const r = f.querySelector(`input[name="ty"][value="${ty}"]`); if (r && !$('input[name="ty"]:checked', f)) r.checked = true; }
    if (b.dataset.note && f.note && (!f.note.value || f.note.dataset.auto === "1")) { f.note.value = b.dataset.note; f.note.dataset.auto = "1"; }
    err.hidden = true; if (menuOpen) setMenu(false);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    if (lenis) lenis.stop();
  };
  dlg.addEventListener("close", () => lenis && lenis.start());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-devis]"); if (b) { e.preventDefault(); open(b); } });
})();


/* ---------- Démarrage ---------- */
measure(); update();
requestAnimationFrame(raf);
addEventListener("resize", () => { measure(); update(); });
if (document.fonts) document.fonts.ready.then(() => { measure(); update(); });
addEventListener("load", () => { measure(); update(); });
let roT; new ResizeObserver(() => { clearTimeout(roT); roT = setTimeout(() => { measure(); update(); }, 120); }).observe(document.body);

/* ---------- Couleur d'accent et style (réglage provisoire pour les essayer) ---------- */
// Les 12 couleurs de la palette AD SOLUTIONS (guide du logo)
const ACCENTS = [["#F26B1D", "Orange AD"], ["#E0262F", "Rouge"], ["#FF5A4E", "Corail"], ["#F2A20C", "Ambre"], ["#159947", "Vert"], ["#0E9F84", "Émeraude"],
  ["#0A93B5", "Turquoise"], ["#2160E8", "Bleu"], ["#4B45D6", "Indigo"], ["#7C3AED", "Violet"], ["#D6246E", "Magenta"], ["#141518", "Noir"]];
const MONO = "#141518", MONO_ON_DARK = "#ECEAE3";   // en monochrome, l'accent devient blanc cassé sur fond sombre
const STYLES = [["studio", "Studio"], ["ktui", "KTUI"]];
const lum = (hex) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
let accChoice = CONFIG.accent;
function setAccent(hex) {
  accChoice = hex;
  const mono = hex.toUpperCase() === MONO, use = mono ? MONO_ON_DARK : hex, light = lum(use) > .19;   // texte sombre sur un accent clair, blanc sur un accent foncé
  root.style.setProperty("--acc", use);
  root.style.setProperty("--on-acc", light ? "#1F1F21" : "#FFFFFF");
  root.style.setProperty("--oninv", light ? "1" : "0");
  root.dataset.accInk = light ? "dark" : "light";
  root.toggleAttribute("data-mono", mono);
  $$(".scard").forEach((c) => { if ((c.getAttribute("style") || "").includes("--bgc:var(--acc);")) c.classList.toggle("ink-l", !light); });
  curTheme = null; last = -1; update();
  $$(".picker [data-c]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c === hex)));
}
function setStyle(s) {
  root.dataset.style = s;
  $$(".picker [data-s]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.s === s)));
  requestAnimationFrame(() => { measure(); curTheme = null; last = -1; update(); });
}
(() => {
  let saved = null, savedS = null;
  if (CONFIG.accentPicker) { try { saved = localStorage.getItem("ads-accent"); savedS = localStorage.getItem("ads-style"); } catch (e) {} }
  if (saved && !ACCENTS.some(([c]) => c === saved)) saved = null;
  setAccent(saved || CONFIG.accent);
  setStyle(savedS === "ktui" ? "ktui" : (CONFIG.style || "studio"));
  if (!CONFIG.accentPicker) return;
  const p = document.createElement("div");
  p.className = "picker mono"; p.setAttribute("role", "group"); p.setAttribute("aria-label", "Essayer une couleur et un style");
  p.innerHTML = `<div class="pk-row"><span>STYLE</span><div class="pk-seg">${STYLES.map(([s, n]) => `<button type="button" data-s="${s}" aria-pressed="false">${n}</button>`).join("")}</div></div>
    <div class="pk-row"><span>ACCENT</span><div class="pk-sw">${ACCENTS.map(([c, n]) => `<button type="button" data-c="${c}" style="--sw:${c}" aria-label="${n}" title="${n}" aria-pressed="false"></button>`).join("")}</div></div>
    <div class="pk-name" aria-live="polite"></div>`;
  document.body.append(p);
  const nameEl = $(".pk-name", p), showName = (hex) => { const a = ACCENTS.find(([c]) => c === hex); nameEl.textContent = a ? a[1].toUpperCase() + " · " + a[0] : ""; };
  p.addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]"); if (b) { setAccent(b.dataset.c); showName(b.dataset.c); try { localStorage.setItem("ads-accent", b.dataset.c); } catch (er) {} return; }
    const s = e.target.closest("[data-s]"); if (s) { setStyle(s.dataset.s); try { localStorage.setItem("ads-style", s.dataset.s); } catch (er) {} }
  });
  p.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-c]"); if (b) showName(b.dataset.c); });
  p.addEventListener("pointerleave", () => showName(accChoice));
  setAccent(saved || CONFIG.accent); setStyle(root.dataset.style); showName(accChoice);
})();

/* ---------- Style KTUI : séparations numérotées et lueur sous le curseur ---------- */
$$("section[data-chap]").forEach((sec) => {
  if (sec.classList.contains("hero")) return;
  const [n, l] = sec.dataset.chap.split("·").map((x) => x.trim());
  const d = document.createElement("div"); d.className = "k-sep"; d.setAttribute("aria-hidden", "true");
  d.dataset.l = (n && n !== "—" ? n + "  —  " : "—  ") + (l || "");
  sec.prepend(d);
});
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) addEventListener("pointermove", (e) => {
  if (root.dataset.style !== "ktui") return;
  const c = e.target.closest && e.target.closest(".offer, .faq details, .stats, .steps, .work, .work-you, .scard, .row");
  if (!c) return; const r = c.getBoundingClientRect();
  c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });

/* =====================================================================
   Le rêve : allumage, lumière qui suit la main, vitesse du défilement,
   touche qu'on presse, boutons aimantés, lettres qui se lèvent.
   ===================================================================== */

/* ---------- Allumage à l'arrivée (une fois par visite) ---------- */
(() => {
  const intro = $(".allumage");
  const boot = () => root.classList.add("booted");
  let seen = false; try { seen = sessionStorage.getItem("ads-intro") === "1"; } catch (e) {}
  if (!intro || RM || seen) { if (intro) intro.remove(); boot(); return; }
  try { sessionStorage.setItem("ads-intro", "1"); } catch (e) {}
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";   // l'allumage commence toujours en haut
  if (lenis) lenis.stop();
  scrollTo(0, 0);
  requestAnimationFrame(() => intro.classList.add("a-go"));          // le symbole se dessine
  setTimeout(() => intro.classList.add("a-lit"), 950);                // il s'allume
  setTimeout(() => intro.classList.add("a-out"), 1300);               // l'éclat remplit l'écran
  setTimeout(() => { intro.classList.add("a-gone"); boot(); }, 1800);  // puis s'efface sur la page
  setTimeout(() => { intro.remove(); if (lenis) lenis.start(); }, 2550);
})();

/* ---------- Curseur, lumière et vitesse ---------- */
const curEl = $(".cur"), curL = $(".cur-l"), glow = $(".glow");
const M = { x: innerWidth / 2, y: innerHeight / 2, cx: innerWidth / 2, cy: innerHeight / 2, gx: innerWidth / 2, gy: innerHeight / 2, s: 1, ts: 1, on: false };
let vel = 0, velOut = 0;
const velEls = $$(".b1, .b2, .track, .floaters");   // la vitesse n'est posée que là où elle sert
if (FINE && !RM) {
  root.classList.add("has-cur");
  addEventListener("pointermove", (e) => {
    M.x = e.clientX; M.y = e.clientY; M.on = true;
    const t = e.target.closest ? e.target.closest("[data-cursor], a, button, summary, label, input, textarea") : null;
    const lab = t && t.dataset.cursor;
    if (lab) { curL.textContent = lab; curEl.className = "cur on big"; }
    else if (t) { curEl.className = "cur on hov"; }
    else { curEl.className = "cur on"; }
  }, { passive: true });
  document.addEventListener("pointerleave", () => { M.on = false; curEl.classList.remove("on"); });
  addEventListener("pointerdown", () => curEl.classList.add("down"));
  addEventListener("pointerup", () => curEl.classList.remove("down"));
}
function frame() {
  if (FINE && !RM) {
    // souris immobile : on n'écrit plus rien
    if (Math.abs(M.x - M.gx) + Math.abs(M.y - M.gy) + Math.abs(M.x - M.cx) + Math.abs(M.y - M.cy) > 0.4) {
      M.cx += (M.x - M.cx) * 0.24; M.cy += (M.y - M.cy) * 0.24;
      M.gx += (M.x - M.gx) * 0.07; M.gy += (M.y - M.gy) * 0.07;
      curEl.style.transform = `translate3d(${M.cx.toFixed(1)}px, ${M.cy.toFixed(1)}px, 0)`;
      glow.style.transform = `translate3d(${M.gx.toFixed(1)}px, ${M.gy.toFixed(1)}px, 0)`;
    }
  }
  // vitesse du défilement : les bandeaux et la galerie se penchent quand on va vite
  if (lenis && !RM) {
    vel += (clamp((lenis.velocity || 0) / 45, -1, 1) - vel) * 0.12;
    if (Math.abs(vel - velOut) > 0.002) { velOut = vel; const vs = vel.toFixed(3); for (const el of velEls) el.style.setProperty("--vel", vs); }
  }
}

/* ---------- La touche du héros : on appuie, l'onde part ---------- */
(() => {
  const wrap = $(".key-wrap"), stage = $(".hero .stage"); if (!wrap || !stage || !key) return;
  wrap.addEventListener("click", (e) => {
    key.classList.remove("press"); void key.offsetWidth; key.classList.add("press");
    const r = key.getBoundingClientRect(), s = stage.getBoundingClientRect();
    for (let i = 0; i < 3; i++) {
      const w = document.createElement("span");
      w.className = "shock"; w.style.left = r.left + r.width / 2 - s.left + "px"; w.style.top = r.top + r.height / 2 - s.top + "px"; w.style.animationDelay = i * 0.12 + "s";
      stage.append(w); setTimeout(() => w.remove(), 1400);
    }
    stage.style.setProperty("--fx", r.left + r.width / 2 - s.left + "px"); stage.style.setProperty("--fy", r.top + r.height / 2 - s.top + "px");
    stage.classList.remove("flash"); void stage.offsetWidth; stage.classList.add("flash");
    if (navigator.vibrate) navigator.vibrate(12);
  });
})();

/* ---------- Boutons aimantés ---------- */
if (FINE && !RM) $$("[data-mag]").forEach((b) => {
  b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.setProperty("--gx", ((e.clientX - r.left - r.width / 2) * 0.35).toFixed(1) + "px"); b.style.setProperty("--gy", ((e.clientY - r.top - r.height / 2) * 0.45).toFixed(1) + "px"); });
  b.addEventListener("pointerleave", () => { b.style.setProperty("--gx", "0px"); b.style.setProperty("--gy", "0px"); });
});

/* ---------- « AD SOLUTIONS » : les lettres se lèvent sous la main ---------- */
(() => {
  const big = $(".foot-big"); if (!big || !FINE) return;
  const letters = $$("span", big);
  big.addEventListener("pointermove", (e) => letters.forEach((l) => { const r = l.getBoundingClientRect(); const d = Math.abs(e.clientX - (r.left + r.width / 2)) / 160; const f = Math.exp(-d * d); l.style.setProperty("--lift", (f * 0.22).toFixed(3) + "em"); l.style.setProperty("--lv", f.toFixed(3)); }));
  big.addEventListener("pointerleave", () => letters.forEach((l) => { l.style.setProperty("--lift", "0em"); l.style.setProperty("--lv", 0); }));
})();

/* ---------- Grain de film : une petite image de bruit, générée une seule fois ---------- */
(() => {
  try {
    const c = document.createElement("canvas"); c.width = c.height = 160;
    const g = c.getContext("2d"), img = g.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0);
    c.toBlob((b) => b && root.style.setProperty("--grain", `url(${URL.createObjectURL(b)})`));
  } catch (e) {}
})();

/* =====================================================================
   Rêve, deuxième acte
   ===================================================================== */

/* ---------- Les étiquettes techniques se décodent en apparaissant ---------- */

function scramble(el, to, dur = 720) {
  if (RM) { el.textContent = to; return; }
  cancelAnimationFrame(el._sc);
  const n = to.length, t0 = performance.now(), from = el.textContent;
  const step = (now) => {
    const k = clamp((now - t0) / dur) * (n + 8);
    let s = "";
    for (let i = 0; i < n; i++) {
      const c = to[i];
      if (k > i + 8 || !/[0-9A-ZÀ-Ý]/i.test(c)) s += c;
      else if (k > i) s += "ABCDEFGHJKLMNPRSTUVXYZ0123456789#/<>*+="[(Math.random() * 39) | 0];
      else s += from[i] && from[i] !== " " ? from[i] : c;
    }
    el.textContent = s;
    if (k < n + 8) el._sc = requestAnimationFrame(step);
  };
  el._sc = requestAnimationFrame(step);
}
(() => {
  const els = $$(".kicker, .stat > span, .works-head .kicker, .dv-head .mono").filter((e) => e.children.length === 0 && e.textContent.trim());
  if (!("IntersectionObserver" in window) || RM) return;
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return; io.unobserve(en.target);
    const el = en.target, to = el.dataset.txt || el.textContent; el.dataset.txt = to;
    el.setAttribute("aria-label", to); scramble(el, to, 650 + to.length * 18);
  }), { threshold: 0.8 });
  els.forEach((e) => io.observe(e));
})();

/* ---------- Les chiffres tournent comme un compteur mécanique ---------- */
$$(".stat b[data-count]").forEach((b) => {
  const n = +b.dataset.count, digits = String(n).length, suf = b.dataset.suffix || "";
  b.setAttribute("aria-label", n + suf);
  const strip = Array.from({ length: 11 }, (_, i) => `<em>${i % 10}</em>`).join("");
  b.innerHTML = `<span class="odo" aria-hidden="true">${Array.from({ length: digits }, () => `<span class="od-c"><span>${strip}</span></span>`).join("")}</span>${suf ? `<span class="od-s" aria-hidden="true">${suf}</span>` : ""}`;
  b._cols = $$(".od-c", b).reverse();   // de l'unité vers les dizaines
  b._v = -1;
});
function setOdo(b, v) {
  b._cols.forEach((c, i) => {
    const P = 10 ** i, lower = v % P;
    const pos = i === 0 ? v % 10 : (Math.floor(v / P) % 10) + clamp(lower - (P - 1));
    c.style.setProperty("--d", pos.toFixed(3));
    if (i > 0 && i === b._cols.length - 1) c.style.opacity = clamp(v - (P - 1)).toFixed(3);
  });
}
// dès que le chiffre apparaît, les tambours tournent sur un temps fixe et s'arrêtent toujours sur la bonne valeur
function countFx(el, p) {
  const b = $("[data-count]", el); if (!b || !b._cols || b._go || p < 0.12) return;
  b._go = true; const N = +b.dataset.count;
  if (RM) { setOdo(b, N); return; }
  const t0 = performance.now();
  const step = (now) => { const t = clamp((now - t0) / 1700); setOdo(b, t >= 1 ? N : N * (1 - (1 - t) ** 3)); if (t < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}


/* ---------- La touche : on peut la faire tourner, elle revient face à nous ---------- */
(() => {
  const wrap = $(".key-wrap"); if (!wrap || RM) return;
  let spin = 0, v = 0, down = false, lx = 0, moved = 0, raf = 0;
  const set = () => key.style.setProperty("--spin", spin.toFixed(2) + "deg");
  const tick = () => {
    if (!down) {
      if (Math.abs(v) > 0.15) { spin += v; v *= 0.95; }
      else { const tgt = Math.round(spin / 360) * 360; spin += (tgt - spin) * 0.08; v = 0; if (Math.abs(tgt - spin) < 0.05) { spin = tgt % 360; set(); raf = 0; return; } }
    }
    set(); raf = requestAnimationFrame(tick);
  };
  wrap.addEventListener("pointerdown", (e) => { down = true; lx = e.clientX; moved = 0; v = 0; wrap.setPointerCapture(e.pointerId); key.classList.add("spinning"); if (!raf) raf = requestAnimationFrame(tick); });
  wrap.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - lx; lx = e.clientX; moved += Math.abs(dx); spin += dx * 0.9; v = v * 0.5 + dx * 0.45; });
  const up = () => { if (!down) return; down = false; key.classList.remove("spinning"); if (!raf) raf = requestAnimationFrame(tick); };
  wrap.addEventListener("pointerup", up); wrap.addEventListener("pointercancel", up);
  wrap.addEventListener("click", (e) => { if (moved > 8) { e.stopPropagation(); moved = 0; } }, true);
})();

/* ---------- Réalisations : la capture se penche vers la main, un reflet la traverse ---------- */
if (FINE && !RM) $$(".work").forEach((w) => {
  const wi = $(".work-img", w), img = wi && $("img", wi); if (!img) return;
  const g = document.createElement("i"); g.className = "w-glare"; g.setAttribute("aria-hidden", "true"); wi.append(g);
  wi.addEventListener("pointermove", (e) => {
    const r = wi.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    img.style.setProperty("--wty", ((x - 0.5) * 18).toFixed(2) + "deg"); img.style.setProperty("--wtx", ((0.5 - y) * 12).toFixed(2) + "deg");
    wi.style.setProperty("--gx", (x * 100).toFixed(1) + "%"); wi.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
  }, { passive: true });
  wi.addEventListener("pointerleave", () => { img.style.setProperty("--wtx", "0deg"); img.style.setProperty("--wty", "0deg"); });
});

/* ---------- Le devis naît du bouton cliqué et y retourne ---------- */
(() => {
  const dlg = $("#devis"); if (!dlg || !dlg.animate || RM) return;
  const form = $("form", dlg), nativeClose = HTMLDialogElement.prototype.close.bind(dlg);
  let origin = null, closing = false;
  dlg.classList.add("morph");
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-devis]"); if (b) { const r = b.getBoundingClientRect(); origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; } }, true);
  const circles = () => {
    const r = dlg.getBoundingClientRect(), o = origin || { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    const x = o.x - r.left, y = o.y - r.top, R = Math.hypot(Math.max(Math.abs(x), Math.abs(r.width - x)), Math.max(Math.abs(y), Math.abs(r.height - y))) + 2;
    return [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`];
  };
  new MutationObserver(() => {
    if (!dlg.open || closing) return;
    const [a, b] = circles();
    dlg.animate([{ clipPath: a, backgroundColor: accHex() }, { clipPath: b, backgroundColor: accHex(), offset: 0.55 }, { clipPath: b, backgroundColor: "#19191B" }], { duration: 900, easing: "cubic-bezier(.7,0,.2,1)" });
    $$(".dv-head, .dv-body > *, .dv-foot", dlg).forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }], { duration: 600, delay: 380 + i * 45, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards" }));
    try { dlg.animate({ opacity: [0, 1] }, { duration: 500, pseudoElement: "::backdrop" }); } catch (e) {}
  }).observe(dlg, { attributes: true, attributeFilter: ["open"] });
  const close = (val) => {
    if (closing || !dlg.open) return; closing = true;
    const [a, b] = circles();
    const an = dlg.animate([{ clipPath: b }, { clipPath: a }], { duration: 480, easing: "cubic-bezier(.6,0,.35,1)", fill: "forwards" });
    try { dlg.animate({ opacity: [1, 0] }, { duration: 480, pseudoElement: "::backdrop", fill: "forwards" }); } catch (e) {}
    an.onfinish = () => { nativeClose(val); dlg.getAnimations({ subtree: true }).forEach((x) => x.cancel()); closing = false; };
  };
  dlg.close = close;
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  if (form) form.addEventListener("submit", (e) => { e.preventDefault(); close(e.submitter && e.submitter.value); });
})();

/* ---------- Quand on change d'onglet ---------- */
(() => { const T0 = document.title; document.addEventListener("visibilitychange", () => { document.title = document.hidden ? "On garde la lumière allumée · AD SOLUTIONS" : T0; }); })();

/* =====================================================================
   Héros, version supérieure
   ===================================================================== */

/* ---------- Le mot qui change : avancent, vendent, innovent, osent ---------- */
(() => {
  const rot = $(".rot"); if (!rot) return;
  const words = rot.dataset.rot.split("|"), w = $(".rot-w", rot);
  const chars = (t) => [...t].map((c) => `<span class="rc">${c}</span>`).join("");
  w.innerHTML = chars(words[0]);
  if (RM || !w.animate) return;
  let i = 0;
  const next = () => {
    const old = $$(".rc", w);
    old.forEach((c, j) => c.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(-70%) rotateX(80deg)", opacity: 0 }], { duration: 380, delay: j * 28, easing: "cubic-bezier(.6,0,.4,1)", fill: "forwards" }));
    setTimeout(() => {
      i = (i + 1) % words.length; w.innerHTML = chars(words[i]);
      $$(".rc", w).forEach((c, j) => c.animate([{ transform: "translateY(70%) rotateX(-80deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 560, delay: j * 34, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards" }));
    }, 380 + old.length * 28);
  };
  setTimeout(() => setInterval(() => { if (scrollY < innerHeight && !document.hidden) next(); }, 2600), 2400);
})();

/* ---------- Les lettres du titre se lèvent et s'allument sous la main ---------- */
(() => {
  if (!FINE || RM) return;
  const hero = $(".hero"), hcs = $$(".hero .h1 .hc"); if (!hero) return;
  setTimeout(() => root.classList.add("h1-done"), 3600);   // après l’apparition, les lettres peuvent dépasser de leur ligne
  let on = false;
  hero.addEventListener("pointermove", (e) => {
    if (scrollY > innerHeight * 0.3) return;
    on = true;
    for (const c of hcs) {
      const r = c.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const f = Math.exp(-(dx * dx + dy * dy * 1.6) / (2 * 90 * 90));
      c.style.setProperty("--lv", f.toFixed(3));
    }
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { if (on) hcs.forEach((c) => c.style.setProperty("--lv", 0)); on = false; });
})();


/* =====================================================================
   Chaque section, plus forte
   ===================================================================== */

/* ---------- Un grand mot en contour traverse chaque section au défilement ---------- */
[[".construit", "SOLUTIONS"], [".svcs", "SERVICES"], [".offres", "PROJETS"], [".team", "ÉQUIPE"], [".faq-s", "QUESTIONS"]].forEach(([sel, word], i) => {
  const sec = $(sel); if (!sec) return;
  const g = document.createElement("div");
  g.className = "ghost"; g.setAttribute("aria-hidden", "true"); g.dataset.view = ""; g.style.setProperty("--dir", i % 2 ? -1 : 1);
  g.innerHTML = `<span>${word}</span>`;
  sec.prepend(g); sec.classList.add("has-ghost");
});

/* ---------- Services : un aperçu illustré suit la souris sur chaque ligne ---------- */
(() => {
  const list = $("[data-svcs]"); if (!list || !FINE || RM) return;
  const ILL = [
    `<span class="il il-site"><i class="b"></i><i class="t"></i><i class="t s"></i><i class="k"></i><i class="p"></i></span>`,
    `<span class="il il-shop"><i></i><i></i><i></i><i></i><b>2</b></span>`,
    `<span class="il il-web"><i style="--h:40%"></i><i style="--h:65%"></i><i style="--h:50%"></i><i style="--h:85%"></i><i style="--h:70%"></i></span>`,
    `<span class="il il-app"><i class="ph"><i></i><i></i><i></i></i></span>`,
    `<span class="il il-ux"><i></i><i></i><i></i><svg viewBox="0 0 100 60"><path d="M8 50 C 30 0, 60 60, 92 10"/></svg></span>`,
    `<span class="il il-host"><i></i><i></i><i></i></span>`,
    `<span class="il il-mnt"><i></i><b class="mono">v1.0 → v1.1</b></span>`,
  ];
  const pv = document.createElement("div");
  pv.className = "svc-prev"; pv.setAttribute("aria-hidden", "true");
  pv.innerHTML = `<div class="sp-in">${ILL.map((h, i) => `<div class="sp-slide" data-i="${i}">${h}<span class="sp-t mono">${SERVICES[i][0].toUpperCase()}</span></div>`).join("")}</div>`;
  document.body.append(pv);
  const slides = $$(".sp-slide", pv), rows = $$(".row", list);
  let on = false, cur = -1, x = 0, y = 0, tx = 0, ty = 0, vx = 0, raf = 0;
  const loop = () => {
    const nx = x + (tx - x) * 0.14, ny = y + (ty - y) * 0.14; vx = vx * 0.8 + (nx - x) * 0.2; x = nx; y = ny;
    pv.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${clamp(vx * 0.6, -14, 14).toFixed(2)}deg)`;
    raf = on || Math.abs(tx - x) > 0.5 ? requestAnimationFrame(loop) : 0;
  };
  list.addEventListener("pointermove", (e) => {
    tx = e.clientX + 80; ty = e.clientY - 150;
    if (!on) { x = tx; y = ty; }
    const r = e.target.closest(".row"); const i = r ? rows.indexOf(r) : -1;
    if (i !== cur && i >= 0) { cur = i; slides.forEach((s, j) => s.classList.toggle("on", j === i)); pv.style.setProperty("--slide", i); }
    if (!on) { on = true; pv.classList.add("on"); }
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  list.addEventListener("pointerleave", () => { on = false; pv.classList.remove("on"); cur = -1; });
})();

/* ---------- Formules : les cartes se penchent vers la main, un reflet les traverse ---------- */
if (FINE && !RM) $$(".offer").forEach((o) => {
  const g = document.createElement("i"); g.className = "o-glare"; g.setAttribute("aria-hidden", "true"); o.append(g);
  o.addEventListener("pointermove", (e) => {
    const r = o.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    o.style.setProperty("--orx", ((0.5 - py) * 10).toFixed(2) + "deg"); o.style.setProperty("--ory", ((px - 0.5) * 12).toFixed(2) + "deg");
    o.style.setProperty("--ogx", (px * 100).toFixed(1) + "%"); o.style.setProperty("--ogy", (py * 100).toFixed(1) + "%");
  }, { passive: true });
  o.addEventListener("pointerleave", () => { o.style.setProperty("--orx", "0deg"); o.style.setProperty("--ory", "0deg"); });
});

/* ---------- FAQ : les questions arrivent une à une ---------- */
/* FAQ : numéros, thèmes et cascade limitée */
(() => {
  const list = $$(".faq details"), tabs = $$("[data-cat]", $(".faq-cats") || document.createElement("div"));
  list.forEach((d, i) => { d.querySelector("summary").insertAdjacentHTML("afterbegin", `<span class="fq-n">${ico({ prix: "tag", projet: "route", site: "browser", apres: "buoy" }[d.dataset.cat])}</span>`); });
  const reindex = () => { let k = 0; list.forEach((d) => { if (!d.hidden) d.style.setProperty("--i", Math.min(k++, 6)); }); };
  tabs.forEach((t) => { const c = t.dataset.cat; const n = c === "all" ? list.length : list.filter((d) => d.dataset.cat === c).length; $("i", t).textContent = n; });
  tabs.forEach((t) => t.addEventListener("click", () => {
    const c = t.dataset.cat;
    tabs.forEach((x) => x.setAttribute("aria-selected", x === t));
    list.forEach((d) => { const on = c === "all" || d.dataset.cat === c; if (!on) d.open = false; d.hidden = !on; d.classList.remove("fq-in", "fq-wait"); if (on) { void d.offsetWidth; d.classList.add("fq-in"); } });
    reindex(); if (typeof measure === "function") { measure(); update(); }
  }));
  reindex();
})();

measure(); update();

/* ---------- Lumière : les cartes s'éclairent sous le curseur, une lueur suit la souris ---------- */
(() => {
  if (RM || matchMedia("(hover: none)").matches) return;
  const SEL = ".stat, .offer, .faq details, .faq-ask, .steps li, .work-you, .foot-up";
  addEventListener("pointermove", (e) => {
    const c = e.target.closest && e.target.closest(SEL); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--sx", (e.clientX - r.left).toFixed(0) + "px"); c.style.setProperty("--sy", (e.clientY - r.top).toFixed(0) + "px");
  }, { passive: true });
  const glow = document.createElement("div"); glow.className = "glow"; glow.setAttribute("aria-hidden", "true"); document.body.appendChild(glow);
  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
  addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  const tick = () => { gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08; glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
})();
(() => {
  if (RM || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const d = e.target; d.classList.remove("fq-wait"); d.classList.add("fq-in"); io.unobserve(d); }), { rootMargin: "0px 0px -8% 0px" });
  $$(".faq details").forEach((d, i) => { d.classList.add("fq-wait"); d.style.setProperty("--i", i % 4); io.observe(d); });
})();

/* ---------- Grande refonte : méthode (grand numéro) et contact (lettres) ---------- */
(() => {
  const big = $("[data-step-big]"), lab = $("[data-step-l]");
  if (big && lab) {
    let last = "1";
    new MutationObserver(() => { const m = lab.textContent.match(/(\d) SUR \d/); const v = m ? m[1] : "1"; if (v === last) return; last = v; big.innerHTML = ico(STEP_IC[+v - 1]); big.classList.remove("flip"); void big.offsetWidth; big.classList.add("flip"); })
      .observe(lab, { childList: true, characterData: true, subtree: true });
  }
  const t = $(".ct-t");
  if (t) { const s = t.textContent; t.setAttribute("aria-label", s); t.innerHTML = [...s].map((c, i) => `<span class="cl" aria-hidden="true" style="--i:${i}">${c}</span>`).join(""); }
})();

/* =====================================================================
   Encore plus loin
   ===================================================================== */
// héros : onde de lumière dans le quadrillage quand on appuie sur la touche
(() => {
  const bg = $(".hero-bg"), kw = $(".key-wrap"); if (!bg || !kw || RM) return;
  kw.addEventListener("pointerdown", () => {
    const k = $(".key", kw) || kw, r = k.getBoundingClientRect(), b = bg.getBoundingClientRect();
    bg.style.setProperty("--wx", (r.left + r.width / 2 - b.left).toFixed(0) + "px"); bg.style.setProperty("--wy", (r.top + r.height / 2 - b.top).toFixed(0) + "px");
    bg.classList.remove("wave"); void bg.offsetWidth; bg.classList.add("wave");
  });
})();
// héros : survoler l'index montre l'aperçu du service
(() => {
  const idx = $(".hero-idx"), pv = $(".svc-prev"); if (!idx || !pv || !FINE || RM) return;
  const MAP = [0, 1, 2, 3], links = $$("a", idx), slides = $$(".sp-slide", pv);
  let x = 0, y = 0, tx = 0, ty = 0, on = false, raf = 0;
  const loop = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; pv.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; raf = on || Math.abs(tx - x) > 0.5 ? requestAnimationFrame(loop) : 0; };
  links.forEach((a, i) => {
    a.addEventListener("pointerenter", (e) => { const s = MAP[i]; slides.forEach((el, j) => el.classList.toggle("on", j === s)); pv.style.setProperty("--slide", s); links.forEach((l) => l.classList.toggle("on", l === a)); if (!on) { x = tx = e.clientX - 125; y = ty = e.clientY - 240; } on = true; pv.classList.add("on"); if (!raf) raf = requestAnimationFrame(loop); });
    a.addEventListener("pointermove", (e) => { tx = e.clientX - 125; ty = e.clientY - 240; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  });
  idx.addEventListener("pointerleave", () => { on = false; pv.classList.remove("on"); links.forEach((l) => l.classList.remove("on")); });
})();
// bandeaux : chaque mot devient survolable
$$(".band > span").forEach((sp) => {
  [...sp.childNodes].forEach((n) => {
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split("✦").forEach((part, i, arr) => {
      const w = part.trim(); if (w) { const em = document.createElement("em"); em.className = "bw"; em.textContent = w; frag.append(" ", em, " "); }
      if (i < arr.length - 1) { const s = document.createElement("i"); s.textContent = "✦"; frag.append(s); }
    });
    n.replaceWith(frag);
  });
});
// manifeste : la recherche se tape toute seule quand elle apparaît
(() => {
  const q = $(".serp-q span"); if (!q || RM || !("IntersectionObserver" in window)) return;
  const list = (q.dataset.q || q.textContent).split("|"); q.textContent = "";
  let vis = false, started = false, k = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const run = async () => {
    for (;;) {
      const w = list[k++ % list.length];
      for (let i = 1; i <= w.length; i++) { q.textContent = w.slice(0, i); await wait(55); }
      await wait(1900);
      while (!vis) await wait(400);
      for (let i = w.length; i >= 0; i--) { q.textContent = w.slice(0, i); await wait(22); }
      await wait(250);
    }
  };
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !started) { started = true; run(); } }, { threshold: 0.4 }).observe($(".serp"));
})();
// équipe : les étiquettes s'écartent du curseur
(() => {
  const team = $(".team"); if (!team || !FINE || RM) return;
  const chips = $$(".floaters span", team);
  team.addEventListener("pointermove", (e) => {
    chips.forEach((c) => {
      const r = c.getBoundingClientRect(), dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY, d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 240) * 90;
      c.style.setProperty("--rx", (d ? (dx / d) * f : 0).toFixed(1) + "px"); c.style.setProperty("--ry", (d ? (dy / d) * f : 0).toFixed(1) + "px");
    });
  }, { passive: true });
  team.addEventListener("pointerleave", () => chips.forEach((c) => { c.style.setProperty("--rx", "0px"); c.style.setProperty("--ry", "0px"); }));
})();
// contact : les lettres se soulèvent près du curseur
(() => {
  const t = $(".ct-t"); if (!t || !FINE || RM) return;
  const ls = $$(".cl", t);
  t.addEventListener("pointermove", (e) => ls.forEach((l) => { const r = l.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - e.clientX); l.style.setProperty("--ly", Math.max(0, 1 - d / 160).toFixed(2)); }), { passive: true });
  t.addEventListener("pointerleave", () => ls.forEach((l) => l.style.setProperty("--ly", 0)));
})();

/* ---------- Icônes : remplissage des emplacements, grande icône sur chaque carte ---------- */
$$("[data-ic]").forEach((el) => { el.innerHTML = ico(el.dataset.ic); });
$$(".scard header").forEach((h) => { const n = $(".n", h); if (n) h.insertAdjacentHTML("beforeend", `<span class="sc-big" aria-hidden="true">${ico(n.dataset.ic)}</span>`); });

/* ---------- Et pour vous ? : le visiteur choisit son activité ---------- */
(() => {
  const tabs = $$(".sec-tabs [data-sec]"), panes = $$(".sec-p");
  if (!tabs.length) return;
  const show = (k) => {
    tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.sec === k));
    panes.forEach((p) => { const on = p.dataset.sec === k; p.hidden = !on; if (on) { p.classList.remove("sec-in"); void p.offsetWidth; p.classList.add("sec-in"); } });
    if (typeof measure === "function") { measure(); update(); }
  };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.sec)));
  const note = $('#devis [name="note"], dialog [name="note"]'); if (note) note.addEventListener("input", () => { note.dataset.auto = "0"; });
})();

/* ---------- Écrivez-nous : le formulaire compose le message (WhatsApp si configuré, sinon e-mail) ---------- */
(() => {
  const fm = $("[data-contact-form]"); if (!fm) return;
  const err = $(".ec-err", fm);
  fm.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (n) => (fm[n].value || "").trim();
    if (!v("nom") || !v("msg")) { err.hidden = false; (v("nom") ? fm.msg : fm.nom).focus(); return; }
    err.hidden = true;
    const lines = ["Bonjour AD SOLUTIONS,", "", v("msg"), "", "— " + v("nom") + (v("ent") ? " · " + v("ent") : "")].concat(v("besoin") === "Je ne sais pas encore" ? [] : ["Projet : " + v("besoin")]);
    if (v("tel")) lines.push("Téléphone / WhatsApp : " + v("tel"));
    if (v("mail")) lines.push("E-mail : " + v("mail"));
    send(lines.join("\n"));
  });
  // toutes les lignes WhatsApp (pied de page, formulaire) s'affichent si le numéro est configuré
  if (CONFIG.whatsapp) $$("[data-wa-row]").forEach((row) => { row.hidden = false; const l = $("[data-wa-link]", row); if (l) { l.href = `https://wa.me/${CONFIG.whatsapp}`; l.target = "_blank"; l.rel = "noopener"; } });
})();

/* ---------- Bouton de contact toujours à portée, après le héros ---------- */
(() => {
  const b = document.createElement("a");
  b.className = "fab mono"; b.href = CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}` : ($("#ecrire") ? "#ecrire" : "contact.html");
  if (CONFIG.whatsapp) { b.target = "_blank"; b.rel = "noopener"; }
  b.innerHTML = `${ico("chat")}<span>${CONFIG.whatsapp ? "WHATSAPP" : "ÉCRIVEZ-NOUS"}</span>`;
  b.setAttribute("aria-label", CONFIG.whatsapp ? "Nous écrire sur WhatsApp" : "Aller au formulaire de contact");
  document.body.append(b);
  const hero = $(".hero"), ec = $("#ecrire");
  const tick = () => { const h = hero ? hero.offsetHeight * 0.6 : 400; const r = ec ? ec.getBoundingClientRect() : null; const nearForm = r && r.top < innerHeight && r.bottom > 0; const ft = $(".foot"), nearFoot = ft && ft.getBoundingClientRect().top < innerHeight * 0.85; b.classList.toggle("on", scrollY > h && !nearForm && !nearFoot); };
  addEventListener("scroll", tick, { passive: true }); tick();
})();

/* ---------- En-tête des pages : l'illustration suit légèrement la souris ---------- */
(() => {
  const ph = $(".phero"), art = $(".ph-art"); if (!ph || !art || !FINE || RM) return;
  ph.addEventListener("pointermove", (e) => { art.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); art.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3)); });
  ph.addEventListener("pointerleave", () => { art.style.setProperty("--mx", 0); art.style.setProperty("--my", 0); });
})();

/* ---------- Économie : les animations en boucle s'arrêtent hors de l'écran ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("off", !e.isIntersecting)), { rootMargin: "150px 0px" });
  $$("main > section, .foot").forEach((el) => io.observe(el));
}
