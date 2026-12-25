// Lògica pura (sense pantalla): es pot provar amb Node (eines/cap-clar/prova.mjs).
import { DIBUIXOS, PARAULES, NOM, PROPERES, DITES } from './dades.js';
export const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const tria = l => l[ent(0, l.length - 1)];
export const barreja = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = ent(0, i);[l[i], l[j]] = [l[j], l[i]] } return l };
export const TOTS = Object.entries(DIBUIXOS).flatMap(([cat, l]) => l.map(x => ({ ...x, cat })));
const vora = (r, n, min = 0) => { // opcions numèriques a prop de la bona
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
  else { const a = ent(2, 20), b = ent(40, 70), p = ent(3, 8), q = ent(2, 7); for (let i = 0; i < 4; i++) s.push(a + p * i, b - q * i); s = s.slice(0, 7 + ent(0, 1)) }
  const bona = s.pop();
  return { s, bona, ops: vora(bona, n < 3 ? 3 : n < 8 ? 4 : 6) };
}
export function intrus(n) {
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
  const [a, b] = { 6: [4, 5], 7: [5, 6], 8: [6, 7], 9: [7, 9], 10: [9, 99] }[n];
  const d = tria(c.filter(x => x.k >= a && x.k <= b)).d;
  return { fitxes: d.join(' ').split(' ') };
}
export function lletres(n) {
  const [a, b] = [[2, 3], [3, 4], [4, 5], [5, 6], [5, 6], [6, 7], [7, 8], [8, 9], [6, 8], [9, 12]][n - 1];
  let l = n <= 5 ? TOTS.map(x => ({ ...x, cat: NOM[x.cat] })) : Object.entries(PARAULES).flatMap(([c, ws]) => ws.map(w => ({ w, cat: NOM[c], e: null })));
  l = l.filter(x => x.w.length >= a && x.w.length <= b);
  const x = tria(l), f = [...x.w.toUpperCase()];
  return { ...x, dibuix: n <= 4 ? x.e : null, fitxes: f, extres: n >= 9 ? barreja([...'AEIORSTLNC']).slice(0, n == 9 ? 2 : 3) : [] };
}
export const net = w => w.toUpperCase().replace(/Ç/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'Ç');
export function sopa(n) {
  const c = [5, 6, 6, 7, 7, 8, 8, 9, 10, 10][n - 1], k = [2, 3, 3, 4, 5, 5, 6, 7, 7, 8][n - 1];
  const dirs = [[1, 0]]; if (n > 2) dirs.push([0, 1]); if (n > 4) dirs.push([1, 1]); if (n > 6) dirs.push([1, -1]); if (n > 7) dirs.push([-1, 0], [0, -1]);
  const cat = tria(Object.keys(PARAULES).filter(x => PARAULES[x].filter(w => w.length >= 3 && w.length <= c).length >= k));
  for (; ;) {
    const g = Array.from({ length: c }, () => Array(c).fill('')), ws = [], pos = [];
    for (const w of barreja(PARAULES[cat])) {
      const t = net(w); if (t.length < 3 || t.length > c || ws.length == k || ws.some(o => net(o).includes(t) || t.includes(net(o)))) continue;
      for (let i = 0; i < 150; i++) {
        const [dx, dy] = tria(dirs), x = ent(0, c - 1), y = ent(0, c - 1), L = t.length - 1;
        if (x + dx * L < 0 || x + dx * L >= c || y + dy * L < 0 || y + dy * L >= c) continue;
        if ([...t].every((ch, j) => ['', ch].includes(g[y + dy * j][x + dx * j]))) { [...t].forEach((ch, j) => g[y + dy * j][x + dx * j] = ch); ws.push(w); pos.push([x, y]); break }
      }
    }
    if (ws.length < k) continue;
    return { cat: NOM[cat], c, g: g.map(r => r.map(x => x || tria([...'AAEEIOURSTLNCMPDBG']))), paraules: ws, pos };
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
  const N = n <= 3 ? 4 : n <= 5 ? 6 : 9, bw = N == 4 ? 2 : 3, bh = N == 9 ? 3 : 2, buits = [4, 6, 9, 12, 18, 28, 36, 43, 49, 54][n - 1];
  const grups = (k, m) => barreja([...Array(m).keys()]).flatMap(b => barreja([...Array(k).keys()]).map(i => b * k + i));
  const rs = grups(bh, N / bh), cs = grups(bw, N / bw), ds = barreja([...Array(N).keys()]);
  const sol = rs.flatMap(r => cs.map(c => ds[(bw * (r % bh) + Math.floor(r / bh) + c) % N] + 1));
  const g = [...sol]; let q = 0;
  for (const i of barreja(sol.map((_, i) => i))) { if (q == buits) break; const v = g[i]; g[i] = 0; if (resolSudoku(g, N, bw, bh) > 1) g[i] = v; else q++ }
  return { N, bw, bh, g, sol };
}
// --- Quatre en ratlla: t[columna] = pila de 1 (persona) o 2 (màquina)
const LINIES = [];
for (let x = 0; x < 7; x++) for (let y = 0; y < 6; y++) for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const l = [0, 1, 2, 3].map(i => [x + dx * i, y + dy * i]); if (l.every(([a, b]) => a < 7 && b >= 0 && b < 6)) LINIES.push(l) }
export const guanya = (t, q) => LINIES.find(l => l.every(([x, y]) => t[x][y] == q));
export const lliures = t => [3, 2, 4, 1, 5, 0, 6].filter(c => t[c].length < 6);
const valor = t => { let s = 0; for (const l of LINIES) { let a = 0, b = 0; for (const [x, y] of l) { const v = t[x][y]; if (v == 1) a++; else if (v == 2) b++ } if (a && b) continue; s += [0, 1, 6, 30, 1e5][b] - [0, 1, 6, 30, 1e5][a] } return s };
function busca(t, prof, al, be, q) {
  const v = valor(t); if (Math.abs(v) > 5e4) return v + Math.sign(v) * prof; const l = lliures(t); if (!prof || !l.length) return v;
  let m = q == 2 ? -1e9 : 1e9;
  for (const c of l) { t[c].push(q); const r = busca(t, prof - 1, al, be, 3 - q); t[c].pop(); if (q == 2) { m = Math.max(m, r); al = Math.max(al, r) } else { m = Math.min(m, r); be = Math.min(be, r) } if (al >= be) break }
  return m;
}
export function jugadaMaquina(t, n) {
  const l = lliures(t);
  if (Math.random() < [.9, .65, .45, .3, .2, .1, .05, 0, 0, 0][n - 1]) return tria(l);
  const prof = [1, 1, 1, 2, 2, 3, 3, 4, 5, 6][n - 1]; let m = -1e9, r = [];
  for (const c of l) { t[c].push(2); const v = busca(t, prof - 1, -1e9, 1e9, 1); t[c].pop(); if (v > m) { m = v; r = [c] } else if (v == m) r.push(c) }
  return n < 6 ? tria(r) : r[0];
}
// --- Pagar (imports en cèntims)
export function compte(n) {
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
  const k = [4, 6, 9, 9, 12, 16, 16, 20, 25, 30][n - 1], i = ent(0, k - 1);
  let a, b;
  if (n <= 3) { const [x, y] = barreja(TOTS); a = x.e; b = y.e }
  else if (n <= 6) [a, b] = barreja(tria(n == 4 ? ['AO', 'XT', '27', 'MS', '38', 'LU'] : ['EF', 'OQ', 'PR', '17', 'CG', 'VY', 'MN', '38']));
  else { a = ent(0, 23) * 15; b = a + tria([-1, 1]) * [60, 40, 28, 20][n - 7] }
  return { k, i, a, b, angle: n > 6 };
}
