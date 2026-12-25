import test from 'node:test'; import assert from 'node:assert/strict'; import { sala, servidor } from './servidor.mjs';
const dos = joc => { let h = 0; const s = sala({ ara: () => h }), a = s.demana({ a: 'entra' }).t, b = s.demana({ a: 'entra' }).t; s.demana({ a: 'obre', t: a, joc }); const v = s.demana({ a: 'batec', t: b }); s.demana({ a: 'apunta', t: b, id: v.taules[0].id }); return { s, a, b, passa: x => h += x, veu: t => s.demana({ a: 'batec', t }).partida, juga: (t, m, n) => { const p = s.demana({ a: 'batec', t }).partida; return s.demana({ a: 'juga', t, p: p.id, n: n ?? p.n, m }).partida } } };
test('obrir taula, apuntar-s\'hi i quatre en ratlla fins al final i una altra', () => {
  const { s, a, b, juga, veu } = dos('ratlla'); assert.equal(s.demana({ a: 'mira' }).esperen, 0);
  assert.equal(veu(a).torn, 1); assert.equal(juga(a, 0).n, 0, 'no li toca'); assert.equal(juga(b, 0).n, 1); assert.equal(juga(b, 0).n, 1); assert.equal(juga(a, 1, 0).n, 1, 'jugada vella');
  for (let i = 0; i < 3; i++) { juga(a, 1); juga(b, 0) }
  assert.deepEqual(veu(a).fi, { guanya: 1 }); assert.equal(veu(a).linia.length, 4); assert.equal(juga(a, 3).n, 7);
  const id = veu(a).id; s.demana({ a: 'altra', t: a }); assert.equal(veu(b).id, id); s.demana({ a: 'altra', t: b }); assert.notEqual(veu(b).id, id); assert.equal(veu(b).torn, 0);
});
test('parelles: les cartes tapades no viatgen, i s\'acaba', () => {
  const { s, a, b, juga, veu } = dos('parelles'); assert(veu(a).c.every(c => c === null)); const c = [...s.gent.values()][0].p.c, T = [a, b];
  const x = c.findIndex((o, i) => i && o.x != c[0].x); juga(b, 0); assert.equal(veu(a).c[0].nom.length > 1, true); assert.equal(juga(b, x).torn, 0); assert.deepEqual(veu(b).obertes, [0, x]);
  for (let i = 0; i < 16; i++) { if (c[i].de !== null) continue; const j = c.findIndex((o, k) => k > i && o.x == c[i].x); juga(T[0], i); juga(T[0], j) }
  assert.deepEqual(veu(b).fi, { guanya: 0 }); assert.deepEqual(veu(b).punts, [8, 0]);
});
test('marxar, desconnectar-se, arribar tard i dades dolentes', () => {
  const x = dos('ratlla'); x.passa(30e3); assert.equal(x.veu(a = x.a).lluny, true); x.passa(70e3); assert.equal(x.veu(x.a).marxat, true); x.s.demana({ a: 'deixa', t: x.a }); assert.equal(x.veu(x.a), undefined);
  assert.deepEqual(x.s.demana({ a: 'batec', t: x.b }), { fora: true }); assert.equal(x.s.demana({ a: 'apunta', t: x.a, id: 'no' }).avis, 'tard');
  for (const m of [{}, { a: 'juga' }, { a: 'obre', t: x.a, joc: '__proto__' }, { a: 'diu', t: x.a, i: 1e9 }, { t: {}, a: 'entra' }]) x.s.demana(m); assert.equal(x.s.demana({ a: 'mira' }).esperen, 0);
}); var a;
test('molta gent: noms diferents', () => { const s = sala(); const n = new Set(); for (let i = 0; i < 90; i++) n.add(s.demana({ a: 'entra' }).jo.nom); assert.equal(n.size, 90) });
test('http', async () => { const h = servidor(); await new Promise(r => h.listen(0, r)); const u = `http://127.0.0.1:${h.address().port}`, f = b => fetch(u + '/api/taula', { method: 'POST', body: b }); assert.deepEqual(await (await f('{"a":"mira"}')).json(), { esperen: 0 }); assert.equal((await f('null')).status, 400); assert.equal((await f('x')).status, 400); assert.equal((await fetch(u + '/altre')).status, 404); h.closeAllConnections(); h.close() });
