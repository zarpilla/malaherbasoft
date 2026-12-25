// Lògica pura (sense pantalla): es pot provar amb Node (eines/cap-clar/prova.mjs).
import { DIBUIXOS, PARAULES, NOM, PROPERES, DITES as DITES0, CULTURA, CAPITALS } from './dades.js?v=18';
import { MES_DITES, MES_CULTURA, PARELLES } from './cultura.js?v=18';
export const DITES = [...DITES0, ...MES_DITES];
// Els generadors van de l'1 al 15; la persona veu 10 nivells, i del 7 en amunt són els difícils de debò
export const DIF = [1, 2, 4, 5, 7, 9, 11, 12, 14, 15], MAX = DIF.length;
export const deQuinze = v => { const i = DIF.findIndex(d => d >= v); return i < 0 ? MAX : i + 1 }; // d'una dificultat 1–15 al nivell que s'hi assembla més
export const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const tria = l => l[ent(0, l.length - 1)];
export const barreja = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = ent(0, i);[l[i], l[j]] = [l[j], l[i]] } return l };
export const TOTS = Object.entries(DIBUIXOS).flatMap(([cat, l]) => l.map(x => ({ ...x, cat })));
export const vora = (r, n, min = 0) => { // opcions numèriques a prop de la bona
  const s = new Set([r]); const d = Math.max(3, Math.round(Math.abs(r) * .12));
  for (let i = 0; s.size < n; i++) { const x = r + (Math.random() < .35 && Math.abs(r) > 25 ? tria([-10, 10]) : ent(-d - i, d + i)); if (x >= min) s.add(x) }
  return [...s].sort((a, b) => a - b);
};

export function calcul(n) {
  let a, b, c, r, q;
  const mes = () => { r = a + b; q = `${a} + ${b}` }, menys = () => { if (b > a) [a, b] = [b, a]; r = a - b; q = `${a} − ${b}` };
  if (n == 1) { a = ent(1, 5); b = ent(1, 5); mes() }
  else if (n == 2) { a = ent(3, 10); b = ent(2, 10); mes() }
  else if (n == 3) { a = ent(6, 20); b = ent(1, 9); tria([mes, menys])() }
  else if (n == 4) { a = ent(15, 80); b = ent(3, 15); tria([mes, menys])() }
  else if (n == 5) { a = ent(21, 99); b = ent(12, 89); tria([mes, menys])() }
  else if (n == 6) { a = ent(2, 10); b = ent(3, 10); r = a * b; q = `${a} × ${b}` }
  else if (n == 7) { a = ent(12, 45); b = ent(3, 9); if (Math.random() < .5) { r = a * b; q = `${a} × ${b}` } else { r = a; q = `${a * b} : ${b}` } }
  else if (n == 8) { a = ent(6, 15); b = ent(4, 9); c = ent(11, 60); r = a * b + c; q = `${a} × ${b} + ${c}` }
  else if (n == 9) { a = ent(120, 890); b = ent(110, 780); c = ent(12, 99); if (b > a) [a, b] = [b, a]; r = a - b + c; q = `${a} − ${b} + ${c}` }
  else if (n == 11) { a = ent(6, 15); b = ent(4, 9); c = ent(6, 14); const d = ent(3, 9); r = a * b + c * d; q = `${a} × ${b} + ${c} × ${d}` }
  else if (n == 12) { a = ent(8, 40); b = ent(7, 39); c = ent(4, 12); const d = ent(15, 58); r = (a + b) * c - d; q = `(${a} + ${b}) × ${c} − ${d}` }
  else if (n == 13) { a = ent(112, 489); b = ent(13, 48); r = a * b; q = `${a} × ${b}` }
  else if (n == 14) { a = tria([12, 15, 18, 35, 45, 65, 85]); b = a % 5 ? ent(3, 16) * 50 : ent(6, 40) * 20; c = ent(17, 160); r = a * b / 100 + c; q = `El ${a} % de ${b}, més ${c}` }
  else if (n == 15) { a = ent(41, 98); b = ent(23, 79); c = ent(12, 29); const d = ent(11, 29); r = a * b - c * d; q = `${a} × ${b} − ${c} × ${d}` }
  else if (Math.random() < .5) { a = ent(13, 49); b = ent(12, 39); r = a * b; q = `${a} × ${b}` }
  else { a = tria([5, 15, 25, 35, 45, 75]); b = ent(3, 24) * 20; r = a * b / 100; q = `El ${a} % de ${b}` }
  return { q, bona: r, ops: vora(r, n < 3 ? 3 : n < 8 ? 4 : 6) };
}
export function serie(n) {
  let s = [], d, x;
  const L = n < 4 ? 4 : 5;
  const ari = (a, d) => Array.from({ length: L + 1 }, (_, i) => a + d * i);
  if (n == 1) s = ari(ent(1, 5), 1);
  else if (n == 2) s = ari(tria([2, 5, 10]) * ent(1, 3), 0).map((v, i) => v), d = tria([2, 5, 10]), s = ari(d * ent(1, 3), d);
  else if (n == 3) s = ari(ent(1, 12), ent(3, 4));
  else if (n == 4) { d = ent(2, 6); s = ari(d * 6 + ent(3, 20), -d) }
  else if (n == 5) s = ari(ent(5, 40), ent(6, 13));
  else if (n == 6) { x = ent(1, 5); const m = tria([2, 3]); for (let i = 0; i <= L - (m > 2 ? 1 : 0); i++) s.push(x * m ** i) }
  else if (n == 7) { x = ent(1, 12); d = ent(1, 4); s = [x]; for (let i = 0; i < L; i++) s.push(x += d + i) }
  else if (n == 8) { x = ent(8, 25); const a = ent(5, 11), b = ent(2, a - 2); s = [x]; for (let i = 0; i <= L; i++) s.push(x += i % 2 ? -b : a) }
  else if (n == 9) { const a = ent(1, 6), b = a + ent(1, 6); s = [a, b]; while (s.length < 7) s.push(s.at(-1) + s.at(-2)) }
  else if (n == 11) { x = ent(90, 150); d = ent(9, 14); s = [x]; for (let i = 0; i < 6; i++) s.push(x -= d - i) }
  else if (n == 12) { x = ent(1, 6); const a = ent(1, 7); s = [x]; for (let i = 0; i < 5; i++) s.push(x = x * 2 + a) }
  else if (n == 13) { const a = ent(1, 5), b = ent(-1, 12); for (let i = 0; i < 6; i++) s.push((a + i) ** 2 + b) }
  else if (n == 14) { if (Math.random() < .5) { const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61], a = ent(0, 11); s = P.slice(a, a + 6) } else { const a = ent(1, 4), b = ent(0, 9); for (let i = 0; i < 5; i++) s.push((a + i) ** 3 + b) } }
  else if (n == 15) { if (Math.random() < .5) { s = [ent(1, 4), ent(1, 5), ent(2, 7)]; while (s.length < 7) s.push(s.at(-1) + s.at(-2) + s.at(-3)) } else { x = ent(4, 9); const a = ent(2, x - 1); s = [x]; for (let i = 0; i < 7; i++) s.push(x = i % 2 ? x - a : x * 2) } }
  else { const a = ent(2, 20), b = ent(40, 70), p = ent(3, 8), q = ent(2, 7); for (let i = 0; i < 4; i++) s.push(a + p * i, b - q * i); s = s.slice(0, 7 + ent(0, 1)) }
  const bona = s.pop();
  return { s, bona, ops: vora(bona, n < 3 ? 3 : n < 8 ? 4 : 6) };
}
const BARREGES = ['rius', 'ciutats', 'capitals', 'paisos', 'pintors', 'escriptors', 'arbres', 'flors', 'eines', 'mobles', 'oficis', 'peixos', 'insectes', 'verdura'];
export function intrus(n) {
  if (n > 10) { // uns quants grups barrejats i un de sol
    const m = [[3, 3], [4, 4], [3, 3, 3], [4, 4, 4], [4, 4, 4, 3]][n - 11], cs = barreja(BARREGES).slice(0, m.length + 1), sol = cs.pop(), o = tria(PARAULES[sol]);
    return { ops: barreja([...cs.flatMap((c, i) => barreja(PARAULES[c]).slice(0, m[i])), o]).map(w => ({ w })), bona: o, cat: NOM[sol], sol: true };
  }
  const k = [3, 4, 4, 5, 6, 5, 6, 5, 6, 7][n - 1];
  let a, b;
  if (n <= 5) { const c = ['fruita', 'mamifers', 'transports', 'musica', 'casa', 'roba', 'ocells', 'menjar'].filter(x => DIBUIXOS[x].length >= k - 1);
    do { a = tria(c); b = tria(Object.keys(DIBUIXOS)) } while (a == b || [['fruita', 'menjar'], ['mamifers', 'ocells'], ['roba', 'casa'], ['musica', 'casa']].some(p => p.includes(a) && p.includes(b)));
    const o = tria(DIBUIXOS[b]);
    return { ops: barreja([...barreja(DIBUIXOS[a]).slice(0, k - 1), o]), bona: o.w, cat: NOM[a], dibuix: n <= 3 } }
  if (n <= 7) { const c = ['oficis', 'flors', 'eines', 'mobles', 'peixos', 'insectes', 'capitals', 'verdura']; a = tria(c); do b = tria(c); while (a == b) }
  else [a, b] = barreja(tria(PROPERES));
  const o = tria(PARAULES[b]);
  return { ops: barreja([...barreja(PARAULES[a]).slice(0, k - 1), o]).map(w => ({ w })), bona: o, cat: NOM[a] };
}
const HORES = ['', 'una', 'dues', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu', 'onze', 'dotze'];
const mod = m => ((m % 720) + 720) % 720;
export const digital = m => { m = mod(m); return `${Math.floor(m / 60) || 12}:${String(m % 60).padStart(2, '0')}` };
export function enParaules(m) {
  m = mod(m); const h = Math.floor(m / 60) || 12, x = m % 60, seg = h % 12 + 1, qu = Math.floor(x / 15), r = x % 15;
  const mes = r ? ` i ${{ 5: 'cinc', 10: 'deu' }[r]}` : '';
  if (!qu) return (h == 1 ? 'la una' : `les ${HORES[h]}`) + mes;
  return `${['', 'un quart', 'dos quarts', 'tres quarts'][qu]}${mes} ${seg == 1 || seg == 11 ? 'd\'' : 'de '}${HORES[seg]}`;
}
export function rellotge(n) {
  const mirall = n > 10; if (mirall) { const x = rellotge([4, 9, 8, 10, 10][n - 11]); return { ...x, mirall, xifres: n == 11 || n == 13 } }
  const h = ent(0, 11) * 60, cinc = ent(0, 11) * 5;
  const m = h + (n == 1 ? 0 : n == 2 ? tria([0, 30]) : n == 3 || n == 5 ? tria([15, 30, 45]) : n == 9 || n == 10 ? ent(0, 59) : n == 7 ? tria([0, 15, 30, 45]) : cinc);
  const f = n == 5 || n == 6 ? enParaules : digital;
  let d = 0, q = 'Quina hora és?';
  if (n == 7) { d = tria([30, 60, 90]); q = `Quina hora serà d'aquí a ${{ 30: 'mitja hora', 60: 'una hora', 90: 'una hora i mitja' }[d]}?` }
  if (n == 8) { d = ent(4, 21) * 5; q = `Quina hora serà d'aquí a ${d} minuts?` }
  if (n == 10) { d = -ent(17, 95); q = `Quina hora era fa ${-d} minuts?` }
  const r = mod(m + d), s = new Set([r]), salts = n == 1 ? [60, -60, 120, 180, -120] : n == 2 ? [30, -30, 60, -60] : n == 3 || n == 5 || n == 7 ? [15, -15, 30, 60, -60, -30] : n < 9 ? [5, -5, 10, 60, -60, 15, -15] : [1, -1, 5, -5, 10, -10, 60, -60];
  while (s.size < (n < 3 ? 3 : n < 8 ? 4 : 6)) s.add(mod(r + tria(salts)));
  return { m, q, bona: f(r), ops: barreja([...s]).map(f), xifres: n < 10 };
}
export function dita(n) { // nivells 1-5: triar el final; 6-10: ordenar les paraules
  const c = DITES.map(d => ({ d, k: d.join(' ').split(' ').length }));
  if (n <= 5) { const d = tria(DITES), k = n + 1; return { q: d[0], bona: d[1], ops: barreja([d[1], ...barreja(DITES.filter(x => x != d)).slice(0, k - 1).map(x => x[1])]) } }
  const [a, b] = { 6: [4, 5], 7: [5, 6], 8: [6, 7], 9: [7, 9], 10: [9, 99], 11: [5, 7], 12: [6, 8], 13: [7, 9], 14: [7, 99], 15: [9, 99] }[n];
  const d = tria(c.filter(x => x.k >= a && x.k <= b)).d;
  const sobren = n > 10 ? barreja(DITES.filter(x => x != d).flatMap(x => x.join(' ').split(' '))).slice(0, [2, 4, 5, 7, 9][n - 11]) : [];
  return { fitxes: d.join(' ').split(' '), extres: sobren };
}
export function lletres(n) {
  const [a, b] = [[2, 3], [3, 4], [4, 5], [5, 6], [5, 6], [6, 7], [7, 8], [8, 9], [6, 8], [9, 12], [6, 8], [7, 9], [8, 12], [6, 8], [8, 12]][n - 1];
  let l = n <= 5 ? TOTS.map(x => ({ ...x, cat: NOM[x.cat] })) : Object.entries(PARAULES).flatMap(([c, ws]) => ws.map(w => ({ w, cat: NOM[c], e: null })));
  l = l.filter(x => x.w.length >= a && x.w.length <= b);
  const x = tria(l), f = [...x.w.toUpperCase()];
  return { ...x, dibuix: n <= 4 ? x.e : null, fitxes: f, extres: n >= 9 ? barreja([...'AEIORSTLNC']).slice(0, [2, 3, 4, 5, 6, 3, 4][n - 9]) : [], cec: n >= 14 };
}
export const net = w => w.toUpperCase().replace(/Ç/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'Ç');
export function sopa(n) {
  const c = [5, 6, 6, 7, 7, 8, 8, 9, 10, 10, 10, 11, 11, 12, 12][n - 1], k = [2, 3, 3, 4, 5, 5, 6, 7, 7, 8, 9, 10, 9, 10, 12][n - 1];
  const dirs = [[1, 0]]; if (n > 2) dirs.push([0, 1]); if (n > 4) dirs.push([1, 1]); if (n > 6) dirs.push([1, -1]); if (n > 7) dirs.push([-1, 0], [0, -1]);
  const cats = n > 10 ? barreja(BARREGES).slice(0, 3) : [tria(Object.keys(PARAULES).filter(x => PARAULES[x].filter(w => w.length >= 3 && w.length <= c).length >= k))], totes = cats.flatMap(x => PARAULES[x]);
  for (; ;) {
    const g = Array.from({ length: c }, () => Array(c).fill('')), ws = [], pos = [];
    for (const w of barreja(totes)) {
      const t = net(w); if (t.length < 3 || t.length > c || ws.length == k || ws.some(o => net(o).includes(t) || t.includes(net(o)))) continue;
      for (let i = 0; i < 150; i++) {
        const [dx, dy] = tria(dirs), x = ent(0, c - 1), y = ent(0, c - 1), L = t.length - 1;
        if (x + dx * L < 0 || x + dx * L >= c || y + dy * L < 0 || y + dy * L >= c) continue;
        if ([...t].every((ch, j) => ['', ch].includes(g[y + dy * j][x + dx * j]))) { [...t].forEach((ch, j) => g[y + dy * j][x + dx * j] = ch); ws.push(w); pos.push([x, y]); break }
      }
    }
    if (ws.length < k) continue;
    return { cat: cats.map(x => NOM[x]).join(' · '), amagades: n > 12, c, g: g.map(r => r.map(x => x || tria([...'AAEEIOURSTLNCMPDBG']))), paraules: ws, pos };
  }
}
export const tros = (g, a, b) => { // lletres entre dues caselles en línia recta
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.max(Math.abs(dx), Math.abs(dy));
  if (!L || dx && dy && Math.abs(dx) != Math.abs(dy)) return null;
  const cel = Array.from({ length: L + 1 }, (_, i) => [a[0] + Math.sign(dx) * i, a[1] + Math.sign(dy) * i]);
  return { cel, t: cel.map(([x, y]) => g[y][x]).join('') };
};
// --- Sudoku
export function resolSudoku(g, N, bw, bh, lim = 2) {
  g = [...g]; let sols = 0;
  const F = Array(N).fill(0), C = Array(N).fill(0), B = Array(N).fill(0), box = i => Math.floor(Math.floor(i / N) / bh) * (N / bw) + Math.floor(i % N / bw);
  g.forEach((v, i) => { if (v) { const b = 1 << v; F[Math.floor(i / N)] |= b; C[i % N] |= b; B[box(i)] |= b } });
  (function go() {
    let m = null, mk = 99, ml;
    for (let i = 0; i < g.length; i++) if (!g[i]) { const u = F[Math.floor(i / N)] | C[i % N] | B[box(i)], l = []; for (let v = 1; v <= N; v++) if (!(u & 1 << v)) l.push(v); if (l.length < mk) { mk = l.length; m = i; ml = l; if (!mk) return } }
    if (m == null) { sols++; return }
    for (const v of ml) { const b = 1 << v, y = Math.floor(m / N), x = m % N, k = box(m); g[m] = v; F[y] |= b; C[x] |= b; B[k] |= b; go(); g[m] = 0; F[y] ^= b; C[x] ^= b; B[k] ^= b; if (sols >= lim) return }
  })();
  return sols;
}
export function sudoku(n) {
  const N = n <= 3 ? 4 : n <= 5 ? 6 : 9, bw = N == 4 ? 2 : 3, bh = N == 9 ? 3 : 2, buits = [4, 6, 9, 12, 18, 28, 36, 43, 49, 54, 50, 52, 53, 54, 55][n - 1];
  for (; ;) { const s = unSudoku(N, bw, bh, buits); if (n < 11 || s.q == buits && !nomesSimples(s.g, N, bw, bh)) return s }
}
// Es pot resoldre només amb caselles o números «únics»? Els nivells d'expert demanen que no.
function nomesSimples(g, N, bw, bh) {
  g = [...g]; const box = i => Math.floor(Math.floor(i / N) / bh) * (N / bw) + Math.floor(i % N / bw), U = [i => Math.floor(i / N), i => i % N, box];
  for (let canvi = true; canvi;) {
    canvi = false; const pot = g.map((v, i) => v ? 0 : g.reduce((m, w, j) => w && U.some(u => u(i) == u(j)) ? m & ~(1 << w) : m, (2 << N) - 2));
    for (let i = 0; i < g.length && !canvi; i++) for (let v = 1; v <= N; v++) if (pot[i] & 1 << v && (pot[i] == 1 << v || U.some(u => !pot.some((m, j) => j != i && u(j) == u(i) && m & 1 << v)))) { g[i] = v; canvi = true; break }
  }
  return g.every(Boolean);
}
function unSudoku(N, bw, bh, buits) {
  const grups = (k, m) => barreja([...Array(m).keys()]).flatMap(b => barreja([...Array(k).keys()]).map(i => b * k + i));
  const rs = grups(bh, N / bh), cs = grups(bw, N / bw), ds = barreja([...Array(N).keys()]);
  const sol = rs.flatMap(r => cs.map(c => ds[(bw * (r % bh) + Math.floor(r / bh) + c) % N] + 1));
  const g = [...sol]; let q = 0;
  for (const i of barreja(sol.map((_, i) => i))) { if (q == buits) break; const v = g[i]; g[i] = 0; if (resolSudoku(g, N, bw, bh) > 1) g[i] = v; else q++ }
  return { N, bw, bh, g, sol, q };
}
// --- Quatre en ratlla: t[columna] = pila de 1 (persona) o 2 (màquina)
const LINIES = [];
for (let x = 0; x < 7; x++) for (let y = 0; y < 6; y++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const l = [0, 1, 2, 3].map(i => [x + dx * i, y + dy * i]); if (l.every(([a, b]) => a < 7 && b >= 0 && b < 6)) LINIES.push(l) }
export const guanya = (t, q) => LINIES.find(l => l.every(([x, y]) => t[x][y] == q));
export const lliures = t => [3, 2, 4, 1, 5, 0, 6].filter(c => t[c].length < 6);
const valor = t => { let s = 0; for (const l of LINIES) { let a = 0, b = 0; for (const [x, y] of l) { const v = t[x][y]; if (v == 1) a++; else if (v == 2) b++ } if (a && b) continue; s += [0, 1, 6, 30, 1e5][b] - [0, 1, 6, 30, 1e5][a] } return s };
let fins = 0; // hora límit (0: cap); si s'acaba el temps, torna null
function busca(t, prof, al, be, q) {
  if (fins && prof > 2 && Date.now() > fins) return null;
  const v = valor(t); if (Math.abs(v) > 5e4) return v + Math.sign(v) * prof; const l = lliures(t); if (!prof || !l.length) return v;
  let m = q == 2 ? -1e9 : 1e9;
  for (const c of l) { t[c].push(q); const r = busca(t, prof - 1, al, be, 3 - q); t[c].pop(); if (r === null) return null; if (q == 2) { m = Math.max(m, r); al = Math.max(al, r) } else { m = Math.min(m, r); be = Math.min(be, r) } if (al >= be) break }
  return m;
}
export function jugadaMaquina(t, n) {
  const l = lliures(t);
  if (n > 10) { // aprofundeix fins on li dona temps
    let ord = l; const topall = Date.now() + [150, 300, 600, 900, 1300][n - 11];
    for (let prof = 5; prof <= [6, 7, 9, 12, 16][n - 11]; prof++) {
      const v = new Map(); let al = -1e9;
      for (const c of ord) { t[c].push(2); fins = topall; let x; try { x = busca(t, prof - 1, al, 1e9, 1) } finally { t[c].pop() } if (x === null) return ord[0]; v.set(c, x); al = Math.max(al, x) }
      ord = [...ord].sort((a, b) => v.get(b) - v.get(a)); if (v.get(ord[0]) > 5e4) break;
    }
    fins = 0; return ord[0];
  }
  if (Math.random() < [.9, .65, .45, .3, .2, .1, .05, 0, 0, 0][n - 1]) return tria(l);
  fins = 0; const prof = [1, 1, 1, 2, 2, 3, 3, 4, 5, 6][n - 1]; let m = -1e9, r = [];
  for (const c of l) { t[c].push(2); const v = busca(t, prof - 1, -1e9, 1e9, 1); t[c].pop(); if (v > m) { m = v; r = [c] } else if (v == m) r.push(c) }
  return n < 6 ? tria(r) : r[0];
}
// --- Pagar (imports en cèntims)
export function compte(n) {
  if (n > 10) {
    const v = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000], pr = () => ent(45, 890); let text, preu;
    if (n == 11) { const a = ent(2, 5), p = pr(); preu = a * p; text = `Compres ${a} coses de ${euros(p)} cadascuna.` }
    else if (n == 12) { const a = ent(2, 6), p = pr(), b = ent(2, 4), o = pr(); preu = a * p + b * o; text = `Compres ${a} coses de ${euros(p)} i ${b} de ${euros(o)}.` }
    else { const x = tria([10, 20, 25, 30]), k = n - 11, ps = Array.from({ length: k }, () => ent(6, 45) * 20); preu = ps.reduce((a, b) => a + b); // múltiple de 20: el descompte surt exacte
      text = `Compres coses de ${ps.map(euros).join(', ')} i et fan un ${x} % de descompte del total.`; preu -= preu * x / 100 }
    const paga = [1000, 2000, 5000, 10000].find(x => x > preu); return { v, preu, paga, text, deu: paga - preu, total: false };
  }
  const v = [[100], [100, 200], [50, 100, 200], [10, 20, 50, 100, 200], [5, 10, 20, 50, 100, 200], [5, 10, 20, 50, 100, 200, 500, 1000], [10, 20, 50, 100, 200, 500], [5, 10, 20, 50, 100, 200, 500, 1000], [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000], [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000]][n - 1];
  const pas = v[0]; let preu, paga = 0, parts = null;
  if (n <= 6) preu = [ent(2, 5) * 100, ent(3, 9) * 100, ent(3, 13) * 50, ent(12, 59) * 10, ent(25, 139) * 5, ent(205, 595) * 5][n - 1];
  else {
    parts = Array.from({ length: n - 6 }, () => ent(110, n == 7 ? 890 : 990)).map(x => Math.round(x / pas) * pas);
    preu = parts.reduce((a, b) => a + b); paga = [1000, 2000, 5000].find(x => x > preu);
  }
  return { v, preu, paga, parts, deu: paga ? paga - preu : preu, total: n <= 7 };
}
export const euros = c => (c / 100).toLocaleString('ca-ES', { minimumFractionDigits: c % 100 ? 2 : 0 }) + ' €';
export function diferent(n) {
  const k = [4, 6, 9, 9, 12, 16, 16, 20, 25, 30, 30, 36, 36, 42, 42][n - 1], i = ent(0, k - 1);
  let a, b;
  if (n <= 3) { const [x, y] = barreja(TOTS); a = x.e; b = y.e }
  else if (n <= 6) [a, b] = barreja(tria(n == 4 ? ['AO', 'XT', '27', 'MS', '38', 'LU'] : ['EF', 'OQ', 'PR', '17', 'CG', 'VY', 'MN', '38']));
  else { a = ent(0, 23) * 15; b = a + tria([-1, 1]) * [60, 40, 28, 20, 17, 15, 13, 11, 9][n - 7] }
  return { k, i, a, b, angle: n > 6 };
}

export function cultura(n) {
  const T = Math.ceil(n / 5) - 1, k = [2, 3, 3, 4, 4, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4][n - 1], cs = CAPITALS[T];
  const de = (q, [p, b], l) => ({ q, bona: b, ops: barreja([b, ...barreja([...new Set(l.map(x => x[1]))].filter(x => x != b)).slice(0, k - 1)]) });
  const soltes = [...CULTURA[T], ...MES_CULTURA[T]], grups = PARELLES.filter(g => g[2].includes(T)), r = Math.random();
  if (r < .1) { const x = tria(cs); return de(`Quina és la capital d'aquest país: ${x[0]}?`, x, cs) }
  if (r < .5) { const [q, l] = tria(grups), x = tria(l); return de(q(x[0]), x, l) }
  const x = tria(soltes); return { q: x.p, bona: x.b, ops: barreja([x.b, ...barreja(x.m).slice(0, k - 1)]) };
}
const dec = x => String(x).replace('.', ',');
export function endreca(n) {
  const k = [3, 4, 5, 6, 8, 9, 12, 9, 10, 12, 8, 12, 10, 12, 16][n - 1], m = new Map();
  const un = () => { const a = ent(2, 12), b = ent(2, 12);
    if (n <= 7) return [ent(1, [9, 15, 20, 50, 99, 300, 999][n - 1])].map(v => [v, String(v)])[0];
    if (n == 9) { const v = ent(-40, 40); return [v, v < 0 ? '−' + -v : String(v)] }
    if (n == 10) { const v = ent(100, 399) / 100; return [v, dec(Math.random() < .5 ? v : Math.round(v * 10) / 10)] }
    if (n == 11) { const d = ent(2, 9), x = ent(1, d - 1); return [x / d, `${x}/${d}`] }
    if (n == 13) return [a * b, `${a} × ${b}`];
    if (n == 14) { const v = ent(3, 97); const d = tria([2, 3, 4, 5, 8]), x = ent(1, d - 1); return tria([[v / 100, dec(v / 100)], [v / 100, v + ' %'], [x / d, `${x}/${d}`]]) }
    return tria([[a * b, `${a} × ${b}`], [a * b + 7, `${a * b - 12} + 19`], [a * 7 - b, `${a * 7} − ${b}`], [a + b, `${(a + b) * 6} : 6`]]) };
  if (n == 8 || n == 12) { const l = n == 8 ? Object.values(PARAULES).flat() : (() => { const T = [...new Set(Object.values(PARAULES).flat())], i = tria([...'cmpt']); return T.filter(w => net(w)[0].toLowerCase() == i) })(); for (const w of barreja(l)) if (m.size < Math.min(k, l.length)) m.set(net(w), w); return { paraules: true, l: [...m].sort((a, b) => a[0] < b[0] ? -1 : 1).map(x => x[1]) } }
  while (m.size < k) { let [v, t] = un(); if (n == 10) v = +t.replace(',', '.'); v = Math.round(v * 1e6) / 1e6; if (!m.has(v) && ![...m.values()].includes(t)) m.set(v, t) }
  return { l: [...m].sort((a, b) => a[0] - b[0]).map(x => x[1]) };
}
export const SIMBOLS = ['🍎', '🍋', '🍇', '🌲', '⭐', '🌙', '🔑', '🐱'];
export function codi(n) { const [k, s, rep] = [[2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 6], [4, 6, 1], [4, 7, 1], [4, 8, 1], [5, 7], [5, 8], [5, 8, 1], [6, 8], [6, 8, 1], [7, 8, 1]][n - 1]; return { k, s, rep: !!rep, sol: rep ? Array.from({ length: k }, () => ent(0, s - 1)) : barreja([...Array(s).keys()]).slice(0, k) } }
export function encerts(sol, p) { const r = p.map((x, i) => x == sol[i] ? 2 : 0), q = sol.filter((x, i) => p[i] != x); p.forEach((x, i) => { if (!r[i] && q.includes(x)) { r[i] = 1; q.splice(q.indexOf(x), 1) } }); return r }
export function torres(n) { // on[d] = pal del disc d (0: el més petit); s'han de dur tots al pal 2
  const k = [2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 7, 8, 8][n - 1]; let on = Array(k).fill(0);
  if (n % 2) do on = on.map(() => ent(0, 2)); while (minim(on) < k); return on;
}
export function minim(on, fi = 2) { let t = 0; for (let d = on.length - 1; d >= 0; d--) if (on[d] != fi) { t += 2 ** d; fi = 3 - on[d] - fi } return t }
export function lliscant(n) {
  const [c, f, m] = [[3, 2, 3], [3, 2, 20], [3, 3, 4], [3, 3, 9], [3, 3, 18], [3, 3, 90], [4, 3, 120], [4, 4, 24], [4, 4, 50], [4, 4, 300], [5, 4, 400], [5, 5, 500], [6, 5, 700], [6, 6, 900], [7, 6, 1200]][n - 1];
  const t = Array.from({ length: c * f }, (_, i) => (i + 1) % (c * f)); let b = c * f - 1, abans = -1;
  for (let i = 0; i < m || t.every((v, i) => v == (i + 1) % (c * f)); i++) { const x = tria(veins(b, c, f).filter(x => x != abans)); t[b] = t[x]; t[x] = 0; abans = b; b = x }
  return { c, f, t };
}
export const veins = (i, c, f) => [i % c && i - 1, i % c < c - 1 && i + 1, i >= c && i - c, i < c * (f - 1) && i + c].filter((x, j) => x !== false && (x !== 0 || j == 0 && i == 1 || j == 2 && i == c));
export function llums(n) { const [c, k] = [[3, 1], [3, 2], [3, 3], [3, 4], [4, 3], [4, 5], [5, 4], [5, 6], [5, 9], [5, 12], [6, 8], [6, 13], [6, 18], [7, 16], [7, 24]][n - 1];
  for (; ;) { const cal = new Set(barreja([...Array(c * c).keys()]).slice(0, k)), t = Array(c * c).fill(false); cal.forEach(i => premLlum(t, c, i)); if (t.some(Boolean)) return { c, t, cal } } }
export const premLlum = (t, c, i) => [i, ...veins(i, c, c)].forEach(j => t[j] = !t[j]);
// --- Quadres (nonograma): només dibuixos que surten raonant línia per línia, i per tant amb una sola solució
export const pistes = l => { const r = []; let k = 0; for (const x of [...l, 0]) if (x) k++; else if (k) { r.push(k); k = 0 } return r.length ? r : [0] };
const MASC = {}; const mascares = (N, p) => { const M = MASC[N] ??= (() => { const m = new Map(); for (let b = 0; b < 1 << N; b++) { const k = pistes(Array.from({ length: N }, (_, i) => b >> i & 1)).join(); m.has(k) ? m.get(k).push(b) : m.set(k, [b]) } return m })(); return M.get(p.join()) };
export function raona(N, F, C) { const g = Array(N * N).fill(-1); let voltes = 0;
  for (let canvi = true; canvi; voltes++) { canvi = false;
    for (let e = 0; e < 2; e++) for (let a = 0; a < N; a++) { const id = Array.from({ length: N }, (_, i) => e ? i * N + a : a * N + i); let si = 0, no = 0; id.forEach((j, i) => { if (g[j] == 1) si |= 1 << i; if (g[j] == 0) no |= 1 << i });
      let i1 = -1, o1 = 0; for (const b of mascares(N, (e ? C : F)[a])) if ((b & si) == si && !(b & no)) { i1 &= b; o1 |= b } id.forEach((j, i) => { if (g[j] < 0) { if (i1 >> i & 1) { g[j] = 1; canvi = true } else if (!(o1 >> i & 1)) { g[j] = 0; canvi = true } } }) } }
  return g.includes(-1) ? 0 : voltes }
export function quadres(n) { const N = [3, 4, 4, 5, 5, 6, 7, 8, 8, 9, 9, 10, 10, 10, 10][n - 1], den = n < 4 ? .7 : n < 9 ? .62 : n < 12 ? .56 : .52, min = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 5, 6, 7][n - 1];
  for (; ;) { const sol = Array.from({ length: N * N }, () => +(Math.random() < den)), F = Array.from({ length: N }, (_, y) => pistes(sol.slice(y * N, y * N + N))), C = Array.from({ length: N }, (_, x) => pistes(sol.filter((_, i) => i % N == x))); if (sol.every(Boolean) || !sol.some(Boolean)) continue; const v = raona(N, F, C); if (v && v >= min) return { N, sol, F, C } } }
export function margarida(n) { const [a, b, petals] = [[3, 4, 10], [3, 5, 10], [4, 6, 10], [5, 7, 9], [5, 8, 9], [6, 9, 8], [6, 10, 8], [7, 12, 7], [5, 7, 7], [4, 6, 6], [8, 12, 8], [6, 8, 8], [6, 8, 7], [5, 6, 7], [4, 5, 6]][n - 1];
  const x = tria(Object.entries(PARAULES).flatMap(([c, l]) => l.map(w => ({ w, cat: NOM[c] }))).filter(x => x.w.length >= a && x.w.length <= b)); return { ...x, petals, cec: n > 10 } }

// --- Adaptar la dificultat. nota: 1 (li ha anat bé), 0 (just), -1 (li ha costat). e: { p: punts, k: partides comptades }
export function adapta(n, e, nota) {
  const k = (e?.k || 0) + 1; let p = nota > 0 ? Math.max(0, e?.p || 0) + 1 : nota < 0 ? Math.min(0, e?.p || 0) - 1 : 0, d = 0;
  // Al principi busca el nivell de pressa: una de bona ja puja. Després en calen dues de seguides, tant per pujar com per baixar.
  if (p >= (k <= 4 ? 1 : 2)) d = 1; else if (p <= (n >= 7 || k <= 4 ? -1 : -2)) d = -1;
  const m = Math.max(1, Math.min(MAX, n + d)); return { n: m, e: { k, p: m == n ? Math.max(-2, Math.min(2, p)) : 0 } };
}
export const nota = (x, be, mal) => x <= be ? 1 : x >= mal ? -1 : 0; // x: errors, pistes... (com menys, millor)
