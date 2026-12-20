// Tedesco e spagnolo della pagina-guida «stampa a un orario» (fase 4, Dero 11/12/2026): tradotti fedelmente
// dall'italiano e dall'inglese approvati da Dero. Solo per scripts/sito-statico.mjs, che scrive le pagine
// de/… ed es/… con i testi già dentro: nessuna pagina carica questo file. La home e le altre pagine restano
// in italiano e inglese: dalle pagine tedesca e spagnola i collegamenti portano alle pagine inglesi (per questo
// «auf Englisch» / «en inglés»). L'app è in italiano e inglese: i nomi delle sue scelte restano in inglese.
// Regole dei testi: DNA/02 §3quater (scripts/frasi-vietate.sh).
(function () {
  "use strict";
  const NB = " "; // spazio che non va a capo (nomi da tenere uniti)

  const DE = {
    // parti comuni della pagina (intestazione, pulsante, telefono, piè di pagina)
    theme_label: "Helles oder dunkles Design",
    download: "Für Mac herunterladen",
    dl_note: `macOS${NB}11 oder neuer`,
    mobile_msg: `PrintAlarm${NB}3D ist eine App für${NB}den${NB}Mac`,
    send_link: "Link an meinen Mac schicken",
    link_copied: "Link kopiert: öffne ihn auf deinem Mac",
    link_manual: "Öffne diesen Link auf deinem Mac:",
    shot_alt: "Fenster der App PrintAlarm 3D auf dem Mac",
    not_affiliated: `PrintAlarm${NB}3D ist eine unabhängige App, nicht mit Bambu${NB}Lab verbunden.`,
    legal_link: "Rechtliches und Datenschutz (auf Englisch)",
    // die drei Schritte (wie «Come si usa» der Startseite)
    s1_t: "Slicen",
    s1_d: `Öffne PrintAlarm${NB}3D oder lass es offen. Lade in Bambu${NB}Studio dein Projekt und slice es.`,
    s2_t: "Uhrzeit wählen",
    s2_d: "Wähle die gewünschte Uhrzeit und drücke OK.",
    s3_t: "Drucken",
    s3_d: `Drücke in Bambu${NB}Studio auf Drucken und dann auf Senden, mit deinen gewohnten Einstellungen.`,
    // Leitfaden
    // titolo come la ricerca tedesca («bambu studio druck zeitgesteuert starten», 11/12/2026): «So startest du…» era troppo lungo sul telefono (§4bis)
    go_page_title: "Druck in Bambu Studio zeitgesteuert starten",
    go_page_desc: "Bambu Studio und Bambu Handy haben keinen Timer für den Druckstart. Die Möglichkeiten und wie es am Mac mit PrintAlarm 3D geht, mit dem Drucker in der Cloud.",
    go_h1: `Druck in Bambu${NB}Studio zeitgesteuert${NB}starten`, // trattini e spazi che non vanno a capo
    go_intro: `Bambu${NB}Studio und Bambu${NB}Handy haben keine Option, um die Startzeit zu wählen. Mit PrintAlarm${NB}3D, einer App für den Mac, wählst du die Uhrzeit nach dem Slicen: Der Drucker wartet, ohne aufzuheizen, und startet von${NB}selbst.`,
    go_how_t: `So geht es mit PrintAlarm${NB}3D`,
    go_qa_t: "Fragen und Antworten",
    go_q1: `Wie kann ich in Bambu${NB}Studio eine Uhrzeit für den Druckstart festlegen?`,
    go_a1: `Bambu${NB}Studio hat dafür weder einen Timer noch eine Einstellung: Wenn du auf Senden drückst, startet der Druck sofort. Auch Bambu${NB}Handy hat keinen Start zu einer festen Uhrzeit (geprüft im November 2026). Mit PrintAlarm${NB}3D wählst du die Uhrzeit nach dem Slicen und drückst dann wie gewohnt auf Drucken und Senden.`,
    go_q2: "Kann ich den Druckstart verzögern?",
    go_a2: `Ja. Mit PrintAlarm${NB}3D bekommst du eine Startverzögerung: Wähle die Startzeit („Start at“) oder wie lange gewartet wird („Start in“, bis zu 99${NB}Stunden und 59${NB}Minuten).`,
    go_q8: "Kann ich den Druck so verschieben, dass er zu einer bestimmten Uhrzeit fertig ist?",
    go_a8: `Ja, mit „Done by“: Wähle, wann der Druck fertig sein soll, und die App berechnet die Startzeit aus der von Bambu${NB}Studio geschätzten Druckdauer.`,
    go_q3: 'Brauche ich den <span class="nw">LAN-only-Modus</span> oder den Entwicklermodus?',
    go_a3: `Nein. Der Drucker bleibt im normalen Cloud-Modus und Bambu${NB}Handy funktioniert wie immer. Du musst keine Einstellungen in Bambu${NB}Studio oder am Drucker ändern.`,
    go_q4: "Was macht der Drucker, während er wartet?",
    go_a4: `Er bekommt den Auftrag sofort und wartet, ohne Druckbett und Düse aufzuheizen. Zur gewählten Uhrzeit startet er von selbst. Bis dahin ist der Drucker für den geplanten Druck reserviert: Wenn du ihn früher brauchst, brich den Druck am Drucker oder in Bambu${NB}Handy ab.`,
    go_q5: "Geht es auch ohne App, mit einer Pause im G-Code?",
    go_a5: "Ja. Du kannst am Anfang des G-Codes von Hand eine Wartezeit einfügen. Das funktioniert, aber jedes Mal musst du ausrechnen, wie viele Sekunden gewartet werden soll, und die Datei bearbeiten.",
    go_q6: "Gibt es andere Programme dafür?",
    go_a6: `Ja. Einige, wie BambuScheduler und Bambuddy, verlangen, dass der Drucker im <span class="nw">LAN-only-Modus</span> oder im Entwicklermodus läuft. SimplyPrint bietet geplante Drucke in den kostenpflichtigen Tarifen an, mit einem Bridge-Gerät. PrintAlarm${NB}3D arbeitet mit Bambu${NB}Studio zusammen und lässt den Drucker in der Cloud.`,
    go_q9: "Funktioniert es mit meinem Drucker?",
    go_a9: `Es funktioniert mit Bambu-Lab-Druckern, die mit Bambu${NB}Studio im normalen Cloud-Modus genutzt werden: A1, A1${NB}mini, A2L, P1P, P1S, P2S, P3C, X1, X1${NB}Carbon, X1E, H2C, H2D, H2D${NB}Pro, H2S, H3C und X2D. Live getestet haben wir es auf dem X2D; für die anderen Modelle haben wir die offiziellen Profile von Bambu${NB}Studio geprüft.`,
    go_q7: "Was brauche ich?",
    go_a7: `Einen Mac, Bambu${NB}Studio für Mac (OrcaSlicer wird nicht unterstützt) und einen Bambu-Lab-Drucker im normalen Cloud-Modus. Zur Startzeit muss der Drucker eingeschaltet sein (Standby reicht) und die Druckplatte leer.`,
    go_more: 'Installation und Nutzung Schritt für Schritt findest du im <a href="community.html?chat=guida">Leitfaden der Community</a> (auf Englisch).',
  };

  const ES = {
    theme_label: "Tema claro u oscuro",
    download: "Descargar para Mac",
    dl_note: `macOS${NB}11 o posterior`,
    mobile_msg: `PrintAlarm${NB}3D es una app para${NB}Mac`,
    send_link: "Envíame el enlace para mi Mac",
    link_copied: "Enlace copiado: ábrelo en tu Mac",
    link_manual: "Abre este enlace en tu Mac:",
    shot_alt: "Ventana de la app PrintAlarm 3D en Mac",
    not_affiliated: `PrintAlarm${NB}3D es una app independiente, no${NB}afiliada${NB}a${NB}Bambu${NB}Lab.`,
    legal_link: "Aviso legal y privacidad (en inglés)",
    // los tres pasos (como «Come si usa» de la página principal)
    s1_t: "Lamina",
    s1_d: `Abre PrintAlarm${NB}3D, o déjala abierta. En Bambu${NB}Studio carga el proyecto y lamínalo.`,
    s2_t: "Elige la hora",
    s2_d: "Elige la hora que prefieras y pulsa OK.",
    s3_t: "Imprime",
    s3_d: `En Bambu${NB}Studio pulsa Imprimir y luego Enviar, con tus ajustes de siempre.`,
    // guía
    go_page_title: "¿Se puede programar una impresión en Bambu Studio? Sí, con una app para Mac",
    go_page_desc: "Bambu Studio no tiene temporizador de inicio. PrintAlarm 3D lo añade en Mac: laminas y envías como siempre, eliges la hora y la impresora arranca sola. Sin ajustes que cambiar.",
    go_h1: `Cómo programar una${NB}impresión en${NB}Bambu${NB}Studio a${NB}una${NB}hora concreta`, // a capo mai dopo «una» o «en» (§4bis)
    go_intro: `Bambu${NB}Studio y Bambu${NB}Handy no tienen una opción para elegir la hora de inicio. Con PrintAlarm${NB}3D, una app para Mac, eliges la hora después de laminar: la impresora espera sin calentar y empieza${NB}sola.`,
    go_how_t: `Cómo se hace con PrintAlarm${NB}3D`,
    go_qa_t: "Preguntas y respuestas",
    go_q1: `¿Cómo programo una hora para la impresión en Bambu${NB}Studio?`,
    go_a1: `Bambu${NB}Studio no tiene un temporizador ni un ajuste para hacerlo: cuando pulsas Enviar, la impresión empieza enseguida. Bambu${NB}Handy tampoco tiene inicio programado (comprobado en noviembre de 2026). Con PrintAlarm${NB}3D eliges la hora después de laminar y luego pulsas Imprimir y Enviar como siempre.`,
    go_q2: "¿Se puede retrasar el inicio de la impresión?",
    go_a2: `Sí. Con PrintAlarm${NB}3D tienes el inicio retrasado: elige la hora de inicio («Start at») o cuánto esperar («Start in», hasta 99${NB}horas y 59${NB}minutos).`,
    go_q8: "¿Puedo posponer la impresión para que termine a una hora concreta?",
    go_a8: `Sí, con «Done by»: elige cuándo quieres tener la impresión terminada y la app calcula la hora de inicio con la duración estimada por Bambu${NB}Studio.`,
    go_q3: "¿Hace falta el modo LAN o el modo desarrollador?",
    go_a3: `No. La impresora sigue en el modo nube normal y Bambu${NB}Handy sigue funcionando como siempre. No tienes que cambiar ningún ajuste en Bambu${NB}Studio ni en la impresora.`,
    go_q4: "¿Qué hace la impresora mientras espera?",
    go_a4: `Recibe el trabajo enseguida y espera sin calentar la cama ni la boquilla. A la hora elegida empieza sola. Hasta entonces queda reservada para la impresión programada: si la necesitas antes, cancélala desde la impresora o desde Bambu${NB}Handy.`,
    go_q5: "¿Se puede hacer sin app, con una pausa en el G-code?",
    go_a5: "Sí. Se puede añadir a mano una espera al principio del G-code. Funciona, pero cada vez hay que calcular cuántos segundos esperar y modificar el archivo.",
    go_q6: "¿Hay otros programas para hacerlo?",
    go_a6: `Sí. Algunos, como BambuScheduler y Bambuddy, piden poner la impresora en modo LAN o en modo desarrollador. SimplyPrint permite programar impresiones en sus planes de pago, con un dispositivo puente. PrintAlarm${NB}3D trabaja junto a Bambu${NB}Studio y deja la impresora en la nube.`,
    go_q9: "¿Funciona con mi impresora?",
    go_a9: `Funciona con las impresoras Bambu${NB}Lab usadas con Bambu${NB}Studio en modo normal (nube): A1, A1${NB}mini, A2L, P1P, P1S, P2S, P3C, X1, X1${NB}Carbon, X1E, H2C, H2D, H2D${NB}Pro, H2S, H3C y X2D. La probamos en vivo en la X2D; para los demás modelos revisamos los perfiles oficiales de Bambu${NB}Studio.`,
    go_q7: "¿Qué necesito?",
    go_a7: `Un Mac, Bambu${NB}Studio para Mac (OrcaSlicer no es compatible) y una impresora Bambu${NB}Lab en modo normal (nube). A la hora de inicio, la impresora tiene que estar encendida (en espera vale) y la placa libre.`,
    go_more: 'La instalación y el uso paso a paso están en la <a href="community.html?chat=guida">Guía de la Community</a> (en inglés).',
  };

  if (typeof window !== "undefined") window.PA3D_TESTI_GUIDA = { de: DE, es: ES };
})();
