// node eines/cap-clar/prova-exercicis.mjs [mostra]   (amb «mostra», escriu un exemple fàcil i un de difícil de cada)
import assert from 'node:assert/strict'; const V = (await import('node:fs')).readFileSync(new URL('../../public/cap-clar/index.html', import.meta.url), 'utf8').match(/\?v=\d+/)[0], W = f => import(`../../public/cap-clar/${f}.js${V}`); // la mateixa versió que la web: si no, Node en carregaria dues còpies
const { MATES, roma, enLletres } = await W('mates'), { LLENGUA, ENGINY } = await W('llengua'); await W('mes');
const mostra = process.argv[2]; let k = 0, mal = 0; const poques = {};
for (const t of [...MATES, ...LLENGUA, ...ENGINY]) {
  if (mostra) console.log('\n## ' + t.nom);
  for (const [nom, a, b, g] of t.l) { k++; assert(a <= b);
    for (let n = 1; n <= 15; n++) for (let i = 0; i < 150; i++) { let x; try { x = g(n) } catch (e) { console.log('PETA', t.id, nom, n, e.message); mal++; break }
      const s = JSON.stringify(x), er = !x.ops.includes(x.bona) ? 'falta la bona' : new Set(x.ops).size != x.ops.length ? 'repetides' : /NaN|undefined|Infinity|:null|\[object/.test(s.replace(/"(dib|exp)":null/g, '')) ? 'valor dolent' : x.ops.length < 2 ? 'poques opcions' : x.ops.some(o => o === '' || /^−0\D*$|−-|--/.test(o)) ? 'text' : '';
      if (x.ops.length < 3) poques[nom] = 1; if (er) { console.log(er, t.id, nom, n, s.slice(0, 260)); mal++; break } }
    if (mostra) for (const n of [Math.max(a, 1), b]) { const x = g(n); console.log(`- ${nom} [${n}]: ${x.q}  → ${x.bona}   (${x.ops.filter(o => o != x.bona).join(' · ')})`) } } }
assert.equal(roma(1994), 'MCMXCIV'); assert.equal(enLletres(21), 'vint-i-un'); assert.equal(enLletres(345), 'tres-cents quaranta-cinc'); assert.equal(enLletres(12116), 'dotze mil cent setze');
console.log(`\n${k} exercicis, ${mal} errors. Amb només dues opcions alguna vegada: ${Object.keys(poques).join(', ')}`); process.exit(mal ? 1 : 0);
