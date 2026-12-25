// Portada, opcions, mida de lletra, lectura en veu alta i maneres de fer servir la web amb dificultats de mobilitat.
import { h, JOCS } from './jocs.js';
const KEY = 'cap-clar-v1', MIDES = [18, 22, 27, 33, 40], $ = i => document.getElementById(i), arrel = document.documentElement;
let D = { mida: 1, tema: 'clar', repetits: 300, escombra: 0, parat: 0, veu: false, nivells: {}, fets: {} };
try { D = { ...D, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { }
const desa = () => { try { localStorage.setItem(KEY, JSON.stringify(D)) } catch { } };
const NOMS = ['Molt fàcil', 'Molt fàcil', 'Fàcil', 'Fàcil', 'Mitjà', 'Mitjà', 'Difícil', 'Difícil', 'Molt difícil', 'Molt difícil'];
const avui = () => { const d = new Date(); return d.getFullYear() * 1e4 + d.getMonth() * 100 + d.getDate() };
let temps = [], frase = '', generacio = 0;

function aplica() { arrel.style.setProperty('--mida', MIDES[D.mida] + 'px'); arrel.dataset.tema = D.tema; arrel.toggleAttribute('data-escombra', !!D.escombra); desa(); escombra.engega() }
let tAvis; const avisa = t => { $('avis').textContent = t; clearTimeout(tAvis); tAvis = setTimeout(() => $('avis').textContent = '', 6000) };

// --- Veu (la del dispositiu)
const sint = window.speechSynthesis, veuCa = () => sint?.getVoices().find(v => /^ca/i.test(v.lang)); sint?.getVoices();
const parlaAra = t => { const v = veuCa(); if (!v) return avisa('Aquest aparell no té cap veu en català instal·lada.'); sint.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .85; sint.speak(u) };
const parla = t => { if (D.veu && veuCa()) parlaAra(t) };

const mida = d => { D.mida = Math.max(0, Math.min(MIDES.length - 1, D.mida + d)); aplica(); barra() };
function barra() {
  const joc = location.hash.length > 2;
  $('barra').replaceChildren(...[joc && h('button', { class: 'gran', onclick: () => location.hash = '' }, '← Inici'), h('span', { class: 'buit' }),
    h('button', { 'aria-label': 'Lletra més petita', disabled: !D.mida, onclick: () => mida(-1) }, 'A −'), h('button', { 'aria-label': 'Lletra més gran', disabled: D.mida == MIDES.length - 1, onclick: () => mida(1), style: 'font-size:1.25rem' }, 'A +'),
    h('button', { onclick: () => parlaAra(frase) }, '🔊 Llegeix'), h('button', { onclick: () => location.hash = '#opcions' }, '⚙️ Opcions')].filter(Boolean));
}

const targeta = j => h('button', { class: 'targeta', onclick: () => location.hash = '#' + j.id }, h('span', { class: 'ic', 'aria-hidden': 'true' }, j.ic), h('b', {}, j.nom), h('span', {}, j.desc));
function portada() {
  const d = new Date(), data = d.toLocaleDateString('ca-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), hora = d.getHours();
  const grups = [...new Set(JOCS.map(j => j.grup))], dia = Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
  const proposta = [0, 1, 2].map(i => { const l = JOCS.filter(j => j.grup == grups[(dia + i) % 4]); return l[Math.floor(dia / 4 + i) % l.length] });
  const f = D.fets[avui()] || 0;
  frase = `${hora < 13 && hora > 5 ? 'Bon dia' : hora < 20 && hora > 5 ? 'Bona tarda' : 'Bona nit'}! Avui és ${data}.`;
  $('main').replaceChildren(h('h1', { tabindex: -1 }, 'Cap clar'), h('p', { class: 'com' }, frase, f ? ` Avui ja has acabat ${f} ${f == 1 ? 'joc' : 'jocs'}.` : ' Tria un joc i fes-lo sense pressa.'),
    h('h2', {}, 'Per avui'), h('div', { class: 'targetes', 'data-grup': true }, proposta.map(targeta)),
    ...grups.flatMap(g => [h('h2', {}, g), h('div', { class: 'targetes', 'data-grup': true }, JOCS.filter(j => j.grup == g).map(targeta))]),
    h('footer', {}, h('p', {}, 'Els nivells i les opcions es guarden només en aquest aparell.')));
}

function juga(j) {
  const n = j.senseNivell ? 1 : D.nivells[j.id] || 1, g = ++generacio; temps.forEach(clearTimeout); temps = [];
  const canvia = d => { D.nivells[j.id] = Math.max(1, Math.min(10, n + d)); desa(); juga(j); $('main').querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0) };
  const caixa = h('section', { class: 'joc' }), final = h('div');
  const boto = (t, f, c) => h('button', { class: c, onclick: f }, t);
  const k = {
    parla, llegeix: t => { frase = t; parla(t) }, espera: (f, ms) => temps.push(setTimeout(() => g == generacio && f(), ms)),
    acaba: (t, titol = 'Molt ben fet!') => {
      D.fets = { [avui()]: (D.fets[avui()] || 0) + 1 }; desa(); frase = `${titol} ${t}`; parla(frase);
      const altre = boto('Un altre d\'igual', () => canvia(0), 'gran');
      final.replaceChildren(h('section', { class: 'joc', style: 'border:5px solid var(--be)' }, h('h2', { style: 'margin-top:0' }, titol), h('p', { class: 'com' }, t),
        h('div', { class: 'fila', 'data-grup': true }, altre, n < 10 && boto('Més difícil', () => canvia(1)), n > 1 && boto('Més fàcil', () => canvia(-1)), boto('Un altre joc', () => location.hash = ''))));
      altre.focus({ preventScroll: true }); final.scrollIntoView({ block: 'center' }); escombra.reinicia();
    },
  };
  const com = typeof j.com == 'function' ? j.com(n) : j.com;
  $('main').replaceChildren(h('h1', { tabindex: -1 }, `${j.ic} ${j.nom}`), h('p', { class: 'com' }, com), caixa, final,
    j.senseNivell ? '' : h('div', { class: 'nivell', 'data-grup': true }, boto('− Més fàcil', () => canvia(-1)), h('strong', {}, `Nivell ${n} de 10 · ${NOMS[n - 1]}`), boto('+ Més difícil', () => canvia(1)), boto('Canvia\'l per un de nou', () => canvia(0))));
  const nv = $('main').querySelectorAll('.nivell button'); if (nv[0]) { nv[0].disabled = n == 1; nv[1].disabled = n == 10 }
  j.munta(caixa, n, k); escombra.reinicia();
}

function opcions() {
  frase = 'Opcions. Aquí pots canviar la lletra, els colors i la manera de tocar els botons.';
  const bloc = (titol, expl, clau, vals) => h('section', { class: 'opc' }, h('h2', {}, titol), expl && h('p', {}, expl), h('div', { class: 'fila', 'data-grup': true }, vals.map(([t, v]) =>
    h('button', { 'aria-pressed': String(D[clau] === v), onclick: e => { const y = scrollY; D[clau] = v; aplica(); barra(); if (clau == 'veu' && v) parlaAra('D\'acord, ara llegiré les preguntes en veu alta.'); e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b == e.currentTarget))); scrollTo(0, y) } }, t))));
  $('main').replaceChildren(h('h1', { tabindex: -1 }, 'Opcions'),
    bloc('Mida de la lletra', '', 'mida', [['Petita', 0], ['Normal', 1], ['Gran', 2], ['Molt gran', 3], ['Enorme', 4]]),
    bloc('Colors', '', 'tema', [['Clars', 'clar'], ['Foscos', 'fosc'], ['Molt contrast', 'contrast']]),
    bloc('Llegir en veu alta', 'Llegeix les preguntes i les respostes sense haver de prémer «Llegeix».', 'veu', [['No', false], ['Sí', true]]),
    bloc('Tocs repetits', 'Si et tremola la mà, no fa cas dels tocs que venen de seguida després d\'un altre.', 'repetits', [['Com sempre', 300], ['Espera mig segon', 600], ['Espera un segon', 1000]]),
    bloc('Prémer sense clicar', 'Amb ratolí: deixa la fletxa quieta sobre un botó i es prem sol.', 'parat', [['No', 0], ['En 1 segon', 1000], ['En 2 segons', 2000], ['En 3 segons', 3000]]),
    bloc('Un sol botó', 'Un requadre va passant per la pantalla. Quan sigui on vols, toca qualsevol lloc, o prem l\'espai o un polsador. Per treure-ho, torna aquí o prem la tecla Escape.', 'escombra', [['No', 0], ['A poc a poc', 3000], ['Normal', 2000], ['De pressa', 1200]]),
    h('button', { class: 'gran', onclick: () => location.hash = '' }, 'Ja està'));
}

function ruta() {
  generacio++; temps.forEach(clearTimeout); sint?.cancel(); const id = location.hash.slice(1), j = JOCS.find(x => x.id == id);
  barra(); j ? juga(j) : id == 'opcions' ? opcions() : portada();
  document.title = j ? `${j.nom} · Cap clar` : 'Cap clar'; scrollTo(0, 0); $('main').querySelector('h1').focus({ preventScroll: true }); escombra.reinicia();
}

// --- Tocs repetits: s'ignora el clic que arriba massa aviat
let ultim = -1e9;
addEventListener('click', e => { if (!e.isTrusted || D.escombra) return; if (e.timeStamp - ultim < D.repetits) { e.preventDefault(); e.stopImmediatePropagation(); return } ultim = e.timeStamp }, true);

// --- Prémer sense clicar (ratolí aturat sobre un botó)
let tParat, bParat; const deixa = () => { clearTimeout(tParat); bParat?.classList.remove('parat'); bParat = null };
addEventListener('pointerover', e => { if (!D.parat || D.escombra || e.pointerType != 'mouse') return; const b = e.target.closest?.('button'); if (b == bParat) return; deixa(); if (!b || b.disabled) return;
  bParat = b; b.style.setProperty('--parat', D.parat + 'ms'); b.classList.add('parat'); tParat = setTimeout(() => { deixa(); b.click() }, D.parat) });
addEventListener('pointerdown', deixa); document.addEventListener('pointerleave', deixa);

// --- Un sol botó: el requadre recorre els grups i, un cop dins, els botons
const escombra = {
  t: 0, pila: [], i: -1, voltes: 0, el: null,
  fills(c) { const r = []; const va = e => { for (const x of e.children) { if (x.hidden) continue; if (x.tagName == 'BUTTON') { if (!x.disabled) r.push(x) } else if ('grup' in x.dataset) { const q = this.fills(x); if (q.length == 1) r.push(q[0]); else if (q.length) r.push(x) } else va(x) } }; va(c); return r },
  llista() { while (this.pila.length && !this.pila.at(-1).isConnected) this.pila.pop(); const d = this.pila.at(-1); if (d) { const l = this.fills(d); if (l.length) return l; this.pila.pop(); return this.llista() } return [...this.fills($('main')), $('barra')] },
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

addEventListener('hashchange', ruta); aplica(); ruta();
