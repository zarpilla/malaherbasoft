// Portada, opcions, mida de lletra, lectura en veu alta i maneres de fer servir la web amb dificultats de mobilitat.
import { h, JOCS, GRUPS } from './jocs.js?v=21';
import { adapta, DIF, MAX, deQuinze } from './logica.js?v=21';
import * as P from './premis.js?v=21';
import { crea, CARES, GRUPS_CARES } from './gent.js?v=21';
import { prepara, esperen, obreSala, tancaSala } from './taula.js?v=21';
import { pausa } from './pausa.js?v=21';
import { CADA } from './pausa-dades.js?v=21';
// Jugar amb algú: apagat fins que el servidor (cap-clar-servidor/) sigui en marxa i nginx hi arribi
const SALA = false;
const MIDES = [18, 22, 27, 33, 40], $ = i => document.getElementById(i), arrel = document.documentElement;
const BASE = { mida: 1, tema: 'clar', repetits: 300, escombra: 0, parat: 0, veu: false, nivells: {}, fets: {}, auto: true, ritme: {}, tipus: {}, premis: true, pausa: {} }; // pausa: { jocs (acabats des de l'última), nivell, mans, abans }
let mag; try { mag = localStorage } catch { }
const gent = crea(mag || { getItem: () => null, setItem() { }, removeItem() { } }), carrega = () => { const d = P.prepara({ ...structuredClone(BASE), ...gent.llegeix() });
  if (d.escala != 10) { const m = o => { for (const k in o) if (o[k]) o[k] = deQuinze(o[k]) }; m(d.nivells); m(d.comptes.max); if (d.comptes.nivell) d.comptes.nivell = deQuinze(d.comptes.nivell); d.ritme = {}; d.escala = 10 } // abans hi havia 15 nivells
  return d };
let D = carrega(); const desa = () => gent.escriu(D);
const NOMS = ['Molt fàcil', 'Fàcil', 'Fàcil', 'Mitjà', 'Mitjà', 'Difícil', 'Molt difícil', 'Expert', 'Mestre', 'Geni'];
const avui = () => { const d = new Date(); return d.getFullYear() * 1e4 + d.getMonth() * 100 + d.getDate() };
let temps = [], frase = '', generacio = 0, enLlegir = null, desDe = null; // enLlegir: què es fa quan «Llegeix» acaba; desDe: el joc d'on s'ha anat a la pausa

function aplica() { arrel.style.setProperty('--mida', MIDES[D.mida] + 'px'); arrel.dataset.tema = D.tema; arrel.toggleAttribute('data-escombra', !!D.escombra); desa(); escombra.engega() }
let tAvis; const avisa = t => { $('avis').textContent = t; clearTimeout(tAvis); tAvis = setTimeout(() => $('avis').textContent = '', 6000) };

// --- Veu (la del dispositiu)
const sint = window.speechSynthesis, veuCa = () => sint?.getVoices().find(v => /^ca/i.test(v.lang)); sint?.getVoices();
let lectura = 0; const calla = () => { lectura++; sint?.cancel() };
const parlaAra = (t, fi) => { const v = veuCa(); if (!v) return avisa('Aquest aparell no té cap veu en català instal·lada.'); calla(); const u = new SpeechSynthesisUtterance(t), meva = lectura; u.voice = v; u.lang = v.lang; u.rate = .85; if (fi) u.onend = () => meva == lectura && fi(); sint.speak(u) };
const parla = t => { if (D.veu && veuCa()) parlaAra(t) };

const mida = d => { D.mida = Math.max(0, Math.min(MIDES.length - 1, D.mida + d)); aplica(); barra() };
function barra() {
  const joc = location.hash.length > 2, j = JOCS.find(x => '#' + x.id == location.hash);
  $('barra').replaceChildren(...[joc && h('button', { class: 'gran', onclick: () => location.hash = j ? torna(j) : '' }, j ? '← Enrere' : '← Inici'), h('span', { class: 'buit' }),
    h('button', { 'aria-label': 'Lletra més petita', disabled: !D.mida, onclick: () => mida(-1) }, 'A −'), h('button', { 'aria-label': 'Lletra més gran', disabled: D.mida == MIDES.length - 1, onclick: () => mida(1), style: 'font-size:1.25rem' }, 'A +'),
    h('button', { onclick: () => parlaAra(frase, enLlegir) }, '🔊 Llegeix'), h('button', { onclick: () => location.hash = '#opcions' }, '⚙️ Opcions')].filter(Boolean));
}

const pagina = g => '#g-' + Object.keys(GRUPS).indexOf(g);
// Des d'on s'ha obert el joc: si ha estat des de la llista de tots, s'hi torna al mateix lloc
let deLlista = false; history.scrollRestoration = 'manual';
const llocs = {}; let onEra = null; const esLlista = x => /^$|^g-\d$|^tots$/.test(x); // on era cada llista de jocs, per tornar-hi
addEventListener('click', () => { $('avis').textContent = ''; if (onEra !== null) llocs[onEra] = scrollY }, true); addEventListener('scroll', () => { if (onEra !== null && location.hash.slice(1) == onEra) llocs[onEra] = scrollY }, { passive: true });
const torna = j => deLlista ? '#tots' : j.senseNivell ? '' : pagina(j.grup);
const color = g => Object.keys(GRUPS).indexOf(g); // cada grup té el seu color (estil.css, [data-c])
const targeta = (j, fet) => h('button', { class: 'targeta' + (fet === true ? ' feta' : ''), 'data-c': color(j.grup), onclick: () => location.hash = '#' + j.id }, h('span', { class: 'ic', 'aria-hidden': 'true' }, j.ic), h('b', {}, j.nom), h('span', {}, fet === true ? '✓ Fet!' : j.desc));
// Els tres jocs del dia: sempre un de matemàtiques i dos de grups que van canviant
function perAvui(dia = P.diaDe(new Date())) { const grups = Object.keys(GRUPS).filter(g => g != 'Pausa activa'); return [0, 1, 2].map(i => { const g = i ? grups[1 + (dia + i) % (grups.length - 2)] : grups[0], l = JOCS.filter(j => j.grup == g); return l[(i ? Math.floor(dia / (grups.length - 2)) + i : dia) % l.length] }) }
const progres = (p, t, nom) => h('div', { class: 'progres', role: 'img', 'aria-label': nom }, h('i', { style: `width:${Math.max(3, Math.min(100, p / t * 100))}%` })), num = x => x.toLocaleString('ca-ES', { useGrouping: 'always' });
const punts = x => `${num(x)} ${x == 1 ? 'punt' : 'punts'}`, DIES = ['dl.', 'dt.', 'dc.', 'dj.', 'dv.', 'ds.', 'dg.'];
function reptes(dia) { const o = P.objectiu(D, dia), a = D.dies[dia] || 0, falten = o.cal - a, qui = o.ultim === null ? '' : o.ultim == dia - 1 ? 'ahir' : 'l\'últim dia';
  return { a, o, text: falten <= 0 ? qui && a > o.punts ? `Avui portes ${punts(a)}. Ja has superat ${qui}!` : `Avui portes ${punts(a)}. Repte d'avui fet!` : `Avui portes ${punts(a)}. Te'n falten ${num(falten)} per ${qui && o.cal > o.punts ? 'superar ' + qui : 'fer el repte d\'avui'}.` } }
const setmana = dia => { const s = P.setmana(D, dia), k = s.filter(Boolean).length, avuiI = (dia + 3) % 7; return h('div', { class: 'setmana', role: 'img', 'aria-label': `Aquesta setmana has jugat ${k} ${k == 1 ? 'dia' : 'dies'}` }, DIES.map((d, i) => h('span', { class: (s[i] ? 'ok' : '') + (i == avuiI ? ' avui' : '') }, h('b', {}, s[i] ? '✓' : '·'), d))) };
function resum() { const dia = P.diaDe(new Date()), r = P.rang(D.punts), x = reptes(dia);
  return h('button', { class: 'targeta ampla resum', onclick: () => location.hash = '#punts' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, r.ic), h('b', {}, `${r.nom} · ${punts(D.punts)}`), h('span', {}, x.text, progres(x.a, x.o.cal, x.text), setmana(dia))) }
function paginaPunts() {
  const dia = P.diaDe(new Date()), r = P.rang(D.punts), x = reptes(dia), fets = P.MEDALLES.filter(m => D.medalles[m[0]]).length, record = Math.max(0, ...Object.values(D.dies)), t = r.seguent && `Et falten ${punts(r.seguent[0] - D.punts)} per arribar a ${r.seguent[2]} ${r.seguent[1]}.`;
  frase = `Tens ${punts(D.punts)}. Ets ${r.nom}. ${t || ''} ${x.text}`;
  const bloc = (titol, ...q) => h('section', { class: 'opc' }, h('h2', {}, titol), q);
  $('main').replaceChildren(h('h1', { tabindex: -1 }, 'Els teus punts'),
    bloc(`${r.ic} ${r.nom}`, h('p', { class: 'com' }, h('strong', {}, `${punts(D.punts)}. `), t || 'Has arribat a dalt de tot!'), r.seguent ? progres(D.punts - r.des, r.seguent[0] - r.des, t) : ''),
    bloc('Avui', h('p', { class: 'com' }, x.text), progres(x.a, x.o.cal, x.text), record ? h('p', {}, `El teu millor dia: ${punts(record)}.`) : ''),
    bloc('Aquesta setmana', setmana(dia), h('p', {}, 'Cada dia nou que jugues dins la setmana dona més punts que l\'anterior. Si un dia no pots, no perds res.')),
    bloc(`Medalles: ${fets} de ${P.MEDALLES.length}`, ...[...P.TEMES, ['D\'abans', P.ANTIGUES.filter(m => D.medalles[m[0]])]].filter(t => t[1].length).map(([nom, l]) => [h('h3', {}, nom), h('ul', { class: 'medalles' }, l.map(m => { const te = D.medalles[m[0]], [a, b] = te || !m[4] ? [1, 1] : m[4](D, { set: P.setmana(D, dia).filter(Boolean).length });
      return h('li', { class: te ? 'ok' : '' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, m[1]), h('span', {}, h('b', {}, m[2]), te ? '✓ ' + (m[3] || 'Ja la tens') : m[3], b > 1 && !te ? h('small', {}, `En portes ${Math.min(a, b)} de ${b}`) : '')) }))]).flat()),
    bloc('Com es guanyen els punts', h('ul', {}, ['10 punts per cada joc acabat, encara que t\'equivoquis.', '3 punts més per cada nivell de dificultat.', '5 o 10 punts més si surt bé.', '10 punts més per cada joc de «Per avui», i 20 més si els fas tots tres.', 'El primer joc del dia: 10 punts per cada dia que has jugat aquesta setmana.', `${P.PAUSA} punts per cada pausa activa, sigui quin sigui el nivell i encara que paris abans.`, 'Els punts no baixen mai.'].map(q => h('li', {}, q)))),
    h('button', { class: 'gran', onclick: () => location.hash = '' }, 'A jugar!'));
}
// El que surt en acabar un joc
function premi(q, dePausa) {
  const x = reptes(P.diaDe(new Date())), r = [h('p', { class: 'guany' }, `+${q.punts} punts`), h('p', {}, q.parts.map(([t, p]) => `${t}: ${p}`).join(' · '))], diu = [`Has guanyat ${punts(q.punts)}.`], gran = t => { r.push(h('p', { class: 'nota be' }, t)); diu.push(t) };
  if (q.rang) gran(`${q.rang.ic} Has pujat de rang: ara ets ${q.rang.nom}!`);
  for (const m of q.noves) gran(`${m[1]} Medalla nova: ${m[2]}`);
  if (q.superat) gran('📈 ' + x.text); else r.push(h('p', {}, x.text), progres(x.a, x.o.cal, x.text));
  if (!dePausa && D.fets[avui()] % 12 == 0) r.push(h('p', { class: 'nota info' }, '☕ Ja portes una bona estona. Aixeca\'t una mica, beu aigua i descansa la vista: els punts no marxen.'));
  const festa = q.rang || q.noves.length; if (festa) r.unshift(h('div', { class: 'paperets', 'aria-hidden': 'true' }, Array.from({ length: 26 }, (_, i) => h('i', { style: `left:${(i * 37 + 11) % 100}%;--d:${(i * 53 % 90) / 100}s;--k:${['#ffd45c', '#e8590c', '#0a7a55', '#4c5bd4', '#d6336c'][i % 5]}` }))));
  return { nodes: r, diu: diu.join(' '), festa };
}

// --- Qui juga
// El dibuix de cadascú: un emoji o una samarreta («#fons-#ratlles»)
const dibuix = ic => { if (ic[0] != '#') return ic; const [a, b] = ic.split('-'), F = 'M13 5L3 11l4 9 4-2v18h18V18l4 2 4-9L27 5c-1 4-4 5-7 5s-6-1-7-5z'; return h('span', { class: 'samarreta', html: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${F}" fill="${a}"/>${a == b ? '' : `<path d="M12.5 8h3v28h-3zM18.5 9h3v27h-3zM24.5 8h3v28h-3z" fill="${b}"/>`}<path d="${F}" fill="none" stroke="#10262e" stroke-width="2" stroke-linejoin="round"/></svg>` }) };
let edita = null; // id de qui es canvia, o null si és algú de nou
const entra = () => { delete llocs['']; D = carrega(); gent.toca(); aplica(); location.hash == '' ? ruta() : location.hash = '' };
function qui() {
  frase = `Qui juga? ${gent.llista.map(x => x.nom).join(', ')}.`; edita = null;
  $('main').replaceChildren(h('h1', { tabindex: -1 }, 'Qui juga?'), h('p', { class: 'com' }, 'Toca el teu nom. Cadascú té els seus punts, el seu nivell i la seva mida de lletra.'),
    h('div', { class: 'targetes', 'data-grup': true }, gent.llista.map(x => { const p = gent.dades(x.id).punts || 0, r = P.rang(p); return h('button', { class: 'targeta', 'aria-pressed': String(x == gent.ara), onclick: () => { gent.tria(x.id); entra() } }, h('span', { class: 'ic', 'aria-hidden': 'true' }, dibuix(x.ic)), h('b', {}, x.nom), h('span', {}, `${r.ic} ${r.nom} · ${punts(p)}`)) })),
    h('div', { class: 'fila', 'data-grup': true, style: 'margin-top:1.2rem' }, h('button', { class: 'gran', onclick: () => location.hash = '#nom' }, '+ Afegeix un nom'), gent.llista.length && h('button', { onclick: () => location.hash = '#noms' }, 'Canvia o esborra noms')));
}
function nom() {
  const e = gent.llista.find(x => x.id == edita), lliures = CARES.filter(c => c[0] == e?.ic || !gent.llista.some(x => x.ic == c[0])); let cara = lliures.find(c => c[0] == e?.ic) || lliures[0] || CARES[0];
  frase = `${e ? 'Canvia el nom' : 'Com et dius?'}. Escriu el nom i l'edat, i tria un dibuix.`;
  const camp = h('input', { type: 'text', maxlength: 20, autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', 'aria-label': 'El teu nom', value: e?.nom, onkeydown: x => { if (x.key == 'Enter') anys.focus() } }), anys = h('input', { type: 'text', inputmode: 'numeric', maxlength: 3, autocomplete: 'off', id: 'anys', value: e?.edat, onkeydown: x => { if (x.key == 'Enter') fet() } }), nota = h('p', { class: 'nota', role: 'status' });
  const mal = t => { nota.className = 'nota mal'; nota.textContent = t; parla(t); nota.scrollIntoView({ block: 'nearest' }) };
  const fet = () => { const a = anys.value.trim(), edat = a ? +a : undefined, t = camp.value.trim().replace(/\s+/g, ' ') || cara[1]; if (gent.repetit(t, e?.id)) return mal(`Ja hi ha algú que es diu «${t}». Afegeix-hi una lletra o el cognom.`); if (a && !(/^\d+$/.test(a) && edat > 0 && edat <= 120)) return mal('Escriu l\'edat amb números, com ara 74. Si no la vols dir, deixa-ho buit.'); if (e) { gent.canvia(e.id, t, cara[0], edat); edita = null; location.hash = '#noms' } else { desa(); gent.afegeix(t, cara[0], D, edat); entra() } };
  const triat = h('span', { class: 'ic' }, dibuix(cara[0])), bs = [], llista = lliures.length ? lliures : CARES;
  const boto = c => { const b = h('button', { 'aria-label': c[1], 'aria-pressed': String(c == cara), onclick: () => { cara = c; triat.replaceChildren(dibuix(c[0])); bs.forEach(x => x.setAttribute('aria-pressed', String(x == b))) } }, h('span', { class: 'em' }, dibuix(c[0]))); bs.push(b); return b }, fi = () => h('button', { class: 'gran', onclick: fet }, e ? 'Desa-ho' : 'Ja està, a jugar!');
  $('main').replaceChildren(h('h1', { tabindex: -1 }, e ? 'Canvia el nom' : 'Com et dius?'), h('section', { class: 'joc' }, camp, h('label', { class: 'com', for: 'anys' }, 'Quants anys tens?'), anys, h('p', {}, 'Serveix per proposar-te el nivell de la pausa activa. Si no ho vols dir, deixa-ho buit.'), nota, h('div', { class: 'triat' }, triat, fi()), h('p', { class: 'com' }, 'Tria el dibuix que més t\'agradi:'), ...GRUPS_CARES.map(([t, l]) => [t, l.filter(c => llista.includes(c))]).filter(x => x[1].length).flatMap(([t, l]) => [h('h3', {}, t), h('div', { class: 'opcions cares', 'data-grup': true }, l.map(boto))]), fi()),
    h('p', {}, 'El nom i l\'edat es queden en aquest aparell: no s\'envien enlloc.'));
}
function noms() {
  frase = 'Canvia o esborra noms.';
  $('main').replaceChildren(h('h1', { tabindex: -1 }, 'Canvia o esborra noms'), ...gent.llista.map(x => { const fila = h('div', { class: 'fila', 'data-grup': true }), normal = () => fila.replaceChildren(h('button', { onclick: () => { edita = x.id; location.hash = '#nom' } }, 'Canvia el nom, l\'edat o el dibuix'), h('button', { onclick: segur }, 'Esborra')),
    segur = () => { fila.replaceChildren(h('p', { class: 'nota mal', style: 'width:100%' }, `Segur? Es perdran els punts i les medalles de ${x.nom}, i no es poden recuperar.`), h('button', { class: 'gran', onclick: normal }, 'No, deixa-ho'), h('button', { onclick: () => { gent.esborra(x.id); D = carrega(); aplica(); gent.llista.length ? noms() : location.hash = '' } }, `Sí, esborra ${x.nom}`)); fila.firstElementChild.nextElementSibling.focus() }; normal();
    return h('section', { class: 'opc' }, h('h2', {}, dibuix(x.ic), ' ' + x.nom), fila) }), h('button', { class: 'gran', onclick: () => location.hash = gent.llista.length ? '#qui' : '' }, 'Ja està'));
}

// El jardí de la portada: hi creix una planta per cada rang on s'ha arribat
function jardi(hora) {
  const nit = hora < 6 || hora > 19, r = P.rang(D.premis ? D.punts : 0), LL = [[196, 86], [262, 76], [318, 80], [130, 84], [228, 104], [292, 102], [164, 108], [348, 100], [96, 104], [60, 88], [28, 100], [330, 60]];
  return h('div', { class: 'jardi', 'aria-hidden': 'true', html: `<svg viewBox="0 0 360 120" preserveAspectRatio="xMidYMax slice"><circle cx="${nit ? 52 : 50}" cy="34" r="20" fill="${nit ? '#f3f0d8' : '#ffd45c'}"/>${nit ? '<circle cx="60" cy="28" r="17" fill="#0a5f47"/>' : ''}<path d="M0 78Q70 40 160 70T360 52V120H0Z" fill="#2f9e6b"/><path d="M0 96Q90 66 190 88T360 78V120H0Z" fill="#7ac943"/>${P.RANGS.slice(0, r.i + 1).map((x, i) => `<text x="${LL[i][0]}" y="${LL[i][1] + 8}" font-size="${i == r.i ? 46 : 30}" text-anchor="middle">${x[1]}</text>`).join('')}</svg>` });
}
function portada() {
  const d = new Date(), data = d.toLocaleDateString('ca-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), hora = d.getHours();
  const grups = Object.keys(GRUPS), proposta = perAvui(), fetsAvui = D.avui?.dia == P.diaDe(d) ? D.avui.fets : [];
  const f = D.fets[avui()] || 0;
  const jo = gent.ara; frase = `${hora < 13 && hora > 5 ? 'Bon dia' : hora < 20 && hora > 5 ? 'Bona tarda' : 'Bona nit'}${jo ? ', ' + jo.nom : ''}! Avui és ${data}.`;
  $('main').replaceChildren(h('section', { class: 'heroi' }, h('h1', { tabindex: -1 }, 'Cap clar'), h('p', { class: 'com' }, frase, f ? ` Avui ja has acabat ${f} ${f == 1 ? 'joc' : 'jocs'}.` : ' Tria un joc i fes-lo sense pressa.'), jardi(hora)),
    h('button', { class: 'targeta ampla', onclick: () => location.hash = jo ? '#qui' : '#nom' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, jo ? dibuix(jo.ic) : '👤'), h('b', {}, jo ? `Jugues com a ${jo.nom}` : 'Posa el teu nom'), h('span', {}, jo ? 'No ets tu? Toca aquí per canviar.' : 'Així cadascú té els seus punts i medalles.')),
    D.premis ? resum() : '', h('div', { id: 'amb' }), h('h2', {}, 'Per avui'), h('div', { class: 'targetes', 'data-grup': true }, proposta.map(j => targeta(j, D.premis && fetsAvui.includes(j.id)))),
    h('h2', {}, 'Tots els jocs'), h('div', { class: 'targetes', 'data-grup': true }, grups.map(g => { const q = JOCS.filter(j => j.grup == g); return h('button', { class: 'targeta plena', 'data-c': color(g), onclick: () => location.hash = q.length > 1 ? pagina(g) : '#' + q[0].id }, h('span', { class: 'ic', 'aria-hidden': 'true' }, GRUPS[g][0]), h('b', {}, g), h('span', {}, q.length > 1 ? `${q.length} jocs. ${GRUPS[g][1]}` : GRUPS[g][1])) })),
    h('button', { class: 'targeta ampla', onclick: () => location.hash = '#tots' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, '📋'), h('b', {}, 'La llista sencera'), h('span', {}, 'Tots els jocs i exercicis, un darrere l\'altre')),
    h('footer', {}, h('p', {}, 'Els nivells i les opcions es guarden només en aquest aparell.')));
}

function grup(g) {
  frase = `${g}. Tria un joc.`; $('main').replaceChildren(h('h1', { tabindex: -1 }, `${GRUPS[g][0]} ${g}`), h('p', { class: 'com' }, GRUPS[g][1]), h('div', { class: 'targetes', 'data-grup': true }, JOCS.filter(j => j.grup == g).map(j => targeta(j))));
}

// Tots els jocs i exercicis en una sola pàgina
function tots() {
  const obre = (j, t) => { deLlista = true; if (j.tipus) { D.tipus[j.id] = t; desa() } location.hash = '#' + j.id }, seccions = {};
  const quants = JOCS.filter(j => !j.pausa).length, ex = JOCS.reduce((a, j) => a + (/-tot$/.test(j.id) ? 0 : j.tipus?.length || 0), 0);
  frase = `La llista sencera: ${quants} jocs i ${ex} exercicis. Toca el que vulguis per jugar-hi.`;
  const grups = Object.keys(GRUPS), cos = grups.map(g => { const t = h('h2', { tabindex: -1 }, `${GRUPS[g][0]} ${g}`); seccions[g] = t;
    return h('section', { class: 'tots', 'data-c': color(g) }, t, h('div', { 'data-grup': true }, JOCS.filter(j => j.grup == g).map(j => h('div', { class: 'entrada', 'data-grup': true }, h('button', { class: 'nomjoc', onclick: () => obre(j) }, `${j.ic} ${j.nom}`),
      /-tot$/.test(j.id) ? '' : (j.tipus || []).map(t => h('button', { class: 'exercici', onclick: () => obre(j, t) }, t)))))) });
  $('main').replaceChildren(h('h1', { tabindex: -1 }, '📋 La llista sencera'), h('p', { class: 'com' }, `${quants} jocs i ${ex} exercicis. Toca el que vulguis per jugar-hi.`),
    h('div', { class: 'fila', 'data-grup': true }, grups.map(g => h('button', { class: 'plena', 'data-c': color(g), onclick: () => { seccions[g].scrollIntoView(); seccions[g].focus({ preventScroll: true }) } }, `${GRUPS[g][0]} ${g}`))), ...cos);
}

// La targeta de la sala només surt si el servidor respon
let tAmb; async function ambAlgu() {
  clearTimeout(tAmb); let n; try { n = await esperen() } catch { return }
  const c = $('amb'); if (!c) return; const text = n ? `Ara hi ha ${n == 1 ? 'una persona' : n + ' persones'} esperant algú` : 'Mira qui hi ha connectat i apunta-t\'hi';
  if (c.textContent.includes(text)) ; else c.replaceChildren(h('button', { class: 'targeta gran ampla', onclick: () => location.hash = '#sala' }, h('span', { class: 'ic', 'aria-hidden': 'true' }, '👥'), h('b', {}, 'Jugar amb algú'), h('span', {}, text)));
  tAmb = setTimeout(() => $('amb') && ambAlgu(), 15000);
}

function juga(j) {
  const n = j.senseNivell ? 1 : D.nivells[j.id] || 1, g = ++generacio; temps.forEach(clearTimeout); temps = [];
  const inici = Date.now(); let acabat = false;
  const canvia = (d, segueix) => { if (d) delete D.ritme[j.id]; D.nivells[j.id] = Math.max(1, Math.min(MAX, n + d)); desa(); juga(j); $('main').querySelector('h1').focus({ preventScroll: true }); const c = $('main').querySelector('.joc'); if (segueix && c.offsetHeight + c.offsetTop > innerHeight) c.scrollIntoView({ block: 'start' }); else scrollTo(0, 0) };
  const caixa = h('section', { class: 'joc' }), final = h('div');
  const boto = (t, f, c) => h('button', { class: c, onclick: f }, t);
  const tipus = j.tipus?.includes(D.tipus[j.id]) ? D.tipus[j.id] : undefined;
  const k = {
    tipus,     parla, llegeix: t => { frase = t; parla(t) }, espera: (f, ms) => temps.push(setTimeout(() => g == generacio && f(), ms)),
    acaba: (t, titol = 'Molt ben fet!', nota = 0) => {
      acabat = true; let seguent = n;
      if (D.auto && !j.senseNivell) { const a = adapta(n, D.ritme[j.id], nota); seguent = a.n; D.nivells[j.id] = a.n; D.ritme[j.id] = a.e }
      D.fets = { [avui()]: (D.fets[avui()] || 0) + 1 };
      const guany = D.premis && premi(P.suma(D, { id: j.id, grup: j.grup, nivell: n, nota }, P.diaDe(new Date()), perAvui().map(x => x.id), { data: new Date(), tipus }));
      D.pausa.jocs = (D.pausa.jocs || 0) + 1; const tocaPausa = D.pausa.jocs >= CADA;
      desa(); frase = `${titol} ${t}${guany ? ' ' + guany.diu : ''}${tocaPausa ? ' Vols fer una pausa per moure\'t?' : ''}`; parla(frase);
      const sua = seguent > n ? `Et va molt bé! El següent serà una mica més difícil: nivell ${seguent}.` : seguent < n ? `El següent serà una mica més fàcil, per agafar-hi el ritme: nivell ${seguent}.` : '';
      if (sua) parla(`${frase} ${sua}`);
      const ves = x => { if (x != seguent) delete D.ritme[j.id]; D.nivells[j.id] = x; desa(); canvia(x - n, true) }, altre = boto(seguent > n ? 'Som-hi, el següent' : 'Un altre', () => juga2(seguent), 'gran');
      function juga2(x) { const e = D.ritme[j.id]; canvia(x - n, true); if (e) D.ritme[j.id] = e; desa() }
      const que = h('div', { class: 'fila', 'data-grup': true }, altre, seguent != n && boto(`Queda't al nivell ${n}`, () => ves(n)), !j.senseNivell && seguent <= n && n < MAX && boto('Més difícil', () => ves(n + 1)), seguent >= n && n > 1 && boto('Més fàcil', () => ves(n - 1)), boto('Un altre joc', () => location.hash = torna(j)));
      // Cada CADA jocs, abans de continuar, s'ofereix la pausa. Saltar-la no treu res: el compte torna a zero i surten els botons de sempre
      const decidit = () => { D.pausa.jocs = 0; desa() }, primer = boto('Fem la pausa', () => { decidit(); desDe = j.id; location.hash = '#pausa' }, 'gran');
      const oferta = tocaPausa && h('div', { class: 'oferta', 'data-c': color('Pausa activa') }, h('h2', {}, '🤸 Una pausa per moure\'t?'), h('p', { class: 'com' }, 'Són 3 o 4 minuts, al teu ritme. Si la saltes, no perds res.'), h('div', { class: 'fila', 'data-grup': true }, primer, boto('Salta', () => { decidit(); oferta.replaceWith(que); altre.focus({ preventScroll: true }); que.scrollIntoView({ block: 'nearest' }); escombra.reinicia() }, 'gran')));
      final.replaceChildren(h('section', { class: 'joc', style: 'border:5px solid var(--be)' }, h('h2', { style: 'margin-top:0' }, titol), h('p', { class: 'com' }, t), guany && h('div', { class: 'premi' + (guany.festa ? ' festa' : '') }, guany.nodes), sua && h('p', { class: 'com' }, h('strong', {}, sua)),
        oferta || que));
      (oferta ? primer : altre).focus({ preventScroll: true }); final.scrollIntoView({ block: final.offsetHeight > innerHeight ? 'start' : 'center' }); if (oferta && oferta.getBoundingClientRect().bottom > innerHeight) oferta.scrollIntoView({ block: 'end' }); /* que es vegin sempre tots dos botons */ escombra.reinicia();
    },
  };
  const com = typeof j.com == 'function' ? j.com(DIF[n - 1]) : j.com;
  // Triar el nivell: − i +, o obrir la llista i anar de dret al que es vulgui
  const llista = h('div', { class: 'nivells', hidden: true }, [...new Set(NOMS)].map(nom => h('div', { 'data-grup': true }, h('strong', {}, nom), NOMS.map((x, i) => x == nom && h('button', { 'aria-pressed': String(i + 1 == n), 'aria-label': `Nivell ${i + 1}, ${nom}`, onclick: () => canvia(i + 1 - n) }, String(i + 1))))));
  const obre = h('button', { class: 'tria-nivell', 'aria-expanded': 'false', onclick: () => { llista.hidden = !llista.hidden; obre.setAttribute('aria-expanded', String(!llista.hidden)) } }, `Nivell ${n} ▾`, h('span', {}, NOMS[n - 1]));
  const menys = h('button', { 'aria-label': 'Més fàcil', disabled: n == 1, onclick: () => canvia(-1) }, '−'), mes = h('button', { 'aria-label': 'Més difícil', disabled: n == MAX, onclick: () => canvia(1) }, '+');
  // Triar un exercici concret del tema, o tots barrejats
  const quins = j.tipus && h('div', { class: 'nivells quins', hidden: true }, h('div', { 'data-grup': true }, [undefined, ...j.tipus].map(t => h('button', { 'aria-pressed': String(t == tipus), onclick: () => { D.tipus[j.id] = t; canvia(0) } }, t || 'Tots barrejats'))));
  const obreQ = j.tipus && h('button', { class: 'tria-nivell tria-quin', 'aria-expanded': 'false', onclick: () => { quins.hidden = !quins.hidden; obreQ.setAttribute('aria-expanded', String(!quins.hidden)) } }, 'Exercicis ▾', h('span', {}, tipus || 'Tots barrejats'));
  $('main').replaceChildren(h('h1', { tabindex: -1 }, `${j.ic} ${j.nom}`), com && h('p', { class: 'com' }, com) || '', ...(j.senseNivell ? [] : [h('div', { class: 'nivell', 'data-grup': true }, menys, obre, mes, obreQ), llista, quins || '']), caixa, final,
    j.senseNivell ? '' : boto('Canvia\'l per un de nou', () => { if (D.auto && !acabat && Date.now() - inici > 60000) { const a = adapta(n, D.ritme[j.id], -1); canvia(a.n - n, true); D.ritme[j.id] = a.e; desa(); if (a.n < n) avisa('Te n\'he posat un de més fàcil.') } else canvia(0, true) }));
  j.munta(caixa, DIF[n - 1], k); escombra.reinicia();
}

// La pausa activa (pausa.js): aquí només se li dona el que necessita de la resta
function fesPausa(j) {
  const g = generacio, origen = desDe && JOCS.find(x => x.id == desDe); desDe = null;
  pausa($('main'), { P: D.pausa, edat: gent.ara?.edat, desa, llegeix: (t, fi) => { frase = t; enLlegir = fi && (() => g == generacio && fi()); parla(t) }, digues: t => t && veuCa() ? parlaAra(t) : calla(),
    espera: (f, ms) => temps.push(setTimeout(() => g == generacio && f(), ms)), canviada: () => escombra.reinicia(), surt: () => location.hash = origen ? torna(origen) : torna(j), tornaA: origen && (() => location.hash = '#' + origen.id),
    premi: () => { const r = D.premis && premi(P.suma(D, { id: j.id, grup: j.grup }, P.diaDe(new Date()), [], { data: new Date(), pausa: true }), true); desa(); return r } });
}

function opcions() {
  frase = 'Opcions. Aquí pots canviar la lletra, els colors i la manera de tocar els botons.';
  const bloc = (titol, expl, clau, vals) => h('section', { class: 'opc' }, h('h2', {}, titol), expl && h('p', {}, expl), h('div', { class: 'fila', 'data-grup': true }, vals.map(([t, v]) =>
    h('button', { 'aria-pressed': String(D[clau] === v), onclick: e => { const y = scrollY; D[clau] = v; aplica(); barra(); if (clau == 'veu' && v) parlaAra('D\'acord, ara llegiré les preguntes en veu alta.'); e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b == e.currentTarget))); scrollTo(0, y) } }, t))));
  $('main').replaceChildren(h('h1', { tabindex: -1 }, 'Opcions'),
    bloc('Mida de la lletra', '', 'mida', [['Petita', 0], ['Normal', 1], ['Gran', 2], ['Molt gran', 3], ['Enorme', 4]]),
    bloc('Colors', '', 'tema', [['Clars', 'clar'], ['Foscos', 'fosc'], ['Molt contrast', 'contrast']]),
    bloc('Llegir en veu alta', 'Llegeix les preguntes i les respostes sense haver de prémer «Llegeix».', 'veu', [['No', false], ['Sí', true]]),
    bloc('Nivell automàtic', 'Si et va bé, el següent joc puja una mica. Si et costa, baixa. També pots triar el nivell tu, a dalt de cada joc.', 'auto', [['Sí', true], ['No, el trio jo', false]]),
    bloc('Punts i medalles', 'Guanyes punts per cada joc i pots superar el dia anterior. Si et fa nosa, es pot treure.', 'premis', [['Sí', true], ['No', false]]),
    bloc('Tocs repetits', 'Si et tremola la mà, no fa cas dels tocs que venen de seguida després d\'un altre.', 'repetits', [['Com sempre', 300], ['Espera mig segon', 600], ['Espera un segon', 1000]]),
    bloc('Prémer sense clicar', 'Amb ratolí: deixa la fletxa quieta sobre un botó i es prem sol.', 'parat', [['No', 0], ['En 1 segon', 1000], ['En 2 segons', 2000], ['En 3 segons', 3000]]),
    bloc('Un sol botó', 'Un requadre va passant per la pantalla. Quan sigui on vols, toca qualsevol lloc, o prem l\'espai o un polsador. Per treure-ho, torna aquí o prem la tecla Escape.', 'escombra', [['No', 0], ['A poc a poc', 3000], ['Normal', 2000], ['De pressa', 1200]]),
    h('button', { class: 'gran', onclick: () => location.hash = '' }, 'Ja està'));
}

function ruta() {
  if (gent.calDir() && !['#qui', '#nom', '#noms'].includes(location.hash)) { gent.toca(); return location.replace('#qui') } gent.toca();
  generacio++; temps.forEach(clearTimeout); temps = []; enLlegir = null; calla(); const id = location.hash.slice(1), j = JOCS.find(x => x.id == id), g = Object.keys(GRUPS)[id.match(/^g-(\d)$/)?.[1]];
  const c = j ? j.grup : g; if (c) arrel.dataset.c = color(c); else delete arrel.dataset.c;
  barra(); tancaSala(); j ? (j.pausa ? fesPausa(j) : juga(j)) : g ? grup(g) : id == 'tots' ? tots() : id == 'punts' && D.premis ? paginaPunts() : SALA && id == 'sala' ? obreSala($('main')) : id == 'opcions' ? opcions() : id == 'qui' && gent.llista.length ? qui() : id == 'nom' ? nom() : id == 'noms' ? noms() : (portada(), SALA && ambAlgu());
  document.title = j || g ? `${j?.nom || g} · Cap clar` : 'Cap clar'; $('main').querySelector('h1').focus({ preventScroll: true }); if (onEra === '' && id) delete llocs[id]; scrollTo(0, esLlista(id) && llocs[id] || 0); onEra = esLlista(id) ? id : null; if (!j && id != 'opcions') deLlista = false; escombra.reinicia();
}

// --- Tocs repetits: s'ignora el clic que arriba massa aviat. Normalment només si és al mateix botó o al mateix lloc (la pantalla pot haver
// canviat a sota del dit): tocar de pressa botons diferents ha de comptar. Qui ha triat esperar més, espera a tot arreu.
let ultim = { t: -1e9 };
addEventListener('click', e => { if (!e.isTrusted || D.escombra) return; const b = e.target.closest?.('button'), t = e.timeStamp - ultim.t, teclat = !e.detail, lloc = teclat || Math.hypot(e.clientX - ultim.x, e.clientY - ultim.y) < 12;
  if (D.repetits > 300 ? t < D.repetits : (b && b == ultim.b || lloc) && t < (b?.dataset.rapid ? 120 : D.repetits)) { e.preventDefault(); e.stopImmediatePropagation(); return } ultim = { t: e.timeStamp, x: e.clientX, y: e.clientY, b } }, true);

// --- Que el tauler no es mogui sota el dit: els avisos no s'encongeixen, i si algun creix es desplaça la pàgina el mateix
let quiet = null;
addEventListener('click', e => { const b = e.target.closest?.('.joc button'); quiet = null; if (!b) return; for (const x of b.closest('.joc').querySelectorAll('.nota,.ll')) if (x.offsetHeight) x.style.minHeight = x.getBoundingClientRect().height + 'px';
  quiet = { b, dalt: b.getBoundingClientRect().top, y: scrollY } }, true);
addEventListener('click', () => { if (!quiet?.b.isConnected || scrollY != quiet.y) return; const d = quiet.b.getBoundingClientRect().top - quiet.dalt; if (Math.abs(d) > .5) scrollBy(0, d) });

// --- Prémer sense clicar (ratolí aturat sobre un botó)
let tParat, bParat; const deixa = () => { clearTimeout(tParat); bParat?.classList.remove('parat'); bParat = null };
addEventListener('pointerover', e => { if (!D.parat || D.escombra || e.pointerType != 'mouse') return; const b = e.target.closest?.('button'); if (b == bParat) return; deixa(); if (!b || b.disabled) return;
  bParat = b; b.style.setProperty('--parat', D.parat + 'ms'); b.classList.add('parat'); tParat = setTimeout(() => { deixa(); b.click() }, D.parat) });
addEventListener('pointerdown', deixa); document.addEventListener('pointerleave', deixa);

// --- Un sol botó: el requadre recorre els grups i, un cop dins, els botons
const escombra = {
  t: 0, pila: [], i: -1, voltes: 0, el: null,
  fills(c) { const r = []; const va = e => { for (const x of e.children) { if (x.hidden) continue; if (x.tagName == 'BUTTON') { if (!x.disabled) r.push(x) } else if ('grup' in x.dataset) { const q = this.fills(x); if (q.length == 1) r.push(q[0]); else if (q.length) r.push(x) } else va(x) } }; va(c); return r },
  llista() { while (this.pila.length && !this.pila.at(-1).isConnected) this.pila.pop(); const d = this.pila.at(-1); if (d) { const l = this.fills(d); if (l.length) return l; this.pila.pop(); return this.llista() } return [...this.fills($('banda')), ...this.fills($('main')), $('barra')] },
  marca(e) { this.el?.classList.remove('escombra'); this.el = e; e?.classList.add('escombra'); e?.scrollIntoView({ block: 'nearest' }) },
  pas() { let l = this.llista(); if (this.el && !l.includes(this.el)) this.i = -1; else if (this.el) this.i = l.indexOf(this.el); this.i++;
    if (this.i >= l.length) { this.i = 0; if (this.pila.length && ++this.voltes >= 2) { const g = this.pila.pop(); this.voltes = 0; l = this.llista(); this.i = Math.max(0, l.indexOf(g)) } } this.marca(l[this.i]) },
  engega() { clearInterval(this.t); this.marca(null); this.pila = []; this.i = -1; this.voltes = 0; if (D.escombra) { this.t = setInterval(() => this.pas(), D.escombra); this.pas() } },
  reinicia() { if (D.escombra) this.engega() },
  tria() { const e = this.el; if (!e?.isConnected) return; this.voltes = 0; if (e.tagName == 'BUTTON') { e.click(); if (!D.escombra) return } else { this.pila.push(e); this.i = -1; this.marca(null) } clearInterval(this.t); this.t = setInterval(() => this.pas(), D.escombra); if (e.tagName != 'BUTTON') this.pas() },
};
let ultimaTria = 0;
const polsa = e => { if (!D.escombra || !e.isTrusted) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.type == 'click' || e.repeat || e.timeStamp - ultimaTria < D.repetits) return; ultimaTria = e.timeStamp; escombra.tria() };
addEventListener('pointerdown', polsa, true); addEventListener('click', polsa, true);
addEventListener('keydown', e => { if (!D.escombra) return; if (e.key == 'Escape') { D.escombra = 0; aplica(); avisa('S\'ha tret la manera d\'un sol botó.'); if (location.hash == '#opcions') opcions() } else if (e.key == ' ' || e.key == 'Enter') polsa(e) }, true);
addEventListener('keyup', e => { if (D.escombra && e.key == ' ') e.preventDefault() }, true);

prepara({ parla, avisa, llegeix: t => { frase = t; parla(t) } });
// Si fa estona que no s'hi juga i hi ha més d'una persona, torna a preguntar qui és (mai al mig d'un joc)
document.addEventListener('visibilitychange', () => { if (!document.hidden && location.hash.length < 2 && gent.calDir()) ruta() });
addEventListener('hashchange', ruta); aplica(); ruta();
