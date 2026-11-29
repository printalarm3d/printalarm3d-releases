// Conteggio delle stampe gratis di PrintAlarm 3D (dalla 2.5.0; Dero, 29/11/2026).
// Cloudflare Pages Function del progetto «printalarm3d»: https://printalarm3d.deroarts.com/v1/prova
// Archivio: KV collegato al progetto con il nome PROVA (namespace «printalarm3d-prova»).
//
// L'app manda solo un codice anonimo del Mac (64 caratteri esadecimali, ricavato dall'ID del Mac
// con un sale fisso nell'app): mai dati personali. Il conto sta qui, non sul Mac: reinstallare
// l'app o cancellarne i file non lo azzera.
//
//   POST {"id": "<64 esadecimali>", "azione": "leggi" | "usa"}
//   →    {"ok": true|false, "usate": n, "limite": 5, "rimaste": 5 - n}
//
// «usa» aggiunge una stampa solo se usate < 5 (altrimenti ok: false). Codici che iniziano con 32 zeri
// sono delle prove automatiche: si cancellano da soli dopo un'ora.
// Questo file arriva dal progetto privato (cloudflare/functions/) a ogni pubblicazione.

const LIMITE = 5;
const CODICE = /^[0-9a-f]{64}$/;
const DI_PROVA = /^0{32}/;
const MAX_CORPO = 1024;

function risposta(corpo, stato = 200) {
  return new Response(JSON.stringify(corpo), {
    status: stato,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export async function onRequestPost({ request, env }) {
  if (!env.PROVA) return risposta({ ok: false, errore: "archivio" }, 503);
  if (Number(request.headers.get("content-length") || 0) > MAX_CORPO) return risposta({ ok: false, errore: "richiesta" }, 413);
  let dati;
  try {
    dati = await request.json();
  } catch {
    return risposta({ ok: false, errore: "richiesta" }, 400);
  }
  const id = dati && typeof dati.id === "string" ? dati.id : "";
  const azione = dati && dati.azione;
  if (!CODICE.test(id) || (azione !== "leggi" && azione !== "usa")) {
    return risposta({ ok: false, errore: "richiesta" }, 400);
  }
  const prima = Math.min(LIMITE, Math.max(0, Number.parseInt((await env.PROVA.get(id)) ?? "0", 10) || 0));
  let usate = prima;
  let ok = true;
  if (azione === "usa") {
    if (prima < LIMITE) {
      usate = prima + 1;
      await env.PROVA.put(id, String(usate), DI_PROVA.test(id) ? { expirationTtl: 3600 } : undefined);
    } else {
      ok = false;
    }
  }
  return risposta({ ok, usate, limite: LIMITE, rimaste: LIMITE - usate });
}

// ogni altro metodo (GET, ...): niente
export function onRequest() {
  return risposta({ ok: false, errore: "metodo" }, 405);
}
