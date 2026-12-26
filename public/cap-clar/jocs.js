// Els jocs. Cadascun: munta(caixa, nivell, k), on k = { diu, acaba, espera, llegeix }.
import * as L from './logica.js?v=20';
import * as G from './figures.js?v=20';
import { CONVERSES } from './dades.js?v=20';
import { MES_CONVERSES } from './cultura.js?v=20';
import { MATES, perNivell } from './mates.js?v=20';
import { LLENGUA, ENGINY } from './llengua.js?v=20';
import './mes.js?v=20'; // hi afegeix més exercicis, abans de fer la llista de jocs
export function h(tag, a = {}, ...fills) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(a)) if (k.startsWith('on')) e[k] = v; else if (k == 'html') e.innerHTML = v; else if (k == 'style') e.style.cssText = v; else if (v !== null && v !== false && v !== undefined) e.setAttribute(k, v === true ? '' : v);
  e.append(...fills.flat().filter(x => x !== null && x !== undefined && x !== false).map(x => typeof x == 'string' ? x.replace(/(\d) (?=[€%])/g, '$1\u00a0') : x)); return e; // el € i el %, sempre al costat del número
}
const { ent, tria, barreja } = L;
const prem = (b, v) => b.setAttribute('aria-pressed', String(!!v));
const enunciat = (t, c = '') => h('p', { class: 'enunciat ' + c }, t);

// Tanda de preguntes amb opcions. gen() → { cap: [nodes], llegeix, ops: [{ nodes, nom, val }], bona, explica, classe, estil }
function preguntes(caixa, k, total, gen) {
  let i = 0, netes = 0;
  const una = () => {
    i++; const p = gen(); let errada = false;
    const nota = h('p', { class: 'nota' });
    const seg = h('button', { class: 'gran', hidden: true, onclick: () => i < total ? una() : k.acaba(`Has encertat ${netes} de ${total} a la primera.`, undefined, L.nota(total - netes, 1, 3)) }, i < total ? 'Següent' : 'Acaba');
    const bs = p.ops.map(o => h('button', { 'aria-label': o.nom, onclick: e => {
      const b = e.currentTarget;
      if (o.val === p.bona) {
        b.classList.add('be'); bs.forEach(x => x.disabled = true); if (!errada) netes++;
        nota.className = 'nota be'; nota.textContent = '✓ Molt bé! ' + (p.explica || ''); seg.hidden = false; seg.focus({ preventScroll: true }); seg.scrollIntoView({ block: 'nearest' }); k.parla(nota.textContent);
      } else { errada = true; b.classList.add('mal'); b.disabled = true; nota.className = 'nota mal'; nota.textContent = '✗ Aquesta no és. Torna-ho a provar.'; k.parla(nota.textContent) }
    } }, o.nodes));
    caixa.replaceChildren(h('p', {}, `Pregunta ${i} de ${total}${p.sobre ? ' · ' + p.sobre : ''}`), ...p.cap, h('div', { class: p.classe || 'opcions', style: p.estil }, bs), nota, seg);
    k.llegeix(p.llegeix); if (i > 1) caixa.scrollIntoView({ block: 'start' });
  };
  una();
}
const text = l => l.map(x => ({ nodes: [String(x)], val: x }));

// Posar fitxes en ordre (lletres o paraules)
function ordena(caixa, k, { cap, fitxes, extres = [], sep, llegeix, fi }) {
  const totes = barreja([...fitxes, ...extres].map((t, id) => ({ t, id }))); let fet = [], pistes = 0;
  const linia = h('div', { class: 'll', 'aria-label': 'El que has posat' }), pool = h('div', { class: 'll', 'data-grup': true }), nota = h('p', { class: 'nota' });
  const pinta = () => {
    linia.replaceChildren(...(sep ? fet.map(f => h('span', {}, f.t)) : fitxes.map((_, i) => h('span', {}, fet[i]?.t || '\u00a0'))));
    if (sep && !fet.length) linia.append(h('span', {}, '\u00a0'));
    pool.replaceChildren(...totes.map(f => h('button', { disabled: fet.includes(f), onclick: () => posa(f) }, f.t)));
  };
  const posa = f => {
    if (fet.length == fitxes.length) { nota.className = 'nota mal'; nota.textContent = '✗ Ja és ple. Esborra alguna cosa per continuar, o demana una pista.'; return } fet.push(f); nota.className = 'nota'; nota.textContent = ''; pinta();
    if (fet.length < fitxes.length) return;
    if (fet.map(f => f.t).join(' ') == fitxes.join(' ')) { pool.replaceChildren(); eines.remove(); nota.className = 'nota be'; nota.textContent = '✓ ' + fitxes.join(sep) + '. Molt bé!'; k.parla(nota.textContent); caixa.append(h('button', { class: 'gran', onclick: () => fi(pistes) }, 'Continua')) }
    else { nota.className = 'nota mal'; nota.textContent = '✗ Encara no. Esborra i torna-ho a provar, o demana una pista.'; k.parla(nota.textContent) }
  };
  const eines = h('div', { class: 'fila', 'data-grup': true },
    h('button', { onclick: () => { fet.pop(); pinta() }, 'data-rapid': '1' }, 'Esborra l\'última'),
    h('button', { onclick: () => { fet = []; pinta() } }, 'Esborra-ho tot'),
    h('button', { onclick: () => { pistes++; let i = 0; while (i < fet.length && fet[i].t == fitxes[i]) i++; if (i == fitxes.length) return; fet = fet.slice(0, i); posa(totes.find(f => f.t == fitxes[i] && !fet.includes(f))) } }, 'Una pista'));
  caixa.replaceChildren(...cap, linia, pool, nota, eines); pinta(); k.llegeix(llegeix);
}
const tanda = (total, una, acaba) => { let i = 0, p = 0; const seg = x => { p += x; if (i >= total) return acaba(p); una(++i, seg); if (i > 1) document.querySelector('.joc')?.scrollIntoView({ block: 'start' }) }; seg(0) };
const ambPistes = (k, p) => k.acaba(p ? `Has demanat ${p} ${p == 1 ? 'pista' : 'pistes'}.` : 'Sense cap pista!', undefined, L.nota(p, 0, 5));

function parelles(caixa, n, k) {
  const q = [2, 3, 4, 6, 8, 10, 12, 14, 15, 18, 20, 22, 24, 27, 30][n - 1], ps = barreja(L.TOTS).slice(0, q), c = q <= 2 ? 2 : q <= 4 ? 3 : 4;
  const cartes = barreja(ps.flatMap(x => [{ x, em: true }, { x, em: n < 8 }])); let obertes = [], fetes = 0, intents = 0;
  const nota = h('p', { class: 'nota info' }, 'Toca una carta.');
  const mostra = (b, o, ob) => { b.classList.toggle('tap', !ob); b.setAttribute('aria-label', ob ? o.x.w : 'Carta tapada');
    b.replaceChildren(...(ob ? [o.em ? h('span', { class: 'em' }, o.x.e) : null, !o.em || n < 8 ? h('span', { class: 'no' }, o.x.w) : null].filter(Boolean) : [h('span', { class: 'em' }, '?')])) };
  const bs = cartes.map(o => { const b = h('button', { class: 'carta', onclick: () => {
    if (obertes.length == 2) { obertes.forEach(([b, o]) => mostra(b, o, false)); const eren = obertes; obertes = []; if (eren.some(e => e[0] == b)) { nota.textContent = 'Toca una carta.'; return } }
    if (obertes[0]?.[0] == b) return;
    mostra(b, o, true); obertes.push([b, o]);
    if (obertes.length < 2) { nota.textContent = `${o.x.w}. Ara busca'n la parella.`; return }
    intents++;
    if (obertes[0][1].x == o.x) { obertes.forEach(([b]) => { b.classList.add('be'); b.disabled = true }); obertes = []; nota.textContent = '✓ Parella!'; if (++fetes == q) k.acaba(`Has trobat ${q} parelles en ${intents} intents.`, undefined, L.nota(intents / q, 2.1, 3.3)) }
    else nota.textContent = `No són iguals. Mira-les bé, i toca una altra carta quan vulguis.`;
  } }); mostra(b, o, false); return b });
  const files = []; for (let i = 0; i < bs.length; i += c) files.push(h('div', { 'data-grup': true, class: 'graella', style: `--c:${c};margin-bottom:clamp(5px,1vw,10px)` }, bs.slice(i, i + c)));
  caixa.replaceChildren(nota, h('div', { style: `max-width:${c * 170}px;margin:auto` }, files));
  k.llegeix(n < 8 ? 'Gira les cartes de dues en dues i troba les parelles.' : 'Gira les cartes i ajunta cada dibuix amb la seva paraula.');
}

function ordre(caixa, n, k) {
  const c = n <= 3 ? 2 : 3, q = n <= 3 ? 4 : n <= 6 ? 6 : 9, dib = barreja(['🍎', '🌙', '⭐', '🐱', '🔑', '🌲', '🍋', '🚗', '🐟']).slice(0, q), llarg = [2, 3, 4, 4, 5, 6, 6, 7, 8, 10, 11, 12, 7, 8, 10][n - 1], reves = n > 12;
  let fallos = 0;
  tanda(3, (i, seg) => {
    const m = [], s = m; while (s.length < llarg) { const x = ent(0, q - 1); if (x !== s.at(-1)) s.push(x) }
    const cal = reves ? [...m].reverse() : m; let pas = 0, vista = 0, errors = 0; const nota = h('p', { class: 'nota info' });
    const bs = dib.map((d, j) => h('button', { disabled: true, onclick: () => {
      if (j == cal[pas]) { pas++; nota.className = 'nota info'; nota.textContent = `✓ Bé: ${pas} de ${llarg}`; if (pas == llarg) { bs.forEach(b => b.disabled = true); nota.className = 'nota be'; nota.textContent = '✓ Molt bé, tot en ordre!'; mira.remove(); caixa.append(h('button', { class: 'gran', onclick: () => { fallos += errors; seg(vista - 1) } }, 'Continua')) } }
      else { pas = 0; errors++; nota.className = 'nota mal'; nota.textContent = '✗ Aquest no tocava. Torna a començar, o torna-ho a mirar.' }
    } }, d));
    const mira = h('button', { class: 'gran', onclick: () => {
      vista++; pas = 0; mira.disabled = true; bs.forEach(b => b.disabled = true); nota.className = 'nota info'; nota.textContent = 'Mira bé…';
      const t = n < 4 ? 1300 : n < 8 ? 1000 : 750;
      s.forEach((x, a) => { k.espera(() => bs[x].classList.add('llum'), 700 + a * t); k.espera(() => bs[x].classList.remove('llum'), 700 + a * t + t * .7) });
      k.espera(() => { bs.forEach(b => b.disabled = false); mira.disabled = false; mira.textContent = 'Torna-m\'ho a ensenyar'; nota.textContent = reves ? 'Ara tu, a l\'inrevés: comença per l\'últim.' : 'Ara tu: toca\'ls en el mateix ordre.' }, 700 + llarg * t);
    } }, 'Ensenya-m\'ho');
    caixa.replaceChildren(h('p', {}, `Ronda ${i} de 3`), nota, h('div', { class: 'ordre', style: `--c:${c}`, 'data-grup': true }, bs), mira);
    nota.textContent = `S'encendran ${llarg} dibuixos, un darrere l'altre.${reves ? ' Els hauràs de tocar a l\'inrevés, de l\'últim al primer.' : ''} Prem «Ensenya-m'ho» quan estiguis a punt.`;
    k.llegeix(nota.textContent);
  }, p => k.acaba(p ? `Ho has tornat a mirar ${p} ${p == 1 ? 'vegada' : 'vegades'}.` : 'I mirant-ho una sola vegada!', undefined, L.nota(p + fallos, 1, 5)));
}

function compra(caixa, n, k) {
  const q = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 24][n - 1], tot = Math.min(n > 10 ? 50 : 24, q * 2 + (n > 5 ? 3 : 1)), l = barreja(L.TOTS).slice(0, tot), bons = l.slice(0, q), em = n < 7; let vista = 0;
  const cel = x => [em ? h('span', { class: 'em' }, x.e) : null, x.w];
  const llista = () => {
    caixa.replaceChildren(enunciat(`Recorda aquestes ${q} coses`), h('div', { class: 'opcions' }, bons.map(x => h('div', { style: 'text-align:center;font-weight:700;font-size:1.3rem;border:3px solid var(--vora);border-radius:14px;padding:.4em' }, cel(x)))),
      h('button', { class: 'gran', onclick: pregunta }, 'Ja les tinc'));
    k.llegeix(`Recorda aquestes coses: ${bons.map(x => x.w).join(', ')}. Quan les tinguis, prem «Ja les tinc».`); if (vista++) caixa.scrollIntoView({ block: 'start' });
  };
  const ordreBotons = barreja(l); let fallos = 0;
  const pregunta = () => {
    const t = new Set(), nota = h('p', { class: 'nota' }), compta = h('p', {}, `Has triat 0 de ${q}`);
    const bs = ordreBotons.map(x => h('button', { 'aria-pressed': 'false', onclick: e => { t.has(x) ? t.delete(x) : t.add(x); prem(e.currentTarget, t.has(x)); compta.textContent = `Has triat ${t.size} de ${q}` } }, cel(x)));
    const ja = h('button', { class: 'gran', onclick: () => {
      const ok = bons.filter(x => t.has(x)).length, sobren = t.size - ok;
      if (ok == q && !sobren) return k.acaba(`Has recordat les ${q} coses.`, undefined, L.nota(fallos, 0, 3));
      fallos++;
      nota.className = 'nota mal'; nota.textContent = `N'has encertat ${ok} de ${q}` + (sobren ? `, i ${sobren == 1 ? 'n\'hi ha una que no hi era' : `n'hi ha ${sobren} que no hi eren`}` : '') + '. Repassa-ho o torna a mirar la llista.'; k.parla(nota.textContent);
    } }, 'Ja està');
    caixa.replaceChildren(enunciat('Quines hi havia a la llista?'), compta, h('div', { class: 'opcions', style: '--ample:7.5rem', 'data-grup': true }, bs), nota, h('div', { class: 'fila' }, ja, h('button', { onclick: llista }, 'Torna a mirar la llista')));
    k.llegeix('Toca les coses que hi havia a la llista, i després prem «Ja està».'); caixa.scrollIntoView({ block: 'start' });
  };
  llista();
}

function monedes(caixa, n, k) {
  tanda(3, (i, seg) => {
    const c = L.compte(n); let posat = [], errors = 0; const suma = () => posat.reduce((a, b) => a + b, 0);
    const q = c.paga ? `Pagues amb ${L.euros(c.paga)}. Quin canvi t'han de tornar?` : `Has de pagar ${L.euros(c.preu)}`;
    const nota = h('p', { class: 'nota' }), taula = h('p', { class: 'com', 'aria-live': 'polite' });
    const nom = v => v < 100 ? `${v} cèntims` : `${v / 100} ${v == 100 ? 'euro' : 'euros'}`;
    const pinta = () => { nota.textContent = ''; taula.replaceChildren(h('strong', {}, c.total ? `Has posat ${L.euros(suma())}` : 'Has posat'), posat.length ? `: ${posat.map(v => v < 100 ? v + ' cts' : v / 100 + ' €').join(' + ')}` : c.total ? '' : ': res encara') };
    const ja = h('button', { class: 'gran', onclick: () => {
      const d = suma() - c.deu;
      if (d) { errors++; nota.className = 'nota mal'; nota.textContent = d > 0 ? '✗ És massa. Treu-ne alguna.' : '✗ Encara falten diners.'; return k.parla(nota.textContent) }
      nota.className = 'nota be'; nota.textContent = `✓ Exacte: ${L.euros(c.deu)}!`; k.parla(nota.textContent); eines.remove(); caixa.append(h('button', { class: 'gran', onclick: () => seg(errors) }, 'Continua'));
    } }, 'Ja està');
    const eines = h('div', { class: 'fila', 'data-grup': true }, ja, h('button', { onclick: () => { posat.pop(); pinta() }, 'data-rapid': '1' }, 'Treu l\'última'), h('button', { onclick: () => { posat = []; pinta() } }, 'Treu-ho tot'));
    caixa.replaceChildren(h('p', {}, `Compra ${i} de 3`), c.text ? h('p', { class: 'enunciat' }, c.text) : c.parts ? h('p', { class: 'enunciat' }, c.parts.length > 1 ? `Compres coses de ${c.parts.map(L.euros).join(', ')}.` : `Compres una cosa de ${L.euros(c.preu)}.`) : '', enunciat(q),
      h('div', { class: 'fila', style: 'margin-bottom:1rem', 'data-grup': true }, c.v.map(v => h('button', { class: 'moneda ' + (v >= 500 ? 'bitllet' : v >= 100 ? 'bi' : v < 10 ? 'coure' : ''), 'data-rapid': '1', 'aria-label': 'Afegeix ' + nom(v), onclick: () => { if (posat.length < 40) posat.push(v); pinta() } }, v < 100 ? v + ' cts' : v / 100 + ' €'))), taula, nota, eines);
    pinta(); k.llegeix((c.text ? c.text + ' ' : c.parts ? `Compres coses que valen ${c.parts.map(L.euros).join(', i ')}. ` : '') + q);
  }, e => k.acaba(e ? 'Al final t\'ha quadrat tot.' : 'Tot exacte a la primera!', undefined, L.nota(e, 0, 3)));
}

function sopa(caixa, n, k) {
  const s = L.sopa(n), fetes = new Set(); let ini = null, pistes = 0;
  const nota = h('p', { class: 'nota info' }, 'Toca la primera lletra d\'una paraula i després l\'última.'), llista = h('ul', { class: 'fetes' });
  const pinta = () => llista.replaceChildren(...s.paraules.map(w => s.amagades && !fetes.has(w) ? h('li', {}, '?'.repeat(w.length)) : h('li', { class: fetes.has(w) ? 'ok' : '' }, (fetes.has(w) ? '✓ ' : '') + w)));
  const bs = s.g.map((f, y) => f.map((ch, x) => h('button', { onclick: () => {
    if (!ini) { ini = [x, y]; bs[y][x].classList.add('tria'); nota.className = 'nota info'; nota.textContent = `Comença per ${ch}. Ara toca l'última lletra.`; return }
    const t = L.tros(s.g, ini, [x, y]); bs[ini[1]][ini[0]].classList.remove('tria'); ini = null;
    const w = t && s.paraules.find(w => !fetes.has(w) && [t.t, [...t.t].reverse().join('')].includes(L.net(w)));
    if (!w) { nota.className = 'nota mal'; nota.textContent = 'Aquí no hi ha cap paraula de la llista. Torna a triar la primera lletra.'; return }
    fetes.add(w); t.cel.forEach(([a, b]) => bs[b][a].classList.add('trobada')); nota.className = 'nota be'; nota.textContent = `✓ ${w}!`; pinta();
    if (fetes.size == s.paraules.length) k.acaba(`Has trobat les ${s.paraules.length} paraules.`, undefined, L.nota(pistes / s.paraules.length, .13, .6));
  } }, ch)));
  const pista = h('button', { onclick: () => { const j = s.paraules.findIndex(w => !fetes.has(w)); if (j < 0) return; pistes++; const [x, y] = s.pos[j]; if (ini) bs[ini[1]][ini[0]].classList.remove('tria'); ini = [x, y]; bs[y][x].classList.add('tria'); nota.className = 'nota info'; nota.textContent = `«${s.paraules[j]}» comença aquí. Toca'n l'última lletra.` } }, 'Una pista');
  pinta(); caixa.replaceChildren(enunciat(s.cat), llista, nota, h('div', { class: 'files sopa', style: `--c:${s.c}` }, bs.map(f => h('div', { 'data-grup': true }, f))), pista);
  k.llegeix(s.amagades ? `Busca ${s.paraules.length} paraules amagades: ${s.cat}.` : `Busca aquestes paraules: ${s.paraules.join(', ')}. Toca la primera lletra i després l'última.`);
}

function sudoku(caixa, n, k) {
  const { N, bw, bh, g, sol, q } = L.sudoku(n), t = [...g]; let sel = null, ajuda = 0;
  const nota = h('p', { class: 'nota info' }, 'Toca una casella buida i després un número.');
  const bs = g.map((v, i) => h('button', { class: [v && 'fix', (i % N + 1) % bw == 0 && i % N < N - 1 && 'vd', (Math.floor(i / N) + 1) % bh == 0 && i < N * (N - 1) && 'vb'].filter(Boolean).join(' '), onclick: () => { if (v) { nota.className = 'nota info'; nota.textContent = 'Aquest número ja hi era. Tria una casella buida.'; return } sel = i; pinta(); nota.className = 'nota info'; nota.textContent = 'Ara tria un número.' } }));
  const pinta = () => bs.forEach((b, i) => { b.textContent = t[i] || ''; if (!g[i]) prem(b, i == sel); b.setAttribute('aria-label', `Fila ${Math.floor(i / N) + 1}, columna ${i % N + 1}: ${t[i] || 'buida'}`) });
  const posa = (v, pista) => {
    if (sel != null && v && (pista || v != sol[sel])) ajuda++;
    if (sel == null) { nota.className = 'nota mal'; nota.textContent = 'Primer toca una casella buida.'; return }
    t[sel] = v; bs[sel].classList.remove('err'); pinta(); nota.textContent = ''; nota.className = 'nota';
    if (v && n <= 5 && v != sol[sel]) { bs[sel].classList.add('err'); nota.className = 'nota mal'; nota.textContent = `✗ Aquí no hi va el ${v}. Prova'n un altre.` }
    if (t.every((v, i) => v == sol[i])) k.acaba('Has omplert totes les caselles.', undefined, L.nota(ajuda / q, .1, .35));
    else if (t.every(Boolean)) comprova();
  };
  const comprova = () => { let m = 0; t.forEach((v, i) => { const x = v && v != sol[i]; bs[i].classList.toggle('err', !!x); if (x) m++ }); nota.className = 'nota ' + (m ? 'mal' : 'be'); nota.textContent = m ? `✗ ${m == 1 ? 'Hi ha un número que no va' : `Hi ha ${m} números que no van`} on és.` : '✓ De moment, tot bé.' };
  const files = []; for (let y = 0; y < N; y++) files.push(h('div', { 'data-grup': true }, bs.slice(y * N, y * N + N)));
  caixa.replaceChildren(nota, h('div', { class: 'files sud', style: `--c:${N};--max:${N == 4 ? 380 : 600}px` }, files),
    h('div', { class: 'xifres', 'data-grup': true }, Array.from({ length: N }, (_, i) => h('button', { onclick: () => posa(i + 1) }, String(i + 1)))),
    h('div', { class: 'fila', 'data-grup': true }, h('button', { onclick: () => posa(0) }, 'Esborra'), h('button', { onclick: comprova }, 'Comprova'),
      h('button', { onclick: () => { if (sel == null || t[sel] == sol[sel]) sel = tria(t.map((v, i) => v == sol[i] ? -1 : i).filter(i => i >= 0)); posa(sol[sel], true) } }, 'Una pista')));
  pinta(); k.llegeix(`Omple les caselles amb els números de l'1 al ${N}, sense repetir-ne cap a la mateixa fila, columna o requadre.`);
}

function rellotgeSvg(m, xifres, mirall) {
  const p = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1));
  let s = '<circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" stroke-width="5"/>';
  for (let i = 0; i < 60; i++) { const a = p(i * 6, 91), b = p(i * 6, i % 5 ? 87 : 81); s += `<path d="M${a}L${b}" stroke="currentColor" stroke-width="${i % 5 ? 1.2 : 4}"/>` }
  if (xifres) for (let i = 1; i <= 12; i++) { const [x, y] = p(i * 30, 67); s += `<text x="${x}" y="${y}" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="currentColor">${i}</text>` }
  s += `<path d="M100 100L${p(m / 2, 34)}" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M100 100L${p(m % 60 * 6, 54)}" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="currentColor"/>`;
  return `<svg class="rellotge" viewBox="0 0 200 200" aria-label="Rellotge d'agulles" role="img"${mirall ? ' style="transform:scaleX(-1)"' : ''}>${s}</svg>`;
}

function ratlla(caixa, n, k) {
  const t = [[], [], [], [], [], [], []]; let fi = false, torn = true, nou = null, linia = null;
  const nota = h('p', { class: 'nota info' }), bs = t.map((_, c) => h('button', { 'aria-label': `Columna ${c + 1}`, onclick: () => tira(c) }));
  const pinta = () => bs.forEach((b, c) => { b.disabled = fi || !torn || t[c].length > 5;
    b.replaceChildren(...[5, 4, 3, 2, 1, 0].map(y => { const v = t[c][y]; return h('i', { class: [v == 1 ? 'j' : v == 2 ? 'm' : '', nou && nou[0] == c && nou[1] == y && 'nou', linia?.some(q => q[0] == c && q[1] == y) && 'guanya'].filter(Boolean).join(' ') }, v == 1 ? '●' : v == 2 ? '✕' : '') })) });
  const mira = q => { linia = L.guanya(t, q); if (!linia && L.lliures(t).length) return false; fi = true; pinta();
    if (linia && q == 1) k.acaba('Has fet quatre en ratlla!', undefined, 1); else k.acaba(linia ? 'Aquesta l\'ha guanyada l\'ordinador. Et tornes a animar?' : 'Heu empatat: el tauler és ple.', !linia ? 'Taules!' : 'Bona partida!', linia ? -1 : 0); return true };
  const tira = c => {
    if (fi || !torn || t[c].length > 5) return; t[c].push(1); nou = [c, t[c].length - 1]; if (mira(1)) return;
    torn = false; pinta(); nota.textContent = 'L\'ordinador pensa…';
    k.espera(() => { const m = L.jugadaMaquina(t, n); t[m].push(2); nou = [m, t[m].length - 1]; torn = true; if (mira(2)) return; pinta(); nota.textContent = `L'ordinador ha tirat a la columna ${m + 1}. Et toca.` }, 700);
  };
  if (n > 12) { t[3].push(2); nou = [3, 0] }
  nota.textContent = (n > 12 ? 'Ha començat l\'ordinador.' : 'Comences tu.') + ' Les teves fitxes són les grogues (●). Toca una columna.';
  caixa.replaceChildren(nota, h('div', { class: 'q4', 'data-grup': true }, bs)); pinta(); k.llegeix(nota.textContent);
}

function converses(caixa, n, k) {
  let l = [], q = 0;
  const p = h('p', { class: 'conversa', 'aria-live': 'polite' }), una = () => { if (!l.length) l = barreja([...CONVERSES, ...MES_CONVERSES]); p.textContent = l.pop(); k.llegeix(p.textContent) };
  caixa.replaceChildren(p, h('button', { class: 'gran', onclick: () => { una(); if (++q == 4) k.acaba('Ja heu vist cinc preguntes. Podeu continuar tanta estona com vulgueu.', 'Quina bona conversa!') } }, 'Una altra pregunta')); una();
}

function cultura(c, n, k) { const fetes = new Set(); preguntes(c, k, 5, () => { let x; do x = L.cultura(n); while (fetes.has(x.q)); fetes.add(x.q); return { cap: [enunciat(x.q)], llegeix: `${x.q} ${x.ops.join(', ')}`, ops: text(x.ops), bona: x.bona, estil: '--ample:12rem' } }) }

function endreca(caixa, n, k) {
  const { l, paraules } = L.endreca(n); let i = 0, errors = 0; const nota = h('p', { class: 'nota', role: 'status' });
  const q = paraules ? 'Toca les paraules per ordre alfabètic: primer, la que va abans.' : 'Comença pel més petit i acaba pel més gran.';
  const bs = barreja(l).map(x => h('button', { onclick: e => { const b = e.currentTarget;
    if (x == l[i]) { i++; b.classList.remove('mal'); b.classList.add('be'); b.disabled = true; nota.className = 'nota be'; nota.textContent = `✓ ${x}. En falten ${l.length - i}.`; if (i == l.length) k.acaba(errors ? `T'has equivocat ${errors} ${errors == 1 ? 'vegada' : 'vegades'}.` : 'Sense cap error!', undefined, L.nota(errors / l.length, .15, .6)) }
    else { errors++; nota.className = 'nota mal'; nota.textContent = paraules ? `✗ «${x}» encara no. En queda una que va abans a l'abecedari.` : `✗ El ${x} encara no. En queda un de més petit: busca'l i toca'l primer.` } } }, x));
  caixa.replaceChildren(enunciat(q), nota, h('div', { class: 'opcions', 'data-grup': true, style: `--ample:${paraules ? 8 : n > 12 ? 6.5 : 4.6}rem` }, bs)); k.llegeix(q);
}

function codi(caixa, n, k) {
  const c = L.codi(n), fets = []; let p = Array(c.k).fill(null), fixes = new Set();
  const nota = h('p', { class: 'nota info' }), hist = h('div'), linia = h('div', { class: 'll' }), S = L.SIMBOLS, marca = ['✗', '↔', '✓'];
  const posa = s => { const i = p.indexOf(null); if (i >= 0) { p[i] = s; pinta() } };
  const buida = () => { p = p.map((x, i) => fixes.has(i) ? c.sol[i] : null); pinta() };
  const pinta = () => linia.replaceChildren(...p.map(x => h('span', {}, x === null ? '\u00a0' : S[x])));
  const prova = () => {
    if (p.includes(null)) { nota.className = 'nota mal'; nota.textContent = `Encara falten dibuixos: n'hi ha d'haver ${c.k}.`; return }
    const e = L.encerts(c.sol, p), be = e.filter(x => x == 2).length, fora = e.filter(x => x == 1).length; fets.push(p);
    hist.append(h('div', { class: 'intent' }, ...p.map((x, i) => h('span', {}, S[x], n <= 5 ? h('small', { class: 'e' + e[i] }, marca[e[i]]) : '')), h('strong', {}, `✓ ${be}  ↔ ${fora}`)));
    nota.className = 'nota info'; nota.textContent = `${be} al seu lloc i ${fora} ${fora == 1 ? 'que hi és, però en un altre lloc' : 'que hi són, però en un altre lloc'}.`;
    if (be == c.k) return k.acaba(`Has trobat el codi en ${fets.length} ${fets.length == 1 ? 'intent' : 'intents'}.`, undefined, L.nota(fets.length + 3 * fixes.size, c.k + 3, 2 * c.k + 5)); buida();
  };
  const pista = () => { const l = [...Array(c.k).keys()].filter(i => !fixes.has(i)); if (!l.length) return; fixes.add(tria(l)); buida(); nota.textContent = 'T\'he posat un dibuix al seu lloc.' };
  nota.textContent = `El codi té ${c.k} dibuixos${c.rep ? ', i es poden repetir' : ', tots diferents'}. Prova'n un.`;
  caixa.replaceChildren(hist, nota, linia, h('div', { class: 'll', 'data-grup': true }, S.slice(0, c.s).map((x, i) => h('button', { 'data-rapid': '1', 'aria-label': 'Dibuix ' + x, onclick: () => posa(i) }, x))),
    h('div', { class: 'fila', 'data-grup': true }, h('button', { class: 'gran', onclick: prova }, 'Prova-ho'), h('button', { onclick: () => { const i = p.findLastIndex((x, i) => x !== null && !fixes.has(i)); if (i >= 0) p[i] = null; pinta() } }, 'Esborra l\'últim'), h('button', { onclick: pista }, 'Una pista')),
    h('p', { style: 'margin-top:1rem' }, '✓ vol dir al seu lloc. ↔ vol dir que hi és, però en un altre lloc.')); pinta(); k.llegeix(nota.textContent);
}

function torres(caixa, n, k) {
  const ini = L.torres(n), min = L.minim(ini); let on = [...ini], agafat = null, moviments = 0, pistes = 0;
  const nota = h('p', { class: 'nota info' }), dalt = p => on.indexOf(p), D = on.length;
  const pals = [0, 1, 2].map(p => h('button', { onclick: () => {
    if (agafat === null) { if (dalt(p) < 0) return digues('Aquí no hi ha cap peça. Tria un altre pal.', 'mal'); agafat = p; pinta(); return digues('Ara toca el pal on la vols deixar.') }
    const d = dalt(agafat), s = dalt(p); if (p == agafat) { agafat = null; pinta(); return digues('D\'acord, la deixem on era.') }
    if (s >= 0 && s < d) { agafat = null; pinta(); return digues('✗ No es pot posar una peça gran sobre una de petita.', 'mal') }
    on[d] = p; agafat = null; moviments++; pinta(); digues(`Moviments: ${moviments}.`);
    if (on.every(x => x == 2)) k.acaba(moviments == min ? `En ${moviments} moviments: no es pot fer amb menys!` : `Ho has fet en ${moviments} moviments. Es pot fer en ${min}.`, undefined, L.nota(moviments / min + 3 * pistes / min, 1.5, 3));
  } }));
  const digues = (t, c = 'info') => { nota.className = 'nota ' + c; nota.textContent = t };
  const pinta = () => pals.forEach((b, p) => { const l = on.map((x, d) => x == p ? d : -1).filter(d => d >= 0); b.setAttribute('aria-label', `Pal ${p + 1}: ${l.length} peces`); b.classList.toggle('tria', agafat == p);
    b.replaceChildren(...l.map((d, i) => h('i', { class: agafat == p && !i ? 'alta' : '', style: `width:${28 + 72 * (d + 1) / D}%` }, String(d + 1))), h('small', {}, p == 2 ? '🏁' : '\u00a0')) });
  caixa.replaceChildren(nota, h('div', { class: 'torres', 'data-grup': true, style: `--d:${D}` }, pals), h('div', { class: 'fila', 'data-grup': true },
    h('button', { onclick: () => { let fi = 2, m = null; for (let d = D - 1; d >= 0; d--) if (on[d] != fi) { m = [on[d], fi]; fi = 3 - on[d] - fi } if (m) { pistes++; agafat = null; pals[m[0]].click(); digues(`Mou-la al pal ${m[1] + 1}.`) } } }, 'Una pista'), h('button', { onclick: () => { on = [...ini]; agafat = null; moviments = 0; pinta(); digues('Tornem a començar.') } }, 'Torna a començar')));
  pinta(); digues('Porta totes les peces al pal de la bandera 🏁. Toca un pal per agafar-ne la peça de dalt.'); k.llegeix('Porta totes les peces al tercer pal, d\'una en una, sense posar mai una de gran sobre una de petita.');
}

function lliscant(caixa, n, k) {
  const { c, f, t: ini } = L.lliscant(n); let t = [...ini], m = 0; const nota = h('p', { class: 'nota info' }, 'Toca una peça que toqui el forat i hi lliscarà.');
  const bs = t.map((_, i) => h('button', { onclick: () => { const b = t.indexOf(0); if (!L.veins(b, c, f).includes(i)) { nota.textContent = 'Aquesta no toca el forat. Tria\'n una del costat.'; return } t[b] = t[i]; t[i] = 0; m++; pinta(); nota.textContent = `Moviments: ${m}.`; if (t.every((v, i) => v == (i + 1) % (c * f))) k.acaba(`Tot en ordre, en ${m} moviments.`, undefined, 1) } }));
  const pinta = () => bs.forEach((b, i) => { b.textContent = t[i] || ''; b.disabled = !t[i]; b.className = !t[i] ? 'forat' : t[i] == i + 1 ? 'lloc' : ''; b.setAttribute('aria-label', t[i] || 'Forat') });
  const files = []; for (let y = 0; y < f; y++) files.push(h('div', { 'data-grup': true }, bs.slice(y * c, y * c + c)));
  caixa.replaceChildren(nota, h('div', { class: 'files llisca', style: `--c:${c};--max:${Math.min(600, c * 120)}px` }, files), h('button', { onclick: () => { t = [...ini]; m = 0; pinta(); nota.textContent = 'Tornem a començar.' } }, 'Torna a començar')); pinta(); k.llegeix('Posa els números en ordre. ' + nota.textContent);
}

function llums(caixa, n, k) {
  const { c, t, cal } = L.llums(n), tocs = cal.size; let m = 0, pistes = 0; const nota = h('p', { class: 'nota info' }, 'Apaga tots els llums. Cada toc canvia aquell llum i els del costat.');
  const bs = t.map((_, i) => h('button', { onclick: () => { L.premLlum(t, c, i); cal.has(i) ? cal.delete(i) : cal.add(i); m++; bs.forEach(b => b.classList.remove('pista')); pinta(); const q = t.filter(Boolean).length; nota.textContent = `Queden ${q} ${q == 1 ? 'llum encès' : 'llums encesos'}.`; if (!q) k.acaba(`Tot apagat, en ${m} tocs.`, undefined, L.nota(pistes / tocs, 0, .5)) } }));
  const pinta = () => bs.forEach((b, i) => { b.classList.toggle('ences', t[i]); b.textContent = t[i] ? '💡' : ''; b.setAttribute('aria-label', `Fila ${Math.floor(i / c) + 1}, columna ${i % c + 1}: ${t[i] ? 'encès' : 'apagat'}`) });
  const files = []; for (let y = 0; y < c; y++) files.push(h('div', { 'data-grup': true }, bs.slice(y * c, y * c + c)));
  caixa.replaceChildren(nota, h('div', { class: 'files llums', style: `--c:${c};--max:${Math.min(560, c * 110)}px` }, files), h('button', { onclick: () => { const i = [...cal][0]; if (i === undefined) return; pistes++; bs.forEach(b => b.classList.remove('pista')); bs[i].classList.add('pista'); nota.textContent = 'Prova el que té el requadre gruixut.' } }, 'Una pista')); pinta(); k.llegeix(nota.textContent);
}

function quadres(caixa, n, k) {
  const { N, sol, F, C } = L.quadres(n), t = Array(N * N).fill(0); let fi = false, pistes = 0, posa = 1; const cal = sol.filter(Boolean).length;
  const nota = h('p', { class: 'nota info' }, `Pintats: 0 de ${cal}.`);
  const cF = F.map(p => h('span', {}, p.join(' '))), cC = C.map(p => h('span', {}, p.map(x => h('b', {}, String(x)))));
  const pinta = () => { bs.forEach((b, i) => { b.className = t[i] == 1 ? 'ple' : ''; b.textContent = t[i] == 2 ? '×' : ''; b.setAttribute('aria-label', `Fila ${Math.floor(i / N) + 1}, columna ${i % N + 1}: ${['buit', 'pintat', 'marcat que no'][t[i]]}`) });
    const p = t.map(x => +(x == 1)); F.forEach((q, y) => cF[y].classList.toggle('fet', L.pistes(p.slice(y * N, y * N + N)).join() == q.join())); C.forEach((q, x) => cC[x].classList.toggle('fet', L.pistes(p.filter((_, i) => i % N == x)).join() == q.join()));
    if (!fi && sol.every((v, i) => v == p[i])) { fi = true; bs.forEach(b => b.disabled = true); nota.className = 'nota be'; nota.textContent = '✓ Ja està!'; k.acaba('Has pintat tots els quadres que tocava.', undefined, L.nota(pistes / N, .1, .8)) } };
  const compta = () => { if (fi) return; const q = t.filter(x => x == 1).length, ple = q >= cal; nota.className = 'nota ' + (ple ? 'mal' : 'info'); nota.textContent = ple ? `Ja n'hi ha ${q} de pintats i se'n pinten ${cal}, però n'hi ha algun que no va bé. Prem «Comprova» o toca'l per esborrar-lo.` : `Pintats: ${q} de ${cal}.` };
  const bs = sol.map((_, i) => h('button', { onclick: () => { t[i] = t[i] == posa ? 0 : posa; pinta(); compta() } }));
  const eines = ['■ Pintar', '× Aquí no'].map((x, i) => h('button', { 'aria-pressed': String(!i), onclick: () => { posa = i + 1; eines.forEach((b, j) => prem(b, i == j)) } }, x));
  const files = [h('div', {}, h('span'), cC)]; for (let y = 0; y < N; y++) files.push(h('div', { 'data-grup': true }, cF[y], bs.slice(y * N, y * N + N)));
  caixa.replaceChildren(nota, h('div', { class: 'files quadres', style: `--c:${N};--p:${N < 5 ? 1.2 : N < 8 ? 1.9 : 2.7};--pf:${N < 5 ? 1.2 : N < 8 ? 1.9 : 2.7}fr;--max:${Math.min(660, (N + 2) * 85)}px` }, files), h('div', { class: 'fila', 'data-grup': true, style: 'margin-bottom:.8rem' }, eines), h('div', { class: 'fila', 'data-grup': true },
    h('button', { onclick: () => { const l = sol.map((v, i) => (t[i] == 1) == !!v ? -1 : i).filter(i => i >= 0); if (l.length) { pistes++; const i = tria(l); t[i] = sol[i] ? 1 : 2; pinta(); compta() } } }, 'Una pista'),
    h('button', { onclick: () => { const m = t.filter((x, i) => x == 1 && !sol[i] || x == 2 && sol[i]).length; nota.className = 'nota ' + (m ? 'mal' : 'be'); nota.textContent = m ? `✗ ${m == 1 ? 'Hi ha un quadre que no va bé' : `Hi ha ${m} quadres que no van bé`}.` : '✓ De moment, tot bé.' } }, 'Comprova')),
    h('p', { style: 'margin-top:1rem' }, 'Toca un quadre per pintar-lo, i torna\'l a tocar per esborrar-lo. Amb «× Aquí no» marques els que saps segur que no es pinten.')); pinta(); k.llegeix('Els números diuen quants quadres seguits es pinten a cada fila i a cada columna.');
}

function margarida(caixa, n, k) {
  const x = L.margarida(n), W = L.net(x.w), dites = new Set(); let petals = x.petals;
  const flor = h('div', { class: 'flor' }), linia = h('div', { class: 'll' }), nota = h('p', { class: 'nota info' }, 'Tria una lletra.'), q = `Paraula de ${W.length} lletres` + (x.cec ? '' : `: ${x.cat}`);
  const pinta = tot => { flor.innerHTML = `<svg viewBox="-60 -60 120 120" role="img" aria-label="Queden ${petals} pètals">${Array.from({ length: x.petals }, (_, i) => `<ellipse rx="10" ry="19" cy="-34" transform="rotate(${i * 360 / x.petals})" ${i < petals ? 'fill="#fff" stroke="#38525c" stroke-width="2.5"' : 'fill="none" stroke="#8fabb6" stroke-width="1.2" stroke-dasharray="3 3"'}/>`).join('')}<circle r="16" fill="#ffd45c" stroke="#6d5514" stroke-width="2.5"/></svg>`;
    linia.replaceChildren(...[...x.w.toUpperCase()].map((l, i) => h('span', {}, tot || dites.has(W[i]) ? l : '\u00a0'))) };
  const bs = [...'ABCÇDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => h('button', { onclick: e => { const b = e.currentTarget; dites.add(l); b.disabled = true;
    if (W.includes(l)) { b.classList.add('be'); nota.className = 'nota be'; nota.textContent = `✓ La ${l} hi és!` } else { petals--; b.classList.add('mal'); nota.className = 'nota mal'; nota.textContent = `✗ La ${l} no hi és. Queden ${petals} pètals.` }
    pinta(); if ([...W].every(c => dites.has(c))) { bs.forEach(b => b.disabled = true); k.acaba(`Era «${x.w}», i encara quedaven ${petals} pètals.`, undefined, petals >= x.petals / 2 ? 1 : 0) } else if (!petals) { bs.forEach(b => b.disabled = true); pinta(true); k.acaba(`La paraula era «${x.w}». En provem una altra?`, 'Aquesta era difícil!', -1) } } }, l));
  caixa.replaceChildren(enunciat(q), flor, linia, nota, h('div', { class: 'xifres' }, [bs.slice(0, 9), bs.slice(9, 18), bs.slice(18)].map(l => h('div', { class: 'xifres', style: 'grid-column:1/-1;margin:0', 'data-grup': true }, l)))); pinta(); k.llegeix(`${q}. Tria una lletra. Cada error fa caure un pètal.`);
}

// --- Geometria: dibuixos
const svg = (v, dins, nom) => h('span', { class: 'dibuix', html: `<svg viewBox="${v}" role="img" aria-label="${nom || 'Figura'}">${dins}</svg>` });
const quadrets = (p, max = 0, posa = () => '', nom) => { const w = Math.max(max, ...p.map(c => c[0] + 1)), H = Math.max(max, ...p.map(c => c[1] + 1)), m = Math.max(w, H), dx = (m - Math.max(...p.map(c => c[0] + 1))) / 2, dy = (m - Math.max(...p.map(c => c[1] + 1))) / 2;
  return svg(`-.1 -.1 ${m + .2} ${m + .2}`, p.map(([x, y], i) => `<rect x="${x + dx}" y="${y + dy}" width="1" height="1" class="cel"/>${posa(i, x + dx + .5, y + dy + .5)}`).join(''), nom) };
const figures = (ops, max, bona) => ops.map((p, i) => ({ nodes: [quadrets(p, max, undefined, `Figura ${i + 1}`)], nom: `Figura ${i + 1}`, val: G.clau(p) }));
const gran = l => Math.max(...l.flat(2)) + 1;
const cubSvg = (a) => { const s = a.length, H = a[0][0], c = .866, P = (x, y, z) => `${((x - y) * c).toFixed(2)},${((x + y) / 2 - z).toFixed(2)}`, o = [];
  for (let x = 0; x < s; x++) for (let y = 0; y < s; y++) for (let z = 0; z < a[x][y]; z++) o.push([x, y, z]); o.sort((p, q) => p[0] + p[1] + p[2] - q[0] - q[1] - q[2]);
  return svg(`${-s * c - .1} ${-H - .1} ${2 * s * c + .2} ${s + H + .2}`, o.map(([x, y, z]) => `<polygon class="dalt" points="${P(x, y, z + 1)} ${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}"/><polygon class="esq" points="${P(x, y + 1, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y + 1, z)} ${P(x, y + 1, z)}"/><polygon class="dre" points="${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y + 1, z)} ${P(x + 1, y, z)}"/>`).join(''), 'Cubs apilats') };
function formaSvg([tipus, p, et, forat]) {
  if (tipus == 'quadrets') return quadrets(p);
  const w = Math.max(...p.map(c => c[0])), H = Math.max(...p.map(c => c[1])), k = 200 / Math.max(w, H), pt = l => 'M' + l.map(([x, y]) => `${(x * k).toFixed(1)} ${(y * k).toFixed(1)}`).join('L') + 'Z', D = { n: [0, -16, 'middle'], s: [0, 20, 'middle'], e: [10, 0, 'start'], w: [-10, 0, 'end'], ne: [12, -12, 'start'], sw: [4, 20, 'middle'], se: [-4, 20, 'middle'] };
  return svg(`-72 -40 ${w * k + 144} ${H * k + 80}`, `<path class="forma" fill-rule="evenodd" d="${pt(p)}${forat ? pt(forat) : ''}"/>` + et.map(([t, x, y, d]) => `<text x="${x * k + D[d][0]}" y="${y * k + D[d][1]}" text-anchor="${D[d][2]}" dominant-baseline="central">${t}</text>`).join(''), 'Figura amb mides: ' + et.map(e => e[0]).join(', '));
}
const FORMES = { cercle: '<circle r="10"/>', quadrat: '<rect x="-9" y="-9" width="18" height="18"/>', triangle: '<path d="M0-11L11 8H-11Z"/>', creu: '<path d="M-4-11H4V-4H11V4H4V11H-4V4H-11V-4H-4Z"/>', estrella: '<path d="M0-12L3.5-4L12-3.5L5.5 2L7.5 10.5L0 6L-7.5 10.5L-5.5 2L-12-3.5L-3.5-4Z"/>', fletxa: '<path d="M0-12L9-1H4V11H-4V-1H-9Z"/>' };
const LLOCS = { 1: [[0, 0]], 2: [[-13, 0], [13, 0]], 3: [[0, -12], [-13, 11], [13, 11]], 4: [[-12, -12], [12, -12], [-12, 12], [12, 12]] };
const PLE = ['sense pintar', 'gris', 'pintat'];
const celSvg = x => svg('-28 -28 56 56', LLOCS[x.quant].map(([a, b]) => `<g class="p${x.ple}" transform="translate(${a} ${b}) rotate(${x.gir}) scale(${(x.quant == 1 ? 1.9 : .95) * [.42, .7, 1][x.mida]})">${FORMES[x.forma]}</g>`).join(''), `${x.quant} ${x.forma}, ${PLE[x.ple]}, ${['petit', 'mitjà', 'gran'][x.mida]}${x.gir ? `, girat ${x.gir} graus` : ''}`);
const OPF = '--ample:5.4rem';

const girada = (c, n, k) => preguntes(c, k, 5, () => { const x = G.girada(n), m = gran([x.p, ...x.ops]); return { cap: [enunciat('Quina és aquesta mateixa figura, però girada?'), h('div', { class: 'model' }, quadrets(x.p, m))], llegeix: 'Quina és la mateixa figura, però girada?' + (x.mirall ? ' Compte amb les que són com en un mirall.' : ''), ops: figures(x.ops, m), bona: x.bona, classe: 'opcions fig', estil: OPF } });
const encaixa = (c, n, k) => preguntes(c, k, 5, () => { const x = G.encaixa(n), m = gran(x.ops), f = new Set(x.forat.map(String)), ple = []; for (let a = 0; a < x.N; a++) for (let b = 0; b < x.N; b++) if (!f.has(`${a},${b}`)) ple.push([a, b]);
  return { cap: [enunciat(x.girar ? 'Quina peça tapa el forat? L\'hauràs de girar.' : 'Quina peça tapa el forat?'), h('div', { class: 'model' }, svg(`-.15 -.15 ${x.N + .3} ${x.N + .3}`, ple.map(([a, b]) => `<rect x="${a}" y="${b}" width="1" height="1" class="cel"/>`).join('') + x.forat.map(([a, b]) => `<rect x="${a}" y="${b}" width="1" height="1" class="buit"/>`).join('') + `<rect width="${x.N}" height="${x.N}" class="marc"/>`, 'Quadrat amb un forat'))], llegeix: 'Quina peça tapa el forat?', ops: figures(x.ops, m), bona: x.bona, classe: 'opcions fig', estil: OPF } });
const cubs = (c, n, k) => preguntes(c, k, 5, () => { const x = G.cubs(n); return { cap: [enunciat(x.q), h('div', { class: 'model ample' }, cubSvg(x.a))], llegeix: x.q, ops: text(x.ops), bona: x.bona, estil: '--ample:6rem', explica: x.amagats && x.q.includes('total') ? `N'hi ha ${x.amagats} que no es ${x.amagats == 1 ? 'veu' : 'veuen'}.` : '' } });
const mesura = (c, n, k) => preguntes(c, k, 5, () => { const x = G.mesura(n); return { cap: [enunciat(x.q), h('div', { class: 'model ample' }, formaSvg(x.dib))], llegeix: x.q, ops: text(x.ops), bona: x.bona, estil: '--ample:7rem' } });
const cub = (c, n, k) => preguntes(c, k, 5, () => { const x = G.cub(n); if (x.figures) { const m = gran(x.ops); return { cap: [enunciat(x.q)], llegeix: x.q, ops: figures(x.ops, m), bona: x.bona, classe: 'opcions fig', estil: '--ample:6.5rem' } }
  return { cap: [enunciat(x.q), h('div', { class: 'model ample' }, quadrets(x.p, 0, (i, a, b) => `<text x="${a}" y="${b}" font-size=".6" text-anchor="middle" dominant-baseline="central">${x.ic[i]}</text>`, 'Cub desplegat'))], llegeix: 'Imagina que pleguem el cub. Quina cara queda a l\'altra banda?', ops: x.ops.map(o => ({ nodes: [h('span', { class: 'em' }, o)], nom: 'Dibuix ' + o, val: o })), bona: x.bona, estil: '--ample:5rem' } });
const matriu = (c, n, k) => preguntes(c, k, 5, () => { const x = G.matriu(n); return { cap: [enunciat('Quina figura va al requadre buit?'), h('div', { class: 'matriu' }, x.g.map((y, i) => i < 8 ? celSvg(y) : h('span', { class: 'dibuix falta' }, '?')))], llegeix: 'Quina figura va al requadre buit?', ops: x.ops.map((o, i) => ({ nodes: [celSvg(o)], val: JSON.stringify(o) })), bona: x.bona, classe: 'opcions fig', estil: OPF } });
const balances = (c, n, k) => preguntes(c, k, 5, () => { const x = G.balances(n); return { cap: [h('div', { class: 'balances' }, x.linies.map(l => h('p', {}, l))), enunciat(x.q, 'numero')], llegeix: 'Cada dibuix val sempre el mateix número. Quant fa l\'última suma?', ops: text(x.ops), bona: x.bona, estil: '--ample:6rem' } });

const EIX = { v: 'La ratlla gruixuda és un mirall. Pinta l\'altra banda.', h: 'La ratlla gruixuda és un mirall. Pinta la part de baix.', creu: 'Hi ha dos miralls. Pinta les tres parts que falten.', diag: 'El mirall és la diagonal grisa. Pinta l\'altra banda.', volta: 'Aquí no hi ha mirall: imagina que el dibuix fa mitja volta sencera, i pinta com queda a l\'altra banda.' };
function simetria(caixa, n, k) {
  const { N, tipus, fix, dona, sol } = G.simetria(n), t = sol.map((_, i) => +dona.has(i)), falten = sol.filter((v, i) => v && !fix[i]).length; let pistes = 0, errors = 0; const nota = h('p', { class: 'nota info' }, EIX[tipus]);
  const M = N / 2, v = 'v creu volta'.includes(tipus), hz = 'h creu'.includes(tipus);
  const bs = sol.map((_, i) => { const x = i % N, y = Math.floor(i / N); return h('button', { disabled: fix[i], class: [fix[i] && 'fix', v && x == M - 1 && 'vd', hz && y == M - 1 && 'vb', tipus == 'diag' && x == y && 'eix'].filter(Boolean).join(' '), onclick: () => { t[i] = 1 - t[i]; if (t[i] && !sol[i]) errors++; pinta(); if (t.filter(Boolean).length >= sol.filter(Boolean).length && mal().length) { nota.className = 'nota mal'; nota.textContent = 'Ja hi ha prou quadrets pintats, però algun no és al seu lloc. Prem «Comprova» o toca\'l per esborrar-lo.' } else { nota.className = 'nota info'; nota.textContent = EIX[tipus] } } }) });
  const pinta = () => { bs.forEach((b, i) => { b.classList.toggle('ple', !!t[i]); b.setAttribute('aria-label', `Fila ${Math.floor(i / N) + 1}, columna ${i % N + 1}: ${t[i] ? 'pintat' : 'buit'}`) }); if (sol.every((v, i) => v == t[i])) { bs.forEach(b => b.disabled = true); k.acaba('Simetria perfecta.', undefined, L.nota((pistes + errors) / falten, .1, .5)) } };
  const files = []; for (let y = 0; y < N; y++) files.push(h('div', { 'data-grup': true }, bs.slice(y * N, y * N + N)));
  const mal = () => sol.map((v, i) => v == t[i] ? -1 : i).filter(i => i >= 0);
  caixa.replaceChildren(nota, h('div', { class: 'files sud sim', style: `--c:${N};--max:${Math.min(600, N * 80)}px` }, files), h('div', { class: 'fila', 'data-grup': true }, h('button', { onclick: () => { const l = mal(); if (l.length) { pistes++; const i = tria(l); t[i] = sol[i]; pinta() } } }, 'Una pista'),
    h('button', { onclick: () => { const s = mal().filter(i => t[i]).length, f = mal().length - s; nota.className = 'nota ' + (s ? 'mal' : 'info'); nota.textContent = s ? `✗ ${s == 1 ? 'Hi ha un quadret pintat que sobra' : `Hi ha ${s} quadrets pintats que sobren`}.` : `De moment, tot bé. ${f == 1 ? 'En falta 1' : `En falten ${f}`}.` } }, 'Comprova'))); pinta(); k.llegeix(EIX[tipus]);
}

function quiesqui(caixa, n, k) {
  const x = G.quiesqui(n), t = x.files.map(f => f.map(() => -1)), fixes = new Set(); let ajuda = 0, fi = false; const nota = h('p', { class: 'nota info' }, 'Toca les caselles de la taula fins que digui el que toca.');
  const pistes = h('ol', { class: 'pistes' }, x.pistes.map(p => { const b = h('button', { 'aria-pressed': 'false', onclick: () => { const s = b.getAttribute('aria-pressed') != 'true'; prem(b, s) } }, p); return h('li', { 'data-grup': true }, b) }));
  const bs = t.map((f, y) => f.map((_, c) => h('button', { onclick: () => { t[y][c] = t[y][c] + 1 >= x.m ? -1 : t[y][c] + 1; pinta(); if (!fi && t.flat().every(v => v >= 0)) { nota.className = 'nota info'; nota.textContent = 'Ja és tot ple, però encara hi ha alguna casella que no va bé. Prem «Comprova».' } } })));
  const pinta = () => { bs.forEach((f, y) => f.forEach((b, c) => { const v = t[y][c]; b.textContent = v < 0 ? '?' : G.CATS[c].v[v]; b.disabled = fi || fixes.has(`${y},${c}`); b.classList.toggle('be', fixes.has(`${y},${c}`)); b.classList.toggle('repe', v >= 0 && t.filter(f => f[c] == v).length > 1); b.setAttribute('aria-label', `Seient ${y + 1}, ${G.CATS[c].nom}: ${v < 0 ? 'per omplir' : G.CATS[c].v[v]}`) }));
    if (!fi && t.every((f, y) => f.every((v, c) => v == x.files[y][c]))) { fi = true; pinta(); k.acaba('Has descobert qui és qui.', undefined, L.nota(ajuda, 0, x.k * x.m / 3)) } };
  const comprova = () => { const p = t.flat().filter(v => v >= 0).length, m = t.reduce((s, f, y) => s + f.filter((v, c) => v >= 0 && v != x.files[y][c]).length, 0); if (m) ajuda += .5; nota.className = 'nota ' + (m ? 'mal' : 'be'); nota.textContent = m ? `✗ ${m == 1 ? 'Hi ha una casella que no va bé' : `Hi ha ${m} caselles que no van bé`}.` : p ? '✓ De moment, tot bé.' : 'Encara no has omplert res.' };
  const pista = () => { const l = x.files.flatMap((f, y) => f.map((v, c) => t[y][c] == v ? null : [y, c])).filter(Boolean); if (!l.length) return; ajuda++; const [y, c] = tria(l); t[y][c] = x.files[y][c]; fixes.add(`${y},${c}`); pinta() };
  caixa.replaceChildren(enunciat(`${x.m} persones seuen de costat. Qui és qui?`), h('p', {}, 'El seient 1 és el de l\'esquerra. Pots tocar una pista per marcar-la.'), pistes, nota,
    h('div', { class: 'taulaq', style: `--c:${x.k}` }, h('div', {}, h('span'), G.CATS.slice(0, x.k).map(c => h('strong', {}, c.nom))), bs.map((f, y) => h('div', { 'data-grup': true }, h('strong', {}, String(y + 1)), f))),
    h('div', { class: 'fila', 'data-grup': true }, h('button', { onclick: comprova }, 'Comprova'), h('button', { onclick: pista }, 'Una pista'))); pinta(); k.llegeix(x.pistes.join(' '));
}

// Exercicis de mates.js i llengua.js: cada tema és un joc, barrejat o d'un sol tipus (k.tipus)
const digues = t => t.replace(/ = \?/g, '').replace(/ − /g, ' menys ').replace(/−/g, 'menys ').replace(/×/g, 'per').replace(/ : /g, ' dividit per ').replace(/\*|·/g, ' ').replace(/√/g, 'arrel quadrada de ').replace(/∛/g, 'arrel cúbica de ').replace(/²/g, ' al quadrat').replace(/³/g, ' al cub').replace(/(\d)\/(\d)/g, '$1 partit per $2');
const llarg = l => Math.max(...l.map(x => x.length));
const exercicis = (l, grup, t) => ({ id: t.id, grup, ic: t.ic, nom: t.nom, desc: t.desc, com: '', tipus: l.length < 40 ? l.map(x => x[0]) : null, munta: (c, n, k) => {
  const fetes = new Set(), un = l.filter(x => x[0] == k.tipus); let abans;
  preguntes(c, k, 5, () => {
    let x, e, clau, v = 0; do { const op = un.length ? un : perNivell(l, n); e = tria(op); x = e[3](n); clau = x.q + x.bona + (x.dib || '') } while (++v < 40 && (fetes.has(clau) || v < 10 && !un.length && e[0] == abans)); fetes.add(clau); abans = e[0];
    const m = llarg(x.ops); return { sobre: e[0], cap: [enunciat(x.q, x.q.length < 24 ? 'numero' : ''), x.dib ? h('div', { class: 'model ample', html: x.dib }) : ''], llegeix: digues(`${x.q} ${x.ops.join('; ')}`), ops: text(x.ops), bona: x.bona, explica: x.exp, estil: `--ample:${m > 24 ? 100 : m > 14 ? 16 : m > 8 ? 11 : 7}rem` } }) } });
const TOT = (id, l, grup, desc) => exercicis(l.flatMap(t => t.l), grup, { id, ic: '🎁', nom: 'De tot una mica', desc });
export const GRUPS = { Matemàtiques: ['🧮', 'Comptes, fraccions, problemes, equacions...'], Llengua: ['✍️', 'Paraules, ortografia i gramàtica'], Lògica: ['🧠', 'Enigmes, sudokus i trencaclosques'], Geometria: ['📐', 'Figures, cubs i miralls'], Memòria: ['🃏', 'Parelles, llistes i ordres'], 'Per parlar': ['☕', 'Preguntes per fer-la petar'], 'Pausa activa': ['🤸', 'Aixeca\'t i mou-te 3 o 4 minuts'] };
export const EXERCICIS = [...MATES, ...LLENGUA, ...ENGINY].reduce((a, t) => a + t.l.length, 0);

export const JOCS = [
  { id: 'parelles', grup: 'Memòria', ic: '🃏', nom: 'Parelles', desc: 'Troba les cartes iguals', com: 'Gira les cartes de dues en dues i troba les que fan parella.', munta: parelles },
  { id: 'compra', grup: 'Memòria', ic: '🛒', nom: 'La llista', desc: 'Recorda unes quantes coses', com: 'Mira la llista tanta estona com vulguis i després tria el que hi havia.', munta: compra },
  { id: 'ordre', grup: 'Memòria', ic: '💡', nom: 'Repeteix l\'ordre', desc: 'Mira, recorda i repeteix', com: 'Fixa\'t en quin ordre s\'encenen els dibuixos i toca\'ls igual.', munta: ordre },
  { id: 'lletres', grup: 'Llengua', ic: '🔤', nom: 'Lletres barrejades', desc: 'Forma la paraula amagada', com: 'Toca les lletres en ordre per formar la paraula.', munta: (c, n, k) => tanda(3, (i, seg) => {
    const x = L.lletres(n); ordena(c, k, { cap: [h('p', {}, `Paraula ${i} de 3`), h('p', { class: 'enunciat' }, x.dibuix ? h('span', { style: 'font-size:3rem' }, x.dibuix + ' ') : '', x.cec ? 'Sense pista' : x.cat, x.extres.length ? ` (sobren ${x.extres.length} lletres)` : '')], fitxes: x.fitxes, extres: x.extres, sep: '', llegeix: x.cec ? 'Forma una paraula.' : `Forma una paraula. Pista: ${x.cat}.`, fi: seg }) }, p => ambPistes(k, p)) },
  { id: 'dites', grup: 'Llengua', ic: '💬', nom: 'Dites', desc: 'Acaba la dita de tota la vida', com: n => n <= 5 ? 'Tria com acaba la dita.' : 'Toca les paraules en ordre per refer la dita.', munta: (c, n, k) => n <= 5
    ? preguntes(c, k, 5, () => { const d = L.dita(n); return { cap: [enunciat(d.q + ' …')], llegeix: d.q, ops: text(d.ops), bona: d.bona, explica: `${d.q} ${d.bona}`, estil: '--ample:14rem' } })
    : tanda(3, (i, seg) => { const d = L.dita(n); ordena(c, k, { cap: [h('p', {}, `Dita ${i} de 3`), enunciat('Posa la dita en ordre' + (d.extres.length ? ` (sobren ${d.extres.length} paraules)` : ''))], fitxes: d.fitxes, extres: d.extres, sep: ' ', llegeix: 'Toca les paraules en ordre per refer la dita.', fi: seg }) }, p => ambPistes(k, p)) },
  { id: 'intrus', grup: 'Llengua', ic: '🔍', nom: 'L\'intrús', desc: 'Quin no hi pinta res?', com: n => n > 10 ? 'Hi ha uns quants grups barrejats, i una paraula que no és de cap. Quina?' : 'Totes les coses són del mateix grup menys una. Quina?', munta: (c, n, k) => preguntes(c, k, 5, () => {
    const x = L.intrus(n); return { cap: [enunciat(x.sol ? 'Quina paraula està sola?' : 'Quin no és com els altres?')], llegeix: `Quin no és com els altres? ${x.ops.map(o => o.w).join(', ')}`, ops: x.ops.map(o => ({ nodes: [x.dibuix ? h('span', { class: 'em' }, o.e) : '', o.w], val: o.w })), bona: x.bona, explica: x.sol ? `És l'única del grup «${x.cat}».` : `Els altres són del grup «${x.cat}».` } }) },
  { id: 'margarida', grup: 'Llengua', ic: '🌼', nom: 'La margarida', desc: 'Endevina la paraula lletra a lletra', com: 'Tria lletres. Si no hi són, cau un pètal de la flor.', munta: margarida },
  { id: 'cultura', grup: 'Llengua', ic: '🎓', nom: 'Cultura general', desc: 'Preguntes de tota mena', com: 'Llegeix la pregunta i tria la resposta.', munta: cultura },
  { id: 'sopa', grup: 'Llengua', ic: '🥣', nom: 'Sopa de lletres', desc: 'Busca les paraules amagades', com: 'Toca la primera lletra i l\'última de cada paraula. No cal arrossegar.', munta: sopa },
  { id: 'calcul', grup: 'Matemàtiques', ic: '➕', nom: 'Càlcul', desc: 'Sumes, restes i més', com: 'Fes el compte i tria el resultat.', munta: (c, n, k) => preguntes(c, k, 5, () => { const x = L.calcul(n); return { cap: [enunciat(x.q + ' = ?', 'numero')], llegeix: 'Quant fa ' + x.q.replace('−', 'menys').replace('×', 'per').replace(':', 'dividit per') + '?', ops: text(x.ops), bona: x.bona, estil: '--ample:6rem' } }) },
  { id: 'monedes', grup: 'Matemàtiques', ic: '💶', nom: 'Monedes', desc: 'Paga just o torna el canvi', com: 'Toca les monedes i els bitllets fins a tenir la quantitat justa.', munta: monedes },
  { id: 'series', grup: 'Matemàtiques', ic: '🔢', nom: 'Quin ve després?', desc: 'Descobreix com continua', com: 'Els números segueixen una regla. Quin és el següent?', munta: (c, n, k) => preguntes(c, k, 5, () => { const x = L.serie(n); return { cap: [enunciat(x.s.join(' · ') + ' · ?', 'numero')], llegeix: `Quin número ve després? ${x.s.join(', ')}`, ops: text(x.ops), bona: x.bona, estil: '--ample:6rem' } }) },
  { id: 'rellotge', grup: 'Matemàtiques', ic: '🕓', nom: 'El rellotge', desc: 'Llegeix les agulles', com: n => n > 10 ? 'El rellotge es veu en un mirall: tot és girat.' : 'Mira el rellotge i tria l\'hora.', munta: (c, n, k) => preguntes(c, k, 5, () => { const x = L.rellotge(n); return { cap: [h('div', { html: rellotgeSvg(x.m, x.xifres, x.mirall) }), enunciat((x.mirall ? 'Aquest rellotge es veu en un mirall. ' : '') + x.q)], llegeix: x.q, ops: text(x.ops), bona: x.bona, estil: n == 5 || n == 6 ? '--ample:13rem' : '--ample:7rem' } }) },
  { id: 'endreca', grup: 'Matemàtiques', ic: '📶', nom: 'Endreça', desc: 'Del més petit al més gran', com: n => n == 8 || n == 12 ? 'Toca les paraules d\'una en una, en ordre alfabètic.' : 'Toca\'ls d\'un en un: primer el més petit i, l\'últim de tots, el més gran.', munta: endreca },
  TOT('m-tot', MATES, 'Matemàtiques', 'Una barreja de tots els temes'), ...MATES.map(t => exercicis(t.l, 'Matemàtiques', t)),
  TOT('l-tot', LLENGUA, 'Llengua', 'Una barreja de tots els temes'), ...LLENGUA.map(t => exercicis(t.l, 'Llengua', t)),
  ...ENGINY.map(t => exercicis(t.l, 'Lògica', t)),
  { id: 'diferent', grup: 'Lògica', ic: '👀', nom: 'El diferent', desc: 'Un no és igual que els altres', com: 'Tots són iguals menys un. Toca\'l.', munta: (c, n, k) => preguntes(c, k, 5, () => {
    const x = L.diferent(n), col = x.k <= 4 ? 2 : x.k <= 9 ? 3 : x.k <= 16 ? 4 : x.k <= 30 ? 5 : 6; const d = v => x.angle ? h('span', { style: 'display:contents', html: `<svg viewBox="-50 -50 100 100"><path transform="rotate(${v})" d="M0 -46L26 -8H10V46H-10V-8H-26Z" fill="currentColor"/></svg>` }) : v;
    return { cap: [enunciat('Quin és diferent?')], llegeix: 'Quin és diferent?', ops: Array.from({ length: x.k }, (_, i) => ({ nodes: [d(i == x.i ? x.b : x.a)], nom: `Dibuix ${i + 1}`, val: i })), bona: x.i, classe: 'graella dif', estil: `--c:${col};max-width:${col * 120}px` } }) },
  { id: 'sudoku', grup: 'Lògica', ic: '🧩', nom: 'Sudoku', desc: 'De quatre caselles a nou', com: 'Omple les caselles sense repetir cap número a la mateixa fila, columna o requadre.', munta: sudoku },
  { id: 'ratlla', grup: 'Lògica', ic: '🔴', nom: 'Quatre en ratlla', desc: 'Contra l\'ordinador', com: 'Posa quatre fitxes teves seguides: de costat, amunt o en diagonal.', munta: ratlla },
  { id: 'codi', grup: 'Lògica', ic: '🔐', nom: 'El codi secret', desc: 'Descobreix-lo amb pistes', com: 'Fes proves: cada vegada et direm quants dibuixos has encertat.', munta: codi },
  { id: 'torres', grup: 'Lògica', ic: '🗼', nom: 'Les torres', desc: 'Mou les peces d\'un pal a l\'altre', com: 'Mou les peces d\'una en una. Una de gran no pot anar mai sobre una de petita.', munta: torres },
  { id: 'lliscant', grup: 'Lògica', ic: '🔀', nom: 'Trencaclosques', desc: 'Posa els números en ordre', com: 'Fes lliscar les peces fins que els números quedin en ordre, amb el forat al final.', munta: lliscant },
  { id: 'llums', grup: 'Lògica', ic: '🔦', nom: 'Apaga els llums', desc: 'Cada toc en canvia uns quants', com: 'Cada toc canvia el llum que toques i els que té a dalt, a baix i als costats.', munta: llums },
  { id: 'quadres', grup: 'Lògica', ic: '🔲', nom: 'Quadres amagats', desc: 'Pinta seguint els números', com: 'Pinta tants quadres seguits com diuen els números de cada fila i de cada columna.', munta: quadres },
  { id: 'matriu', grup: 'Lògica', ic: '🔷', nom: 'La figura que falta', desc: 'Descobreix la regla del dibuix', com: 'Mira com canvien les figures de costat i de dalt a baix. Quina falta?', munta: matriu },
  { id: 'balances', grup: 'Lògica', ic: '🍋', nom: 'Quant val cada dibuix?', desc: 'Sumes amb fruites i estrelles', com: 'Cada dibuix val sempre el mateix número. Descobreix-lo amb les sumes.', munta: balances },
  { id: 'quiesqui', grup: 'Lògica', ic: '🔎', nom: 'Qui és qui', desc: 'Lliga caps amb les pistes', com: 'Llegeix les pistes i descobreix on seu cadascú, què beu, què té...', munta: quiesqui },
  { id: 'girada', grup: 'Geometria', ic: '🔄', nom: 'Figures girades', desc: 'Troba la mateixa, girada', com: n => n > 5 ? 'Busca la mateixa figura girada. Compte: n\'hi ha que són com en un mirall, i no valen.' : 'Busca la mateixa figura, però girada.', munta: girada },
  { id: 'encaixa', grup: 'Geometria', ic: '🧱', nom: 'La peça que encaixa', desc: 'Quina tapa el forat?', com: n => n > 6 ? 'Tria la peça que tapa el forat. La pots girar, però no capgirar-la com en un mirall.' : 'Tria la peça que tapa el forat justa.', munta: encaixa },
  { id: 'simetria', grup: 'Geometria', ic: '🦋', nom: 'El mirall', desc: 'Completa el dibuix simètric', com: 'Toca els quadrets que falten perquè el dibuix quedi simètric.', munta: simetria },
  { id: 'cubs', grup: 'Geometria', ic: '📦', nom: 'Compta els cubs', desc: 'També els que no es veuen', com: 'Compta els cubs. A sota de cada cub sempre n\'hi ha d\'altres fins a terra.', munta: cubs },
  { id: 'cub', grup: 'Geometria', ic: '🎲', nom: 'El cub desplegat', desc: 'Imagina\'t com es plega', com: 'Imagina que retalles el dibuix i el plegues per fer un cub.', munta: cub },
  { id: 'mesura', grup: 'Geometria', ic: '📐', nom: 'Mesura', desc: 'Àrees, perímetres i angles', com: 'Mira les mides del dibuix i fes el compte.', munta: mesura },
  { id: 'converses', grup: 'Per parlar', ic: '☕', nom: 'Fem-la petar', desc: 'Preguntes per recordar i explicar', com: 'No hi ha respostes bones ni dolentes. Serveix per parlar amb algú o en grup.', munta: converses, senseNivell: true },
  { pausa: true, id: 'pausa', grup: 'Pausa activa', ic: '🤸', nom: 'Pausa activa', desc: 'Força, equilibri i pilota, al teu ritme', senseNivell: true }, // no és un joc: té les seves pantalles (pausa.js), no compta per a les medalles ni surt a «Per avui»
];
