// Pagina Community di PrintAlarm 3D, a chat: a sinistra l'elenco, a destra la conversazione.
// Ogni chat è una discussione delle GitHub Discussions del repository delle versioni, mostrata
// con giscus (https://giscus.app: gratuito, open source, niente server né database nostri).
// Leggere: nessun account. Scrivere: accesso con GitHub, dentro giscus.
// Su telefono: prima l'elenco, poi la chat a tutto schermo con «indietro».
// App giscus installata da Dero (27/11/2026) solo su printalarm3d-releases.
(function () {
  "use strict";
  // Cartella del sito, quella di questo script: le pagine inglesi stanno in /en/ (SEO, 30/11/2026),
  // ma i temi della chat e «Scrivici» ci sono una volta sola, nella cartella principale.
  const SITO = new URL(".", document.currentScript.src);

  // Categoria «Announcements»: nuove discussioni solo da Dero e da giscus, tutti possono rispondere.
  // (id da https://giscus.app/api/discussions/categories?repo=printalarm3d/printalarm3d-releases)
  const GISCUS = {
    repo: "printalarm3d/printalarm3d-releases",
    repoId: "R_kgDOV9KBgw",
    category: "Announcements",
    categoryId: "DIC_kwDOV9KBg84DMDdv",
  };

  // LE CHAT. Per aggiungerne una basta una riga. `term` è il titolo della discussione su GitHub
  // (la crea giscus al primo messaggio): non cambiarlo mai, o la chat ripartirebbe vuota.
  // I messaggi sono condivisi tra le lingue: ognuno scrive nella sua.
  const CHATS = [
    { id: "domande", icon: "help", term: "Domande e aiuto · Questions & help",
      it: ["Domande e aiuto", "Come si usa, dubbi e problemi"], en: ["Questions & help", "How to use it, doubts and problems"] },
    { id: "idee", icon: "idea", term: "Idee e richieste · Ideas & requests",
      it: ["Idee e richieste", "Cosa vorresti nell'app"], en: ["Ideas & requests", "What you'd like in the app"] },
  ];

  // GUIDA: non è una chat, quindi sta in fondo alla barra, sotto «Scrivici» (collaudo 27/11); si apre
  // nello stesso riquadro delle chat (testi in community.html e testi.js), senza giscus.
  // All'apertura della Community si apre sempre la prima chat, mai la Guida (salvo ?chat=guida).
  const GUIDE = { id: "guida", icon: "book", it: ["Guida", "Installazione e uso"], en: ["Guide", "Install and use"] };
  const ITEMS = [...CHATS, GUIDE];

  const ICONS = {
    book: '<svg viewBox="0 0 24 24"><path d="M12 6.5C10.3 5.2 8 4.5 4 4.5v14c4 0 6.3.7 8 2 1.7-1.3 4-2 8-2v-14c-4 0-6.3.7-8 2z"/><path d="M12 6.5v14"/></svg>',
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17.3v.1"/></svg>',
    idea: '<svg viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>',
  };

  const app = document.querySelector(".chat-app");
  const list = document.querySelector(".chat-list");
  const scroll = document.getElementById("chat-scroll");
  const box = document.querySelector(".giscus");
  const jump = document.getElementById("chat-jump");
  const back = document.querySelector(".chat-back");
  const icon = document.querySelector(".chat-head .chat-icon");
  const signout = document.querySelector(".side-signout");
  const loginHint = document.querySelector(".side-login");
  const guide = document.getElementById("guide");
  const guideBtn = document.getElementById("guide-open");
  const note = document.querySelector(".chat-note");
  const nameEl = document.getElementById("chat-name");
  const descEl = document.getElementById("chat-desc");
  if (!app || !list || !scroll || !box) return;

  const narrow = window.matchMedia("(max-width: 760px)");
  const lang = () => (document.documentElement.lang === "en" ? "en" : "it");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let current = null;
  let stick = true; // la chat resta in fondo finché non si risale

  // Tema di giscus uguale a quello del sito (file nel sito: colori, carattere, chat «pulita»).
  // giscus lo carica dal suo sito (https://giscus.app) con l'indirizzo completo. Online (https) va
  // sempre. Dal sito locale (http://localhost) il Chrome normale lo blocca («loopback address
  // space»): lì si usa il tema «noborder» di giscus. Il «Chrome di prova» (scripts/chrome-prova.sh)
  // apre la pagina con ?tema-sito e carica il tema vero.
  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
  const siteTheme = (() => {
    if (location.protocol === "https:") return true;
    try {
      if (new URLSearchParams(location.search).has("tema-sito")) localStorage.setItem("pa3d-tema-sito", "1");
      return localStorage.getItem("pa3d-tema-sito") === "1";
    } catch (_) { return false; }
  })();
  // Sul computer il sito è al 67% (style.css, stessa condizione): la chat usa i temi «-computer».
  const computer = window.matchMedia("(min-width: 821px) and (hover: hover) and (pointer: fine)");
  const giscusTheme = () => siteTheme
    ? new URL(`giscus-${isDark() ? "scuro" : "chiaro"}${computer.matches ? "-computer" : ""}.css`, SITO).href
    : (isDark() ? "noborder_dark" : "noborder_light");
  const toGiscus = (cfg) => {
    const f = document.querySelector("iframe.giscus-frame");
    if (f) f.contentWindow.postMessage({ giscus: { setConfig: cfg } }, "https://giscus.app");
  };

  // Accesso con GitHub: giscus lo salva nel browser (voce «giscus-session») dopo il ritorno da
  // GitHub (?giscus=… nell'indirizzo) e lo toglie con «Esci» o se non vale più. Prima dell'accesso
  // si vede «Per scrivere accedi con GitHub.», dopo si vede «Esci». Si ricontrolla a ogni messaggio
  // di giscus, quando cambia in un'altra scheda e dopo «Esci»: niente da ricaricare a mano.
  const signedIn = () => {
    if (new URLSearchParams(location.search).has("giscus")) return true;
    try { return !!localStorage.getItem("giscus-session"); } catch (_) { return false; }
  };
  const refreshSignout = () => {
    const on = signedIn();
    if (signout) signout.hidden = !on;
    if (loginHint) loginHint.hidden = on;
  };

  function setUrl() {
    const u = new URL(location.href);
    u.searchParams.delete("lang"); // la lingua è la pagina stessa (it nella radice, en in en/)
    if (current && app.dataset.view === "chat") u.searchParams.set("chat", current.id); else u.searchParams.delete("chat");
    history.replaceState(null, "", u);
  }

  const isOn = (c) => !!current && current.id === c.id && !narrow.matches;
  const itemHtml = (c) => {
    const [n, d] = c[lang()];
    return `<span class="chat-icon">${ICONS[c.icon]}</span><span class="chat-item-text"><strong>${esc(n)}</strong><small>${esc(d)}</small></span>`;
  };
  function renderList() {
    list.innerHTML = CHATS.map((c) => {
      const on = isOn(c);
      return `<button type="button" class="chat-item${on ? " on" : ""}" data-chat="${c.id}"${on ? ' aria-current="true"' : ""}>${itemHtml(c)}</button>`;
    }).join("");
    if (guideBtn) {
      guideBtn.innerHTML = itemHtml(GUIDE);
      guideBtn.classList.toggle("on", isOn(GUIDE));
      if (isOn(GUIDE)) guideBtn.setAttribute("aria-current", "true"); else guideBtn.removeAttribute("aria-current");
    }
  }

  function renderHead() {
    if (!current) return;
    const [n, d] = current[lang()];
    nameEl.textContent = n;
    descEl.textContent = d;
    icon.innerHTML = ICONS[current.icon];
  }

  // Un giscus nuovo per ogni chat: così l'accesso con GitHub riporta alla chat giusta.
  function load(chat) {
    document.querySelectorAll("script[data-giscus-chat]").forEach((s) => s.remove());
    box.innerHTML = "";
    const s = document.createElement("script");
    const attrs = {
      "data-repo": GISCUS.repo, "data-repo-id": GISCUS.repoId,
      "data-category": GISCUS.category, "data-category-id": GISCUS.categoryId,
      "data-mapping": "specific", "data-term": chat.term, "data-strict": "1",
      "data-reactions-enabled": "0", "data-emit-metadata": "0",
      "data-input-position": "bottom", // dal più vecchio al più nuovo, casella per scrivere in fondo
      "data-theme": giscusTheme(), "data-lang": lang(), "data-giscus-chat": chat.id,
    };
    for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
    s.src = "https://giscus.app/client.js";
    s.crossOrigin = "anonymous";
    s.async = true;
    document.body.appendChild(s);
  }

  function open(id) {
    current = ITEMS.find((c) => c.id === id) || CHATS[0];
    const isGuide = current === GUIDE;
    stick = !isGuide;
    jump.hidden = true;
    app.dataset.view = "chat";
    app.classList.toggle("in-guide", isGuide);
    document.body.classList.toggle("in-chat", narrow.matches);
    renderList();
    renderHead();
    setUrl();
    if (guide) guide.hidden = !isGuide;
    if (note) note.hidden = isGuide;
    if (isGuide) {
      // la Guida al posto della chat: giscus si toglie, si legge dall'inizio
      document.querySelectorAll("script[data-giscus-chat]").forEach((s) => s.remove());
      box.innerHTML = "";
      scroll.scrollTop = 0;
    } else {
      load(current);
    }
  }

  function showList() {
    app.dataset.view = "list";
    document.body.classList.remove("in-chat");
    renderList();
    setUrl();
  }

  // la chat resta in fondo quando giscus cresce (messaggi caricati, casella che si allunga)
  new ResizeObserver(() => { if (stick) scroll.scrollTop = scroll.scrollHeight; }).observe(box);
  scroll.addEventListener("scroll", () => {
    if (current === GUIDE) return;
    stick = scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight - 48;
    jump.hidden = stick;
  });
  jump.addEventListener("click", () => {
    stick = true;
    jump.hidden = true;
    scroll.scrollTo({ top: scroll.scrollHeight, behavior: "smooth" });
  });
  list.addEventListener("click", (e) => {
    const b = e.target.closest("[data-chat]");
    if (b) open(b.dataset.chat);
  });
  if (back) back.addEventListener("click", showList);
  if (guideBtn) guideBtn.addEventListener("click", () => open(GUIDE.id));
  // «Scrivici»: il modulo e il suo codice (scrivici.js) si caricano solo alla prima apertura
  const writeBtn = document.getElementById("write-open");
  if (writeBtn) writeBtn.addEventListener("click", () => {
    if (window.PA3D_Scrivici) return window.PA3D_Scrivici.open();
    const s = document.createElement("script");
    s.src = new URL("scrivici.js", SITO).href;
    s.onload = () => window.PA3D_Scrivici && window.PA3D_Scrivici.open();
    document.head.appendChild(s);
  });

  // iPhone con la tastiera aperta: la pagina si accorcia alla parte visibile, così la casella per
  // scrivere (in fondo alla chat) resta in vista sopra la tastiera
  const vv = window.visualViewport;
  if (vv) {
    const fit = () => {
      const kb = window.innerHeight - vv.height > 80; // tastiera aperta
      document.body.style.height = kb ? vv.height + "px" : "";
      document.body.style.transform = kb && vv.offsetTop ? `translateY(${vv.offsetTop}px)` : "";
      if (stick) scroll.scrollTop = scroll.scrollHeight;
    };
    vv.addEventListener("resize", fit);
    vv.addEventListener("scroll", fit);
  }

  if (signout) signout.addEventListener("click", () => {
    try { localStorage.removeItem("giscus-session"); } catch (_) {}
    refreshSignout();
    if (current && current !== GUIDE) load(current);
  });
  // giscus salva o toglie l'accesso dopo i suoi messaggi: si ricontrolla subito dopo
  window.addEventListener("message", (e) => { if (e.origin === "https://giscus.app") setTimeout(refreshSignout, 0); });
  window.addEventListener("storage", (e) => { if (e.key === null || e.key === "giscus-session") refreshSignout(); });
  // tema cambiato (pulsante sole/luna o sistema): giscus si aggiorna senza ricaricare
  document.addEventListener("pa3d-tema", () => toGiscus({ theme: giscusTheme() }));
  computer.addEventListener("change", () => toGiscus({ theme: giscusTheme() }));

  // lingua cambiata con IT / EN (dopo testi.js): nomi delle chat e giscus nella nuova lingua
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    renderList();
    renderHead();
    setUrl();
    if (current !== GUIDE) toGiscus({ lang: lang() });
  }));

  // telefono ↔ computer (finestra ridimensionata)
  narrow.addEventListener("change", () => {
    if (!narrow.matches && app.dataset.view === "list") open(current ? current.id : CHATS[0].id);
    else { document.body.classList.toggle("in-chat", narrow.matches && app.dataset.view === "chat"); renderList(); }
  });

  // all'avvio: la chat dell'indirizzo (?chat=…); sul computer la prima, sul telefono l'elenco
  const q = new URLSearchParams(location.search).get("chat");
  if (q || !narrow.matches) open(q || CHATS[0].id); else showList();
  refreshSignout();
})();
