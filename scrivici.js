// «Scrivici» dal sito (pagina Community): messaggio privato a Dero, senza account, su Sentry
// ESATTAMENTE come «Scrivici» dell'app (app/src/segnalazioni.rs): stesso progetto, stesso titolo
// «Segnalazione: …» / «Idea: …», stesso tag `tipo` (segnalazione / idea), un caso a sé per
// messaggio (così parte la stessa email). In più il tag `origine: sito`.
// Niente libreria di Sentry: una sola richiesta all'indirizzo pubblico del progetto (il DSN è
// pubblico per natura, serve solo a inviare). Dalla 2.3.4 il sito ha una CHIAVE SUA (stesso
// progetto `rust`, diversa da quella dell'app): se il sito venisse usato per abusi, da Sentry si
// disattiva solo questa e l'app continua a inviare. Questo file lo carica community.js solo quando si
// apre il modulo. Dati: testo, tipo, email solo se scritta, lingua, pagina e browser.
// Anti-abuso (per non consumare la quota gratuita di Sentry): al massimo 3 messaggi l'ora e 6 al
// giorno da questo browser, 20 secondi tra un invio e l'altro; i programmi automatici (casella
// nascosta compilata o invio entro 3 secondi dall'apertura) ricevono «inviato» ma non parte nulla.
(function () {
  "use strict";
  const SENTRY = {
    key: "f6a5cf7c222215572e3c013ebf232bd9", // chiave solo del sito (2.3.4); l'app usa la sua
    host: "o4512500415397888.ingest.de.sentry.io",
    project: "4512500418281552",
  };
  const MAX_TEXT = 2000;
  const LIMITS = { hour: 3, day: 6, gapMs: 20000, humanMs: 3000 };
  const STORE = "pa3d-scrivici"; // orari degli invii riusciti, solo in questo browser

  const T = {
    it: {
      ph_problem: "Cosa è successo? Bastano due righe.",
      ph_idea: "La tua idea: cosa cambieresti o aggiungeresti?",
      empty: "Scrivi prima il messaggio.",
      sending: "Invio…",
      sent: "Messaggio inviato. Grazie!",
      failed: "Non inviato: controlla la connessione e riprova.",
      limit: "Hai già inviato alcuni messaggi: grazie! Riprova più tardi.",
    },
    en: {
      ph_problem: "What happened? A couple of lines is enough.",
      ph_idea: "Your idea: what would you change or add?",
      empty: "Write your message first.",
      sending: "Sending…",
      sent: "Message sent. Thank you!",
      failed: "Not sent: check your connection and try again.",
      limit: "You've already sent a few messages: thank you! Try again later.",
    },
  };
  const lang = () => (document.documentElement.lang === "en" ? "en" : "it");
  const t = (k) => T[lang()][k];

  const dlg = document.getElementById("write");
  if (!dlg) return;
  const text = document.getElementById("write-text");
  const email = document.getElementById("write-email");
  const msg = document.getElementById("write-msg");
  const send = document.getElementById("write-send");
  const kinds = dlg.querySelectorAll("[data-kind]");
  let kind = "problema";
  let openedAt = 0;
  let sentHere = []; // se la memoria del browser non c'è (navigazione privata), vale per la pagina

  function history() {
    let list = sentHere;
    try { list = JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (_) {}
    const now = Date.now();
    return (Array.isArray(list) ? list : []).filter((t) => typeof t === "number" && now - t < 864e5);
  }
  function remember(list) {
    sentHere = list;
    try { localStorage.setItem(STORE, JSON.stringify(list)); } catch (_) {}
  }
  function tooMany() {
    const list = history();
    const now = Date.now();
    return list.length >= LIMITS.day ||
      list.filter((t) => now - t < 36e5).length >= LIMITS.hour ||
      (list.length > 0 && now - Math.max(...list) < LIMITS.gapMs);
  }

  function hex(n) {
    const a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function show(k, cls) {
    msg.textContent = k ? t(k) : "";
    msg.className = "write-msg" + (cls ? " " + cls : "");
    msg.hidden = !k;
  }
  function setKind(k) {
    kind = k === "idea" ? "idea" : "problema";
    kinds.forEach((b) => b.setAttribute("aria-checked", String(b.dataset.kind === kind)));
    text.placeholder = t(kind === "idea" ? "ph_idea" : "ph_problem");
  }

  // L'evento, uguale a quello dell'app (report_event in app/src/segnalazioni.rs).
  function sentryEvent(id, body, mail) {
    const isIdea = kind === "idea";
    const title = body.split("\n")[0].slice(0, 80);
    const ev = {
      event_id: id,
      timestamp: Date.now() / 1000,
      platform: "javascript",
      level: "info",
      environment: /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? "sviluppo" : "production",
      message: { formatted: (isIdea ? "Idea" : "Segnalazione") + ": " + title },
      fingerprint: [isIdea ? "idea" : "segnalazione", id], // un caso a sé (e un'email a Dero)
      tags: {
        tipo: isIdea ? "idea" : "segnalazione",
        origine: "sito",
        lingua: lang(),
        pagina: location.pathname.split("/").pop() || "index.html",
      },
      extra: { testo: body },
      // indirizzo senza parametri (niente accesso giscus o altro), browser per capire i problemi
      request: { url: location.origin + location.pathname, headers: { "User-Agent": navigator.userAgent } },
    };
    if (mail.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) ev.user = { email: mail };
    return ev;
  }

  async function submit() {
    const body = text.value.trim().slice(0, MAX_TEXT);
    if (!body) { show("empty", "bad"); text.focus(); return; }
    if (tooMany()) { show("limit", "bad"); return; }
    // programma automatico: casella nascosta compilata o invio troppo rapido → finto «inviato»
    const trap = document.getElementById("write-site");
    if ((trap && trap.value) || Date.now() - openedAt < LIMITS.humanMs) { text.value = ""; show("sent", "ok"); return; }
    const id = hex(16);
    const dsn = `https://${SENTRY.key}@${SENTRY.host}/${SENTRY.project}`;
    const envelope = JSON.stringify({ event_id: id, sent_at: new Date().toISOString(), dsn }) + "\n" +
      JSON.stringify({ type: "event" }) + "\n" + JSON.stringify(sentryEvent(id, body, email.value.trim()));
    send.disabled = true;
    show("sending");
    try {
      // text/plain: richiesta «semplice», come fa la libreria di Sentry nei browser
      const r = await fetch(`https://${SENTRY.host}/api/${SENTRY.project}/envelope/?sentry_key=${SENTRY.key}&sentry_version=7&sentry_client=printalarm3d-sito%2F1`,
        { method: "POST", body: envelope, headers: { "Content-Type": "text/plain;charset=UTF-8" }, referrerPolicy: "origin" });
      if (!r.ok) throw new Error(String(r.status));
      remember(history().concat(Date.now()));
      text.value = "";
      show("sent", "ok");
    } catch (_) {
      show("failed", "bad");
    } finally {
      send.disabled = false;
    }
  }

  kinds.forEach((b) => b.addEventListener("click", () => { setKind(b.dataset.kind); text.focus(); }));
  send.addEventListener("click", submit);
  document.getElementById("write-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // clic fuori dal riquadro
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    setKind(kind);
    if (!msg.hidden) msg.hidden = true;
  }));

  window.PA3D_Scrivici = {
    open() {
      setKind(kind);
      show(null);
      openedAt = Date.now();
      if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
      setTimeout(() => text.focus(), 50);
    },
  };
})();
