// node eines/cap-clar/prova-gent.mjs — cadascú amb les seves dades
import assert from 'node:assert/strict'; import { crea } from '../../public/cap-clar/gent.js';
const m = new Map(), mag = { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), removeItem: k => m.delete(k) }; mag.setItem('cap-clar-v1', '{"punts":50,"mida":3}');
let g = crea(mag); assert.equal(g.ara, null); assert.equal(g.llegeix().punts, 50); g.afegeix('Maria', '🐱', g.llegeix()); assert.equal(g.llegeix().punts, 50); // la primera es queda el que hi havia
assert(g.repetit('  maría ')); assert(!g.repetit('Maria', 'p0')); const pere = g.afegeix('Pere', '🐶', g.llegeix()); assert.equal(g.llegeix().punts, undefined); assert.equal(g.llegeix().mida, 3); g.escriu({ punts: 7 });
g = crea(mag); assert.equal(g.ara.nom, 'Pere'); assert.equal(g.llegeix().punts, 7); g.tria('p0'); assert.equal(g.llegeix().punts, 50); assert.equal(g.dades(pere).punts, 7);
g.toca(); assert(!g.calDir()); g.esborra('p0'); assert.equal(g.ara.nom, 'Pere'); assert.equal(g.llegeix().punts, 7); const rosa = g.afegeix('Rosa', '🌹', {}); assert(rosa != pere && rosa != 'p0'); g.esborra(pere); g.esborra(rosa); assert.equal(g.ara, null); g.afegeix('Joan', '⭐', {}); assert.deepEqual(g.llegeix(), {}); 
{ const g = crea(mag); g.canvia(g.ara.id, 'Joan', '⭐', 74); assert.equal(crea(mag).ara.edat, 74); g.canvia(g.ara.id, 'Joan', '⭐'); assert.equal(crea(mag).ara.edat, undefined); g.afegeix('Pia', '🌹', {}, 81); assert.equal(crea(mag).ara.edat, 81) } // l'edat és opcional
console.log('tot bé');
