// node eines/cap-clar/prova-pausa.mjs — les tandes de les pauses actives: durada, seguretat i textos
import assert from 'node:assert/strict'; import * as E from '../../public/cap-clar/pausa-dades.js'; import { DIBUIXOS } from '../../public/cap-clar/pausa-dibuixos.js';
const X = E.EXERCICIS, vistos = {};
assert.equal(E.proposa(70, false), 'suau'); assert.equal(E.proposa(undefined, false), 'suau'); assert.equal(E.proposa(85, true), 'suau'); assert.equal(E.proposa(70, true), 'mitja'); assert.equal(E.proposa(50, true), 'actiu'); assert.equal(E.proposa(undefined, true), 'mitja');
for (const niv in E.NIVELLS) for (const pil of ['', 'pilota', 'mitjons']) {
  const duals = new Set(); let abans = [], min = 1e9, max = 0, iguals = 0;
  for (let i = 0; i < 300; i++) {
    const pla = E.tria(niv, pil, abans), t = E.total(pla, niv), ids = pla.map(x => x.id), fets = {}; min = Math.min(min, t); max = Math.max(max, t); if (ids.join() == abans.join()) iguals++; abans = ids;
    assert(t >= E.DURADA[0] && t <= E.DURADA[1], `${niv} ${pil} ${t}`); assert.equal(new Set(ids).size, ids.length); assert.equal(pla.filter(x => x.repte).length, 1); assert(new Set(pla.map(x => x.bloc)).size >= 3, ids.join());
    let primera = true; for (const x of pla) {
      const vol = Math.random() < .2, per = E.seient(x, niv, fets, vol), f = E.fitxa(x, niv, !!per, pil), nom = `${niv} ${x.id}`; vistos[x.id] = 1; assert(DIBUIXOS[f.dibuix]?.length == 2, 'dibuix ' + f.dibuix); assert(!/undefined|NaN|function/.test(JSON.stringify(f)), JSON.stringify(f));
      for (const id of x.cal) assert(fets[id], `${nom} surt sense haver fet ${id}`); // la tasca dual, sempre després del mateix exercici sol
      for (const id of x.cal) if (fets[id] == 'seu' && !X[id].sempreSeu) assert(per, nom);
      if (E.ambPilota(x)) { assert(pil, nom); assert(!(X[x.base].bota && pil == 'mitjons'), nom); if (primera) assert(per, 'la pilota ha de començar seient: ' + nom); if (niv == 'suau') assert(per); if (X[x.base].bloc == 'equilibri') assert.equal(niv, 'actiu', nom); assert(f.linies.some(l => l.includes('no cal córrer'))); primera = false }
      if (X[x.base].nivells) assert(X[x.base].nivells.includes(niv)); fets[x.id] = per ? 'seu' : 'dret';
      const s = E.serie(x, niv, !!per), n = E.quantes(x, niv); assert(s.every(z => z.girada || z.mig || z.t && z.s >= 2), nom); assert.equal(s.filter(z => z.t).length, n * (X[x.base].costats ? 2 : 1)); assert.equal(s.filter(z => z.girada).length, x.repte == 'gestos' ? 1 : 0);
      if (x.repte == 'colors') assert(s.every(z => z.t != z.color)); if (x.repte == 'parells') assert(s.some(z => z.t % 2) && s.some(z => z.t % 2 == 0));
      if (x.repte == 'gestos') { const g = s.findIndex(z => z.girada); for (const m of [s.slice(0, g), s.slice(g + 1)]) for (const c of ['blau', 'vermell', 'groc']) assert(m.some(z => z.t == c), c) }
    }
    const d = pla.find(x => x.repte); duals.add(d.repte); for (const id of d.cal) assert(!E.treu(pla, id).includes(d), 'si se salta el sol, no surt el dual');
    for (const altre in E.NIVELLS) for (const x of E.adapta(pla, altre)) { if (x.repte) assert(E.NIVELLS[altre].reptes.includes(x.repte)); if (X[x.base].nivells) assert(X[x.base].nivells.includes(altre)); for (const id of x.cal) assert(ids.includes(id)) }
  }
  console.log(`${niv} ${pil || 'sense pilota'}: ${min}–${max} s · ${[...duals].join(', ')}`); for (const r of E.NIVELLS[niv].reptes) if (pil || !['gestos', 'pilota'].includes(r)) assert(duals.has(r), `${niv} ${pil}: no surt mai «${r}»`); assert.equal(iguals, 0);
}
for (const id in X) assert(vistos[id], 'no surt mai: ' + id); console.log(Object.keys(vistos).sort().join(' ')); console.log('tot bé');
