// Generadors dels jocs de geometria i de lògica (sense pantalla). Es proven amb eines/cap-clar/prova-figures.mjs
import { ent, tria, barreja, vora, SIMBOLS } from './logica.js?v=12';
const rang = n => Array.from({ length: n }, (_, i) => i);
// --- Figures fetes de quadrets
export const norma = p => { const x = Math.min(...p.map(c => c[0])), y = Math.min(...p.map(c => c[1])); return p.map(c => [c[0] - x, c[1] - y]).sort((a, b) => a[1] - b[1] || a[0] - b[0]) };
export const clau = p => norma(p).join(' ');
const gira1 = p => norma(p.map(([x, y]) => [-y, x])), mirall = p => norma(p.map(([x, y]) => [-x, y]));
export const girs = p => { const r = [norma(p)]; for (let i = 0; i < 3; i++) r.push(gira1(r.at(-1))); return r };
export const igualGirada = (a, b) => girs(a).some(g => clau(g) == clau(b));
const COSTATS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const voltants = p => { const s = new Set(p.map(String)), r = new Map(); for (const [x, y] of p) for (const [a, b] of COSTATS) { const c = [x + a, y + b]; if (!s.has(String(c))) r.set(String(c), c) } return [...r.values()] };
const creix = (k, dins = () => true, ini = [0, 0]) => { const p = [ini]; while (p.length < k) { const v = voltants(p).filter(dins); if (!v.length) return null; p.push(tria(v)) } return p };
const unida = p => { const q = [p[0]], s = new Set(p.map(String)); s.delete(String(p[0])); while (q.length) { const [x, y] = q.pop(); for (const [a, b] of COSTATS) { const c = String([x + a, y + b]); if (s.delete(c)) q.push([x + a, y + b]) } } return !s.size };
const retoca = p => { for (; ;) { const i = ent(0, p.length - 1), q = p.filter((_, j) => j != i); if (!q.length || !unida(q)) continue; const v = voltants(q).filter(c => String(c) != String(p[i])); return norma([...q, tria(v)]) } };
const compacta = (p, m) => { const q = norma(p); return Math.max(...q.map(c => c[0])) < m && Math.max(...q.map(c => c[1])) < m };
const OPS = [2, 3, 3, 3, 4, 4, 4, 5, 5, 6, 6, 6, 6, 6, 6];

function distractors(p, q, girables, miralls) { // q figures que no són p (ni girada, si es pot girar)
  const r = new Map(), igual = x => girables ? igualGirada(p, x) : clau(p) == clau(x);
  if (miralls) for (const g of barreja(girs(mirall(p))).slice(0, 2)) if (!igual(g)) r.set(clau(g), g);
  for (let i = 0; r.size < q && i < 500; i++) { let x = retoca(p); if (i > 60) x = retoca(x); if (girables) x = tria(girs(x)); if (!igual(x) && (miralls || !igualGirada(mirall(p), x)) && !r.has(clau(x)) && compacta(x, 6)) r.set(clau(x), x) }
  return [...r.values()].slice(0, q);
}
export function girada(n) {
  const k = [3, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10][n - 1];
  for (; ;) {
    const p = norma(creix(k)); if (!compacta(p, 5) || clau(gira1(p)) == clau(p) || n > 5 && igualGirada(p, mirall(p))) continue;
    const bona = tria(girs(p).filter(g => clau(g) != clau(p))), d = distractors(p, OPS[n - 1] - 1, true, n > 5); if (d.length < OPS[n - 1] - 1) continue;
    return { p, bona: clau(bona), ops: barreja([bona, ...d]), mirall: n > 5 };
  }
}
export function encaixa(n) {
  const N = [3, 3, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 8, 8, 8][n - 1], k = [3, 3, 4, 4, 5, 5, 6, 6, 7, 8, 8, 9, 9, 10, 11][n - 1], girar = n > 6;
  for (; ;) {
    const f = creix(k, ([x, y]) => x >= 0 && y >= 0 && x < N && y < N, [ent(0, N - 1), ent(0, N - 1)]); if (!f || !compacta(f, 6)) continue;
    const p = norma(f), q = OPS[n - 1] - 1; if (girar && (igualGirada(p, mirall(p)) || clau(gira1(p)) == clau(p))) continue;
    const d = distractors(p, q, girar, true); if (d.length < q) continue; const bona = girar ? tria(girs(p).slice(1)) : p;
    return { N, forat: f, girar, bona: clau(bona), ops: barreja([bona, ...d]) };
  }
}
export const plega = (tipus, N, [x, y]) => ({ v: [[N - 1 - x, y]], h: [[x, N - 1 - y]], creu: [[N - 1 - x, y], [x, N - 1 - y], [N - 1 - x, N - 1 - y]], diag: [[y, x]], volta: [[N - 1 - x, N - 1 - y]] })[tipus];
export function simetria(n) {
  const [N, tipus, k] = [[4, 'v', 2], [4, 'v', 4], [6, 'v', 5], [6, 'h', 6], [6, 'v', 8], [8, 'v', 10], [8, 'h', 12], [6, 'creu', 4], [8, 'creu', 7], [8, 'diag', 9], [8, 'diag', 13], [10, 'creu', 11], [8, 'volta', 13], [10, 'diag', 20], [10, 'volta', 22]][n - 1];
  const M = N / 2, base = rang(N * N).filter(i => { const x = i % N, y = Math.floor(i / N); return tipus == 'h' ? y < M : tipus == 'diag' ? x < y : tipus == 'creu' ? x < M && y < M : x < M });
  const dona = barreja(base).slice(0, k), sol = Array(N * N).fill(0); for (const i of dona) { sol[i] = 1; for (const [x, y] of plega(tipus, N, [i % N, Math.floor(i / N)])) sol[y * N + x] = 1 }
  return { N, tipus, fix: rang(N * N).map(i => base.includes(i) || tipus == 'diag' && i % (N + 1) == 0), dona: new Set(dona), sol };
}
// --- Cubs apilats: l'alçada no puja mai cap a qui mira, i així no n'hi ha cap d'amagat del tot sense saber-ho
export function cubs(n) {
  const s = [2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5][n - 1], H = [2, 2, 3, 2, 3, 3, 4, 3, 4, 4, 5, 4, 5, 5, 6][n - 1]; let a, t;
  do { a = rang(s).map(() => Array(s).fill(0)); for (let x = 0; x < s; x++) for (let y = 0; y < s; y++) { const m = Math.min(x ? a[x - 1][y] : H, y ? a[x][y - 1] : H); a[x][y] = !x && !y ? H : Math.max(0, m - (Math.random() < .5 ? 0 : ent(0, 2))) } t = a.flat().reduce((x, y) => x + y) } while (t < s * s * .7 || t == s * s * H);
  const alt = (x, y) => a[x]?.[y] ?? 0; let amagats = 0; for (let x = 0; x < s; x++) for (let y = 0; y < s; y++) for (let z = 0; z < a[x][y]; z++) if (z < a[x][y] - 1 && alt(x + 1, y) > z && alt(x, y + 1) > z) amagats++;
  const m = n < 8 ? 0 : n < 12 ? tria([0, 1]) : tria([0, 1, 2]), bona = [t, s * s * H - t, amagats][m];
  return { a, s, H, bona, q: ['Quants cubs hi ha en total?', `Quants cubs falten per omplir una capsa de ${s} × ${s} × ${H}?`, 'Quants cubs hi ha que no es veuen gens?'][m], amagats, ops: vora(bona, n < 4 ? 3 : n < 9 ? 4 : 6) };
}
// --- Mesurar. dib: ['quadrets', cel·les] o ['forma', punts, etiquetes [text, x, y], forat]
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29]];
export const perimetre = p => { const s = new Set(p.map(String)); return p.reduce((t, [x, y]) => t + COSTATS.filter(([a, b]) => !s.has(String([x + a, y + b]))).length, 0) };
export function mesura(n) {
  let q, r, dib, u = ' cm'; const a = ent(4, 12), b = ent(3, 9), G = '°';
  const rect = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];
  if (n <= 4) { let p; do p = norma(creix([6, 11, 6, 11][n - 1] + ent(-1, 3))); while (!compacta(p, 6)); dib = ['quadrets', p]; u = ''; [q, r] = n < 3 ? ['Quants quadrets té la figura?', p.length] : ['Quin perímetre té la figura, si cada costat de quadret val 1? (El perímetre és la suma de tots els costats.)', perimetre(p)] }
  else if (n == 5) { q = 'Quina àrea té el rectangle?'; r = a * b; u = ' cm²'; dib = ['forma', rect(a, b), [[a + ' cm', a / 2, b, 's'], [b + ' cm', a, b / 2, 'e']]] }
  else if (n == 6) { q = 'Quin perímetre té el rectangle? (El perímetre és la suma de tots els costats.)'; r = 2 * (a + b); dib = ['forma', rect(a, b), [[a + ' cm', a / 2, b, 's'], [b + ' cm', a, b / 2, 'e']]] }
  else if (n == 7) { const c = 2 * ent(2, 7), d = ent(3, 11); q = 'Quina àrea té el triangle?'; r = c * d / 2; u = ' cm²'; dib = ['forma', [[0, 0], [c, d], [0, d]], [[c + ' cm', c / 2, d, 's'], [d + ' cm', 0, d / 2, 'w']]] }
  else if (n == 8 || n == 9) { const w = ent(7, 14), h = ent(6, 11), c = ent(2, w - 3), d = ent(2, h - 3); u = n == 8 ? ' cm²' : ' cm'; q = n == 8 ? 'Quina àrea té la figura?' : 'Quin perímetre té la figura? (El perímetre és la suma de tots els costats.)'; r = n == 8 ? w * h - c * d : 2 * (w + h);
    dib = ['forma', [[0, 0], [w - c, 0], [w - c, d], [w, d], [w, h], [0, h]], [[w + ' cm', w / 2, h, 's'], [h + ' cm', 0, h / 2, 'w'], [w - c + ' cm', (w - c) / 2, 0, 'n'], [h - d + ' cm', w, (h + d) / 2, 'e']]] }
  else if (n == 10) { const A = ent(35, 80), B = ent(35, 80); u = G; r = 180 - A - B; q = 'Quant fa l\'angle que falta?'; const t = x => Math.tan(x * Math.PI / 180), x = 10 * t(B) / (t(A) + t(B)), y = x * t(A); dib = ['forma', [[0, y], [10, y], [x, 0]], [[A + G, 0, y, 'sw'], [B + G, 10, y, 'se'], ['?', x, 0, 'n']]] }
  else if (n == 11) { const A = ent(12, 40) * 2; u = G; r = (180 - A) / 2; q = 'Els dos costats llargs són iguals. Quant fa l\'angle marcat amb «?»?'; const y = 5 / Math.tan(A / 2 * Math.PI / 180); dib = ['forma', [[0, y], [10, y], [5, 0]], [[A + G, 5, 0, 'n'], ['?', 0, y, 'sw']]] }
  else if (n == 12) { const [c, d, e] = tria(TRIPLES), hip = Math.random() < .5; q = 'El triangle té un angle recte. Quant fa el costat marcat amb «?»?'; r = hip ? e : c; dib = ['forma', [[0, 0], [d, c], [0, c]], [[d + ' cm', d / 2, c, 's'], [hip ? c + ' cm' : '?', 0, c / 2, 'w'], [hip ? '?' : e + ' cm', d / 2, c / 2, 'ne']]] }
  else if (n == 13) { const w = ent(9, 16), h = ent(8, 13), c = ent(3, w - 5), d = ent(2, h - 5); q = `Quina àrea té la part pintada? El forat fa ${c} × ${d} cm.`; u = ' cm²'; r = w * h - c * d; const x = (w - c) / 2, y = (h - d) / 2; dib = ['forma', rect(w, h), [[w + ' cm', w / 2, h, 's'], [h + ' cm', w, h / 2, 'e']], [[x, y], [x, y + d], [x + c, y + d], [x + c, y]]] }
  else if (n == 14) { const k = tria([5, 6, 8, 9, 10, 12]); q = `Té ${k} costats iguals. Quant fa cada angle de dins?`; u = G; r = 180 - 360 / k; dib = ['forma', rang(k).map(i => [5 + 5 * Math.sin(2 * Math.PI * (i + .5) / k), 5 - 5 * Math.cos(2 * Math.PI * (i + .5) / k)]), []] }
  else { const [c, d, e] = tria(TRIPLES.slice(0, 5)), w = d + ent(4, 11), area = Math.random() < .5 && c * d % 2 == 0; u = area ? ' cm²' : ' cm'; q = area ? 'Quina àrea té la figura? Els angles de l\'esquerra són rectes.' : 'Quin perímetre té la figura? Els angles de l\'esquerra són rectes. (El perímetre és la suma de tots els costats.)'; r = area ? c * (w - d) + c * d / 2 : w + c + (w - d) + e;
    dib = ['forma', [[0, 0], [w - d, 0], [w, c], [0, c]], [[w + ' cm', w / 2, c, 's'], [c + ' cm', 0, c / 2, 'w'], [w - d + ' cm', (w - d) / 2, 0, 'n']]] }
  return { q, dib, bona: r + u, ops: vora(r, n < 4 ? 3 : n < 10 ? 4 : 6, 1).map(x => x + u) };
}
// --- El cub desplegat
export function facesDe(p) { // fa rodar un cub per sobre del desplegament; retorna quina cara toca a cada quadret
  const s = new Set(p.map(String)), r = {}; // [baix, dalt, nord, sud, est, oest]
  (function va([x, y], [b, d, n, su, e, o]) { r[[x, y]] = b; for (const [dx, dy, g] of [[1, 0, [e, o, n, su, d, b]], [-1, 0, [o, e, n, su, b, d]], [0, 1, [su, n, b, d, e, o]], [0, -1, [n, su, d, b, e, o]]]) { const c = [x + dx, y + dy]; if (s.has(String(c)) && r[c] === undefined) va(c, g) } })(p[0], rang(6));
  return p.map(c => r[c]);
}
export const esCub = p => new Set(facesDe(p)).size == 6;
const HEX = (() => { let l = new Map([['0,0', [[0, 0]]]]); for (let k = 1; k < 6; k++) { const m = new Map(); for (const p of l.values()) for (const v of voltants(p)) { const q = [...p, v], t = [...girs(q), ...girs(mirall(q))].map(x => [clau(x), x]).sort((a, b) => a[0] < b[0] ? -1 : 1)[0]; m.set(...t) } l = m } return [...l.values()] })();
export const XARXES = HEX.filter(esCub), FALSES = HEX.filter(p => !esCub(p));
const bloc = p => { const s = new Set(p.map(String)); return p.some(([x, y]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => s.has(String([x + a, y + b])))) }, llarga = p => !compacta(p, 5);
const qualsevol = p => tria([...girs(p), ...girs(mirall(p))]);
export function cub(n) {
  if (n <= 8) { const l = n < 4 ? XARXES.filter(p => [0, 1, 2, 3].some(k => p.filter(c => c[0] == k).length == 4 || p.filter(c => c[1] == k).length == 4)) : XARXES, p = qualsevol(tria(l)), f = facesDe(p), ic = barreja(SIMBOLS).slice(0, 6), i = ent(0, 5), j = f.indexOf(f[i] ^ 1);
    return { p, ic, q: `Si pleguem el cub, què queda a la cara oposada de ${ic[i]}?`, bona: ic[j], ops: barreja([ic[j], ...barreja(ic.filter((_, k) => k != i && k != j)).slice(0, [2, 2, 3, 3, 3, 4, 4, 4][n - 1])]) } }
  const k = [3, 4, 4, 4, 4, 5, 6][n - 9], no = n > 11, dures = FALSES.filter(p => !bloc(p) && !llarga(p)), cara = barreja(no ? XARXES : n == 9 ? FALSES : dures).slice(0, k - 1).map(qualsevol), bona = qualsevol(tria(no ? dures : XARXES));
  return { figures: true, q: no ? 'Quina NO es pot plegar per fer un cub?' : 'Quina es pot plegar per fer un cub?', bona: clau(bona), ops: barreja([bona, ...cara]) };
}
// --- La figura que falta (3 × 3)
const VALORS = { forma: ['cercle', 'quadrat', 'triangle', 'creu', 'estrella'], quant: [1, 2, 3, 4], ple: [0, 1, 2], gir: [0, 45, 90, 135, 180, 270], mida: [0, 1, 2] };
export function matriu(n) {
  const k = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4][n - 1], nops = [3, 3, 4, 4, 4, 5, 6, 6, 6, 6, 8, 8, 8, 8, 8][n - 1], girs_ = Math.random() < .4;
  const attrs = barreja(n < 3 ? ['forma', 'quant'] : girs_ ? ['gir', 'quant', 'ple', 'mida'] : ['forma', 'quant', 'ple', 'mida']).slice(0, k), fixos = { forma: girs_ && n > 2 ? 'fletxa' : tria(VALORS.forma), quant: attrs.includes('mida') ? 1 : tria([1, 1, 2]), ple: tria([0, 1, 2]), gir: 0, mida: 2 };
  const regles = attrs.map((a, i) => { const v = barreja(VALORS[a]).slice(0, 3), t = n < 3 ? tria(['fila', 'col']) : n < 5 && i ? tria(['fila', 'col']) : n < 8 ? tria(['fila', 'col', 'lat', 'tal']) : tria(['lat', 'tal']); if (a == 'quant' && n > 9 && Math.random() < .6) return { a, t: 'suma', v: tria([[1, 1, 2], [1, 2, 1], [2, 1, 1]]) }; return { a, t, v } });
  const cel = (f, c) => { const r = { ...fixos }; for (const { a, t, v } of regles) r[a] = t == 'fila' ? v[f] : t == 'col' ? v[c] : t == 'lat' ? v[(f + c) % 3] : t == 'tal' ? v[(f - c + 3) % 3] : c == 2 ? v[f] + 1 : c ? 1 : v[f]; return r };
  const g = rang(9).map(i => cel(Math.floor(i / 3), i % 3)), b = g[8], K = x => JSON.stringify(x), m = new Map([[K(b), b]]), possibles = a => [...new Set([...g.map(x => x[a]), ...VALORS[a]])];
  for (let i = 0; m.size < nops; i++) { const x = { ...b }, que = i < 60 ? attrs : [...attrs, girs_ && n > 2 ? 'gir' : 'forma', 'ple', 'quant']; for (let j = 0; j < (Math.random() < .6 ? 1 : 2); j++) { const a = tria(que); x[a] = tria(possibles(a)) } m.set(K(x), x) }
  return { g, bona: K(b), ops: barreja([...m.values()]) };
}
// --- Balances: cada línia es pot resoldre amb les altres, i n'hi ha una de sola solució
export function balances(n) {
  const k = [2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5][n - 1], max = [5, 9, 12, 9, 12, 15, 20, 20, 15, 20, 25, 30, 20, 30, 40][n - 1], ic = barreja(SIMBOLS).slice(0, k), v = barreja(rang(max)).slice(0, k).map(x => x + 1);
  const L = []; const eq = c => L.push({ c, r: c.reduce((t, x, i) => t + x * v[i], 0) }), e = (...p) => { const c = Array(k).fill(0); p.forEach(([i, x]) => c[i] += x); eq(c) };
  if (n < 8) e([0, n < 4 ? 2 : ent(2, 3)]); else { const a = ent(1, 2), b = ent(1, 2); e([0, a], [1, b]); e([0, a + 1], [1, b + (a == b ? 0 : tria([0, 1]))]); if ((L[0].c[0] * L[1].c[1]) == (L[0].c[1] * L[1].c[0])) { L.pop(); e([0, 3], [1, 1]) } }
  for (let i = n < 8 ? 1 : 2; i < k; i++) e([i, n > 5 ? ent(1, 2) : 1], [i - 1, 1], ...(n > 10 ? [[ent(0, i - 1), 1]] : []));
  const lin = n > 6 ? barreja(L) : L; let q, r; if (n < 6) { q = [k - 1]; r = v[k - 1] } else { q = barreja(rang(k)).slice(0, n < 11 ? 2 : 3); r = q.reduce((t, i) => t + v[i], 0) }
  const mostra = c => barreja(c.flatMap((x, i) => Array(x).fill(ic[i]))).join(' + ');
  return { linies: lin.map(l => `${mostra(l.c)} = ${l.r}`), coef: L, v, q: q.map(i => ic[i]).join(' + ') + ' = ?', bona: r, ops: vora(r, n < 4 ? 3 : n < 9 ? 4 : 6, 1) };
}
// --- Qui és qui: k categories, m seients. Un món és una permutació per categoria (valor → seient)
export const CATS = [
  { nom: 'Nom', v: ['Anna', 'Pere', 'Rosa', 'Joan'], s: ['L\'Anna', 'En Pere', 'La Rosa', 'En Joan'] },
  { nom: 'Beu', v: ['cafè', 'llet', 'vi', 'aigua'], pre: 'beu ' }, { nom: 'Té', v: ['gat', 'gos', 'ocell', 'peix'], pre: 'té un ' }, { nom: 'Va de', v: ['blau', 'verd', 'groc', 'gris'], pre: 'va de ' }];
const perms = l => l.length < 2 ? [l] : l.flatMap((x, i) => perms(l.filter((_, j) => j != i)).map(p => [x, ...p])), ORD = ['primer', 'segon', 'tercer', 'quart'];
const minus = s => s[0].toLowerCase() + s.slice(1);
const subj = ([c, v]) => c ? 'Qui ' + CATS[c].pre + CATS[c].v[v] : CATS[0].s[v], pred = ([c, v]) => CATS[c].pre + CATS[c].v[v];
export function quiesqui(n) {
  const m = n < 6 ? 3 : 4, k = [2, 2, 3, 3, 3, 2, 3, 3, 3, 4, 4, 4, 4, 4, 4][n - 1], P = perms(rang(m)), sol = rang(k).map(() => tria(P));
  let mons = [[]]; for (let i = 0; i < k; i++) mons = mons.flatMap(w => P.map(p => [...w, p]));
  const tipus = n < 3 ? ['lloc', 'lloc', 'igual'] : n < 6 ? ['lloc', 'igual', 'costat', 'esq'] : n < 11 ? ['igual', 'igual', 'costat', 'esq', 'just', 'nolloc'] : ['igual', 'costat', 'costat', 'esq', 'just', 'nolloc', 'no'];
  const S = (w, [c, v]) => w[c][v], F = { lloc: (w, a, b, i) => S(w, a) == i, nolloc: (w, a, b, i) => S(w, a) != i, igual: (w, a, b) => S(w, a) == S(w, b), no: (w, a, b) => S(w, a) != S(w, b), costat: (w, a, b) => Math.abs(S(w, a) - S(w, b)) == 1, esq: (w, a, b) => S(w, a) < S(w, b), just: (w, a, b) => S(w, a) + 1 == S(w, b) };
  const T = { lloc: (a, b, i) => `${subj(a)} seu al ${ORD[i]} seient.`, nolloc: (a, b, i) => `${subj(a)} no seu al ${ORD[i]} seient.`, igual: (a, b) => `${subj(a)} ${pred(b)}.`, no: (a, b) => `${subj(a)} no ${pred(b)}.`, costat: (a, b) => `${subj(a)} seu al costat ${de(b)}.`, esq: (a, b) => `${subj(a)} seu més a l'esquerra que ${minus(subj(b))}.`, just: (a, b) => `${subj(a)} seu just a l'esquerra ${de(b)}.` };
  const de = b => { const s = minus(subj(b)); return s.startsWith('en ') ? 'd\'' + s : 'de ' + s };
  let pistes = [];
  for (let volta = 0; mons.length > 1; volta++) {
    const t = tria(tipus); let a = [ent(0, k - 1), ent(0, m - 1)], b = [ent(0, k - 1), ent(0, m - 1)]; const i = ent(0, m - 1); if (a[0] == b[0] && (a[1] == b[1] || t == 'igual' || t == 'no')) continue; if ((t == 'igual' || t == 'no') && !b[0]) [a, b] = [b, a];
    if (!F[t](sol, a, b, i)) continue; const r = mons.filter(w => F[t](w, a, b, i)); if (r.length > mons.length * (volta < 300 ? .72 : .99)) continue; mons = r; pistes.push({ t, a, b, i, text: T[t](a, b, i) });
  }
  { const tots = rang(k).reduce(ws => ws.flatMap(w => P.map(p => [...w, p])), [[]]); for (const p of barreja(pistes)) { const q = pistes.filter(x => x != p); let c = 0; for (const w of tots) if (q.every(x => F[x.t](w, x.a, x.b, x.i)) && ++c > 1) break; if (c == 1) pistes = q } }
  return { m, k, sol, pistes: barreja(pistes).map(p => p.text), files: rang(m).map(s => rang(k).map(c => sol[c].indexOf(s))), prova: w => pistes.every(p => F[p.t](w, p.a, p.b, p.i)), P };
}
