// node eines/cap-clar/prova-premis.mjs — punts, reptes, setmana i medalles
import assert from 'node:assert/strict'; import * as P from '../../public/cap-clar/premis.js';
const D = P.prepara({}), A = ['a', 'b', 'c'], dl = P.diaDe(new Date(2026, 11, 21, 23, 50)); assert.equal(P.dilluns(dl), dl); assert.equal(P.dilluns(dl + 6), dl);
let q = P.suma(D, { id: 'x', grup: 'Matemàtiques', nivell: 3, nota: 1 }, dl, A); assert.equal(q.punts, 10 + 6 + 10 + 10); assert.equal(q.o.cal, P.PRIMER); assert(q.noves.some(m => m[0] == 'primer'));
q = P.suma(D, { id: 'x', grup: 'Matemàtiques', nivell: 1, nota: -1 }, dl, A); assert.equal(q.punts, 10); assert.equal(q.superat, false); assert.equal(D.dies[dl], 46);
q = P.suma(D, { id: 'a', grup: 'Lògica' }, dl + 1, A); assert.equal(q.punts, 10 + 5 + 20 + 10); assert.equal(q.o.cal, 47); assert.equal(q.superat, false);
q = P.suma(D, { id: 'a', grup: 'Lògica' }, dl + 1, A); assert.equal(q.punts, 15); assert(q.superat); assert.equal(D.comptes.superats, 1); // «Per avui» només compta un cop
P.suma(D, { id: 'b', grup: 'Lògica' }, dl + 1, A); q = P.suma(D, { id: 'c', grup: 'Lògica' }, dl + 1, A); assert.equal(q.punts, 15 + 10 + 20); assert(D.medalles.avui); assert(!q.superat);
q = P.suma(D, { id: 'z', grup: 'Llengua' }, dl + 9, A); assert(q.parts.some(p => p[0].startsWith('Primer dia'))); assert.equal(q.o.ultim, dl + 1); // dies perduts: res no baixa
for (let i = 0; i < 40; i++) P.suma(D, { id: 'z', grup: 'Llengua', nivell: 15, nota: 1 }, dl + 9, A); assert.equal(P.objectiu(D, dl + 10).cal, P.SOSTRE);
let ant = 0; for (let p = 0; p < 120000; p += 50) { const i = P.rang(p).i; assert(i >= ant); ant = i } assert.equal(ant, P.RANGS.length - 1); assert.equal(new Set(P.MEDALLES.map(m => m[0])).size, P.MEDALLES.length); console.log('tot bé', D.punts, Object.keys(D.medalles).join());
