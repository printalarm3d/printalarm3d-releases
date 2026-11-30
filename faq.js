// Domande frequenti della Guida (pagina Community), in italiano e inglese (Dero, 30/11/2026).
// TUTTO il contenuto sta qui, in PA3D_FAQ: per aggiungere o cambiare una domanda basta modificare
// l'elenco qui sotto (q = domanda, a = risposta; ognuna con it ed en). Ogni risposta va verificata
// sul codice e sui documenti (DNA, STATO) prima di pubblicare; lo controlla in parte
// scripts/prove/faq_sito.mjs (scripts/test.sh).
// Nelle risposte si può usare <b>…</b> e questi collegamenti:
//   [[guida:g-avvisi|testo]]  porta alla sezione della Guida con quell'id (community.html)
//   [[scrivici|testo]]        apre «Scrivici»
//   [[legali|testo]]          Note legali, nella lingua scelta
//   [[polar|testo]]           area clienti Polar
//   [[acquisto|testo]]        pagina di pagamento di Polar (come «Acquista» nell'app), nella lingua della pagina
// Ricerca: sul testo di domande e risposte, nella pagina (nessun servizio esterno, niente AI);
// ogni parola cercata deve esserci, maiuscole e accenti non contano.
(function () {
  "use strict";
  const NB = " "; // spazio che non va a capo (nomi da tenere uniti)

  const FAQ = [
    {
      it: "Installazione", en: "Installation",
      items: [
        {
          q: { it: "Su quali Mac funziona?", en: "Which Macs does it work on?" },
          a: {
            it: `Sui Mac con macOS${NB}11 o successivo, sia con chip Apple sia Intel, con Bambu${NB}Studio per Mac. L'abbiamo provata dal vivo su Mac con chip Apple. Per ora non c'è una versione per Windows.`,
            en: `On Macs with macOS${NB}11 or later, with Apple chips or Intel, with Bambu${NB}Studio for Mac. We tested it live on Macs with Apple chips. There is no Windows version for now.`,
          },
        },
        {
          q: { it: "Come la installo?", en: "How do I install it?" },
          a: {
            it: `Apri il file scaricato e, nella finestra che si apre, trascina PrintAlarm${NB}3D sulla cartella Applications. Poi aprila sempre da Applicazioni, non da quella finestra. I passi sono anche in [[guida:g-installazione|Installazione]].`,
            en: `Open the downloaded file and, in the window that opens, drag PrintAlarm${NB}3D onto the Applications folder. Then always open it from Applications, not from that window. The steps are also in [[guida:g-installazione|Install]].`,
          },
        },
        {
          q: { it: "macOS non la apre o dice che lo sviluppatore non è verificato.", en: "macOS won't open it or says the developer can't be verified." },
          a: {
            it: `Succede solo la prima volta. Premi «Fine», poi vai in <b>Impostazioni di Sistema → Privacy e${NB}sicurezza</b>, scorri in basso, premi <b>Apri${NB}comunque</b> e conferma con la password del Mac.`,
            en: `It only happens the first time. Press “Done”, then go to <b>System Settings → Privacy &${NB}Security</b>, scroll down, press <b>Open${NB}Anyway</b> and confirm with your Mac password.`,
          },
        },
        {
          q: { it: "Ho chiuso la finestra: dove la ritrovo?", en: "I closed the window: where do I find it?" },
          a: {
            it: `Dall'icona di PrintAlarm${NB}3D nella barra dei menu, in alto a destra: «Apri PrintAlarm${NB}3D».`,
            en: `From the PrintAlarm${NB}3D icon in the menu bar, at the top right: “Open PrintAlarm${NB}3D”.`,
          },
        },
        {
          q: { it: "Si apre da sola quando accendo il Mac?", en: "Does it open by itself when I turn on the Mac?" },
          a: {
            it: `Sì, se nelle Impostazioni dell'app attivi «Apri all'avvio del computer». Te lo consigliamo: così è sempre pronta quando apri Bambu${NB}Studio.`,
            en: `Yes, if you turn on “Open when the computer starts” in the app's Settings. We recommend it: that way it's always ready when you open Bambu${NB}Studio.`,
          },
        },
        {
          q: { it: "Come si aggiorna l'app?", en: "How do I update the app?" },
          a: {
            it: `Quando esce una versione nuova l'app te la propone: premi «Aggiorna», si installa in pochi secondi e si riapre da sola. Nelle Impostazioni c'è anche «Controlla aggiornamenti».`,
            en: `When a new version comes out the app offers it to you: press “Update”, it installs in a few seconds and reopens by itself. Settings also has “Check for updates”.`,
          },
        },
      ],
    },
    {
      it: "Programmare una stampa", en: "Scheduling a print",
      items: [
        {
          q: { it: "Con quali stampanti funziona?", en: "Which printers does it work with?" },
          a: {
            it: `Con le stampanti Bambu${NB}Lab usate con Bambu${NB}Studio in modalità normale (cloud), senza nessuna impostazione da cambiare. L'abbiamo provata dal vivo sulla X2D; per gli altri modelli abbiamo controllato i profili ufficiali di Bambu${NB}Studio. Se qualcosa non va, [[scrivici|scrivici]].`,
            en: `With Bambu${NB}Lab printers used with Bambu${NB}Studio in normal (cloud) mode, without changing any settings. We tested it live on the X2D; for the other models we checked the official Bambu${NB}Studio profiles. If something doesn't work, [[scrivici|write to us]].`,
          },
        },
        {
          q: { it: "Funziona con OrcaSlicer o con Bambu Handy?", en: "Does it work with OrcaSlicer or Bambu Handy?" },
          a: {
            it: `Serve Bambu${NB}Studio per Mac: OrcaSlicer non è supportato. Bambu${NB}Handy non serve per programmare, ma puoi usarla per vedere la stampante, spegnere la luce o annullare la stampa.`,
            en: `You need Bambu${NB}Studio for Mac: OrcaSlicer is not supported. Bambu${NB}Handy isn't needed to schedule, but you can use it to watch the printer, turn off the light or cancel the print.`,
          },
        },
        {
          q: { it: "In che ordine faccio le cose?", en: "In what order do I do things?" },
          a: {
            it: `Fai lo slice in Bambu${NB}Studio → in PrintAlarm${NB}3D scegli l'orario e premi OK → aspetta «Pronta» → in Bambu${NB}Studio premi Stampa e poi Invia. Se premi Invia prima di «Pronta», la stampa parte subito e l'app la segna «Inviata senza attesa». Vedi anche [[guida:g-programmare|Programmare una stampa]].`,
            en: `Slice in Bambu${NB}Studio → in PrintAlarm${NB}3D choose the time and press OK → wait for “Ready” → in Bambu${NB}Studio press Print plate and then Send. If you press Send before “Ready”, the print starts right away and the app marks it “Sent without the wait”. See also [[guida:g-programmare|Schedule a print]].`,
          },
        },
        {
          q: { it: "Quanto in là posso programmare?", en: "How far ahead can I schedule?" },
          a: {
            it: `Con «Parti tra» fino a 99${NB}ore e 59${NB}minuti. Con «Parti alle» e «Finita alle» l'app prende il primo momento in cui arriva quell'ora; con il giorno accanto all'orario (oggi, domani…) puoi spostarlo di un giorno.`,
            en: `With “Start in” up to 99${NB}hours and 59${NB}minutes. With “Start at” and “Done by” the app takes the first time that hour comes round; with the day next to the time (today, tomorrow…) you can move it by one day.`,
          },
        },
        {
          q: { it: "Dopo l'Invia il computer deve restare acceso?", en: "After Send, does the computer need to stay on?" },
          a: {
            it: `No: non è necessario che il computer rimanga acceso. La stampa è già sulla stampante, che parte da sola all'ora scelta. La stampante invece va lasciata accesa (lo standby va bene): vedi [[guida:g-avvisi|Avvisi importanti]].`,
            en: `No: your computer doesn't need to stay on. The print is already on the printer, which starts by itself at the chosen time. The printer, though, must stay on (standby is fine): see [[guida:g-avvisi|Important notes]].`,
          },
        },
        {
          q: { it: "Durante l'attesa la stampante si scalda o consuma?", en: "Does the printer heat up or use power while waiting?" },
          a: {
            it: `Non si scalda: piatto, ugelli e camera restano spenti fino all'ora di partenza. Resta accesa come in standby, con la luce interna accesa (puoi spegnerla da Bambu${NB}Handy).`,
            en: `It doesn't heat up: bed, nozzles and chamber stay off until the start time. It stays on as in standby, with the chamber light on (you can turn it off from Bambu${NB}Handy).`,
          },
        },
        {
          q: { it: "Posso mandare un'altra stampa mentre aspetta?", en: "Can I send another print while it's waiting?" },
          a: {
            it: `No: durante l'attesa la stampante risulta occupata e Bambu${NB}Studio blocca l'invio. Se ti serve prima, annulla la stampa programmata dalla stampante o da Bambu${NB}Handy.`,
            en: `No: while waiting the printer shows as busy and Bambu${NB}Studio blocks the send. If you need it sooner, cancel the scheduled print from the printer or Bambu${NB}Handy.`,
          },
        },
        {
          q: { it: "Ho cambiato idea sull'orario.", en: "I changed my mind about the time." },
          a: {
            it: `Prima dell'Invia: premi «Annulla orario» e scegline un altro. Dopo l'Invia: annulla il lavoro dalla stampante, da Bambu${NB}Handy o da Bambu${NB}Studio; poi, se il progetto è ancora aperto in Bambu${NB}Studio, usa «Programma di nuovo», altrimenti rifai lo slice.`,
            en: `Before Send: press “Cancel time” and choose another one. After Send: cancel the job from the printer, Bambu${NB}Handy or Bambu${NB}Studio; then, if the project is still open in Bambu${NB}Studio, use “Schedule again”, otherwise slice again.`,
          },
        },
        {
          q: { it: "Cosa fa «Programma di nuovo»?", en: "What does “Schedule again” do?" },
          a: {
            it: `Rimette da programmare una stampa della lista (Programmate o Storico) senza rifare lo slice, finché quel progetto è ancora aperto in Bambu${NB}Studio con lo stesso slice. Scegli il nuovo orario, poi Stampa e Invia come sempre. Se l'hai chiuso o hai rifatto lo slice, programmala da capo.`,
            en: `It puts a print from the list (Scheduled or History) back to be scheduled without slicing again, as long as that project is still open in Bambu${NB}Studio with the same slice. Choose the new time, then Print plate and Send as usual. If you closed it or sliced again, schedule it from scratch.`,
          },
        },
        {
          q: { it: "L'app mi avvisa quando la stampa parte?", en: "Does the app tell me when the print starts?" },
          a: {
            it: `No: l'app non è collegata alla stampante e non vede la partenza. Per gli avvisi usa le notifiche di Bambu${NB}Handy.`,
            en: `No: the app isn't connected to the printer and doesn't see the start. For alerts use Bambu${NB}Handy notifications.`,
          },
        },
      ],
    },
    {
      it: "Prova gratuita, licenza e pagamento", en: "Free trial, license and payment",
      items: [
        {
          q: { it: "Quante stampe gratis ho?", en: "How many free prints do I get?" },
          a: {
            it: `5 per ogni Mac, contate quando premi Invia: un orario scelto e mai inviato non conta, e nemmeno una stampa «Inviata senza attesa». Dalla terza stampa l'app mostra quante ne restano. Reinstallare l'app non le azzera.`,
            en: `5 on each Mac, counted when you press Send: a time chosen but never sent doesn't count, nor does a print “Sent without the wait”. From the third print the app shows how many are left. Reinstalling the app doesn't reset them.`,
          },
        },
        {
          q: { it: "Quanto costa?", en: "How much does it cost?" },
          a: {
            it: `Le prime 5 stampe sono gratis su ogni Mac. Poi serve la licenza, un abbonamento annuale: il prezzo è sulla [[acquisto|pagina di pagamento di Polar]], la stessa che si apre con «Acquista» nell'app. L'abbonamento si rinnova ogni anno e puoi disdirlo quando vuoi.`,
            en: `The first 5 prints are free on each Mac. After that you need a license, a yearly subscription: the price is on [[acquisto|Polar's checkout page]], the same one that opens with “Buy” in the app. The subscription renews every year and you can cancel it whenever you like.`,
          },
        },
        {
          q: { it: "Come pago?", en: "How do I pay?" },
          a: {
            it: `Sulla pagina di pagamento sicura di Polar, che vende PrintAlarm${NB}3D per noi: carta, Apple${NB}Pay o Google${NB}Pay. PayPal e bonifico non ci sono.`,
            en: `On Polar's secure checkout page (Polar sells PrintAlarm${NB}3D for us): card, Apple${NB}Pay or Google${NB}Pay. PayPal and bank transfer aren't available.`,
          },
        },
        {
          q: { it: "La banca chiede una conferma ma non arriva.", en: "My bank asks for a confirmation but it doesn't arrive." },
          a: {
            it: `È un controllo della tua banca: apri l'app della banca per approvare il pagamento, oppure riprova con un'altra carta, Apple${NB}Pay o Google${NB}Pay.`,
            en: `It's a check by your bank: open your bank's app to approve the payment, or try again with another card, Apple${NB}Pay or Google${NB}Pay.`,
          },
        },
        {
          q: { it: "Dove trovo la chiave della licenza?", en: "Where do I find the license key?" },
          a: {
            it: `Nella pagina che si apre dopo il pagamento, oppure nell'[[polar|area clienti Polar]], dal pulsante «Access purchase» dell'email di acquisto (l'email non contiene la chiave). In PrintAlarm${NB}3D premi «Inserisci chiave», incollala e premi «Attiva». Non devi conservarla: l'app la ricorda.`,
            en: `On the page that opens after payment, or in the [[polar|Polar customer portal]], from the “Access purchase” button in your purchase email (the email doesn't contain the key). In PrintAlarm${NB}3D press “Enter key”, paste it and press “Activate”. No need to keep it: the app remembers it.`,
          },
        },
        {
          q: { it: "Le email di Polar sono in inglese: è normale?", en: "Polar's emails are in English: is that normal?" },
          a: {
            it: `Sì, Polar le invia in inglese.`,
            en: `Yes, Polar sends them in English.`,
          },
        },
        {
          q: { it: "Ho due Mac.", en: "I have two Macs." },
          a: {
            it: `Una licenza vale su un Mac alla volta. Per usare PrintAlarm${NB}3D su due Mac insieme servono due licenze; altrimenti puoi spostarla da un Mac all'altro.`,
            en: `A license works on one Mac at a time. To use PrintAlarm${NB}3D on two Macs at once you need two licenses; otherwise you can move it from one Mac to the other.`,
          },
        },
        {
          q: { it: "Come sposto la licenza su un altro Mac?", en: "How do I move the license to another Mac?" },
          a: {
            it: `Sul vecchio Mac: Impostazioni → «Disattiva su questo Mac». Sul nuovo: «Inserisci chiave». Se il vecchio Mac non funziona più, nell'[[polar|area clienti Polar]] togli il vecchio Mac dalla voce «Activations», poi inserisci la chiave sul nuovo.`,
            en: `On the old Mac: Settings → “Deactivate on this Mac”. On the new one: “Enter key”. If the old Mac no longer works, in the [[polar|Polar customer portal]] remove the old Mac under “Activations”, then enter the key on the new one.`,
          },
        },
        {
          q: { it: "Ho premuto «Rotate» o la chiave non vale più.", en: "I pressed “Rotate” or my key no longer works." },
          a: {
            it: `«Rotate», nell'[[polar|area clienti Polar]], cambia la chiave: quella vecchia smette subito di valere. Copia la chiave nuova dall'area clienti e inseriscila con «Inserisci chiave». Se l'app dice che la chiave è già attiva su un Mac e quel Mac è questo, togli questo Mac dalla voce «Activations» dell'area clienti e inseriscila di nuovo. Se invece l'abbonamento è finito, rinnovalo dall'area clienti.`,
            en: `“Rotate”, in the [[polar|Polar customer portal]], changes the key: the old one stops working right away. Copy the new key from the portal and enter it with “Enter key”. If the app says the key is already active on a Mac and that Mac is this one, remove this Mac under “Activations” in the portal and enter it again. If your subscription has ended instead, renew it from the portal.`,
          },
        },
        {
          q: { it: "Funziona senza internet?", en: "Does it work without internet?" },
          a: {
            it: `Sì. Con la licenza funziona fino a 7${NB}giorni senza internet; poi l'app chiede di collegarti per controllarla.`,
            en: `Yes. With a license it works for up to 7${NB}days without internet; then the app asks you to connect so it can check it.`,
          },
        },
        {
          q: { it: "Come disdico?", en: "How do I cancel?" },
          a: {
            it: `Nell'[[polar|area clienti Polar]] annulla l'abbonamento. La licenza resta attiva fino alla fine dell'anno già pagato.`,
            en: `Cancel the subscription in the [[polar|Polar customer portal]]. The license stays active until the end of the year you've already paid for.`,
          },
        },
        {
          q: { it: "Posso avere un rimborso?", en: "Can I get a refund?" },
          a: {
            it: `[[scrivici|Scrivici]] o scrivi a <a href="mailto:printalarm3d@gmail.com">printalarm3d@gmail.com</a> e vediamo insieme. Il pagamento lo gestisce Polar, che fa anche gli eventuali rimborsi.`,
            en: `[[scrivici|Write to us]] or email <a href="mailto:printalarm3d@gmail.com">printalarm3d@gmail.com</a> and we'll sort it out together. Payment is handled by Polar, which also issues any refunds.`,
          },
        },
        {
          q: { it: "Mi serve la fattura.", en: "I need an invoice." },
          a: {
            it: `La fattura è allegata all'email di acquisto di Polar. Se compri per un'azienda, indicalo nella pagina di pagamento con i dati dell'azienda.`,
            en: `The invoice is attached to Polar's purchase email. If you're buying for a business, say so on the checkout page with the business details.`,
          },
        },
      ],
    },
    {
      it: "Privacy e aiuto", en: "Privacy and help",
      items: [
        {
          q: { it: "Quali dati invia l'app?", en: "What data does the app send?" },
          a: {
            it: `Per contare le 5 stampe gratuite invia un codice del Mac, calcolato in modo che non si possa risalire al Mac, senza nome, email o altri dati tuoi. Con la licenza, lo stesso codice va a Polar insieme alla chiave. I dati tecnici degli errori si inviano solo se lo permetti. Dettagli nelle [[legali|Note legali e privacy]].`,
            en: `To count the 5 free prints it sends a code for your Mac, computed so that it can't be traced back to the Mac, with no name, email or other data of yours. With a license, the same code goes to Polar together with the key. Technical error data is sent only if you allow it. Details in [[legali|Legal &amp; privacy]].`,
          },
        },
        {
          q: { it: "Come disinstallo?", en: "How do I uninstall it?" },
          a: {
            it: `Prima, nelle Impostazioni, premi «Disattiva su questo Mac» (così liberi la licenza) e chiudi l'app con «Esci». Poi trascina PrintAlarm${NB}3D da Applicazioni nel Cestino.`,
            en: `First, in Settings, press “Deactivate on this Mac” (this frees the license) and close the app with “Quit”. Then drag PrintAlarm${NB}3D from Applications to the Trash.`,
          },
        },
        {
          q: { it: "Ho un problema o un'idea: dove scrivo?", en: "I have a problem or an idea: where do I write?" },
          a: {
            it: `In privato con [[scrivici|«Scrivici»]], oppure nelle chat della Community («Domande e aiuto», «Idee e richieste»). Le chat sono pubbliche: non scrivere dati personali.`,
            en: `Privately with [[scrivici|“Write to us”]], or in the Community chats (“Questions &amp; help”, “Ideas &amp; requests”). The chats are public: don't share personal data.`,
          },
        },
      ],
    },
  ];

  const UI = {
    it: { search: "Cerca nelle domande", none: "Nessuna domanda trovata. Prova con altre parole oppure [[scrivici|scrivici]]." },
    en: { search: "Search the questions", none: "No questions found. Try other words or [[scrivici|write to us]]." },
  };
  const POLAR = "https://polar.sh/printalarm-3d/portal";
  // come POLAR_PRODUZIONE.acquisto e indirizzo_acquisto() in app/src/licenza.rs
  const ACQUISTO = "https://buy.polar.sh/polar_cl_GaYQuPgWlloqQw2zxXdCirYrspUKM0KZwmgM64YLlSe?locale=";

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // [[tipo|testo]] → collegamento (le Note legali nella stessa lingua: stessa cartella)
  function links(html, l) {
    return html.replace(/\[\[([a-z]+)(?::([a-z0-9-]+))?\|([^\]]+)\]\]/g, (_, kind, arg, text) => {
      if (kind === "guida") return `<a href="#${arg}" data-faq-goto="${arg}">${text}</a>`;
      if (kind === "scrivici") return `<a href="#" data-faq-write>${text}</a>`;
      if (kind === "legali") return `<a href="note-legali.html" target="_blank" rel="noopener">${text}</a>`;
      if (kind === "polar") return `<a href="${POLAR}" target="_blank" rel="noopener">${text}</a>`;
      if (kind === "acquisto") return `<a href="${ACQUISTO}${l === "en" ? "en" : "it"}" target="_blank" rel="noopener">${text}</a>`;
      return text;
    });
  }
  // testo per la ricerca: senza collegamenti, tag, maiuscole e accenti
  const plain = (s) => s.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&");
  const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[«»“”"'’]/g, " ").toLowerCase();

  const chev = `<svg class="g-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  const lens = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`;
  /** Le domande in una lingua, già pronte per la pagina: le scrive nelle pagine scripts/sito-statico.mjs
   *  (così i motori di ricerca le leggono senza eseguire niente) e, se mancano, il browser qui sotto. */
  function markup(l) {
    const u = UI[l];
    return `<label class="g-search">${lens}<input type="search" id="g-faq-q" autocomplete="off" spellcheck="false" placeholder="${esc(u.search)}" aria-label="${esc(u.search)}"></label>` +
      FAQ.map((g) =>
        `<div class="g-faq-group"><h3 class="g-faq-gt">${g[l]}</h3><div class="g-faqs">` +
        g.items.map((it) =>
          `<details class="g-faq" data-text="${esc(norm(plain(it.q[l] + " " + it.a[l])))}"><summary><h4>${it.q[l]}</h4>${chev}</summary><p>${links(it.a[l], l)}</p></details>`
        ).join("") + `</div></div>`
      ).join("") +
      `<p class="g-faq-none" hidden>${links(u.none, l)}</p>`;
  }

  if (typeof window !== "undefined") window.PA3D_FAQ = { FAQ, UI, markup };
  if (typeof document === "undefined") return;
  const box = document.getElementById("g-faq-box");
  if (!box) return;

  const lang = document.documentElement.lang === "en" ? "en" : "it";
  // già scritte nella pagina (scripts/sito-statico.mjs) nella sua lingua: si collegano soltanto
  if (!box.querySelector("#g-faq-q") || box.dataset.lang !== lang) { box.innerHTML = markup(lang); box.dataset.lang = lang; }
  const input = box.querySelector("#g-faq-q");
  const groups = [...box.querySelectorAll(".g-faq-group")];
  const none = box.querySelector(".g-faq-none");
  input.addEventListener("input", filter);
  input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; filter(); } });

  function filter() {
    const words = norm(input.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const g of groups) {
      let n = 0;
      for (const d of g.querySelectorAll(".g-faq")) {
        const ok = words.every((w) => d.dataset.text.includes(w));
        d.hidden = !ok;
        if (ok) n++;
      }
      g.hidden = n === 0;
      shown += n;
    }
    none.hidden = shown > 0;
  }

  box.addEventListener("click", (e) => {
    const go = e.target.closest("[data-faq-goto]");
    if (go) {
      e.preventDefault();
      const el = document.getElementById(go.dataset.faqGoto);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (e.target.closest("[data-faq-write]")) {
      e.preventDefault();
      const w = document.getElementById("write-open");
      if (w) w.click();
    }
  });

  if (input.value) filter(); // testo rimasto nella casella (pagina tornata indietro)
})();
