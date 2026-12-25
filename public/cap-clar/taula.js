// Jugar amb algú: la sala i les partides de dos. El servidor (cap-clar-servidor/) mana; aquí només es pinta el que diu.
import { h } from './jocs.js?v=16';
const URL_ = '/api/taula', NOMS = { ratlla: ['🔴', 'Quatre en ratlla'], parelles: ['🃏', 'Parelles'] };
const FRASES = ['Hola!', 'Bona jugada!', 'Ui, per poc!', 'Ara torno', 'Gràcies per jugar!', 'Fins aviat!'];
let k, t = null, estat = null, tic = 0, caixa = null, pintat = '', tauler = null, enviant = false, errors = 0, vistaFrase = '', torn = '', pantalla = null;
try { t = sessionStorage.getItem('cap-clar-sala') } catch { }
const guarda = x => { t = x; try { x ? sessionStorage.setItem('cap-clar-sala', x) : sessionStorage.removeItem('cap-clar-sala') } catch { } };
const aSala = () => location.hash == '#sala';
const crida = async m => { const c = new AbortController(), x = setTimeout(() => c.abort(), 8000); try { const r = await fetch(URL_, { method: 'POST', body: JSON.stringify(m), signal: c.signal }); if (!r.ok) throw r.status; return await r.json() } finally { clearTimeout(x) } };

export const prepara = eines => { k = eines; if (t) batega() };
export const esperen = async () => (await crida({ a: 'mira' })).esperen;

async function envia(a, mes = {}) {
  if (enviant && a == 'batec') return; enviant = true;
  try {
    const r = await crida({ a, t, aqui: aSala() && !document.hidden, ...mes }); errors = 0;
    if (r.fora) { guarda(null); estat = null; if (aSala() && a != 'surt') return await envia('entra') }
    else if (r.ple) { estat = null; if (caixa) caixa.replaceChildren(h('p', { class: 'enunciat' }, 'Ara hi ha massa gent. Torna-ho a provar d\'aquí a una estona.')); return }
    else { if (r.t) guarda(r.t); estat = r; if (r.avis == 'tard') k.avisa('Algú altre s\'hi ha apuntat abans. Tria una altra taula.') }
    pinta();
  } catch { if (++errors > 2 && aSala()) k.avisa('No hi ha connexió. Ho segueixo provant…') }
  finally { enviant = false; batega() }
}
function batega() { clearTimeout(tic); if (t || aSala()) tic = setTimeout(() => envia(t ? 'batec' : 'entra'), aSala() ? 1500 : 3000) }
document.addEventListener('visibilitychange', () => { if (!document.hidden && t) envia('batec') });
const mantePantalla = async si => { try { if (si && !pantalla) { pantalla = await navigator.wakeLock.request('screen'); pantalla.addEventListener('release', () => pantalla = null) } else if (!si && pantalla) await pantalla.release() } catch { } };

export function obreSala(main) {
  caixa = h('div'); pintat = ''; tauler = null;
  main.replaceChildren(h('h1', { tabindex: -1 }, '👥 Jugar amb algú'), caixa); caixa.append(h('p', { class: 'com' }, 'Entrant a la sala…'));
  k.llegeix('Jugar amb algú.'); envia(t ? 'batec' : 'entra');
}
// En sortir de la sala: si no espera ningú ni juga, deixa de ser-hi
export function tancaSala() { caixa = null; tauler = null; pintat = ''; if (t && estat && !estat.espera && !estat.partida) { crida({ a: 'surt', t }).catch(() => { }); guarda(null); estat = null; clearTimeout(tic) } banda() }

const boto = (text, f, c) => h('button', { class: c, onclick: f }, text);
let bandaText = '';
function banda() { // l'avís quan és en una altra pantalla
  const b = document.getElementById('banda'), p = estat?.partida; let x = '';
  if (!aSala()) { if (p && !p.marxat && !p.fi) x = `${p.noms[1 - p.q].ic} ${p.noms[1 - p.q].nom} vol jugar amb tu!`; else if (estat?.espera) x = 'Encara esperes algú per jugar. T\'avisarem.' }
  if (x == bandaText) return; bandaText = x; b.replaceChildren(); if (!x) return;
  b.append(h('strong', {}, x), boto(p ? 'Ves-hi a jugar' : 'Torna a la sala', () => location.hash = '#sala', 'gran'), p ? '' : boto('Ja no espero', () => envia('tanca')));
  if (p) k.parla(x);
}
function pinta() {
  banda(); mantePantalla(aSala() && !!(estat?.espera || estat?.partida)); if (!caixa || !estat) return;
  const clau = JSON.stringify(estat); if (clau == pintat) return; pintat = clau;
  estat.partida ? partida(estat.partida) : llista();
}
function llista() {
  tauler = null; const { jo, espera, taules } = estat, y = scrollY;
  const nom = j => `${NOMS[j][0]} ${NOMS[j][1]}`;
  caixa.replaceChildren(
    h('p', { class: 'com' }, 'Aquí et dius ', h('strong', {}, `${jo.ic} ${jo.nom}`), '. Els altres et veuran amb aquest nom.'),
    h('section', { class: 'joc' }, h('p', { class: 'enunciat' }, taules.length ? 'Qui vol jugar?' : 'Ara mateix no hi ha ningú esperant.'),
      ...taules.map(x => h('div', { class: 'taula' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, x.ic), h('span', {}, h('strong', {}, x.nom), h('br'), nom(x.joc)), h('button', { class: 'gran', 'aria-label': `Juga amb ${x.nom} a ${NOMS[x.joc][1]}`, onclick: () => envia('apunta', { id: x.id }) }, 'Apunta-m\'hi')))),
    espera ? h('section', { class: 'joc' }, h('p', { class: 'enunciat' }, `Esperes algú per jugar a ${nom(espera)}…`), h('p', {}, 'Pots fer altres jocs mentrestant: quan algú s\'hi apunti, t\'avisarem.'),
      h('div', { class: 'fila', 'data-grup': true }, boto('Fes altres jocs mentre esperes', () => location.hash = '', 'gran'), boto('Ja no espero', () => envia('tanca'))))
      : h('section', { class: 'joc' }, h('p', { class: 'enunciat' }, taules.length ? 'O espera tu algú' : 'Espera algú per jugar'), h('p', {}, 'Tria el joc. Els altres ho veuran i s\'hi podran apuntar.'),
        h('div', { class: 'opcions', 'data-grup': true }, Object.keys(NOMS).map(j => boto(nom(j), () => envia('obre', { joc: j }))))),
    espera ? '' : boto('Canvia\'m el nom', () => envia('nom')));
  k.llegeix(taules.length ? `Hi ha ${taules.map(x => `${x.nom}, que vol jugar a ${NOMS[x.joc][1]}`).join('. ')}.` : espera ? 'Esperes algú per jugar.' : 'Ara no hi ha ningú esperant. Tria un joc i espera algú.');
  scrollTo(0, y);
}
function partida(p) {
  const altre = p.noms[1 - p.q], meu = p.torn == p.q && !p.fi && !p.marxat, juga = m => estat?.partida?.id == p.id && envia('juga', { p: p.id, n: estat.partida.n, m });
  if (tauler?.id != p.id) {
    const nota = h('p', { class: 'nota info', role: 'status' }), frase = h('p', { class: 'nota info', hidden: true, role: 'status' }), punts = h('p', { class: 'com' }), peu = h('div', { class: 'fila', 'data-grup': true, style: 'margin-bottom:1.5rem' });
    const n = p.joc == 'ratlla' ? 7 : 16, bs = Array.from({ length: n }, (_, i) => h('button', { class: p.joc == 'ratlla' ? '' : 'carta', onclick: () => juga(i) }));
    const cos = p.joc == 'ratlla' ? h('div', { class: 'q4', 'data-grup': true }, bs) : h('div', { style: 'max-width:680px;margin:auto' }, [0, 4, 8, 12].map(i => h('div', { class: 'graella', 'data-grup': true, style: '--c:4;margin-bottom:clamp(5px,1vw,10px)' }, bs.slice(i, i + 4))));
    tauler = { id: p.id, nota, frase, punts, peu, bs }; vistaFrase = ''; torn = '';
    caixa.replaceChildren(h('p', { class: 'com' }, `${NOMS[p.joc][0]} ${NOMS[p.joc][1]} amb `, h('strong', {}, `${altre.ic} ${altre.nom}`)), h('section', { class: 'joc' }, nota, frase, punts, cos), peu,
      h('p', {}, h('strong', {}, `Digues-li alguna cosa a ${altre.nom}:`)), h('div', { class: 'fila', 'data-grup': true }, FRASES.map((f, i) => boto(f, () => { envia('diu', { i }); k.avisa(`Li has dit: «${f}»`) }))));
  }
  const T = tauler;
  if (p.joc == 'ratlla') T.bs.forEach((b, c) => { b.disabled = !meu || p.t[c].length > 5; b.setAttribute('aria-label', `Columna ${c + 1}`);
    b.replaceChildren(...[5, 4, 3, 2, 1, 0].map(y => { const v = p.t[c][y], jo = v === p.q; return h('i', { class: [v === undefined ? '' : jo ? 'j' : 'm', p.ultima?.[0] == c && p.ultima[1] == y && 'nou', p.linia?.some(q => q[0] == c && q[1] == y) && 'guanya'].filter(Boolean).join(' ') }, v === undefined ? '' : jo ? '●' : '✕') })) });
  else T.bs.forEach((b, i) => { const c = p.c[i]; b.className = 'carta' + (c ? c.de === p.q ? ' be' : c.de !== null ? ' altri' : '' : ' tap'); b.disabled = !meu || !!c && (c.de !== null || p.obertes.length == 1); b.setAttribute('aria-label', c ? c.nom : `Carta ${i + 1}, tapada`);
    b.replaceChildren(...(c ? [h('span', { class: 'em' }, c.ic), h('span', { class: 'no' }, c.nom)] : [h('span', { class: 'em' }, '?')])) });
  T.punts.textContent = p.joc == 'parelles' ? `Tu: ${p.punts[p.q]} · ${altre.nom}: ${p.punts[1 - p.q]}` : `Les teves fitxes són ●. Les de ${altre.nom}, ✕.`;
  let x, cl = 'info';
  if (p.fi) { cl = 'be'; x = p.fi.guanya === null ? 'Heu empatat! Molt ben jugat.' : p.fi.guanya == p.q ? 'Has guanyat! Molt ben jugat.' : `Aquesta l'ha guanyada ${altre.nom}. Bona partida!`; if (p.marxat) x += ` ${altre.nom} ha marxat.` }
  else if (p.marxat) x = `${altre.nom} ha marxat. Pots buscar algú altre.`;
  else if (p.lluny) x = `Sembla que ${altre.nom} no hi és. Espera una mica, o deixa la partida.`;
  else if (meu) { cl = 'be'; x = p.joc == 'ratlla' ? 'Et toca! Tria una columna.' : p.obertes.length == 1 ? 'Ara tria\'n una altra.' : 'Et toca! Gira dues cartes.' }
  else x = p.aqui ? `Ara juga ${altre.nom}…` : `Ara li toca a ${altre.nom}. L'estem avisant…`;
  T.nota.className = 'nota ' + cl; if (T.nota.textContent != x) { T.nota.textContent = x; k.llegeix(x) }
  const f = p.diu ? `${p.diu.k}` : ''; if (f != vistaFrase) { vistaFrase = f; T.frase.hidden = !f; if (f) { T.frase.textContent = `${altre.ic} ${altre.nom} diu: «${FRASES[p.diu.i]}»`; k.parla(T.frase.textContent) } }
  const clauPeu = JSON.stringify([p.fi, p.marxat, p.altra]); if (clauPeu != torn) { torn = clauPeu;
    const jo = p.altra[p.q], ell = p.altra[1 - p.q];
    T.peu.replaceChildren(...[p.fi && !p.marxat && (jo ? h('p', { class: 'nota info' }, `Esperem que ${altre.nom} digui que sí…`) : boto(ell ? `${altre.nom} en vol una altra. Som-hi!` : 'Una altra partida', () => envia('altra'), 'gran')),
      boto(p.fi || p.marxat ? 'Torna a la sala' : 'Deixa la partida', () => { scrollTo(0, 0); envia('deixa') }, p.marxat ? 'gran' : '')].filter(Boolean));
    if (p.fi) T.nota.scrollIntoView({ block: 'center' });
  }
}
