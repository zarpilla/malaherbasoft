// Comprova que cada cas té una sola solució i fa la pàgina: public/qui-tha-vist/index.html. Ús: node eines/qui-tha-vist/munta.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const d = new URL('./', import.meta.url), ll = (f) => readFileSync(new URL(f, d), 'utf8');
const motor = ll('motor.js'), banc = JSON.parse(ll('banc.json'));
const { PLANOLS, prepara, cert, UN, BI } = new Function(motor + ';return{PLANOLS,prepara,cert,UN,BI}')();

// Força bruta, independent del solucionador del motor: totes les col·locacions possibles amb cada sospitós de mentider.
function solucions(M, T) {
  let n = 0;
  for (let L = 0; L < M.n; L++) {
    const pos = [];
    (function posa(q) {
      if (q === M.n) { if (T.every((ss, j) => ss.every((s) => cert(M, s, j, pos) === (j !== L)))) n++; return; }
      for (const x of M.lliures) {
        if (pos.includes(x) || (M.h[x] === M.crim) !== (q === L)) continue;
        pos[q] = x;
        const be = pos.every((_, j) => T[j].every((s) => (UN[s.t] ? j !== q : !BI[s.t] || s.v > q) || cert(M, s, j, pos) === (j !== L)));
        if (be) posa(q + 1);
        pos.length = q;
      }
    })(0);
  }
  return n;
}
let mal = 0;
banc.forEach((casos, i) => casos.forEach((c, k) => { const n = solucions(prepara(PLANOLS[i]), c.T); if (n !== 1) { mal++; console.error(`Plànol ${i + 1}, cas ${k + 1}: ${n} solucions`); } }));
if (mal) process.exit(1);
const lletra = `/* Archivo, d'Omnibus-Type, llicència SIL OFL 1.1 */\n@font-face{font-family:Archivo;font-weight:400 900;font-stretch:75% 125%;font-display:swap;src:url(data:font/woff2;base64,${readFileSync(new URL('archivo.woff2', d)).toString('base64')}) format("woff2")}`;
const html = ll('pagina.html').replace('/*LLETRA*/', () => lletra) + motor + `const BANC=${JSON.stringify(banc)};\n` + ll('joc.js');
const surt = new URL('../../public/qui-tha-vist/', d);
mkdirSync(surt, { recursive: true });
writeFileSync(new URL('index.html', surt), html);
console.log(`${banc.flat().length} casos, tots amb una sola solució. Fet: public/qui-tha-vist/index.html`);
