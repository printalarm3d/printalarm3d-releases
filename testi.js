// Testi del sito di PrintAlarm 3D.
// L'italiano è scritto direttamente nelle pagine HTML (attributi data-t…); qui c'è l'inglese.
// Dal 30/11/2026 (SEO) ogni lingua ha le sue pagine: italiano nella radice, inglese in en/, scritte da
// scripts/sito-statico.mjs con i testi già dentro (questo file gli dà l'inglese e i testi comuni).
// Qui, nella pagina: il pulsante IT | EN porta all'altra lingua e, se il browser è in un'altra lingua,
// una riga in cima lo suggerisce (niente rimandi automatici). Niente cookie.
// Tema chiaro/scuro: scuro di partenza (Dero, 27/11), oppure quello scelto col pulsante sole/luna,
// che il browser ricorda (memoria del browser, voce «pa3d-tema», solo su questo dispositivo). Lo
// applica già lo script in testa a ogni pagina, prima di disegnarla; qui il pulsante.
(function () {
  "use strict";
  const NB = " "; // spazio che non va a capo (nomi da tenere uniti)

  // TESTI COMUNI (2.3.4): pagina principale (Come si usa, Installazione, Cosa serve) e Guida della
  // Community usano gli stessi testi, scritti SOLO QUI in italiano e inglese (niente doppioni).
  // Nelle pagine c'è solo il segnaposto con data-t.
  const COMUNI = {
    it: {
      s1_t: `Fai lo slice`,
      s1_d: `Apri PrintAlarm${NB}3D, o tienila aperta. In Bambu${NB}Studio carica il progetto e fai lo slice.`,
      s2_t: `Scegli l'orario`,
      s2_d: `Scegli l'orario che preferisci e premi OK.`,
      s3_t: `Stampa`,
      s3_d: `In Bambu${NB}Studio premi Stampa e poi Invia, con le tue impostazioni di sempre.`,
      tip: `Fino alla partenza la stampante resta riservata alla stampa programmata.<br>Se ti serve prima, annullala dalla stampante o da Bambu${NB}Handy.`,
      install_title: `Installazione`,
      i1: `Apri il file scaricato e trascina <b>PrintAlarm${NB}3D</b> in <b>Applicazioni</b>.`,
      i2: `Apri l'app. La prima volta il Mac la blocca: premi <b>Fine</b>.`,
      i3: `Vai in <b>Impostazioni di Sistema${NB}› Privacy e${NB}sicurezza</b>, in basso premi <b>Apri${NB}comunque</b> e conferma con la password del Mac.`,
      install_note: `Serve solo la prima volta.`,
      req_title: `Cosa serve`,
      r1: `Un Mac con macOS${NB}11 o successivo`,
      r2: `Bambu${NB}Studio`,
      r3: `Una stampante Bambu${NB}Lab, in modalità normale (cloud)`,
    },
    en: {
      s1_t: "Slice",
      s1_d: `Open PrintAlarm${NB}3D, or keep it open. In Bambu${NB}Studio, load your project and slice it.`,
      s2_t: "Choose the time",
      s2_d: "Choose the time you like and press OK.",
      s3_t: "Print",
      s3_d: `In Bambu${NB}Studio, press Print${NB}plate and then Send, with your usual settings.`,
      tip: `Until it starts, the printer is reserved for the scheduled print.<br>If you need it sooner, cancel it from the printer or Bambu${NB}Handy.`,
      install_title: "Install",
      i1: `Open the downloaded file and drag <b>PrintAlarm${NB}3D</b> to <b>Applications</b>.`,
      i2: "Open the app. The first time, your Mac blocks it: press <b>Done</b>.",
      i3: `Go to <b>System Settings${NB}› Privacy${NB}&amp;${NB}Security</b>, press <b>Open${NB}Anyway</b> at the bottom and confirm with your Mac password.`,
      install_note: "Only needed the first time.",
      req_title: "What you need",
      r1: `A Mac with macOS${NB}11 or later`,
      r2: `Bambu${NB}Studio`,
      r3: `A Bambu${NB}Lab printer in normal (cloud) mode`,
    },
  };

  const EN = {
    // pagina principale
    page_title: "PrintAlarm 3D: schedule your Bambu Lab prints on Mac",
    page_desc: "Pick a time, hit Send and the printer starts on its own. No LAN-only or Developer Mode needed.",
    claim: `Your Bambu${NB}Lab prints start at${NB}the${NB}time you choose.`,
    sub: `Choose the time, press${NB}Send and go to sleep!<br>The printer waits and starts on${NB}its${NB}own.`,
    download: "Download for Mac",
    download_app: `Download PrintAlarm${NB}3D`, // pulsante in alto nella Community (Dero, 27/11)
    mobile_msg: `PrintAlarm${NB}3D is${NB}a${NB}Mac${NB}app`,
    send_link: "Send me the link for my Mac",
    link_copied: "Link copied: open it on your Mac",
    link_manual: "Open this link on your Mac:",
    dl_note: `macOS${NB}11 or later`,
    go_link: `How to schedule a${NB}print in${NB}Bambu${NB}Studio to${NB}start at a${NB}specific${NB}time`, // collegamento dalla home alla pagina-guida

    // pagina-guida «stampa a un orario» (fase 4, 11/12/2026; italiano approvato da Dero)
    go_page_title: "Can you schedule a print in Bambu Studio? Yes, with a Mac app",
    go_page_desc: "Bambu Studio has no start timer. PrintAlarm 3D adds one on Mac: slice and send as usual, pick the time, and the printer starts on its own. No settings to change.",
    go_h1: `How to schedule a${NB}print in${NB}Bambu${NB}Studio to${NB}start at a${NB}specific${NB}time`, // a capo mai dopo «a», «in» o «to» (§4bis)
    go_intro: `Bambu${NB}Studio and Bambu${NB}Handy have no option to choose when a print starts. With PrintAlarm${NB}3D, a Mac app, you pick the time after slicing: the printer waits without heating up and starts on${NB}its${NB}own.`,
    go_how_t: `How to do it with PrintAlarm${NB}3D`,
    go_qa_t: "Questions and answers",
    go_q1: `How do I schedule a print to start at a specific time in Bambu${NB}Studio?`,
    go_a1: `Bambu${NB}Studio has no timer or setting for this: when you press Send, the print starts right away. Bambu${NB}Handy has no scheduled start either (checked in November 2026). With PrintAlarm${NB}3D you pick the time after slicing, then press Print${NB}plate and Send as usual.`,
    go_q2: "Can I delay the print start?",
    go_a2: `Yes. With PrintAlarm${NB}3D you get a delayed start: pick the start time (“Start at”) or how long to wait (“Start in”, up to 99${NB}hours 59${NB}minutes).`,
    go_q8: "Can I postpone a print so it finishes at a specific time?",
    go_a8: `Yes, with “Done by”: choose when you want the print finished and the app works out the start time from the print time estimated by Bambu${NB}Studio.`,
    go_q3: "Do I need LAN-only mode or Developer Mode?",
    go_a3: `No. The printer stays in normal cloud mode and Bambu${NB}Handy keeps working as usual. You don't have to change any settings in Bambu${NB}Studio or on the printer.`,
    go_q4: "What does the printer do while it waits?",
    go_a4: `It receives the job right away and waits without heating the bed or the nozzle. At the chosen time it starts on its own. Until then the printer is reserved for the scheduled print: if you need it sooner, cancel it from the printer or Bambu${NB}Handy.`,
    go_q5: "Can I do it without an app, with a pause in the G-code?",
    go_a5: "Yes. You can add a wait by hand at the start of the G-code. It works, but each time you have to work out how many seconds to wait and edit the file.",
    go_q6: "Are there other tools that can do this?",
    go_a6: `Yes. Some, like BambuScheduler and Bambuddy, require putting the printer in <span class="nw">LAN-only</span> mode or Developer Mode. SimplyPrint lets you schedule prints on its paid plans, with a bridge device. PrintAlarm${NB}3D works alongside Bambu${NB}Studio and leaves the printer in cloud mode.`,
    go_q9: "Does it work with my printer?",
    go_a9: `It works with Bambu${NB}Lab printers used with Bambu${NB}Studio in normal (cloud) mode: A1, A1${NB}mini, A2L, P1P, P1S, P2S, P3C, X1, X1${NB}Carbon, X1E, H2C, H2D, H2D${NB}Pro, H2S, H3C and X2D. We tested it live on the X2D; for the other models we checked the official Bambu${NB}Studio profiles.`,
    go_q7: "What do I need?",
    go_a7: `A Mac, Bambu${NB}Studio for Mac (OrcaSlicer is not supported) and a Bambu${NB}Lab printer in normal (cloud) mode. At start time the printer must be on (standby is fine) and the build plate empty.`,
    go_more: 'Step-by-step installation and use are in the <a href="community.html?chat=guida">Community Guide</a>.',
    shot_alt: "PrintAlarm 3D app window on Mac",
    how_title: "How to use it",
    not_affiliated: `PrintAlarm 3D is an independent app, not${NB}affiliated${NB}with${NB}Bambu${NB}Lab.`,
    legal_link: "Legal & privacy",
    go_foot: `Schedule a print in Bambu${NB}Studio`, // fondo di tutte le pagine (11/12/2026)
    community_link: "Community",
    theme_label: "Light or dark theme",
    cb_text: `Ideas, feedback and questions about PrintAlarm${NB}3D.<br>Read what others write and${NB}have${NB}your${NB}say.`,
    cb_go: "Go to the Community",
    // pagina Community (chat)
    c_page_title: "Guide, FAQ and Community — PrintAlarm 3D",
    c_page_desc: "PrintAlarm 3D guide: installation, use and FAQ. In the Community you can ask for help and suggest ideas.",
    c_title: "Community",
    c_sub: "To write, sign in with GitHub.",
    c_chats: "Chats",
    c_back: "Chats",
    c_jump: "Latest messages",
    c_note: "Chats are public: don't share personal data.",
    c_signout: "Sign out",
    c_signout_hint: "Disconnect your GitHub account",
    // Guida (i testi in comune con la pagina principale sono in COMUNI)
    g_first_t: "First launch",
    g_first_1: "The first time you open it, the app shows you how it works in a few steps.",
    g_first_2: `It suggests opening it when the computer starts: that way it's always ready when you open Bambu${NB}Studio.`,
    g_first_3: "It asks whether to send the technical details of errors automatically: no file names, prints or personal data. You can change this in Settings.",
    g_first_4: `The window stays on top, next to Bambu${NB}Studio. If you close it, reopen it from the PrintAlarm${NB}3D icon in the menu bar at the top.`,
    g_plan_t: "Schedule a print",
    g_plan_modes: "You can choose “Start at” (an exact time), “Start in” (how long from now) or “Done by” (when you want it finished).",
    g_plan_go: `More questions about scheduled starts: <a href="programmare-stampa-bambu-lab.html">how to schedule a print in Bambu${NB}Studio to start at a specific time</a>.`,
    g_plan_ready: "Press Send once the app says “Ready”: if you send it earlier, the print starts right away.",
    g_cancel_t: "Cancel",
    g_cancel_1: "Before sending: press “Cancel time” in the app.",
    g_cancel_2: `After sending, the print is already on the printer: to cancel it, stop it from Bambu${NB}Handy, Bambu${NB}Studio or the printer.`,
    g_cancel_3: `PrintAlarm${NB}3D isn't connected to the printer: it shows the times estimated by Bambu${NB}Studio and doesn't see pauses or cancellations made from the printer or Bambu${NB}Handy.`,
    g_warn_t: "Important notes",
    g_warn_power: "Leave the printer on: standby is fine, just don't use the power switch.",
    g_warn_plate: "At start time the build plate must be empty.",
    g_warn_busy: `During the wait the printer shows as busy and doesn't accept other jobs: if you send another one, Bambu${NB}Studio blocks it by itself with “The printer is busy on other print job”.`,
    g_warn_outage: "If the power goes out during the wait, check the printer before scheduling again.",
    g_warn_light: `During the wait the chamber light stays on: you can turn it off from Bambu${NB}Handy. The print still starts at the chosen time, and the printer turns the light back on by${NB}itself when it starts. When you turn it off, the printer warns that AI monitoring isn't guaranteed without light: that's normal.`,
    g_faq_t: "FAQ",
    w_title: "Write to us",
    w_hint: "Problem or idea, privately",
    w_close: "Close",
    w_kind: "Message type",
    w_problem: "Problem",
    w_idea: "Idea",
    w_email: "Your email (optional, so we can reply)",
    w_note: "Only we receive it, it's not public.",
    w_send: "Send",

    // note legali (stesso testo dell'app, più la parte sul sito)
    legal_page_title: "Legal & privacy — PrintAlarm 3D",
    legal_page_desc: "Legal notes and privacy for PrintAlarm 3D, the Mac app for scheduled prints with Bambu Studio: what data it uses, trademarks, compatibility and contact.",
    legal_title: "Legal & privacy",
    l_app_t: "What the app does",
    l_app_d: "<p>After you load your project in Bambu Studio and slice it, when you choose a time PrintAlarm 3D adds a wait at the start of the print file created by the slice: the printer receives the file, waits and starts at the chosen time. The wait is removed from the Bambu Studio file three minutes after Send (so a second send also starts at the chosen time), or earlier if you cancel, if the time passes or if you quit the app. If you don't choose a time, the app touches nothing.</p><p>PrintAlarm 3D does not talk to the printer and does not change printer, Bambu Studio or computer settings.</p>",
    l_tm_t: "Trademarks",
    l_tm_d: "<p>Bambu Lab and Bambu Studio are trademarks of their respective owners. PrintAlarm 3D is an independent app, compatible with Bambu Lab printers: it is not affiliated with or endorsed by Bambu Lab.</p>",
    l_saved_t: "Data saved on your computer",
    l_saved_d: "<p>The app's folder keeps: language and preferences, window position, the chosen time and the “Scheduled” list (name, preview and times of each print; of finished prints only the last 3 are kept, for up to 7 days), the license key with this Mac's activation (the code Polar gives it when you activate it) and the free-print count.</p><p>From Bambu Studio the app only reads its version number, to warn you if we haven't tested it yet, and the temporary slice files and the file prepared when you press Send, to check the wait. It does not read settings, logs or the printer access code.</p>",
    l_sent_t: "Data sent",
    l_sent_d: "<p>Updates and notices: at startup, once an hour and when you open its window (at most every 10 minutes) the app reads from the PrintAlarm 3D website (printalarm3d.deroarts.com, hosted by Cloudflare, Inc.; if it doesn't respond, from its copy on GitHub, GitHub, Inc.) the latest version number and a short notices file, and downloads the update from GitHub only if you press “Update”.</p><p>To count the 5 free prints, the app sends a code for your Mac, computed so that it can't be traced back to the Mac, with no name, email or other data of yours. It is kept only for this purpose, on Cloudflare's servers.</p><p>License: if you enter a key, the app checks it with Polar (Polar Software, Inc.), together with the same Mac code, when you activate or deactivate it and then once a day.</p><p>Errors, only if you agree (Settings › Send errors automatically): when something goes wrong, the app sends Sentry (Functional Software, Inc., data in the European Union) the technical details of the error: app, macOS and Bambu Studio versions, Mac model and the point in the program where it happened. They are used only to find and fix problems.</p><p>Write to us (problem or idea): when you press Send, the app sends Sentry the text you write and the type of message, your email if you enter it (only to reply to you), the same technical details and the app's state (for example whether a time is chosen).</p><p>With these requests Cloudflare, GitHub, Polar and Sentry receive the computer's IP address, as when visiting a website. Nothing else: the app sends no file names, prints or other personal data.</p>",
    l_site_t: "This website",
    l_site_d: "<p>This website uses no cookies of its own and no statistics cookies: fonts and images are hosted on the site itself. To know how many visits it gets, it uses Cloudflare Web Analytics (Cloudflare, Inc.) anonymous statistics, with no cookies and no personal data. Cloudflare may only set a technical security cookie (cf_clearance) when it needs to check that a visitor is not an automated program. It is hosted on Cloudflare Pages (Cloudflare, Inc.) at printalarm3d.deroarts.com, with a copy on GitHub Pages (GitHub, Inc.): they log visitors' IP addresses for security reasons. The app file is downloaded from GitHub. If you choose the light or dark theme, your browser remembers it on this device only.</p><p>The Community page shows GitHub Discussions (GitHub, Inc.) through giscus (giscus.app, a free and open source service): when you open it, giscus and GitHub receive the computer's IP address. No account is needed to read; to write you sign in with GitHub, and the sign-in is stored only in your browser. What you write there is public.</p><p>“Write to us” on the Community page: when you press Send, the site sends Sentry (Functional Software, Inc., data in the European Union) the text you write, the type of message (problem or idea), your email if you enter it (only to reply to you), the page language and address, and the type of browser. Only we receive it and it is not public; Sentry receives the computer's IP address, as when visiting a website. To prevent abuse, your browser remembers only the times of your messages, on this device only.</p>",
    l_use_t: "Use",
    l_use_d: "<p>PrintAlarm 3D is in active development: it is improved and updated regularly. It is provided as is and without warranty.</p><p>The app may show notices, ask to be updated to continue, or be paused remotely: while paused it doesn't schedule prints and Bambu Studio prints right away, as usual.</p><p>Times are estimates: the start may vary by a few seconds, the end is the one estimated by Bambu Studio. At start time the printer must be on and the plate clear.</p>",
    l_compat_t: "Compatibility",
    l_compat_d: "<p>PrintAlarm 3D is an independent app, not affiliated with Bambu Lab, and it works by relying on the current behavior of Bambu Studio and Bambu Lab printers. Future updates to Bambu Studio, the firmware or Bambu Lab services, beyond our control, could limit or prevent it from working, even permanently. For this reason, continued operation over time is not guaranteed. The app is provided “as is”.</p>",
    l_contact_t: "Contact",
    l_contact_d: "<p>For support, questions or requests about your data (for example deleting a message you sent) write to <a href=\"mailto:printalarm3d@gmail.com\">printalarm3d@gmail.com</a>, in English or Italian.</p>",
    l_lic_t: "License",
    l_lic_d: "<p>© 2026 Davide De Rose – DeroArts. All rights reserved. Copying, modifying or redistributing is not allowed.</p><p>Inter typeface © The Inter Project Authors (<a href=\"fonts/Inter-OFL.txt\">SIL Open Font License 1.1</a>). Michroma typeface © The Michroma Project Authors (<a href=\"fonts/Michroma-OFL.txt\">SIL Open Font License 1.1</a>).</p>",
  };

  // dati per scripts/sito-statico.mjs (pagine con i testi già dentro, in italiano e in inglese)
  if (typeof window !== "undefined") window.PA3D_TESTI = { COMUNI, EN };
  if (typeof document === "undefined") return;

  // IT | EN: l'altra lingua è un'altra pagina; si tengono chat e sezione (?chat=…, #…)
  const lang = document.documentElement.lang || "it";   // it, en; de ed es solo nella pagina-guida
  const qs = () => { const q = new URLSearchParams(location.search); q.delete("lang"); const s = q.toString(); return s ? "?" + s : ""; };
  document.querySelectorAll("a[data-lang]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    if (a.dataset.lang !== lang) location.href = a.getAttribute("href") + qs() + location.hash;
  }));
  // browser in un'altra lingua (e nessuna lingua scelta nell'indirizzo): una riga in cima porta alla pagina
  // nella lingua del browser, se c'è (la pagina-guida è anche in tedesco e spagnolo); dalle pagine italiane,
  // altrimenti, a quella inglese. Niente rimandi automatici: i motori di ricerca devono vedere tutte le pagine.
  const browser = ((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
  const other = browser && browser !== lang
    ? document.querySelector(`a[data-lang="${browser}"]`) || (lang === "it" ? document.querySelector('a[data-lang="en"]') : null)
    : null;
  const ANCHE = { it: "Questa pagina è anche in italiano →", en: "This page is also in English →",
    de: "Diese Seite gibt es auch auf Deutsch →", es: "Esta página también está en español →" };
  if (other && !new URLSearchParams(location.search).has("lang")) {
    const hint = document.createElement("a");
    hint.className = "lang-hint";
    hint.setAttribute("data-nosnippet", ""); // Google legge le pagine con il browser in inglese: mai nel suo riassunto
    hint.lang = other.dataset.lang;
    hint.href = other.getAttribute("href") + qs() + location.hash;
    hint.textContent = ANCHE[other.dataset.lang];
    document.body.prepend(hint);
  }

  // Tema: il pulsante sole/luna passa da chiaro a scuro e il browser ricorda la scelta (senza una
  // scelta: scuro). Evento «pa3d-tema» per giscus; colore della barra del browser sul telefono.
  const root = document.documentElement;
  const store = (t) => { try { if (t) localStorage.setItem("pa3d-tema", t); } catch (_) {} };
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = t === "dark" ? "#1e1f22" : "#ffffff";
    document.dispatchEvent(new CustomEvent("pa3d-tema", { detail: t }));
  }
  document.querySelectorAll(".theme-btn").forEach((b) => b.addEventListener("click", () => {
    const t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    store(t);
    setTheme(t);
  }));

  // Telefono e tablet: «Mandami il link per il Mac» apre la condivisione del telefono (Mail, Messaggi,
  // Note, AirDrop…) con l'indirizzo di questa pagina nella sua lingua, pulito (canonical: niente
  // ?fbclid… dei social). Senza condivisione copia il link e lo dice; se nemmeno la copia riesce, lo
  // mostra da copiare a mano. Niente dati raccolti, nessun servizio esterno.
  const sendBtn = document.getElementById("send-link");
  const sendMsg = document.getElementById("send-link-msg");
  if (sendBtn && sendMsg) {
    const can = document.querySelector('link[rel="canonical"]');
    const url = can ? can.href : location.origin + location.pathname;
    const show = (kind) => {
      sendMsg.querySelectorAll("[data-msg]").forEach((s) => { s.hidden = s.dataset.msg !== kind; });
      clearTimeout(sendMsg._t);
      if (kind === "copied") sendMsg._t = setTimeout(() => show(""), 6000);
    };
    sendMsg.querySelector(".send-url").textContent = url.replace(/^https:\/\//, ""); // da scrivere a mano: più corto
    const copy = async () => {
      try { await navigator.clipboard.writeText(url); return true; } catch (_) {}
      // browser senza accesso agli appunti: copia "alla vecchia maniera"
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) {}
      ta.remove();
      return ok;
    };
    sendBtn.addEventListener("click", async () => {
      if (navigator.share) {
        try { await navigator.share({ title: "PrintAlarm 3D", url }); show(""); return; }
        catch (e) { if (e && e.name === "AbortError") return; } // chiusa senza scegliere: niente
      }
      show((await copy()) ? "copied" : "manual");
    });
  }
})();
