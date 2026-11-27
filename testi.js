// Testi del sito di PrintAlarm 3D.
// L'italiano è scritto direttamente nelle pagine HTML (attributi data-t…); qui c'è l'inglese.
// Lingua: ?lang=it|en nell'indirizzo, altrimenti quella del browser. Niente cookie né memoria del browser.
(function () {
  "use strict";
  const NB = " "; // spazio che non va a capo (nomi da tenere uniti)

  const EN = {
    // pagina principale
    page_title: "PrintAlarm 3D — your Bambu Lab prints start at the time you choose",
    page_desc: "Free Mac app: your Bambu Lab prints start at the time you choose, even with the computer off.",
    claim: `Your Bambu${NB}Lab prints start at${NB}the${NB}time you choose.`,
    sub: "Choose the time, press Send and go to sleep. The printer waits and starts on its own, even with the computer off.",
    download: "Download for Mac",
    mobile_msg: "Available for Mac: open this page on your computer",
    copy_link: "Copy link",
    link_copied: "Link copied",
    dl_note: `Free · macOS${NB}11 or later`,
    shot_alt: "The PrintAlarm 3D window: start at 07:30 and the OK button",
    how_title: "How it works",
    s1_t: "Slice",
    s1_d: `Open PrintAlarm${NB}3D, or keep it open. In Bambu${NB}Studio, load your project and slice it.`,
    s2_t: "Choose the time",
    s2_d: "Choose the time you like and press OK.",
    s3_t: "Print",
    s3_d: `In Bambu${NB}Studio, press Print${NB}plate and then Send, with your usual settings. Your computer doesn't need to stay on: the printer will start by itself at the chosen time.`,
    tip: `Good to know: until it starts, the printer is reserved for the scheduled print. If you need it sooner, cancel it from the printer or Bambu${NB}Handy.`,
    install_title: "Install",
    i1: `Open the downloaded file and drag <b>PrintAlarm${NB}3D</b> to <b>Applications</b>.`,
    i2: "Open the app. The first time, your Mac blocks it: press <b>Done</b>.",
    i3: `Go to <b>System Settings${NB}› Privacy${NB}&amp;${NB}Security</b>, press <b>Open${NB}Anyway</b> at the bottom and confirm with your Mac password.`,
    install_note: "Only needed the first time.",
    req_title: "What you need",
    r1: `A Mac with macOS${NB}11 or later`,
    r2: `Bambu${NB}Studio`,
    r3: `A Bambu${NB}Lab printer in normal (cloud) mode`,
    not_affiliated: `PrintAlarm 3D is an independent app, not affiliated with Bambu${NB}Lab.`,
    legal_link: "Legal & privacy",
    ideas_link: "Ideas and feedback",
    support_link: "Support: printalarm3d@gmail.com",

    // note legali (stesso testo dell'app, più la parte sul sito)
    legal_page_title: "Legal & privacy — PrintAlarm 3D",
    legal_title: "Legal & privacy",
    l_app_t: "What the app does",
    l_app_d: "<p>When you choose a time, PrintAlarm 3D adds a wait at the start of the print file that Bambu Studio creates when slicing: the printer receives the file, waits and starts at the chosen time. The wait is removed from the Bambu Studio file three minutes after Send (so a second send also starts at the chosen time), or earlier if you cancel, if the time passes or if you quit the app. If you don't choose a time, the app touches nothing.</p><p>PrintAlarm 3D does not talk to the printer and does not change printer, Bambu Studio or computer settings.</p>",
    l_tm_t: "Trademarks",
    l_tm_d: "<p>Bambu Lab and Bambu Studio are trademarks of their respective owners. PrintAlarm 3D is an independent app, compatible with Bambu Lab printers: it is not affiliated with or endorsed by Bambu Lab.</p>",
    l_saved_t: "Data saved on your computer",
    l_saved_d: "<p>The app's folder keeps: language and preferences, window position, the chosen time and the “Scheduled” list (name, preview and times of each print; of finished prints only the last 3 are kept, for up to 7 days).</p><p>From Bambu Studio the app only reads the temporary slice files and the file prepared when you press Send, to check the wait. It does not read settings, logs or the printer access code.</p>",
    l_sent_t: "Data sent",
    l_sent_d: "<p>Updates and notices: at startup and then every 10 minutes the app reads from GitHub (GitHub, Inc.) the latest version number and a short notices file, and downloads the update from GitHub only if you press “Update”.</p><p>Errors, only if you agree (Settings › Send errors automatically): when something goes wrong, the app sends Sentry (Functional Software, Inc., data in the European Union) the technical details of the error: app and macOS versions, Mac model and the point in the program where it happened. They are used only to find and fix problems.</p><p>Report a problem: when you press Send, the app sends Sentry the text you write, your email if you enter it (only to reply to you), the same technical details and the app's state (for example whether a time is chosen).</p><p>With these requests GitHub and Sentry receive the computer's IP address, as when visiting a website. Nothing else: the app sends no file names, prints or other personal data.</p>",
    l_site_t: "This website",
    l_site_d: "<p>This website uses no cookies, analytics or external services: fonts and images are hosted on the site itself. It is hosted on GitHub Pages (GitHub, Inc.), which logs visitors' IP addresses for security reasons. The app file is downloaded from GitHub. The “Ideas and feedback” link leads to GitHub Discussions (GitHub, Inc.), where a GitHub account is needed to post.</p>",
    l_use_t: "Use",
    l_use_d: "<p>PrintAlarm 3D is in active development: it is improved and updated regularly. It is provided as is, free of charge and without warranty.</p><p>The app may show notices, ask to be updated to continue, or be paused remotely: while paused it doesn't schedule prints and Bambu Studio prints right away, as usual.</p><p>Times are estimates: the start may vary by a few seconds, the end is the one estimated by Bambu Studio. At start time the printer must be on and the plate clear.</p>",
    l_contact_t: "Contact",
    l_contact_d: "<p>For support, questions or requests about your data (for example deleting a report you sent) write to <a href=\"mailto:printalarm3d@gmail.com\">printalarm3d@gmail.com</a>, in English or Italian.</p>",
    l_lic_t: "License",
    l_lic_d: "<p>© 2026 Davide De Rose – DeroArts. All rights reserved. Free to use; copying, modifying or redistributing is not allowed.</p><p>Inter typeface © The Inter Project Authors (<a href=\"fonts/Inter-OFL.txt\">SIL Open Font License 1.1</a>). Michroma typeface © The Michroma Project Authors (<a href=\"fonts/Michroma-OFL.txt\">SIL Open Font License 1.1</a>).</p>",
  };

  // L'italiano si prende dalla pagina stessa, una volta sola.
  const IT = {};
  const ATTRS = { "data-t-alt": "alt", "data-t-content": "content", "data-t-label": "aria-label" };
  const isPlain = (el) => el instanceof SVGElement || el.tagName === "TITLE";
  document.querySelectorAll("[data-t]").forEach((el) => {
    IT[el.dataset.t] = isPlain(el) ? el.textContent : el.innerHTML;
  });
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
    // i collegamenti tra le pagine tengono la lingua scelta
    document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
      a.href = a.getAttribute("href").split("?")[0] + "?lang=" + lang;
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }

  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    const lang = b.dataset.lang;
    history.replaceState(null, "", "?lang=" + lang + location.hash);
    apply(lang);
  }));

  apply(pick());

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
