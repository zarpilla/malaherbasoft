// La sala de Cap clar: qui espera algú per jugar, i les partides de dos. Tot és a la memòria: no es desa ni s'apunta res.
import http from 'node:http';
import { randomBytes, randomInt } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const ANIMALS = ['🦉 Mussol', '🐻 Ós', '🦊 Guineu', '🐘 Elefant', '🐧 Pingüí', '🐢 Tortuga', '🐬 Dofí', '🐝 Abella', '🐞 Marieta', '🐱 Gat', '🐶 Gos', '🐰 Conill', '🐴 Cavall', '🐑 Ovella', '🦁 Lleó', '🐯 Tigre', '🐺 Llop', '🐸 Granota', '🐌 Cargol', '🐙 Pop', '🦋 Papallona', '🦅 Àguila', '🦆 Ànec', '🐪 Camell', '🐿 Esquirol', '🐳 Balena'];
const CARTES = ['🍎 poma', '🍐 pera', '🍋 llimona', '🍌 plàtan', '🍇 raïm', '🍓 maduixa', '🚗 cotxe', '🚲 bicicleta', '🚂 tren', '🔑 clau', '☂️ paraigua', '⏰ despertador', '🎸 guitarra', '🎻 violí', '🌙 lluna', '⭐ estrella', '🌹 rosa', '🍞 pa', '👒 barret', '🍄 bolet'];
export const JOCS = ['ratlla', 'parelles'], FRASES = 6;
const parteix = s => { const i = s.indexOf(' '); return { ic: s.slice(0, i), nom: s.slice(i + 1) } };
const barreja = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = randomInt(i + 1);[l[i], l[j]] = [l[j], l[i]] } return l };

function linia(t, q) {
  for (let x = 0; x < 7; x++) for (let y = 0; y < 6; y++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    const l = [0, 1, 2, 3].map(i => [x + dx * i, y + dy * i]); if (l.every(([a, b]) => t[a]?.[b] === q)) return l;
  }
  return null;
}
const nouTauler = joc => joc == 'ratlla' ? { t: [[], [], [], [], [], [], []], ultima: null, linia: null }
  : { c: barreja(barreja(CARTES).slice(0, 8).flatMap(x => [x, x])).map(x => ({ x, de: null })), obertes: [], punts: [0, 0] };

export function sala({ ara = Date.now, FORA = 90e3, LLUNY = 20e3 } = {}) {
  const gent = new Map(); // testimoni → { id, ic, nom, vist, aqui, espera, p, q }
  let comptador = 0;
  const nom = () => { const usats = new Set([...gent.values()].map(g => g.nom)), l = barreja(ANIMALS).map(parteix); const x = l.find(a => !usats.has(a.nom)); if (x) return x; for (let i = 2; ; i++) { const y = l.find(a => !usats.has(`${a.nom} ${i}`)); if (y) return { ...y, nom: `${y.nom} ${i}` } } };
  const deixa = g => { const p = g.p; g.p = null; if (p) { p.qui[g.q] = null; p.marxat = true } };
  const treu = (t, g) => { deixa(g); gent.delete(t) };
  const neteja = () => { for (const [t, g] of gent) if (ara() - g.vist > FORA) treu(t, g) };
  const comenca = (a, b, joc, primer) => {
    const p = { id: ++comptador, joc, qui: [a, b], noms: [a, b].map(g => ({ ic: g.ic, nom: g.nom })), torn: primer, primer, n: 0, fi: null, altra: [false, false], diu: [null, null], marxat: false, ...nouTauler(joc) };
    a.p = b.p = p; a.q = 0; b.q = 1; a.espera = b.espera = null;
  };
  function mou(p, q, m) {
    if (p.fi || p.marxat || p.torn !== q || !Number.isInteger(m)) return;
    if (p.joc == 'ratlla') {
      const c = p.t[m]; if (!c || c.length > 5) return;
      c.push(q); p.ultima = [m, c.length - 1]; p.n++; p.linia = linia(p.t, q);
      if (p.linia) p.fi = { guanya: q }; else if (p.t.every(c => c.length == 6)) p.fi = { guanya: null }; else p.torn = 1 - q;
    } else {
      const c = p.c[m]; if (!c || c.de !== null) return;
      if (p.obertes.length == 2) p.obertes = []; // les dues d'abans es queden a la vista fins que algú torna a tocar
      if (p.obertes.includes(m)) return;
      p.obertes.push(m); p.n++;
      if (p.obertes.length < 2) return;
      const [a, b] = p.obertes.map(i => p.c[i]);
      if (a.x == b.x) { a.de = b.de = q; p.punts[q]++; p.obertes = []; if (p.c.every(c => c.de !== null)) p.fi = { guanya: p.punts[0] == p.punts[1] ? null : +(p.punts[1] > p.punts[0]) } }
      else p.torn = 1 - q;
    }
  }
  function vista(g) {
    const p = g.p, r = { jo: { ic: g.ic, nom: g.nom }, espera: g.espera, taules: [...gent.values()].filter(x => x.espera && x != g).map(x => ({ id: x.id, joc: x.espera, ic: x.ic, nom: x.nom })) };
    if (p) {
      const q = g.q, o = p.qui[1 - q];
      r.partida = { id: p.id, joc: p.joc, q, noms: p.noms, torn: p.torn, n: p.n, fi: p.fi, marxat: p.marxat, altra: p.altra, diu: p.diu[1 - q], lluny: !!o && ara() - o.vist > LLUNY, aqui: !!o?.aqui,
        ...(p.joc == 'ratlla' ? { t: p.t, ultima: p.ultima, linia: p.linia } : { punts: p.punts, obertes: p.obertes, c: p.c.map((c, i) => c.de !== null || p.obertes.includes(i) ? { ...parteix(c.x), de: c.de } : null) }) };
    }
    return r;
  }
  return {
    gent,
    demana(m) {
      neteja();
      if (m.a == 'mira') return { esperen: [...gent.values()].filter(g => g.espera).length };
      let g = typeof m.t == 'string' ? gent.get(m.t) : null, t;
      if (!g) {
        if (m.a != 'entra') return { fora: true };
        if (gent.size >= 500) return { ple: true };
        t = randomBytes(16).toString('hex'); g = { id: randomBytes(6).toString('hex'), ...nom(), espera: null, p: null, q: 0 }; gent.set(t, g);
      }
      g.vist = ara(); g.aqui = !!m.aqui;
      const p = g.p; let avis;
      if (m.a == 'nom' && !p) Object.assign(g, nom());
      else if (m.a == 'obre' && !p && JOCS.includes(m.joc)) g.espera = m.joc;
      else if (m.a == 'tanca') g.espera = null;
      else if (m.a == 'apunta' && !p) { const o = [...gent.values()].find(x => x.id === m.id && x.espera && x != g); if (o) comenca(o, g, o.espera, 1); else avis = 'tard' }
      else if (m.a == 'juga' && p && m.p === p.id && m.n === p.n) mou(p, g.q, m.m);
      else if (m.a == 'diu' && p && Number.isInteger(m.i) && m.i >= 0 && m.i < FRASES) p.diu[g.q] = { i: m.i, k: (p.diu[g.q]?.k || 0) + 1 };
      else if (m.a == 'altra' && p?.fi && !p.marxat) { p.altra[g.q] = true; if (p.altra.every(Boolean)) comenca(...p.qui, p.joc, 1 - p.primer) }
      else if (m.a == 'deixa') deixa(g);
      else if (m.a == 'surt') { treu(m.t, g); return { fora: true } }
      return { ...(t && { t }), ...(avis && { avis }), ...vista(g) };
    },
  };
}

export function servidor(s = sala()) {
  let minut = 0, crides = new Map();
  return http.createServer((req, res) => {
    const respon = (codi, o) => { res.writeHead(codi, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(o)) };
    if (req.url == '/salut') return respon(200, { ok: true });
    if (req.method != 'POST' || req.url != '/api/taula') return respon(404, {});
    // Una residència sencera pot sortir per una sola adreça: el límit és alt. Les adreces només duren un minut a la memòria.
    const m = Math.floor(Date.now() / 6e4), ip = req.headers['x-real-ip'] || req.socket.remoteAddress; if (m != minut) { minut = m; crides = new Map() }
    const k = (crides.get(ip) || 0) + 1; crides.set(ip, k); if (k > 3000) return respon(429, {});
    let cos = ''; req.on('data', d => { cos += d; if (cos.length > 500) { respon(413, {}); req.destroy() } });
    req.on('end', () => { if (res.writableEnded) return; let o; try { o = JSON.parse(cos) } catch { } if (!o || typeof o != 'object') return respon(400, {}); respon(200, s.demana(o)) });
  });
}
if (import.meta.url == pathToFileURL(process.argv[1] || '').href) {
  const s = servidor(); s.listen(+(process.env.PORT || 8791), process.env.HOST || '127.0.0.1'); for (const x of ['SIGTERM', 'SIGINT']) process.on(x, () => process.exit(0));
}
