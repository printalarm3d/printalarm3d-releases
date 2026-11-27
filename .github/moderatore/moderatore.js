// Moderatore automatico delle chat della Community (GitHub Discussions del repository pubblico
// printalarm3d/printalarm3d-releases). Lo esegue GitHub Actions a ogni messaggio nuovo o
// modificato (.github/workflows/moderatore.yml), con il token automatico di GitHub: niente chiavi,
// niente servizi esterni, gratis sui repository pubblici.
//
// Un messaggio che viola un filtro viene NASCOSTO (minimizeComment), mai cancellato: da GitHub si
// ripristina con «Unhide». I messaggi dell'account printalarm3d non vengono mai controllati.
// Filtri:
//   1. parolacce e insulti (IT EN ES FR DE), solo parole intere      → ABUSE
//   2. spam: più di N collegamenti, o parole tipiche di spam          → SPAM
//   3. messaggi lunghi scritti quasi tutti in MAIUSCOLO               → OFF_TOPIC
//   4. stesso messaggio ripetuto di fila dallo stesso utente           → DUPLICATE
//   5. più di N emoji                                                  → SPAM
// Parole e soglie: moderazione.txt nella radice del repository (lo cambia Dero dal sito di GitHub).
// Nessuna email: il risultato si legge solo nella scheda Actions del repository.
"use strict";

const fs = require("fs");

const EXEMPT = ["printalarm3d"];
const DEFAULTS = { link_massimi: 2, emoji_massime: 10, maiuscole_lettere_minime: 40, maiuscole_percentuale: 80 };

// --- lettura di moderazione.txt -------------------------------------------------------------
function parseList(text) {
  const out = { volgari: [], spam: [], impostazioni: { ...DEFAULTS } };
  let section = null;
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const sec = line.match(/^\[(\w+)\]$/);
    if (sec) { section = sec[1].toLowerCase(); continue; }
    if (section === "impostazioni") {
      const m = line.match(/^([a-z_]+)\s*:\s*(\d+)/i);
      if (m && m[1].toLowerCase() in DEFAULTS) out.impostazioni[m[1].toLowerCase()] = Number(m[2]);
    } else if (section === "volgari" || section === "spam") {
      const words = tokens(line);
      if (words.length) out[section].push(words);
    }
  }
  return out;
}

// --- testo -----------------------------------------------------------------------------------
/** Parole del messaggio: lettere e cifre (anche accentate), in minuscolo. */
function tokens(text) {
  return (String(text).toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
}

/** Il testo scritto dall'utente: senza le righe citate («> …», di solito il messaggio a cui
 *  risponde) e senza blocchi di codice. */
function ownText(body) {
  return String(body || "")
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\r?\n/).filter((l) => !/^\s*>/.test(l)).join("\n");
}

function containsPhrase(toks, phrase) {
  outer: for (let i = 0; i + phrase.length <= toks.length; i++) {
    for (let j = 0; j < phrase.length; j++) if (toks[i + j] !== phrase[j]) continue outer;
    return true;
  }
  return false;
}

const LINK = /\bhttps?:\/\/[^\s)<>\]]+|\bwww\.[^\s)<>\]]+/gi;
function countLinks(text) {
  return (String(text).match(LINK) || []).length;
}

function countEmoji(text) {
  const s = String(text);
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    let n = 0;
    for (const { segment } of new Intl.Segmenter("en", { granularity: "grapheme" }).segment(s)) {
      if (/\p{Extended_Pictographic}/u.test(segment)) n++;
    }
    return n;
  }
  return (s.match(/\p{Extended_Pictographic}/gu) || []).length;
}

function mostlyCaps(text, minLetters, percent) {
  const letters = (String(text).replace(LINK, " ").match(/\p{L}/gu) || []).filter((c) => c.toLowerCase() !== c.toUpperCase());
  if (letters.length < minLetters) return false;
  const upper = letters.filter((c) => c === c.toUpperCase()).length;
  return upper * 100 >= letters.length * percent;
}

/** Per confrontare due messaggi: minuscolo, spazi uniti. */
function normalize(text) {
  return String(text || "").toLowerCase().replace(/\s+/g, " ").trim();
}

// --- filtri 1, 2, 3, 5 ---------------------------------------------------------------------------
/** Il primo filtro violato ({ motivo, classifier }) o null. */
function check(body, list) {
  const text = ownText(body);
  const toks = tokens(text);
  const s = list.impostazioni;
  const word = list.volgari.find((p) => containsPhrase(toks, p));
  if (word) return { motivo: "parolaccia o insulto: " + word.join(" "), classifier: "ABUSE" };
  const links = countLinks(text);
  if (links > s.link_massimi) return { motivo: `spam: ${links} collegamenti`, classifier: "SPAM" };
  const spam = list.spam.find((p) => containsPhrase(toks, p));
  if (spam) return { motivo: "spam: " + spam.join(" "), classifier: "SPAM" };
  if (mostlyCaps(text, s.maiuscole_lettere_minime, s.maiuscole_percentuale)) return { motivo: "quasi tutto in maiuscolo", classifier: "OFF_TOPIC" };
  const emoji = countEmoji(text);
  if (emoji > s.emoji_massime) return { motivo: `${emoji} emoji`, classifier: "SPAM" };
  return null;
}

// --- filtro 4: stesso messaggio ripetuto di fila ----------------------------------------------
const THREAD = `query($id: ID!) {
  node(id: $id) {
    ... on DiscussionComment {
      id isMinimized
      replyTo { id replies(last: 50) { nodes { id body author { login } } } }
      discussion { comments(last: 50) { nodes { id body author { login } } } }
    }
  }
}`;

/** true se il messaggio subito prima (nella chat o tra le risposte allo stesso messaggio) è
 *  dello stesso utente e ha lo stesso testo. */
function isRepeat(nodes, id, login, body) {
  const i = nodes.findIndex((n) => n.id === id);
  if (i <= 0) return false;
  const prev = nodes[i - 1];
  return !!prev.author && prev.author.login === login && normalize(prev.body) === normalize(body) && normalize(body) !== "";
}

// --- esecuzione su GitHub Actions --------------------------------------------------------------
async function run({ github, context, core }) {
  const c = context.payload.comment;
  if (!c) return core.info("Nessun messaggio nell'evento.");
  const login = (c.user && c.user.login) || "";
  if (EXEMPT.includes(login.toLowerCase())) return core.info(`Messaggio di ${login}: non si controlla.`);

  let list;
  try {
    list = parseList(fs.readFileSync("moderazione.txt", "utf8"));
  } catch (e) {
    core.warning("moderazione.txt non trovato: uso solo le soglie predefinite.");
    list = parseList("");
  }

  let hit = check(c.body, list);
  let thread = null;
  try {
    thread = (await github.graphql(THREAD, { id: c.node_id })).node;
  } catch (e) {
    core.warning("Lettura della chat non riuscita: " + e.message);
  }
  if (thread && thread.isMinimized) return core.info("Già nascosto.");
  if (!hit && thread) {
    const nodes = thread.replyTo ? thread.replyTo.replies.nodes : thread.discussion.comments.nodes;
    if (isRepeat(nodes, c.node_id, login, c.body)) hit = { motivo: "messaggio ripetuto", classifier: "DUPLICATE" };
  }
  if (!hit) return core.info(`Messaggio di ${login}: ok.`);

  try {
    await github.graphql(`mutation($id: ID!, $why: ReportedContentClassifiers!) {
      minimizeComment(input: { subjectId: $id, classifier: $why }) { minimizedComment { isMinimized } }
    }`, { id: c.node_id, why: hit.classifier });
    core.notice(`Nascosto il messaggio di ${login} (${hit.motivo}): ${c.html_url}`);
  } catch (e) {
    // nessun errore «rosso» (niente email): solo un avviso nella scheda Actions
    core.warning(`Non sono riuscito a nascondere il messaggio di ${login} (${hit.motivo}): ${e.message}`);
  }
}

module.exports = { run, check, parseList, tokens, ownText, countLinks, countEmoji, mostlyCaps, isRepeat, normalize };
