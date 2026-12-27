// Visites de la web, anònimes, per al panell de Mala Herba Soft: quina pàgina s'obre i, si és la primera, d'on es ve.
// No es desa res al dispositiu (tret de ?no-em-comptis) ni s'envia cap identificador. Una sessió és una pàgina oberta venint de fora de la web
// (ho diu el referrer); recarregar o tirar enrere no compta. Els jocs tenen el seu propi recompte.
// Amb Global Privacy Control o Do Not Track només es compta la sessió, sense dir ni la pàgina ni d'on es ve, i cap clic.
// Ho diu l'avís legal (app/pages/avis-legal.vue): si canvia una cosa, ha de canviar l'altra. Els valors de `v` i `o` els
// comprova el panell (panell/src/visits.ts).
(() => {
  // Els navegadors de qui fa la web no compten: s'obre un cop malaherbasoft.cat/?no-em-comptis en cadascun, i queda apuntat
  // al mateix navegador (l'única cosa que s'hi desa, i només a qui ho demana). ?compta-m ho desfà.
  const demana = new URLSearchParams(location.search);
  try {
    if (demana.has("no-em-comptis")) { localStorage.setItem("visites-no", "1"); alert("Fet: les visites d'aquest navegador ja no es compten."); }
    if (demana.has("compta-m")) { localStorage.removeItem("visites-no"); alert("Fet: les visites d'aquest navegador tornen a comptar."); }
    if (localStorage.getItem("visites-no")) return;
  } catch { if (demana.has("no-em-comptis")) alert("Aquest navegador no deixa desar-ho: les visites es continuaran comptant."); }

  const nostre = (h) => /(^|\.)malaherbasoft\.cat$/.test(h);
  const robot = navigator.webdriver || /bot\b|crawl|spider|slurp|headless|lighthouse/i.test(navigator.userAgent);
  if (!nostre(location.hostname) || robot) return;
  const nomesSessio = navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";

  function envia(avis) {
    const cos = JSON.stringify({ joc: "web", ...avis });
    if (navigator.sendBeacon?.("/api/e", new Blob([cos], { type: "text/plain" }))) return;
    fetch("/api/e", { method: "POST", body: cos, keepalive: true }).catch(() => {});
  }

  // Els clics als enllaços amb data-clic (el cafè del peu), un cop per pàgina
  if (!nomesSessio) for (const a of document.querySelectorAll("[data-clic]")) a.addEventListener("click", () => envia({ ev: "clic", v: a.dataset.clic }), { once: true });

  const tipus = performance.getEntriesByType("navigation")[0]?.type;
  if (tipus === "reload" || tipus === "back_forward") return;

  function origen() {
    let h = "";
    try { h = new URL(document.referrer).hostname; } catch { return "directe"; }
    if (nostre(h)) return "dins";
    if (/(^|\.)itch\.(io|zone)$/.test(h)) return "itch";
    if (/(^|\.)(google|bing|duckduckgo|ecosia|qwant|yahoo|startpage|brave|yandex)\.[a-z.]+$/.test(h) && !/^mail\./.test(h)) return "cercador";
    if (/(^|\.)(facebook|instagram|threads|twitter|x|t|bsky|linkedin|lnkd|reddit|youtube|tiktok|telegram|whatsapp|pinterest|discord)\.(com|net|co|app|org|in)$|(^|\.)(mastodon|mastodont)\./.test(h)) return "xarxes";
    return "altres";
  }

  const o = origen();
  if (nomesSessio && o === "dins") return;
  // "/" és "inici"; "/jocs/vesper/", "vesper"; "/avis-legal/", "avis-legal"
  const pagina = location.pathname.split("/").filter(Boolean).pop() ?? "inici";
  envia({ ev: "visita", ...(nomesSessio ? {} : { v: pagina, o }) });
})();
