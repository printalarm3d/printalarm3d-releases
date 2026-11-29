// Testi del sito di PrintAlarm 3D.
// L'italiano è scritto direttamente nelle pagine HTML (attributi data-t…); qui c'è l'inglese.
// Lingua: ?lang=it|en nell'indirizzo, altrimenti quella del browser. Niente cookie.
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
      s3_d: `In Bambu${NB}Studio premi Stampa e poi Invia, con le tue impostazioni di sempre. Non è necessario che il computer rimanga acceso: la stampante partirà da sola all'ora scelta.`,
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
      s3_d: `In Bambu${NB}Studio, press Print${NB}plate and then Send, with your usual settings. Your computer doesn't need to stay on: the printer will start by itself at the chosen time.`,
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
    page_title: "PrintAlarm 3D — your Bambu Lab prints start at the time you choose",
    page_desc: "Mac app: your Bambu Lab prints start at the time you choose, even if the computer doesn't stay on.",
    claim: `Your Bambu${NB}Lab prints start at${NB}the${NB}time you choose.`,
    sub: `Choose the time, press${NB}Send and go to sleep!<br>The printer waits and starts on${NB}its${NB}own,<br>even if the computer doesn't${NB}stay${NB}on.`,
    download: "Download for Mac",
    download_app: `Download PrintAlarm${NB}3D`, // pulsante in alto nella Community (Dero, 27/11)
    mobile_msg: "Available for Mac: open this page on your computer",
    copy_link: "Copy link",
    link_copied: "Link copied",
    dl_note: `macOS${NB}11 or later`,
    shot_alt: "The PrintAlarm 3D window: start at 07:30 and the OK button",
    how_title: "How it works",
    not_affiliated: `PrintAlarm 3D is an independent app, not affiliated with Bambu${NB}Lab.`,
    legal_link: "Legal & privacy",
    community_link: "Community",
    theme_label: "Light or dark theme",
    cb_text: `Ideas, feedback and questions about PrintAlarm${NB}3D.<br>Read what others write and${NB}have${NB}your${NB}say.`,
    cb_go: "Go to the Community",
    // pagina Community (chat)
    c_page_title: "Community — PrintAlarm 3D",
    c_page_desc: "Ideas, feedback and questions about PrintAlarm 3D: read the community and join in with your GitHub account.",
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
    g_q1: "Do I need to leave the computer on?",
    g_a1: "No. Your computer doesn't need to stay on: the printer will start by itself at the chosen time.",
    g_q2: `Do I need to change any Bambu${NB}Studio or printer settings?`,
    g_a2: "No. The printer stays in normal (cloud) mode: no LAN mode, no developer mode, no settings to change.",
    g_q3: "What does “Sent without the wait” mean?",
    g_a3: `That the print starts right away, for example because you pressed Send before “Ready” or the slice changed just before. If you didn't want it right away, stop it from Bambu${NB}Handy, Bambu${NB}Studio or the printer.`,
    g_q4: "How does the app update?",
    g_a4: "When a new version comes out, the app offers it to you: press “Update”, it installs in a few seconds and reopens on its own.",
    g_q7: "Where do I find my license key?",
    g_a7: `On the page that opens after payment, or in the <a href="https://polar.sh/printalarm-3d/portal" target="_blank" rel="noopener">Polar customer portal</a> (link also in your purchase email). Enter it in PrintAlarm${NB}3D with “Enter key”: no need to keep it, the app remembers it.`,
    g_q5: "Does it work on Windows?",
    g_a5: "For now, only on Mac.",
    g_q6: "I have a problem or an idea: where do I write?",
    g_a6: "In the “Questions & help” and “Ideas & requests” chats, or privately with “Write to us”.",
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
    legal_title: "Legal & privacy",
    l_app_t: "What the app does",
    l_app_d: "<p>After you load your project in Bambu Studio and slice it, when you choose a time PrintAlarm 3D adds a wait at the start of the print file created by the slice: the printer receives the file, waits and starts at the chosen time. The wait is removed from the Bambu Studio file three minutes after Send (so a second send also starts at the chosen time), or earlier if you cancel, if the time passes or if you quit the app. If you don't choose a time, the app touches nothing.</p><p>PrintAlarm 3D does not talk to the printer and does not change printer, Bambu Studio or computer settings.</p>",
    l_tm_t: "Trademarks",
    l_tm_d: "<p>Bambu Lab and Bambu Studio are trademarks of their respective owners. PrintAlarm 3D is an independent app, compatible with Bambu Lab printers: it is not affiliated with or endorsed by Bambu Lab.</p>",
    l_saved_t: "Data saved on your computer",
    l_saved_d: "<p>The app's folder keeps: language and preferences, window position, the chosen time and the “Scheduled” list (name, preview and times of each print; of finished prints only the last 3 are kept, for up to 7 days), the license key and the free-print count.</p><p>From Bambu Studio the app only reads the temporary slice files and the file prepared when you press Send, to check the wait. It does not read settings, logs or the printer access code.</p>",
    l_sent_t: "Data sent",
    l_sent_d: "<p>Updates and notices: at startup, once an hour and when you open its window (at most every 10 minutes) the app reads from the PrintAlarm 3D website (printalarm3d.deroarts.com, hosted by Cloudflare, Inc.; if it doesn't respond, from its copy on GitHub, GitHub, Inc.) the latest version number and a short notices file, and downloads the update from GitHub only if you press “Update”.</p><p>To count the 5 free prints, the app sends a code for your Mac, computed so that it can't be traced back to the Mac, with no name, email or other data of yours. It is kept only for this purpose, on Cloudflare's servers.</p><p>License: if you enter a key, the app checks it with Polar (Polar Software, Inc.), together with the same Mac code, when you activate or deactivate it and then once a day.</p><p>Errors, only if you agree (Settings › Send errors automatically): when something goes wrong, the app sends Sentry (Functional Software, Inc., data in the European Union) the technical details of the error: app, macOS and Bambu Studio versions, Mac model and the point in the program where it happened. They are used only to find and fix problems.</p><p>Write to us (problem or idea): when you press Send, the app sends Sentry the text you write and the type of message, your email if you enter it (only to reply to you), the same technical details and the app's state (for example whether a time is chosen).</p><p>With these requests Cloudflare, GitHub, Polar and Sentry receive the computer's IP address, as when visiting a website. Nothing else: the app sends no file names, prints or other personal data.</p>",
    l_site_t: "This website",
    l_site_d: "<p>This website uses no cookies or analytics: fonts and images are hosted on the site itself. It is hosted on Cloudflare Pages (Cloudflare, Inc.) at printalarm3d.deroarts.com, with a copy on GitHub Pages (GitHub, Inc.): they log visitors' IP addresses for security reasons. The app file is downloaded from GitHub. If you choose the light or dark theme, your browser remembers it on this device only.</p><p>The Community page shows GitHub Discussions (GitHub, Inc.) through giscus (giscus.app, a free and open source service): when you open it, giscus and GitHub receive the computer's IP address. No account is needed to read; to write you sign in with GitHub, and the sign-in is stored only in your browser. What you write there is public.</p><p>“Write to us” on the Community page: when you press Send, the site sends Sentry (Functional Software, Inc., data in the European Union) the text you write, the type of message (problem or idea), your email if you enter it (only to reply to you), the page language and the type of browser. Only we receive it and it is not public; Sentry receives the computer's IP address, as when visiting a website. To prevent abuse, your browser remembers only the times of your messages, on this device only.</p>",
    l_use_t: "Use",
    l_use_d: "<p>PrintAlarm 3D is in active development: it is improved and updated regularly. It is provided as is and without warranty.</p><p>The app may show notices, ask to be updated to continue, or be paused remotely: while paused it doesn't schedule prints and Bambu Studio prints right away, as usual.</p><p>Times are estimates: the start may vary by a few seconds, the end is the one estimated by Bambu Studio. At start time the printer must be on and the plate clear.</p>",
    l_compat_t: "Compatibility",
    l_compat_d: "<p>PrintAlarm 3D is an independent app, not affiliated with Bambu Lab, and it works by relying on the current behavior of Bambu Studio and Bambu Lab printers. Future updates to Bambu Studio, the firmware or Bambu Lab services, beyond our control, could limit or prevent it from working, even permanently. For this reason, continued operation over time is not guaranteed. The app is provided “as is”.</p>",
    l_contact_t: "Contact",
    l_contact_d: "<p>For support, questions or requests about your data (for example deleting a message you sent) write to <a href=\"mailto:printalarm3d@gmail.com\">printalarm3d@gmail.com</a>, in English or Italian.</p>",
    l_lic_t: "License",
    l_lic_d: "<p>© 2026 Davide De Rose – DeroArts. All rights reserved. Copying, modifying or redistributing is not allowed.</p><p>Inter typeface © The Inter Project Authors (<a href=\"fonts/Inter-OFL.txt\">SIL Open Font License 1.1</a>). Michroma typeface © The Michroma Project Authors (<a href=\"fonts/Michroma-OFL.txt\">SIL Open Font License 1.1</a>).</p>",
  };

  // L'italiano si prende dalla pagina stessa, una volta sola.
  const IT = {};
  const ATTRS = { "data-t-alt": "alt", "data-t-content": "content", "data-t-label": "aria-label", "data-t-placeholder": "placeholder" };
  const isPlain = (el) => el instanceof SVGElement || el.tagName === "TITLE";
  document.querySelectorAll("[data-t]").forEach((el) => {
    IT[el.dataset.t] = isPlain(el) ? el.textContent : el.innerHTML;
  });
  Object.assign(IT, COMUNI.it);
  Object.assign(EN, COMUNI.en);
  for (const [attr, prop] of Object.entries(ATTRS)) {
    document.querySelectorAll("[" + attr + "]").forEach((el) => { IT[el.getAttribute(attr)] = el.getAttribute(prop); });
  }

  function pick() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "it" || q === "en") return q;
    return /^it\b/i.test(navigator.language || "") ? "it" : "en";
  }

  function apply(lang) {
    const T = lang === "en" ? EN : IT;
    const get = (k) => (T[k] != null ? T[k] : IT[k]);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach((el) => {
      const v = get(el.dataset.t);
      if (isPlain(el)) el.textContent = v; else el.innerHTML = v;
    });
    for (const [attr, prop] of Object.entries(ATTRS)) {
      document.querySelectorAll("[" + attr + "]").forEach((el) => el.setAttribute(prop, get(el.getAttribute(attr))));
    }
    document.querySelectorAll("img[data-src-en]").forEach((img) => {
      if (!img.dataset.srcIt) img.dataset.srcIt = img.getAttribute("src");
      img.src = lang === "en" ? img.dataset.srcEn : img.dataset.srcIt;
    });
    // i collegamenti tra le pagine tengono la lingua scelta (e la sezione dopo #)
    document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      const [path, hash] = a.getAttribute("href").split("#");
      a.href = path.split("?")[0] + "?lang=" + lang + (hash ? "#" + hash : "");
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    const lang = b.dataset.lang;
    history.replaceState(null, "", "?lang=" + lang + location.hash);
    apply(lang);
  }));

  apply(pick());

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

  // Telefono e tablet: "Copia link" copia l'indirizzo di questa pagina (con la lingua scelta),
  // da aprire poi sul computer.
  const copyBtn = document.getElementById("copy-link");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const url = location.href.split("#")[0];
      let ok = false;
      try {
        await navigator.clipboard.writeText(url);
        ok = true;
      } catch (_) {
        // browser senza accesso agli appunti: copia "alla vecchia maniera"
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
        ta.remove();
      }
      if (ok) {
        copyBtn.classList.add("copied");
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(() => copyBtn.classList.remove("copied"), 2500);
      }
    });
  }
})();
