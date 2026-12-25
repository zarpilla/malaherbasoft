// Els jocs. Cadascun: munta(caixa, nivell, k), on k = { diu, acaba, espera, llegeix }.
import * as L from './logica.js';
import { CONVERSES } from './dades.js';
export function h(tag, a = {}, ...fills) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(a)) if (k.startsWith('on')) e[k] = v; else if (k == 'html') e.innerHTML = v; else if (k == 'style') e.style.cssText = v; else if (v !== null && v !== false && v !== undefined) e.setAttribute(k, v === true ? '' : v);
  e.append(...fills.flat().filter(x => x !== null && x !== undefined && x !== false)); return e;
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
    const seg = h('button', { class: 'gran', hidden: true, onclick: () => i < total ? una() : k.acaba(`Has encertat ${netes} de ${total} a la primera.`) }, i < total ? 'Següent' : 'Acaba');
    const bs = p.ops.map(o => h('button', { 'aria-label': o.nom, onclick: e => {
      const b = e.currentTarget;
      if (o.val === p.bona) {
        b.classList.add('be'); bs.forEach(x => x.disabled = true); if (!errada) netes++;
        nota.className = 'nota be'; nota.textContent = '✓ Molt bé! ' + (p.explica || ''); seg.hidden = false; seg.focus({ preventScroll: true }); seg.scrollIntoView({ block: 'nearest' }); k.parla(nota.textContent);
      } else { errada = true; b.classList.add('mal'); b.disabled = true; nota.className = 'nota mal'; nota.textContent = '✗ Aquesta no és. Torna-ho a provar.'; k.parla(nota.textContent) }
    } }, o.nodes));
    caixa.replaceChildren(h('p', {}, `Pregunta ${i} de ${total}`), ...p.cap, h('div', { class: p.classe || 'opcions', style: p.estil }, bs), nota, seg);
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
    if (fet.length == fitxes.length) return; fet.push(f); nota.className = 'nota'; nota.textContent = ''; pinta();
    if (fet.length < fitxes.length) return;
    if (fet.map(f => f.t).join(' ') == fitxes.join(' ')) { pool.replaceChildren(); eines.remove(); nota.className = 'nota be'; nota.textContent = '✓ ' + fitxes.join(sep) + '. Molt bé!'; k.parla(nota.textContent); caixa.append(h('button', { class: 'gran', onclick: () => fi(pistes) }, 'Continua')) }
    else { nota.className = 'nota mal'; nota.textContent = '✗ Encara no. Esborra i torna-ho a provar, o demana una pista.'; k.parla(nota.textContent) }
  };
  const eines = h('div', { class: 'fila', 'data-grup': true },
    h('button', { onclick: () => { fet.pop(); pinta() } }, 'Esborra l\'última'),
    h('button', { onclick: () => { fet = []; pinta() } }, 'Esborra-ho tot'),
    h('button', { onclick: () => { pistes++; let i = 0; while (i < fet.length && fet[i].t == fitxes[i]) i++; if (i == fitxes.length) return; fet = fet.slice(0, i); posa(totes.find(f => f.t == fitxes[i] && !fet.includes(f))) } }, 'Una pista'));
  caixa.replaceChildren(...cap, linia, pool, nota, eines); pinta(); k.llegeix(llegeix);
}
const tanda = (total, una, acaba) => { let i = 0, p = 0; const seg = x => { p += x; i < total ? una(++i, seg) : acaba(p) }; seg(0) };
const ambPistes = (k, p) => k.acaba(p ? `Has demanat ${p} ${p == 1 ? 'pista' : 'pistes'}.` : 'Sense cap pista!');

function parelles(caixa, n, k) {
  const q = [2, 3, 4, 6, 8, 10, 12, 14, 15, 18][n - 1], ps = barreja(L.TOTS).slice(0, q), c = q <= 2 ? 2 : q <= 4 ? 3 : 4;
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
    if (obertes[0][1].x == o.x) { obertes.forEach(([b]) => { b.classList.add('be'); b.disabled = true }); obertes = []; nota.textContent = '✓ Parella!'; if (++fetes == q) k.acaba(`Has trobat ${q} parelles en ${intents} intents.`) }
    else nota.textContent = `No són iguals. Mira-les bé, i toca una altra carta quan vulguis.`;
  } }); mostra(b, o, false); return b });
  const files = []; for (let i = 0; i < bs.length; i += c) files.push(h('div', { 'data-grup': true, class: 'graella', style: `--c:${c};margin-bottom:clamp(5px,1vw,10px)` }, bs.slice(i, i + c)));
  caixa.replaceChildren(nota, h('div', { style: `max-width:${c * 170}px;margin:auto` }, files));
  k.llegeix(n < 8 ? 'Gira les cartes de dues en dues i troba les parelles.' : 'Gira les cartes i ajunta cada dibuix amb la seva paraula.');
}

function ordre(caixa, n, k) {
  const c = n <= 3 ? 2 : 3, q = n <= 3 ? 4 : n <= 6 ? 6 : 9, dib = barreja(['🍎', '🌙', '⭐', '🐱', '🔑', '🌲', '🍋', '🚗', '🐟']).slice(0, q), llarg = [2, 3, 4, 4, 5, 6, 6, 7, 8, 10][n - 1];
  tanda(3, (i, seg) => {
    const s = []; while (s.length < llarg) { const x = ent(0, q - 1); if (x !== s.at(-1)) s.push(x) }
    let pas = 0, vista = 0; const nota = h('p', { class: 'nota info' });
    const bs = dib.map((d, j) => h('button', { disabled: true, onclick: () => {
      if (j == s[pas]) { pas++; nota.className = 'nota info'; nota.textContent = `✓ Bé: ${pas} de ${llarg}`; if (pas == llarg) { bs.forEach(b => b.disabled = true); nota.className = 'nota be'; nota.textContent = '✓ Molt bé, tot en ordre!'; mira.remove(); caixa.append(h('button', { class: 'gran', onclick: () => seg(vista - 1) }, 'Continua')) } }
      else { pas = 0; nota.className = 'nota mal'; nota.textContent = '✗ Aquest no tocava. Comença des del principi, o torna-ho a mirar.' }
    } }, d));
    const mira = h('button', { class: 'gran', onclick: () => {
      vista++; pas = 0; mira.disabled = true; bs.forEach(b => b.disabled = true); nota.className = 'nota info'; nota.textContent = 'Mira bé…';
      const t = n < 4 ? 1300 : n < 8 ? 1000 : 750;
      s.forEach((x, a) => { k.espera(() => bs[x].classList.add('llum'), 700 + a * t); k.espera(() => bs[x].classList.remove('llum'), 700 + a * t + t * .7) });
      k.espera(() => { bs.forEach(b => b.disabled = false); mira.disabled = false; mira.textContent = 'Torna-m\'ho a ensenyar'; nota.textContent = 'Ara tu: toca\'ls en el mateix ordre.' }, 700 + llarg * t);
    } }, 'Ensenya-m\'ho');
    caixa.replaceChildren(h('p', {}, `Ronda ${i} de 3`), nota, h('div', { class: 'ordre', style: `--c:${c}`, 'data-grup': true }, bs), mira);
    nota.textContent = `S'encendran ${llarg} dibuixos, un darrere l'altre. Prem «Ensenya-m'ho» quan estiguis a punt.`;
    k.llegeix(nota.textContent);
  }, p => k.acaba(p ? `Ho has tornat a mirar ${p} ${p == 1 ? 'vegada' : 'vegades'}.` : 'I mirant-ho una sola vegada!'));
}

function compra(caixa, n, k) {
  const q = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12][n - 1], tot = Math.min(24, q * 2 + (n > 5 ? 3 : 1)), l = barreja(L.TOTS).slice(0, tot), bons = l.slice(0, q), em = n < 7;
  const cel = x => [em ? h('span', { class: 'em' }, x.e) : null, x.w];
  const llista = () => {
    caixa.replaceChildren(enunciat(`Recorda aquestes ${q} coses`), h('div', { class: 'opcions' }, bons.map(x => h('div', { style: 'text-align:center;font-weight:700;font-size:1.3rem;border:3px solid var(--vora);border-radius:14px;padding:.4em' }, cel(x)))),
      h('button', { class: 'gran', onclick: pregunta }, 'Ja les tinc'));
    k.llegeix(`Recorda aquestes coses: ${bons.map(x => x.w).join(', ')}. Quan les tinguis, prem «Ja les tinc».`);
  };
  const ordreBotons = barreja(l);
  const pregunta = () => {
    const t = new Set(), nota = h('p', { class: 'nota' }), compta = h('p', {}, `Has triat 0 de ${q}`);
    const bs = ordreBotons.map(x => h('button', { 'aria-pressed': 'false', onclick: e => { t.has(x) ? t.delete(x) : t.add(x); prem(e.currentTarget, t.has(x)); compta.textContent = `Has triat ${t.size} de ${q}` } }, cel(x)));
    const ja = h('button', { class: 'gran', onclick: () => {
      const ok = bons.filter(x => t.has(x)).length, sobren = t.size - ok;
      if (ok == q && !sobren) return k.acaba(`Has recordat les ${q} coses.`);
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
    const eines = h('div', { class: 'fila', 'data-grup': true }, ja, h('button', { onclick: () => { posat.pop(); pinta() } }, 'Treu l\'última'), h('button', { onclick: () => { posat = []; pinta() } }, 'Treu-ho tot'));
    caixa.replaceChildren(h('p', {}, `Compra ${i} de 3`), c.parts ? h('p', { class: 'enunciat' }, c.parts.length > 1 ? `Compres coses de ${c.parts.map(L.euros).join(', ')}.` : `Compres una cosa de ${L.euros(c.preu)}.`) : '', enunciat(q),
      h('div', { class: 'fila', style: 'margin-bottom:1rem', 'data-grup': true }, c.v.map(v => h('button', { class: 'moneda ' + (v >= 500 ? 'bitllet' : v >= 100 ? 'bi' : v < 10 ? 'coure' : ''), 'aria-label': 'Afegeix ' + nom(v), onclick: () => { if (posat.length < 40) posat.push(v); pinta() } }, v < 100 ? v + ' cts' : v / 100 + ' €'))), taula, nota, eines);
    pinta(); k.llegeix((c.parts ? `Compres coses que valen ${c.parts.map(L.euros).join(', i ')}. ` : '') + q);
  }, e => k.acaba(e ? 'Al final t\'ha quadrat tot.' : 'Tot exacte a la primera!'));
}

function sopa(caixa, n, k) {
  const s = L.sopa(n), fetes = new Set(); let ini = null;
  const nota = h('p', { class: 'nota info' }, 'Toca la primera lletra d\'una paraula i després l\'última.'), llista = h('ul', { class: 'fetes' });
  const pinta = () => llista.replaceChildren(...s.paraules.map(w => h('li', { class: fetes.has(w) ? 'ok' : '' }, (fetes.has(w) ? '✓ ' : '') + w)));
  const bs = s.g.map((f, y) => f.map((ch, x) => h('button', { onclick: () => {
    if (!ini) { ini = [x, y]; bs[y][x].classList.add('tria'); nota.className = 'nota info'; nota.textContent = `Comença per ${ch}. Ara toca l'última lletra.`; return }
    const t = L.tros(s.g, ini, [x, y]); bs[ini[1]][ini[0]].classList.remove('tria'); ini = null;
    const w = t && s.paraules.find(w => !fetes.has(w) && [t.t, [...t.t].reverse().join('')].includes(L.net(w)));
    if (!w) { nota.className = 'nota mal'; nota.textContent = 'Aquí no hi ha cap paraula de la llista. Torna a triar la primera lletra.'; return }
    fetes.add(w); t.cel.forEach(([a, b]) => bs[b][a].classList.add('trobada')); nota.className = 'nota be'; nota.textContent = `✓ ${w}!`; pinta();
    if (fetes.size == s.paraules.length) k.acaba(`Has trobat les ${s.paraules.length} paraules.`);
  } }, ch)));
  const pista = h('button', { onclick: () => { const j = s.paraules.findIndex(w => !fetes.has(w)); if (j < 0) return; const [x, y] = s.pos[j]; if (ini) bs[ini[1]][ini[0]].classList.remove('tria'); ini = [x, y]; bs[y][x].classList.add('tria'); nota.className = 'nota info'; nota.textContent = `«${s.paraules[j]}» comença aquí. Toca'n l'última lletra.` } }, 'Una pista');
  pinta(); caixa.replaceChildren(enunciat(s.cat), llista, nota, h('div', { class: 'files sopa', style: `--c:${s.c}` }, bs.map(f => h('div', { 'data-grup': true }, f))), pista);
  k.llegeix(`Busca aquestes paraules: ${s.paraules.join(', ')}. Toca la primera lletra i després l'última.`);
}

function sudoku(caixa, n, k) {
  const { N, bw, bh, g, sol } = L.sudoku(n), t = [...g]; let sel = null;
  const nota = h('p', { class: 'nota info' }, 'Toca una casella buida i després un número.');
  const bs = g.map((v, i) => h('button', { class: [v && 'fix', (i % N + 1) % bw == 0 && i % N < N - 1 && 'vd', (Math.floor(i / N) + 1) % bh == 0 && i < N * (N - 1) && 'vb'].filter(Boolean).join(' '), onclick: () => { if (v) { nota.className = 'nota info'; nota.textContent = 'Aquest número ja hi era. Tria una casella buida.'; return } sel = i; pinta(); nota.className = 'nota info'; nota.textContent = 'Ara tria un número.' } }));
  const pinta = () => bs.forEach((b, i) => { b.textContent = t[i] || ''; if (!g[i]) prem(b, i == sel); b.setAttribute('aria-label', `Fila ${Math.floor(i / N) + 1}, columna ${i % N + 1}: ${t[i] || 'buida'}`) });
  const posa = v => {
    if (sel == null) { nota.className = 'nota mal'; nota.textContent = 'Primer toca una casella buida.'; return }
    t[sel] = v; bs[sel].classList.remove('err'); pinta(); nota.textContent = ''; nota.className = 'nota';
    if (v && n <= 5 && v != sol[sel]) { bs[sel].classList.add('err'); nota.className = 'nota mal'; nota.textContent = `✗ Aquí no hi va el ${v}. Prova'n un altre.` }
    if (t.every((v, i) => v == sol[i])) k.acaba('Has omplert totes les caselles.');
    else if (t.every(Boolean)) comprova();
  };
  const comprova = () => { let m = 0; t.forEach((v, i) => { const x = v && v != sol[i]; bs[i].classList.toggle('err', !!x); if (x) m++ }); nota.className = 'nota ' + (m ? 'mal' : 'be'); nota.textContent = m ? `✗ ${m == 1 ? 'Hi ha un número que no va' : `Hi ha ${m} números que no van`} on és.` : '✓ De moment, tot bé.' };
  const files = []; for (let y = 0; y < N; y++) files.push(h('div', { 'data-grup': true }, bs.slice(y * N, y * N + N)));
  caixa.replaceChildren(nota, h('div', { class: 'files sud', style: `--c:${N};--max:${N == 4 ? 380 : 600}px` }, files),
    h('div', { class: 'xifres', 'data-grup': true }, Array.from({ length: N }, (_, i) => h('button', { onclick: () => posa(i + 1) }, String(i + 1)))),
    h('div', { class: 'fila', 'data-grup': true }, h('button', { onclick: () => posa(0) }, 'Esborra'), h('button', { onclick: comprova }, 'Comprova'),
      h('button', { onclick: () => { if (sel == null || t[sel] == sol[sel]) sel = tria(t.map((v, i) => v == sol[i] ? -1 : i).filter(i => i >= 0)); posa(sol[sel]) } }, 'Una pista')));
  pinta(); k.llegeix(`Omple les caselles amb els números de l'1 al ${N}, sense repetir-ne cap a la mateixa fila, columna o requadre.`);
}

function rellotgeSvg(m, xifres) {
  const p = (a, r) => [100 + r * Math.sin(a * Math.PI / 180), 100 - r * Math.cos(a * Math.PI / 180)].map(x => x.toFixed(1));
  let s = '<circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" stroke-width="5"/>';
  for (let i = 0; i < 60; i++) { const a = p(i * 6, 91), b = p(i * 6, i % 5 ? 87 : 81); s += `<path d="M${a}L${b}" stroke="currentColor" stroke-width="${i % 5 ? 1.2 : 4}"/>` }
  if (xifres) for (let i = 1; i <= 12; i++) { const [x, y] = p(i * 30, 67); s += `<text x="${x}" y="${y}" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="currentColor">${i}</text>` }
  s += `<path d="M100 100L${p(m / 2, 34)}" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M100 100L${p(m % 60 * 6, 54)}" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="currentColor"/>`;
  return `<svg class="rellotge" viewBox="0 0 200 200" aria-label="Rellotge d'agulles" role="img">${s}</svg>`;
}

function ratlla(caixa, n, k) {
  const t = [[], [], [], [], [], [], []]; let fi = false, torn = true, nou = null, linia = null;
  const nota = h('p', { class: 'nota info' }), bs = t.map((_, c) => h('button', { 'aria-label': `Columna ${c + 1}`, onclick: () => tira(c) }));
  const pinta = () => bs.forEach((b, c) => { b.disabled = fi || !torn || t[c].length > 5;
    b.replaceChildren(...[5, 4, 3, 2, 1, 0].map(y => { const v = t[c][y]; return h('i', { class: [v == 1 ? 'j' : v == 2 ? 'm' : '', nou && nou[0] == c && nou[1] == y && 'nou', linia?.some(q => q[0] == c && q[1] == y) && 'guanya'].filter(Boolean).join(' ') }, v == 1 ? '●' : v == 2 ? '✕' : '') })) });
  const mira = q => { linia = L.guanya(t, q); if (!linia && L.lliures(t).length) return false; fi = true; pinta();
    if (linia && q == 1) k.acaba('Has fet quatre en ratlla!'); else k.acaba(linia ? 'Aquesta l\'ha guanyada l\'ordinador. Et tornes a animar?' : 'Heu empatat: el tauler és ple.', !linia ? 'Taules!' : 'Bona partida!'); return true };
  const tira = c => {
    if (fi || !torn || t[c].length > 5) return; t[c].push(1); nou = [c, t[c].length - 1]; if (mira(1)) return;
    torn = false; pinta(); nota.textContent = 'L\'ordinador pensa…';
    k.espera(() => { const m = L.jugadaMaquina(t, n); t[m].push(2); nou = [m, t[m].length - 1]; torn = true; if (mira(2)) return; pinta(); nota.textContent = `L'ordinador ha tirat a la columna ${m + 1}. Et toca.` }, 700);
  };
  nota.textContent = 'Comences tu. Les teves fitxes són les grogues (●). Toca una columna.';
  caixa.replaceChildren(nota, h('div', { class: 'q4', 'data-grup': true }, bs)); pinta(); k.llegeix(nota.textContent);
}

function converses(caixa, n, k) {
  let l = [];
  const p = h('p', { class: 'conversa', 'aria-live': 'polite' }), una = () => { if (!l.length) l = barreja(CONVERSES); p.textContent = l.pop(); k.llegeix(p.textContent) };
  caixa.replaceChildren(p, h('button', { class: 'gran', onclick: una }, 'Una altra pregunta')); una();
}

export const JOCS = [
  { id: 'parelles', grup: 'Memòria', ic: '🃏', nom: 'Parelles', desc: 'Troba les cartes iguals', com: 'Gira les cartes de dues en dues i troba les que fan parella.', munta: parelles },
  { id: 'compra', grup: 'Memòria', ic: '🛒', nom: 'La llista', desc: 'Recorda unes quantes coses', com: 'Mira la llista tanta estona com vulguis i després tria el que hi havia.', munta: compra },
  { id: 'ordre', grup: 'Memòria', ic: '💡', nom: 'Repeteix l\'ordre', desc: 'Mira, recorda i repeteix', com: 'Fixa\'t en quin ordre s\'encenen els dibuixos i toca\'ls igual.', munta: ordre },
  { id: 'lletres', grup: 'Paraules', ic: '🔤', nom: 'Lletres barrejades', desc: 'Forma la paraula amagada', com: 'Toca les lletres en ordre per formar la paraula.', munta: (c, n, k) => tanda(3, (i, seg) => {
    const x = L.lletres(n); ordena(c, k, { cap: [h('p', {}, `Paraula ${i} de 3`), h('p', { class: 'enunciat' }, x.dibuix ? h('span', { style: 'font-size:3rem' }, x.dibuix + ' ') : '', x.cat, x.extres.length ? ` (sobren ${x.extres.length} lletres)` : '')], fitxes: x.fitxes, extres: x.extres, sep: '', llegeix: `Forma una paraula. Pista: ${x.cat}.`, fi: seg }) }, p => ambPistes(k, p)) },
  { id: 'dites', grup: 'Paraules', ic: '💬', nom: 'Dites', desc: 'Acaba la dita de tota la vida', com: n => n <= 5 ? 'Tria com acaba la dita.' : 'Toca les paraules en ordre per refer la dita.', munta: (c, n, k) => n <= 5
    ? preguntes(c, k, 5, () => { const d = L.dita(n); return { cap: [enunciat(d.q + ' …')], llegeix: d.q, ops: text(d.ops), bona: d.bona, explica: `${d.q} ${d.bona}`, estil: '--ample:14rem' } })
    : tanda(3, (i, seg) => { const d = L.dita(n); ordena(c, k, { cap: [h('p', {}, `Dita ${i} de 3`), enunciat('Posa la dita en ordre')], fitxes: d.fitxes, sep: ' ', llegeix: 'Toca les paraules en ordre per refer la dita.', fi: seg }) }, p => ambPistes(k, p)) },
  { id: 'intrus', grup: 'Paraules', ic: '🔍', nom: 'L\'intrús', desc: 'Quin no hi pinta res?', com: 'Totes les coses són del mateix grup menys una. Quina?', munta: (c, n, k) => preguntes(c, k, 5, () => {
    const x = L.intrus(n); return { cap: [enunciat('Quin no és com els altres?')], llegeix: `Quin no és com els altres? ${x.ops.map(o => o.w).join(', ')}`, ops: x.ops.map(o => ({ nodes: [x.dibuix ? h('span', { class: 'em' }, o.e) : '', o.w], val: o.w })), bona: x.bona, explica: `Els altres són del grup «${x.cat}».` } }) },
  { id: 'sopa', grup: 'Paraules', ic: '🥣', nom: 'Sopa de lletres', desc: 'Busca les paraules amagades', com: 'Toca la primera lletra i l\'última de cada paraula. No cal arrossegar.', munta: sopa },
  { id: 'calcul', grup: 'Números', ic: '➕', nom: 'Càlcul', desc: 'Sumes, restes i més', com: 'Fes el compte i tria el resultat.', munta: (c, n, k) => preguntes(c, k, 5, () => { const x = L.calcul(n); return { cap: [enunciat(x.q + ' = ?', 'numero')], llegeix: 'Quant fa ' + x.q.replace('−', 'menys').replace('×', 'per').replace(':', 'dividit per') + '?', ops: text(x.ops), bona: x.bona, estil: '--ample:6rem' } }) },
  { id: 'monedes', grup: 'Números', ic: '💶', nom: 'Monedes', desc: 'Paga just o torna el canvi', com: 'Toca les monedes i els bitllets fins a tenir la quantitat justa.', munta: monedes },
  { id: 'series', grup: 'Números', ic: '🔢', nom: 'Quin ve després?', desc: 'Descobreix com continua', com: 'Els números segueixen una regla. Quin és el següent?', munta: (c, n, k) => preguntes(c, k, 5, () => { const x = L.serie(n); return { cap: [enunciat(x.s.join(' · ') + ' · ?', 'numero')], llegeix: `Quin número ve després? ${x.s.join(', ')}`, ops: text(x.ops), bona: x.bona, estil: '--ample:6rem' } }) },
  { id: 'rellotge', grup: 'Números', ic: '🕓', nom: 'El rellotge', desc: 'Llegeix les agulles', com: 'Mira el rellotge i tria l\'hora.', munta: (c, n, k) => preguntes(c, k, 5, () => { const x = L.rellotge(n); return { cap: [h('div', { html: rellotgeSvg(x.m, x.xifres) }), enunciat(x.q)], llegeix: x.q, ops: text(x.ops), bona: x.bona, estil: n == 5 || n == 6 ? '--ample:13rem' : '--ample:7rem' } }) },
  { id: 'diferent', grup: 'Atenció i lògica', ic: '👀', nom: 'El diferent', desc: 'Un no és igual que els altres', com: 'Tots són iguals menys un. Toca\'l.', munta: (c, n, k) => preguntes(c, k, 5, () => {
    const x = L.diferent(n), col = x.k <= 4 ? 2 : x.k <= 9 ? 3 : x.k <= 16 ? 4 : 5; const d = v => x.angle ? h('span', { style: 'display:contents', html: `<svg viewBox="-50 -50 100 100"><path transform="rotate(${v})" d="M0 -46L26 -8H10V46H-10V-8H-26Z" fill="currentColor"/></svg>` }) : v;
    return { cap: [enunciat('Quin és diferent?')], llegeix: 'Quin és diferent?', ops: Array.from({ length: x.k }, (_, i) => ({ nodes: [d(i == x.i ? x.b : x.a)], nom: `Dibuix ${i + 1}`, val: i })), bona: x.i, classe: 'graella dif', estil: `--c:${col};max-width:${col * 120}px` } }) },
  { id: 'sudoku', grup: 'Atenció i lògica', ic: '🧩', nom: 'Sudoku', desc: 'De quatre caselles a nou', com: 'Omple les caselles sense repetir cap número a la mateixa fila, columna o requadre.', munta: sudoku },
  { id: 'ratlla', grup: 'Atenció i lògica', ic: '🔴', nom: 'Quatre en ratlla', desc: 'Contra l\'ordinador', com: 'Posa quatre fitxes teves seguides: de costat, amunt o en diagonal.', munta: ratlla },
  { id: 'converses', grup: 'Per parlar', ic: '☕', nom: 'Fem-la petar', desc: 'Preguntes per recordar i explicar', com: 'No hi ha respostes bones ni dolentes. Serveix per parlar amb algú o en grup.', munta: converses, senseNivell: true },
];
