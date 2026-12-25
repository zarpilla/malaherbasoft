// Prova de la lògica de Cap clar: node eines/cap-clar/prova.mjs
import assert from 'node:assert/strict';
import * as L from '../../public/cap-clar/logica.js';
import { MES_CONVERSES } from '../../public/cap-clar/cultura.js';
const { DITES } = L;
const unics = l => assert.equal(new Set(l).size, l.length, JSON.stringify(l));
for (let n = 1; n <= 15; n++) {
  for (let i = 0; i < 400; i++) {
    for (const x of [L.calcul(n), L.serie(n), L.rellotge(n)]) { unics(x.ops); assert(x.ops.includes(x.bona)); assert(x.s?.every(Number.isInteger) ?? true); if (typeof x.bona == 'number') assert(Number.isInteger(x.bona) && x.bona >= 0) }
    const t = L.intrus(n); unics(t.ops.map(o => o.w)); assert(t.ops.some(o => o.w == t.bona)); assert.equal(t.ops.length, [3, 4, 4, 5, 6, 5, 6, 5, 6, 7, 7, 9, 10, 13, 16][n - 1]);
    const d = L.dita(n); if (n <= 5) { unics(d.ops); assert.equal(d.ops.length, n + 1) } else assert(d.fitxes.length > 3);
    assert(L.lletres(n).fitxes.length > 1);
    const c = L.compte(n); assert(c.deu > 0 && c.deu % c.v[0] == 0, JSON.stringify(c));
    const u = L.cultura(n); unics(u.ops); assert(u.ops.includes(u.bona)); const e = L.endreca(n); unics(e.l); assert(e.l.length > 2);
    const o = L.codi(n); assert.equal(o.sol.length, o.k); assert(L.encerts(o.sol, o.sol).every(x => x == 2)); assert(L.minim(L.torres(n)) >= 2 && L.margarida(n).w);
    const ll = L.llums(n); ll.cal.forEach(i => L.premLlum(ll.t, ll.c, i)); assert(!ll.t.some(Boolean)); const z = L.lliscant(n); unics(z.t);
    const f = L.diferent(n); assert(f.a !== f.b);
  }
  for (let i = 0; i < 30; i++) { const s = L.sopa(n); assert.equal(s.pos.length, s.paraules.length); s.paraules.forEach((w, j) => { let ok = false; for (let y = 0; y < s.c; y++) for (let x = 0; x < s.c; x++) if (L.tros(s.g, s.pos[j], [x, y])?.t == L.net(w)) ok = true; assert(ok, w) }) }
  let t0 = Date.now(), buits = []; for (let i = 0; i < 5; i++) L.quadres(n); const tq = Date.now() - t0; t0 = Date.now();
  for (let i = 0; i < 8; i++) { const s = L.sudoku(n); assert.equal(L.resolSudoku(s.g, s.N, s.bw, s.bh), 1); assert.equal(L.resolSudoku(s.sol, s.N, s.bw, s.bh), 1); buits.push(s.g.filter(x => !x).length) }
  const ts = Date.now() - t0; t0 = Date.now();
  let gm = 0, max = 0; for (let p = 0; p < 4; p++) { const t = [[], [], [], [], [], [], []]; for (; ;) { if (!L.lliures(t).length) break; t[L.jugadaMaquina(t.map(c => c.map(v => 3 - v)), 3)].push(1); if (L.guanya(t, 1) || !L.lliures(t).length) break; const a = Date.now(); t[L.jugadaMaquina(t, n)].push(2); max = Math.max(max, Date.now() - a); if (L.guanya(t, 2)) { gm++; break } } }
  console.log(`nivell ${n}: sudoku ${buits} (${ts / 8 | 0} ms) · màquina guanya ${gm}/4 contra el nivell 3, jugada màx. ${max} ms · quadres ${tq / 5 | 0} ms`);
}
for (const [m, s] of [[255, 'un quart de cinc'], [270, 'dos quarts de cinc'], [275, 'dos quarts i cinc de cinc'], [60, 'la una'], [765, 'tres quarts d\'una'], [630, 'dos quarts d\'onze'], [0, 'les dotze'], [245, 'les quatre i cinc']]) assert.equal(L.enParaules(m), s);
unics(DITES.map(d => d[1])); unics(DITES.map(d => d[0])); unics(MES_CONVERSES);
for (let n = 1; n <= 15; n++) for (let i = 0; i < 3000; i++) { const x = L.cultura(n); unics(x.ops); assert(x.ops.includes(x.bona) && x.ops.length >= 2, x.q); if (n > 3) assert(x.ops.length >= 3, x.q) }
 assert.deepEqual(L.encerts([1, 1, 2], [1, 2, 1]), [2, 1, 1]); assert.deepEqual(L.encerts([0, 1, 2], [1, 1, 1]), [0, 2, 0]); assert.deepEqual(L.veins(0, 3, 3), [1, 3]); assert.deepEqual(L.veins(1, 3, 3), [0, 2, 4]); assert.deepEqual(L.veins(3, 3, 3), [4, 0, 6]); assert.deepEqual(L.veins(8, 3, 3), [7, 5]);
{ let n = 1, e; const va = x => ({ n, e } = L.adapta(n, e, x)); for (let i = 0; i < 4; i++) va(1); assert.equal(n, 5, 'al principi puja de pressa'); va(1); assert.equal(n, 5); va(1); assert.equal(n, 6); va(-1); assert.equal(n, 6); va(-1); assert.equal(n, 5); va(1); va(0); va(1); assert.equal(n, 5); for (let i = 0; i < 60; i++) va(1); assert.equal(n, L.MAX); for (let i = 0; i < 60; i++) va(-1); assert.equal(n, 1) }
console.log('tot bé');
