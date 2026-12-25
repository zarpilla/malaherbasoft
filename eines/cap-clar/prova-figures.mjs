// node eines/cap-clar/prova-figures.mjs
import assert from 'node:assert/strict'; import * as G from '../../public/cap-clar/figures.js';
assert.equal(G.XARXES.length, 11); assert.equal(G.FALSES.length, 24);
const num = x => parseFloat(x);
for (let n = 1; n <= 15; n++) {
  const t = {}; const mida = (k, f, q = 60) => { const a = Date.now(); let m = 0; for (let i = 0; i < q; i++) { const b = Date.now(); f(); m = Math.max(m, Date.now() - b) } t[k] = m };
  const una = (ops, bona, K = x => x) => { const l = ops.map(K); assert.equal(new Set(l).size, l.length, l.join('|')); assert.equal(l.filter(x => x == bona).length, 1, bona) };
  mida('girada', () => { const x = G.girada(n); una(x.ops, x.bona, G.clau); assert.equal(x.ops.filter(o => G.igualGirada(x.p, o)).length, 1) });
  mida('encaixa', () => { const x = G.encaixa(n); una(x.ops, x.bona, G.clau); assert.equal(x.ops.filter(o => x.girar ? G.igualGirada(x.forat, o) : G.clau(o) == G.clau(x.forat)).length, 1) });
  mida('simetria', () => { const x = G.simetria(n); assert(x.sol.some((v, i) => v && !x.fix[i])); x.sol.forEach((v, i) => { for (const [a, b] of G.plega(x.tipus, x.N, [i % x.N, Math.floor(i / x.N)])) assert.equal(x.sol[b * x.N + a], v) }) });
  mida('cubs', () => { const x = G.cubs(n); una(x.ops, x.bona); assert(x.bona >= 0) });
  mida('mesura', () => { const x = G.mesura(n); una(x.ops, x.bona); assert(Number.isInteger(num(x.bona)) && num(x.bona) > 0, x.bona) }, 300);
  mida('cub', () => { const x = G.cub(n); una(x.ops, x.bona, x.figures ? G.clau : undefined); if (x.figures) assert.equal(x.ops.filter(p => G.esCub(p) == (n < 12)).length, 1) });
  mida('matriu', () => { const x = G.matriu(n); una(x.ops, x.bona, JSON.stringify); assert(x.g.every(c => c.quant >= 1 && c.quant <= 4)) }, 300);
  mida('balances', () => { const x = G.balances(n); una(x.ops, x.bona); // una sola solució: el sistema té rang complet
    const M = x.coef.map(l => [...l.c]), k = x.v.length; assert.equal(M.length, k); let r = 0; for (let c = 0; c < k; c++) { const p = M.findIndex((f, i) => i >= r && Math.abs(f[c]) > 1e-9); if (p < 0) continue; [M[r], M[p]] = [M[p], M[r]]; for (let i = r + 1; i < k; i++) { const q = M[i][c] / M[r][c]; M[i] = M[i].map((v, j) => v - q * M[r][j]) } r++ } assert.equal(r, k) }, 300);
  let pi = []; mida('quiesqui', () => { const x = G.quiesqui(n); let c = 0; const va = w => { if (w.length == x.k) { if (x.prova(w)) c++; return } for (const p of x.P) va([...w, p]) }; if (x.k < 4 || Math.random() < .3) { va([]); assert.equal(c, 1) } assert(x.prova(x.sol)); pi.push(x.pistes.length); if (pi.length == 1 && [2, 7, 13].includes(n)) console.log(x.pistes.join('\n')) }, 10);
  console.log(n, JSON.stringify(t), 'pistes', pi.join());
}
console.log('tot bé');
