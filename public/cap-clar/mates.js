// Exercicis de matemàtiques, per temes. Cada un: [nom, nivell mínim, nivell màxim (quan surten barrejats), n => pregunta]
import { ent, tria, barreja, vora } from './logica.js?v=18';
export const S = (n, a, b) => Math.round(a + (b - a) * (n - 1) / 14); // de a (nivell 1) a b (nivell 15)
export const f = x => { const s = Math.abs(+x.toFixed(6)).toString().split('.'); if (s[0].length > 4) s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, '.'); return (x < 0 && +x.toFixed(6) ? '−' : '') + s.join(',') };
export const quants = n => n < 4 ? 3 : n < 10 ? 4 : 6;
// Resposta numèrica: les opcions dolentes s'hi assemblen (mateixes xifres decimals i mateixos zeros). mal: errors típics
export function N(n, q, r, { u = '', neg = false, mal = [], min = 0, dib, exp } = {}) {
  r = +r.toFixed(6); const d = (String(r).split('.')[1] || '').length, R = Math.round(r * 10 ** d); let z = 1; while (R && R % (z * 10) == 0 && Math.abs(R / z / 10) >= 3) z *= 10;
  const s = new Set([r]); for (const x of barreja(mal).slice(0, 2)) if (Number.isFinite(x) && (neg || x >= min) && Math.abs(x * 1e4 - Math.round(x * 1e4)) < 1e-6) s.add(+x.toFixed(6));
  if (neg && r && s.size < 3) s.add(-r);
  for (const x of barreja(vora(R / z, quants(n) + 4, neg ? -1e12 : 0))) { const y = +(x * z / 10 ** d).toFixed(6); if (s.size < quants(n) && (neg || y >= min)) s.add(y) }
  return { q, bona: f(r) + u, ops: [...s].sort((a, b) => a - b).map(x => f(x) + u), dib, exp };
}
// Resposta de text
export function T(n, q, bona, mal, { k = quants(n), dib, exp, ordre } = {}) { const s = new Set([String(bona)]); for (const x of barreja(mal.map(String))) if (s.size < k) s.add(x); return { q, bona: String(bona), ops: ordre ? mal.map(String).filter(x => s.has(x)) : barreja([...s]), dib, exp } }
const genera = (k, fer) => { const s = new Set(); for (let i = 0; s.size < k && i < 400; i++) { const x = fer(); if (x !== null && x !== undefined) s.add(x) } return [...s] };
const mcd = (a, b) => b ? mcd(b, a % b) : Math.abs(a), mcm = (a, b) => a * b / mcd(a, b), primer = x => { if (x < 2) return false; for (let i = 2; i * i <= x; i++) if (x % i == 0) return false; return true };
const divisors = x => Array.from({ length: x }, (_, i) => i + 1).filter(d => x % d == 0), P10 = [10, 100, 1000];
const fr = (a, b) => { const g = mcd(a, b); a /= g; b /= g; return b == 1 ? f(a) : `${f(a)}/${b}` }, val = s => { const [a, b = 1] = s.replace('−', '-').split('/'); return a / b };
const F = (n, q, a, b, mal = [], o) => { const r = fr(a, b), v = a / b; return T(n, q, r, genera(9, () => { const m = mal.length && Math.random() < .5 ? tria(mal) : [Math.max(1, a + ent(-2, 2)), Math.max(2, b + ent(-2, 2))]; return m[1] > 0 && Math.abs(m[0] / m[1] - v) > 1e-9 ? fr(...m) : null }), o) };
const neg = x => x < 0 ? `(${f(x)})` : f(x), sg = x => x < 0 ? `− ${f(-x)}` : `+ ${f(x)}`;
export const rep = (k, g) => Array.from({ length: k }, g);
const difs = (k, a, b) => { const s = new Set(); while (s.size < k) s.add(ent(a, b)); return [...s] };
const sup = x => String(x).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).replace('-', '⁻');
const ROMA = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const roma = x => ROMA.reduce((s, [v, r]) => { while (x >= v) { s += r; x -= v } return s }, '');
const U = ['zero', 'un', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu', 'onze', 'dotze', 'tretze', 'catorze', 'quinze', 'setze', 'disset', 'divuit', 'dinou'], DE = ['', '', 'vint', 'trenta', 'quaranta', 'cinquanta', 'seixanta', 'setanta', 'vuitanta', 'noranta'];
export const enLletres = x => x < 20 ? U[x] : x < 100 ? DE[Math.floor(x / 10)] + (x % 10 ? (x < 30 ? '-i-' : '-') + U[x % 10] : '') : x < 1000 ? (x < 200 ? 'cent' : U[Math.floor(x / 100)] + '-cents') + (x % 100 ? ' ' + enLletres(x % 100) : '') : (x < 2000 ? 'mil' : enLletres(Math.floor(x / 1000)) + ' mil') + (x % 1000 ? ' ' + enLletres(x % 1000) : '');
// --- Dibuixos
const pastis = (a, b) => { const p = i => { const t = 2 * Math.PI * i / b; return `${(48 * Math.sin(t)).toFixed(2)} ${(-48 * Math.cos(t)).toFixed(2)}` }; return `<svg viewBox="-52 -52 104 104" role="img" aria-label="Rodona partida en ${b} trossos, ${a} de pintats">${rep(b, () => 0).map((_, i) => `<path class="${i < a ? 'forma' : 'tros'}" stroke-width="2" d="M0 0L${p(i)}A48 48 0 ${b == 1 ? 1 : 0} 1 ${p(i + 1)}Z"/>`).join('')}</svg>` };
const barres = (noms, v) => { const m = Math.max(...v), w = 200 / v.length; return `<svg viewBox="-24 -14 230 146" role="img" aria-label="Gràfic de barres: ${noms.map((x, i) => x + ' ' + v[i]).join(', ')}">${[...Array(m + 1).keys()].filter(i => i % Math.ceil(m / 6) == 0).map(i => `<path d="M0 ${110 - i * 110 / m}H200" stroke="currentColor" stroke-opacity=".35"/><text x="-5" y="${114 - i * 110 / m}" font-size="11" text-anchor="end">${i}</text>`).join('')}${v.map((x, i) => `<rect class="cel" x="${i * w + w * .18}" y="${110 - x * 110 / m}" width="${w * .64}" height="${x * 110 / m}"/><text x="${i * w + w / 2}" y="126" font-size="12" text-anchor="middle">${noms[i]}</text>`).join('')}</svg>` };
const cataleg = [['llibretes', 'llibreta'], ['pastissos', 'pastís'], ['samarretes', 'samarreta'], ['entrades', 'entrada'], ['ampolles d\'oli', 'ampolla d\'oli'], ['plantes', 'planta']];

export const MATES = [
{ id: 'm-mental', ic: '⚡', nom: 'Càlcul mental', desc: 'Dobles, meitats i dreceres', l: [
  ['Dobles', 1, 8, n => { const a = ent(S(n, 2, 60), S(n, 10, 900)); return N(n, `Quin és el doble de ${a}?`, 2 * a) }],
  ['Meitats', 1, 9, n => { const a = ent(S(n, 2, 90), S(n, 10, 950)); return N(n, `Quina és la meitat de ${f(2 * a)}?`, a) }],
  ['Triples', 2, 10, n => { const a = ent(S(n, 2, 40), S(n, 10, 350)); return N(n, `Quin és el triple de ${a}?`, 3 * a) }],
  ['El que falta', 1, 11, n => { const M = [10, 20, 100, 1000, 10000][S(n, 0, 4)], a = ent(1, M - 1); return N(n, `Quant falta a ${f(a)} per arribar a ${f(M)}?`, M - a) }],
  ['Sumar gairebé rodons', 2, 11, n => { const b = tria(n < 6 ? [9, 19, 11] : [99, 199, 98, 101, 299]), a = ent(S(n, 10, 300), S(n, 60, 990)); return N(n, `${a} + ${b} = ?`, a + b) }],
  ['Restar gairebé rodons', 3, 12, n => { const b = tria(n < 7 ? [9, 19, 11] : [99, 199, 98, 101]), a = ent(b + 5, S(n, 90, 990)); return N(n, `${a} − ${b} = ?`, a - b) }],
  ['Sumar tres números', 1, 13, n => { const l = rep(3, () => ent(S(n, 1, 60), S(n, 8, 400))); return N(n, l.join(' + ') + ' = ?', l[0] + l[1] + l[2]) }],
  ['Cadenes', 4, 15, n => { let r = ent(S(n, 10, 80), S(n, 25, 300)), q = String(r); for (let i = 0; i < S(n, 2, 5); i++) { const x = ent(2, S(n, 9, 80)), m = Math.random() < .5 && r > x; r += m ? -x : x; q += m ? ` − ${x}` : ` + ${x}` } return N(n, q + ' = ?', r) }],
  ['El número amagat', 2, 12, n => { const a = ent(2, S(n, 9, 500)), b = ent(2, S(n, 9, 500)); return N(n, `${a} + ? = ${a + b}`, b) }],
  ['La resta amagada', 3, 13, n => { const a = ent(2, S(n, 9, 400)), b = ent(2, S(n, 9, 500)); return tria([() => N(n, `${a + b} − ? = ${a}`, b), () => N(n, `? − ${a} = ${b}`, a + b)])() }],
  ['Fer-se\'n una idea', 6, 15, n => { const M = S(n, 1, 6) * 100, a = ent(2, 9) * M + ent(-9, 9), b = ent(2, 9) * M + ent(-9, 9), r = Math.round((a + b) / 100) * 100; return T(n, `Més o menys, quant fan ${f(a)} + ${f(b)}?`, f(r), [r / 2, r * 2, r + 5 * M, r + 9 * M, Math.max(50, r - 3 * M)].map(f), { k: 4 }) }],
  ['Quina dona més?', 2, 15, n => { const M = S(n, 9, 90), m = new Map(); while (m.size < quants(n)) { const a = ent(3, M), b = ent(2, M), s = Math.random() < .5 || b >= a; m.set(s ? a + b : a - b, s ? `${a} + ${b}` : `${a} − ${b}`) } const k = Math.max(...m.keys()); return T(n, 'Quina operació dona més?', m.get(k), [...m.values()]) }],
] },
{ id: 'm-multi', ic: '✖️', nom: 'Multiplicar i dividir', desc: 'Taules, divisions i trucs', l: [
  ['Taules', 1, 7, n => { const a = ent(2, S(n, 5, 12)), b = ent(2, S(n, 6, 12)); return N(n, `${a} × ${b} = ?`, a * b, { mal: [a * (b + 1), a * (b - 1), (a + 1) * b] }) }],
  ['Per 10, 100 i 1.000', 1, 9, n => { const a = ent(2, S(n, 9, 990)), p = P10[S(n, 0, 2)]; return N(n, `${a} × ${f(p)} = ?`, a * p, { mal: [a * p / 10, a * p * 10] }) }],
  ['Per 5', 3, 10, n => { const a = ent(6, S(n, 12, 240)); return N(n, `${a} × 5 = ?`, a * 5) }],
  ['Per 11', 4, 12, n => { const a = ent(11, S(n, 20, 99)); return N(n, `${a} × 11 = ?`, a * 11, { mal: [a * 10 + 1, a * 11 + 10, a * 11 - 10] }) }],
  ['Per 25', 6, 14, n => { const a = ent(4, S(n, 12, 80)); return N(n, `${a} × 25 = ?`, a * 25) }],
  ['Per 99', 8, 15, n => { const a = ent(3, S(n, 9, 70)); return N(n, `${a} × 99 = ?`, a * 99, { mal: [a * 100, a * 100 - 1, a * 98] }) }],
  ['Dividir', 2, 13, n => { const b = ent(2, S(n, 5, 19)), r = ent(2, S(n, 9, 80)); return N(n, `${f(b * r)} : ${b} = ?`, r) }],
  ['El residu', 5, 15, n => { const b = ent(3, S(n, 5, 23)), r = ent(0, b - 1), a = b * ent(2, S(n, 8, 30)) + r; return T(n, `Quin és el residu de ${a} : ${b}?`, r, [...Array(b).keys()].sort((x, y) => Math.abs(x - r) - Math.abs(y - r)).slice(0, 7)) }],
  ['El factor amagat', 3, 13, n => { const a = ent(2, S(n, 6, 25)), b = ent(2, S(n, 9, 30)); return N(n, `${a} × ? = ${f(a * b)}`, b) }],
  ['Tres factors', 5, 15, n => { const l = rep(3, () => ent(2, S(n, 4, 13))); return N(n, l.join(' × ') + ' = ?', l[0] * l[1] * l[2]) }],
  ['Divisions amb coma', 8, 15, n => { const b = tria([2, 4, 5, 8]), a = b * ent(2, S(n, 9, 40)) + ent(1, b - 1); return N(n, `${a} : ${b} = ?`, a / b) }],
  ['Partir el número', 6, 15, n => { const a = ent(12, S(n, 20, 99)), b = ent(3, S(n, 5, 29)); return N(n, `${a} × ${b} = ?`, a * b, { mal: [a * b + 10, a * b - 10, a * b + b] }) }],
  ['Quin producte és més gran?', 4, 15, n => { const m = new Map(), M = S(n, 9, 25); while (m.size < quants(n)) { const a = ent(3, M), b = ent(3, M); m.set(a * b, `${a} × ${b}`) } return T(n, 'Quin producte és més gran?', m.get(Math.max(...m.keys())), [...m.values()]) }],
] },
{ id: 'm-nombres', ic: '🔟', nom: 'Nombres grans', desc: 'Xifres, ordre i arrodonir', l: [
  ['Quina xifra?', 2, 11, n => { const k = S(n, 2, 7), x = +difs(k, 1, 9).join(''), i = ent(0, k - 1); return T(n, `A ${f(x)}, quina és la xifra de les ${['unitats', 'desenes', 'centenes', 'unitats de miler', 'desenes de miler', 'centenes de miler', 'unitats de milió'][i]}?`, String(x)[k - 1 - i], [...String(x), ...difs(4, 1, 9)]) }],
  ['Escrit amb lletres', 1, 12, n => { const M = [20, 50, 100, 1000, 10000, 100000][S(n, 0, 5)], x = ent(M / 10, M - 1); return N(n, `Quin número és «${enLletres(x)}»?`, x, { mal: [x + 10, x + 100, Math.max(1, x - 10)] }) }],
  ['Abans i després', 1, 9, n => { const M = 10 ** S(n, 1, 5), x = ent(2, 9) * M, d = tria([-1, 1]), y = Math.random() < .5 ? x : x - 1; return N(n, d > 0 ? `Quin número ve just després de ${f(y)}?` : `Quin número va just abans de ${f(y)}?`, y + d, { mal: [y + 10 * d, y - d] }) }],
  ['Arrodonir', 4, 14, n => { const p = [10, 10, 100, 1000][S(n, 0, 3)], x = ent(p, p * 90); return N(n, `Arrodoneix ${f(x)} ${{ 10: "a la desena", 100: "a la centena", 1000: "al miler" }[p]} més ${p == 1000 ? 'proper' : 'propera'}.`, Math.round(x / p) * p, { mal: [Math.floor(x / p) * p, Math.ceil(x / p) * p] }) }],
  ['El més gran', 1, 12, n => { const k = S(n, 1, 7), b = ent(1, 9), l = genera(quants(n), () => +(b + rep(k, () => n > 5 ? ent(0, 9) : ent(0, 9)).join(''))); return T(n, 'Quin és el més gran?', f(Math.max(...l)), l.map(f)) }],
  ['El més petit', 1, 12, n => { const k = S(n, 1, 7), b = ent(1, 9), l = genera(quants(n), () => +(b + rep(k, () => ent(0, 9)).join(''))); return T(n, 'Quin és el més petit?', f(Math.min(...l)), l.map(f)) }],
  ['Ajuntar les parts', 3, 13, n => { const k = S(n, 2, 6), l = rep(k, () => ent(0, 9)); l[0] = ent(1, 9); const x = +l.join(''), p = l.map((d, i) => d * 10 ** (k - 1 - i)).filter(Boolean); if (p.length < 2) return N(n, `${f(x)} + ${f(7)} = ?`, x + 7); return N(n, barreja(p).map(f).join(' + ') + ' = ?', x, { mal: [x * 10, x + 10, x + 90] }) }],
  ['Quantes xifres?', 6, 15, n => { const a = ent(2, S(n, 9, 98)), p = ent(2, S(n, 3, 7)); return N(n, `Quantes xifres té el resultat de ${a} × ${f(10 ** p)}?`, String(a * 10 ** p).length) }],
  ['Al mig', 4, 14, n => { const a = ent(1, S(n, 20, 900)), d = ent(2, S(n, 8, 300)); return N(n, `Quin número és just al mig de ${a} i ${a + 2 * d}?`, a + d) }],
] },
{ id: 'm-fraccions', ic: '🍕', nom: 'Fraccions', desc: 'Trossos, sumes i comparacions', l: [
  ['El pastís', 1, 7, n => { const b = ent(2, S(n, 4, 12)), a = ent(1, b - 1); return T(n, 'Quina part està pintada?', `${a}/${b}`, genera(8, () => { const d = Math.max(2, b + ent(-1, 1)), c = ent(1, d - 1 || 1); return Math.abs(c / d - a / b) < 1e-9 ? null : `${c}/${d}` }), { dib: pastis(a, b), k: Math.min(quants(n), b == 2 ? 3 : 6) }) }],
  ['Meitat, terç i quart', 1, 8, n => { const b = ent(2, S(n, 3, 5)), r = ent(2, S(n, 6, 90)); return N(n, `Quant és ${['', '', 'la meitat', 'un terç', 'una quarta part', 'una cinquena part'][b]} de ${b * r}?`, r) }],
  ['Part d\'un número', 4, 14, n => { const b = ent(3, S(n, 4, 12)), a = ent(2, b - 1), r = ent(2, S(n, 5, 30)); return N(n, `Quant són ${a}/${b} de ${b * r}?`, a * r, { mal: [r, b * r - a * r] }) }],
  ['Simplificar', 5, 14, n => { let b, a; do { b = ent(2, S(n, 5, 13)); a = ent(1, b - 1) } while (mcd(a, b) > 1); const k = ent(2, S(n, 3, 12)); return F(n, `Simplifica ${a * k}/${b * k}.`, a, b) }],
  ['Fraccions iguals', 3, 12, n => { const b = ent(2, S(n, 4, 11)), a = ent(1, b - 1), k = ent(2, S(n, 3, 9)); return T(n, `Quina fracció val el mateix que ${a}/${b}?`, `${a * k}/${b * k}`, genera(9, () => { const c = Math.max(1, a * k + ent(-2, 2)), d = b * k + ent(-2, 2); return d > c && c * b != d * a ? `${c}/${d}` : null })) }],
  ['Quina és més gran?', 3, 15, n => { const m = new Map(); while (m.size < Math.min(4, quants(n))) { const b = ent(2, S(n, 6, 15)), a = ent(1, b - 1); if (mcd(a, b) == 1) m.set(a / b, `${a}/${b}`) } return T(n, 'Quina fracció és més gran?', m.get(Math.max(...m.keys())), [...m.values()]) }],
  ['Sumar, mateix denominador', 3, 9, n => { const b = ent(3, S(n, 7, 19)), a = ent(1, b - 2), c = ent(1, b - a); return F(n, `${a}/${b} + ${c}/${b} = ?`, a + c, b, [[a + c, 2 * b]]) }],
  ['Sumar, denominadors diferents', 7, 15, n => { const [b, d] = difs(2, 2, S(n, 4, 10)), a = ent(1, b - 1), c = ent(1, d - 1); return F(n, `${a}/${b} + ${c}/${d} = ?`, a * d + c * b, b * d, [[a + c, b + d], [a + c, b * d]]) }],
  ['Restar', 6, 15, n => { let b, d, a, c; do { b = ent(2, S(n, 5, 10)); d = ent(2, S(n, 5, 10)); a = ent(1, b); c = ent(1, d - 1) } while (a * d <= c * b || a == b && n < 7); return F(n, `${a == b ? 1 : `${a}/${b}`} − ${c}/${d} = ?`, a * d - c * b, b * d) }],
  ['Multiplicar', 8, 15, n => { const b = ent(2, S(n, 5, 11)), d = ent(2, S(n, 5, 11)), a = ent(1, b - 1), c = ent(1, d - 1); return F(n, `${a}/${b} × ${c}/${d} = ?`, a * c, b * d, [[a * d, b * c]]) }],
  ['Dividir', 10, 15, n => { const b = ent(2, 9), d = ent(2, 9), a = ent(1, b - 1), c = ent(1, d - 1); return F(n, `${a}/${b} : ${c}/${d} = ?`, a * d, b * c, [[a * c, b * d], [b * c, a * d]]) }],
  ['De fracció a decimal', 6, 15, n => { const b = tria(n < 9 ? [2, 4, 5, 10] : [4, 5, 8, 20, 25]), a = ent(1, b - 1); return N(n, `Escriu ${a}/${b} amb decimals.`, a / b, { mal: [a / 10 + b / 100] }) }],
  ['Nombres mixtos', 7, 15, n => { const b = ent(2, S(n, 4, 9)), a = ent(1, b - 1), e = ent(1, S(n, 2, 9)); return T(n, `Quina fracció és ${e} i ${a}/${b}?`, `${e * b + a}/${b}`, genera(8, () => { const c = Math.max(1, e * b + a + ent(-4, 4)); return c != e * b + a ? `${c}/${b}` : null })) }],
] },
{ id: 'm-decimals', ic: '🔸', nom: 'Decimals', desc: 'Números amb coma', l: [
  ['Sumar', 2, 13, n => { const p = n < 7 ? 10 : 100, a = ent(5, S(n, 60, 900)) / p, b = ent(5, S(n, 60, 900)) / p; return N(n, `${f(a)} + ${f(b)} = ?`, a + b) }],
  ['Restar', 3, 14, n => { const p = n < 7 ? 10 : 100, b = ent(5, S(n, 40, 600)), a = b + ent(3, S(n, 40, 600)); return N(n, `${f(a / p)} − ${f(b / p)} = ?`, (a - b) / p) }],
  ['Fins a l\'enter', 1, 9, n => { const p = n < 6 ? 10 : 100, a = ent(1, p - 1), e = ent(0, S(n, 1, 20)); return N(n, `Quant falta a ${f(e + a / p)} per arribar a ${e + 1}?`, (p - a) / p) }],
  ['Per 10, 100 i 1.000', 4, 13, n => { const a = ent(11, 999) / tria([10, 100, 1000]), p = tria(n < 7 ? [10, 100] : P10); return N(n, `${f(a)} × ${f(p)} = ?`, a * p, { mal: [a * p / 10, a * p * 10] }) }],
  ['Entre 10, 100 i 1.000', 5, 14, n => { const a = ent(2, 990) / tria([1, 10]), p = tria(n < 8 ? [10, 100] : P10); return N(n, `${f(a)} : ${f(p)} = ?`, a / p, { mal: [a / p * 10, a / p / 10] }) }],
  ['Decimal per enter', 5, 14, n => { const a = ent(2, S(n, 30, 200)) / 10, b = ent(2, S(n, 5, 19)); return N(n, `${f(a)} × ${b} = ?`, a * b) }],
  ['Decimal per decimal', 9, 15, n => { const a = ent(2, S(n, 20, 80)), b = ent(2, S(n, 9, 45)); return N(n, `${f(a / 10)} × ${f(b / 10)} = ?`, a * b / 100, { mal: [a * b / 10, a * b / 1000] }) }],
  ['Dividir per decimals', 9, 15, n => { const [d, k] = tria([[.5, 2], [.25, 4], [.1, 10], [.2, 5], [.05, 20]]), a = ent(2, S(n, 12, 60)); return N(n, `${a} : ${f(d)} = ?`, a * k, { mal: [a * d] }) }],
  ['Arrodonir', 4, 14, n => { const d = n < 8 ? 0 : tria([1, 2]), a = ent(1001, 99999) / 1000; return N(n, `Arrodoneix ${f(a)} ${['a l\'enter més proper', 'a les dècimes', 'a les centèsimes'][d]}.`, Math.round(+(a * 10 ** d).toFixed(4)) / 10 ** d) }],
  ['El més gran', 2, 15, n => { const e = ent(0, S(n, 5, 30)), l = genera(quants(n), () => { const d = ent(1, S(n, 1, 3)); return +(e + ent(1, 10 ** d - 1) / 10 ** d).toFixed(d) }); return T(n, 'Quin és el més gran?', f(Math.max(...l)), l.map(f)) }],
  ['De decimal a fracció', 7, 15, n => { const b = tria([2, 4, 5, 10, 20, 25].slice(0, S(n, 3, 6))), a = ent(1, b - 1); return F(n, `Quina fracció és ${f(a / b)}?`, a, b) }],
] },
{ id: 'm-percent', ic: '🏷️', nom: 'Percentatges', desc: 'Rebaixes, augments i parts', l: [
  ['El 10 %', 1, 8, n => { const a = ent(1, S(n, 9, 90)) * (n < 6 ? 10 : 1) * (n < 6 ? 1 : 5); return N(n, `Quant és el 10 % de ${a}?`, a / 10, { mal: [a / 100, a / 5] }) }],
  ['50, 25 i 75 %', 2, 10, n => { const p = tria(n < 4 ? [50] : [50, 25, 75]), a = 4 * ent(2, S(n, 10, 150)); return N(n, `Quant és el ${p} % de ${a}?`, a * p / 100, { mal: [a / 4, a / 2, a * 3 / 4] }) }],
  ['Qualsevol percentatge', 5, 15, n => { const p = tria(n < 9 ? [5, 20, 30, 40, 60] : [12, 15, 35, 45, 8, 65]), a = 20 * ent(2, S(n, 10, 45)) * 1; return N(n, `Quant és el ${p} % de ${a}?`, a * p / 100) }],
  ['Rebaixes', 4, 15, n => { const p = tria(n < 8 ? [10, 20, 50] : [15, 25, 30, 35, 40]), a = 20 * ent(1, S(n, 5, 30)); return N(n, `Una jaqueta val ${a} € i li fan un ${p} % de descompte. Quant pagues?`, a * (100 - p) / 100, { u: ' €', mal: [a * p / 100, a - p] }) }],
  ['Pujades', 6, 15, n => { const p = tria([5, 10, 15, 20, 30]), a = 20 * ent(5, S(n, 20, 60)); return N(n, `Un lloguer de ${a} € puja un ${p} %. Quant val ara?`, a * (100 + p) / 100, { u: ' €', mal: [a + p] }) }],
  ['L\'IVA', 9, 15, n => { const a = 100 * ent(1, S(n, 5, 20)); return N(n, `Una factura és de ${f(a)} € més el 21 % d'IVA. Quant s'ha de pagar?`, a * 1.21, { u: ' €', mal: [a * .21, a + 21] }) }],
  ['Quin percentatge és?', 6, 15, n => { const p = tria([10, 20, 25, 40, 50, 60, 75, 80, 5, 15, 35]), b = 20 * ent(1, S(n, 5, 20)); return N(n, `Quin percentatge és ${b * p / 100} de ${b}?`, p, { u: ' %' }) }],
  ['Trobar el total', 9, 15, n => { const p = tria([10, 20, 25, 50, 5, 40]), b = 20 * ent(1, S(n, 5, 25)); return N(n, `El ${p} % d'un número és ${b * p / 100}. Quin número és?`, b) }],
  ['Dues rebaixes', 11, 15, n => { const [p, q] = difs(2, 1, 5).map(x => x * 10), a = 100 * ent(1, 8); return N(n, `Un moble de ${a} € es rebaixa un ${p} % i, després, un ${q} % més. Quant val al final?`, a * (100 - p) * (100 - q) / 1e4, { u: ' €', mal: [a * (100 - p - q) / 100] }) }],
  ['De fracció a percentatge', 5, 14, n => { const b = tria([2, 4, 5, 10, 20, 25].slice(0, S(n, 2, 6))), a = ent(1, b - 1); return N(n, `Quin percentatge és ${a}/${b}?`, a * 100 / b, { u: ' %' }) }],
] },
{ id: 'm-potencies', ic: '🚀', nom: 'Potències i arrels', desc: 'Quadrats, cubs i arrels', l: [
  ['Quadrats', 2, 11, n => { const a = ent(2, S(n, 6, 32)); return N(n, `${a}² = ?`, a * a, { mal: [2 * a, a * (a + 1)] }) }],
  ['Arrels quadrades', 3, 12, n => { const a = ent(2, S(n, 6, 40)); return N(n, `√${f(a * a)} = ?`, a, { mal: [a * a / 2] }) }],
  ['Cubs', 5, 13, n => { const a = ent(2, S(n, 4, 13)); return N(n, `${a}³ = ?`, a ** 3, { mal: [3 * a, a * a] }) }],
  ['Arrels cúbiques', 7, 15, n => { const a = ent(2, S(n, 4, 14)); return N(n, `∛${f(a ** 3)} = ?`, a) }],
  ['Potències de 2', 4, 14, n => { const k = ent(2, S(n, 4, 13)); return N(n, `2${sup(k)} = ?`, 2 ** k, { mal: [2 * k, 2 ** (k + 1), 2 ** (k - 1)] }) }],
  ['Potències de 10', 3, 11, n => { const k = ent(2, S(n, 3, 9)); return T(n, `10${sup(k)} = ?`, f(10 ** k), [k - 2, k - 1, k + 1, k + 2, k + 3].filter(x => x > 0).map(x => f(10 ** x))) }],
  ['Entre quins números?', 7, 15, n => { const a = ent(2, S(n, 7, 25)), x = ent(a * a + 1, a * a + 2 * a); return T(n, `√${x} és entre…`, `${a} i ${a + 1}`, [-2, -1, 1, 2, 3].filter(d => a + d > 0).map(d => `${a + d} i ${a + d + 1}`)) }],
  ['Multiplicar potències', 8, 15, n => { const a = ent(2, 9), b = ent(2, S(n, 4, 12)), c = ent(2, S(n, 4, 12)); return T(n, `${a}${sup(b)} × ${a}${sup(c)} = ?`, a + sup(b + c), [a + sup(b * c == b + c ? b * c + 1 : b * c), a * a + sup(b + c), a + sup(b + c + 1), a + sup(b + c - 1), 2 * a + sup(b + c)]) }],
  ['Dividir potències', 9, 15, n => { const a = ent(2, 9), c = ent(2, 7), b = c + ent(2, 7); return T(n, `${a}${sup(b)} : ${a}${sup(c)} = ?`, a + sup(b - c), [a + sup(b + c), a + sup(b - c + 1), a + sup(b - c - 1), '1' + sup(b - c), a + sup(b - c + 2)]) }],
  ['Potència d\'una potència', 10, 15, n => { const a = ent(2, 9), b = ent(2, 6), c = ent(3, 5); return T(n, `(${a}${sup(b)})${sup(c)} = ?`, a + sup(b * c), [a + sup(b + c), a + sup(b * c + 1), a + sup(b * c - 1), a * c + sup(b), a + sup(b * c + 2)]) }],
  ['Notació científica', 10, 15, n => { const a = ent(11, 99) / 10, k = ent(3, 8); return T(n, `Quin número és ${f(a)} × 10${sup(k)}?`, f(a * 10 ** k), [k - 2, k - 1, k + 1, k + 2].map(x => f(a * 10 ** x))) }],
  ['Sumar quadrats', 6, 15, n => { const a = ent(2, S(n, 6, 20)), b = ent(2, S(n, 6, 20)); return N(n, `${a}² + ${b}² = ?`, a * a + b * b, { mal: [(a + b) ** 2] }) }],
  ['Exponents zero i negatius', 12, 15, n => { const a = ent(2, 9), k = ent(0, 3); return T(n, `${a}${sup(-k).replace('⁻⁰', '⁰')} = ?`, k ? `1/${a ** k}` : '1', [`−${a * (k || 1)}`, '0', `1/${a * (k + 1) + 1}`, `−${a ** (k || 2)}`, String(a)]) }],
] },
{ id: 'm-divisors', ic: '🧮', nom: 'Primers i divisors', desc: 'Múltiples, primers, MCD i mcm', l: [
  ['Parells i senars', 1, 5, n => { const p = Math.random() < .5, M = S(n, 9, 9999); return T(n, `Quin número és ${p ? 'parell' : 'senar'}?`, 2 * ent(1, M) + +!p, rep(8, () => 2 * ent(1, M) + +p).filter(x => x)) }],
  ['Múltiples', 2, 10, n => { const a = ent(2, S(n, 5, 13)), M = S(n, 9, 40); return T(n, `Quin número és múltiple de ${a}?`, a * ent(2, M), genera(8, () => { const x = ent(a + 1, a * M); return x % a ? x : null })) }],
  ['Divisors', 3, 12, n => { let x; do x = ent(S(n, 8, 60), S(n, 30, 240)); while (divisors(x).length < 4); return T(n, `Quin número divideix exactament ${x}?`, tria(divisors(x).slice(1, -1)), genera(8, () => { const y = ent(2, Math.ceil(x / 2)); return x % y ? y : null })) }],
  ['El que no és divisor', 5, 13, n => { let x; do x = ent(20, S(n, 60, 400)); while (divisors(x).length < 7); return T(n, `Quin NO és divisor de ${x}?`, genera(1, () => { const y = ent(3, Math.ceil(x / 3)); return x % y ? y : null })[0], divisors(x).slice(1, -1)) }],
  ['Quin és primer?', 4, 15, n => { const M = S(n, 20, 260), fer = p => genera(p ? 1 : 8, () => { const x = 2 * ent(n < 6 ? 1 : 10, M / 2) + 1; return primer(x) == p ? x : null }); return T(n, 'Quin número és primer?', fer(true)[0], n < 5 ? [4, 6, 8, 9, 10, 12, 14, 15] : fer(false)) }],
  ['Quin no és primer?', 5, 15, n => { const M = S(n, 30, 200), g = (p, k) => genera(k, () => { const x = 2 * ent(1, M / 2) + 1; return primer(x) == p ? x : null }); return T(n, 'Quin NO és primer?', g(false, 1)[0], g(true, 8)) }],
  ['El primer següent', 7, 15, n => { let a = ent(8, S(n, 30, 150)), x = a + 1; while (!primer(x)) x++; return N(n, `Quin és el primer número primer més gran que ${a}?`, x) }],
  ['Màxim comú divisor', 6, 15, n => { const g = ent(2, S(n, 5, 24)); let a, b; do { a = ent(1, S(n, 4, 12)); b = ent(1, S(n, 4, 12)) } while (a == b || mcd(a, b) > 1); return N(n, `Quin és el màxim comú divisor de ${a * g} i ${b * g}?`, g, { min: 1, mal: [mcm(a, b) * g] }) }],
  ['Mínim comú múltiple', 6, 15, n => { const [a, b] = difs(2, 2, S(n, 6, 24)); return N(n, `Quin és el mínim comú múltiple de ${a} i ${b}?`, mcm(a, b), { min: 1, mal: [a * b, mcd(a, b), a + b] }) }],
  ['Quants divisors?', 9, 15, n => { const x = ent(6, S(n, 30, 120)); return N(n, `Quants divisors té el ${x}? (compta l'1 i el ${x})`, divisors(x).length, { min: 1 }) }],
  ['Factors primers', 8, 15, n => { const k = S(n, 2, 5), l = rep(k, () => tria([2, 2, 3, 3, 5, 7])).sort((a, b) => a - b), p = l.reduce((a, b) => a * b), J = l => l.join(' × '); return T(n, `Descompon ${p} en factors primers.`, J(l), genera(8, () => { const m = [...l]; m[ent(0, k - 1)] = tria([2, 3, 5, 7, 11]); m.sort((a, b) => a - b); return m.reduce((a, b) => a * b) == p ? null : J(m) })) }],
  ['Coincidències', 8, 15, n => { const [a, b] = difs(2, 2, S(n, 6, 20)); return N(n, `Un autobús passa cada ${a} minuts i un altre cada ${b}. Ara han passat alhora. D'aquí a quants minuts tornaran a coincidir?`, mcm(a, b), { min: 1, mal: [a + b, a * b] }) }],
] },
{ id: 'm-negatius', ic: '🌡️', nom: 'Números negatius', desc: 'Per sota de zero', l: [
  ['Temperatures', 2, 9, n => { const a = ent(1, S(n, 5, 20)), b = ent(1, S(n, 5, 25)), p = Math.random() < .5; return N(n, p ? `Al matí feia −${a} °C i ha pujat ${b} graus. Quants en fa ara?` : `Feia ${a} °C i ha baixat ${b} graus. Quants en fa ara?`, p ? b - a : a - b, { neg: true, u: ' °C' }) }],
  ['Sumar', 4, 12, n => { const M = S(n, 6, 80), a = ent(-M, M), b = ent(-M, -1); return N(n, `${f(a)} + ${neg(b)} = ?`, a + b, { neg: true, mal: [a - b] }) }],
  ['Restar', 5, 13, n => { const M = S(n, 6, 80), a = ent(-M, M), b = ent(-M, M) || 3; return N(n, `${f(a)} − ${neg(b)} = ?`, a - b, { neg: true, mal: [a + b] }) }],
  ['Multiplicar', 6, 14, n => { const M = S(n, 5, 20), a = -ent(2, M), b = ent(2, M) * tria([-1, 1]); return N(n, `${f(a)} × ${neg(b)} = ?`, a * b, { neg: true }) }],
  ['Dividir', 7, 14, n => { const M = S(n, 6, 25), b = ent(2, M) * tria([-1, 1]), r = -ent(2, M); return N(n, `${f(b * r)} : ${neg(b)} = ?`, r, { neg: true }) }],
  ['El més petit', 2, 11, n => { const M = S(n, 9, 200), l = difs(quants(n), -M, S(n, 5, 40)); if (l.every(x => x >= 0)) l[0] = -3; return T(n, 'Quin és el més petit?', f(Math.min(...l)), l.map(f)) }],
  ['Quants graus hi ha?', 3, 11, n => { const a = ent(1, S(n, 6, 40)), b = ent(1, S(n, 9, 45)); return N(n, `Quants graus hi ha entre −${a} °C i ${b} °C?`, a + b, { mal: [Math.abs(b - a)] }) }],
  ['Operacions combinades', 9, 15, n => { const M = S(n, 4, 15), a = ent(-M, -2), b = ent(-M, M) || 2, c = ent(-M, -2); return N(n, `${f(a)} × ${neg(b)} − ${neg(c)} = ?`, a * b - c, { neg: true, mal: [a * b + c] }) }],
  ['Potències de negatius', 10, 15, n => { const a = ent(2, S(n, 4, 9)), k = ent(2, n < 13 ? 3 : 4); return N(n, `(−${a})${sup(k)} = ?`, (-a) ** k, { neg: true, mal: [-a * k] }) }],
] },
{ id: 'm-algebra', ic: '🧠', nom: 'Equacions', desc: 'Descobreix quant val la x', l: [
  ['x més un número', 2, 7, n => { const x = ent(1, S(n, 9, 90)), a = ent(1, S(n, 9, 90)); return N(n, `x + ${a} = ${x + a}. Quant val x?`, x) }],
  ['x menys un número', 3, 8, n => { const x = ent(5, S(n, 20, 200)), a = ent(1, x - 1); return N(n, `x − ${a} = ${x - a}. Quant val x?`, x) }],
  ['Tantes vegades x', 4, 9, n => { const x = ent(2, S(n, 9, 40)), a = ent(2, S(n, 5, 15)); return N(n, `${a}x = ${a * x}. Quant val x?`, x) }],
  ['x dividit', 5, 10, n => { const r = ent(2, S(n, 9, 30)), a = ent(2, S(n, 5, 15)); return N(n, `x : ${a} = ${r}. Quant val x?`, a * r) }],
  ['Dos passos', 6, 13, n => { const x = ent(2, S(n, 9, 30)), a = ent(2, S(n, 5, 12)), b = ent(-S(n, 5, 40), S(n, 9, 40)) || 1; return N(n, `${a}x ${sg(b)} = ${f(a * x + b)}. Quant val x?`, x) }],
  ['Amb parèntesis', 8, 14, n => { const x = ent(2, S(n, 9, 25)), a = ent(2, 9), b = ent(1, 9); return N(n, `${a}(x + ${b}) = ${a * (x + b)}. Quant val x?`, x, { mal: [x + b] }) }],
  ['x als dos costats', 9, 15, n => { const x = ent(-S(n, 0, 8), S(n, 9, 20)), c = ent(2, 6), a = c + ent(1, 6), b = ent(-15, 15) || 2; return N(n, `${a}x ${sg(b)} = ${c}x ${sg((a - c) * x + b || 0)}. Quant val x?`, x, { neg: true }) }],
  ['x al quadrat', 7, 14, n => { const x = ent(2, S(n, 7, 20)), b = ent(1, 30); return N(n, `x² + ${b} = ${x * x + b}, i x és positiva. Quant val?`, x) }],
  ['Suma i diferència', 7, 15, n => { const a = ent(3, S(n, 9, 80)), b = ent(1, a - 1); return N(n, `Dos números sumen ${a + b} i es porten ${a - b}. Quin és el més gran?`, a, { mal: [b] }) }],
  ['Substituir', 5, 14, n => { const x = ent(2, S(n, 5, 12)), a = ent(2, 7), b = ent(1, 20), q = n > 8 && Math.random() < .6; return N(n, q ? `Si x = ${x}, quant fa ${a}x² − ${b}?` : `Si x = ${x}, quant fa ${a}x + ${b}?`, q ? a * x * x - b : a * x + b, { neg: q, mal: q ? [(a * x) ** 2 - b] : [a + x + b] }) }],
  ['Endevina el número', 4, 13, n => { const x = ent(2, S(n, 9, 60)), a = ent(2, S(n, 2, 6)), b = ent(1, S(n, 9, 50)); return N(n, `Penso un número, el multiplico per ${a} i hi sumo ${b}. Em dona ${a * x + b}. Quin número era?`, x) }],
  ['Números seguits', 8, 15, n => { const a = ent(2, S(n, 9, 80)); return N(n, `Tres números seguits sumen ${3 * a + 3}. Quin és el més petit?`, a, { mal: [a + 1, a + 2] }) }],
  ['Equacions de segon grau', 12, 15, n => { let [a, b] = difs(2, -7, 9).sort((x, y) => x - y); if (a + b == 0 || !a || !b) [a, b] = [2, 5]; const J = (a, b) => `${f(Math.min(a, b))} i ${f(Math.max(a, b))}`, m = -(a + b); return T(n, `x² ${m < 0 ? '−' : '+'} ${Math.abs(m) == 1 ? '' : Math.abs(m)}x ${sg(a * b)} = 0. Quines són les dues solucions?`, J(a, b), [J(-a, -b), J(a, -b), J(-a, b), J(a + 1, b), J(a, b + 1), J(a - 1, b + 1)]) }],
  ['El quadrat d\'una suma', 11, 15, n => { const a = ent(2, 12), m = Math.random() < .5 ? '−' : '+'; return T(n, `(x ${m} ${a})² = ?`, `x² ${m} ${2 * a}x + ${a * a}`, [`x² + ${a * a}`, `x² ${m} ${a}x + ${a * a}`, `x² ${m} ${2 * a}x − ${a * a}`, `x² ${m} ${2 * a}x + ${2 * a}`, `x² − ${a * a}`].filter(x => x != `x² ${m} ${2 * a}x + ${a * a}`)) }],
] },
{ id: 'm-problemes', ic: '📝', nom: 'Problemes', desc: 'De la vida de cada dia', l: [
  ['A la botiga', 1, 10, n => { const [p, s] = tria(cataleg), k = ent(2, S(n, 4, 15)), a = ent(2, S(n, 5, 45)); return N(n, `Una ${s} val ${a} €. Quant valen ${k} ${p}?`.replace('Una pastís', 'Un pastís'), a * k, { u: ' €' }) }],
  ['Repartir', 1, 9, n => { const k = ent(2, S(n, 4, 14)), r = ent(2, S(n, 5, 25)); return N(n, `Reparteixes ${k * r} galetes entre ${k} persones, a parts iguals. Quantes en toquen a cadascuna?`, r) }],
  ['L\'autobús', 2, 11, n => { const a = ent(8, S(n, 12, 55)), b = ent(2, Math.min(a, S(n, 5, 30))), c = ent(1, S(n, 6, 30)); return N(n, `En un autobús hi van ${a} persones. En baixen ${b} i en pugen ${c}. Quantes n'hi ha ara?`, a - b + c, { mal: [a + b - c, a - b - c] }) }],
  ['El llibre', 3, 12, n => { const d = ent(3, S(n, 5, 25)), p = ent(5, S(n, 10, 38)); return N(n, `Un llibre té ${d * p} pàgines i en llegeixes ${p} cada dia. En quants dies l'acabes?`, d) }],
  ['Distàncies', 4, 13, n => { const v = 10 * ent(4, 12), h = n < 8 ? ent(2, 5) : ent(3, 9) / 2; return N(n, `Un cotxe va a ${v} km/h durant ${f(h)} hores. Quants quilòmetres fa?`, v * h, { u: ' km' }) }],
  ['Quant triga?', 6, 14, n => { const v = 5 * ent(4, S(n, 12, 24)), m = tria([30, 60, 90, 120, 150, 12, 24, 36]); if (v * m % 60) return N(n, 'Un tren fa 240 km a 80 km/h. Quantes hores triga?', 3, { u: ' h' }); return N(n, `Un tren fa ${v * m / 60} km a ${v} km/h. Quants minuts triga?`, m, { u: ' min' }) }],
  ['La recepta', 5, 14, n => { const a = tria([2, 4, 6]), b = a * tria([2, 3]) - (n > 9 ? a / 2 : 0), g = 10 * a * ent(3, S(n, 8, 20)); return N(n, `Per a ${a} persones calen ${g} g de farina. Quants en calen per a ${f(b)}?`, g * b / a, { u: ' g' }) }],
  ['Potes', 6, 15, n => { const g = ent(2, S(n, 6, 30)), c = ent(2, S(n, 5, 25)); return N(n, `En un corral hi ha gallines i conills: ${g + c} caps i ${2 * g + 4 * c} potes. Quants conills hi ha?`, c, { mal: [g] }) }],
  ['Edats', 7, 15, n => { const x = ent(4, S(n, 10, 30)), d = ent(20, 32); return N(n, `La mare té ${d} anys més que la filla. Entre totes dues en tenen ${2 * x + d}. Quants anys té la filla?`, x, { mal: [x + d] }) }],
  ['Entre tots', 9, 15, n => { const a = ent(2, 6), b = a * tria([2, 3]), d = b * ent(1, S(n, 2, 5)); return N(n, `${a} pintors pinten un edifici en ${d} dies. Quants dies trigarien ${b} pintors, al mateix ritme?`, d * a / b, { mal: [d * b / a] }) }],
  ['Talls', 5, 14, n => { const k = ent(3, S(n, 6, 30)); return Math.random() < .5 ? N(n, `Vols partir una barra de ferro en ${k} trossos. Quants talls has de fer?`, k - 1, { mal: [k, k + 1] }) : N(n, `Quants arbres calen per posar-ne un cada 5 metres en un camí de ${5 * k} metres, comptant els dos extrems?`, k + 1, { mal: [k, k - 1] }) }],
  ['Estalviar', 3, 12, n => { const a = ent(2, S(n, 5, 40)), b = ent(5, S(n, 20, 300)), k = ent(3, S(n, 6, 24)); return N(n, `Tens ${b} € i cada setmana n'estalvies ${a}. Quants en tindràs d'aquí a ${k} setmanes?`, a * k + b, { u: ' €', mal: [a * k] }) }],
  ['Dos trens', 11, 15, n => { const a = 10 * ent(5, 11), b = 10 * ent(5, 11), h = ent(2, 5); return N(n, `Dos trens surten alhora, un cap a l'altre, a ${a} i ${b} km/h. Són a ${(a + b) * h} km. Quantes hores triguen a trobar-se?`, h, { u: ' h' }) }],
  ['Dues aixetes', 12, 15, n => { const [a, b, r] = tria([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [20, 30, 12], [12, 24, 8], [6, 30, 5], [15, 30, 10]]); return N(n, `Una aixeta omple un dipòsit en ${a} hores i una altra, en ${b}. Si s'obren totes dues, en quantes hores s'omple?`, r, { u: ' h', mal: [(a + b) / 2, a + b] }) }],
  ['El cargol', 10, 15, n => { const p = ent(3, 6), b = ent(1, p - 1), d = ent(3, S(n, 5, 12)), h = p + (d - 1) * (p - b); return N(n, `Un cargol puja una paret de ${h} metres. Cada dia en puja ${p} i cada nit en baixa ${b}. Quin dia arriba a dalt?`, d, { mal: [Math.ceil(h / (p - b))] }) }],
] },
{ id: 'm-unitats', ic: '⚖️', nom: 'Mesures', desc: 'Metres, quilos, litres i hores', l: [
  ['Metres i centímetres', 1, 8, n => { const a = n < 6 ? ent(1, S(n, 6, 30)) : ent(11, 99) / 10; return N(n, `Quants centímetres són ${f(a)} m?`, a * 100, { mal: [a * 10, a * 1000] }) }],
  ['Quilòmetres i metres', 2, 10, n => { const a = n < 6 ? ent(1, 20) : ent(11, 990) / 100; return N(n, `Quants metres són ${f(a)} km?`, a * 1000, { mal: [a * 100, a * 1e4] }) }],
  ['Quilos i grams', 2, 11, n => { const a = n < 5 ? ent(1, 9) : ent(1, 39) / 4; return N(n, `Quants grams són ${f(a)} kg?`, a * 1000, { mal: [a * 100, a * 1e4] }) }],
  ['Litres', 3, 12, n => { const a = n < 6 ? ent(1, 9) / 2 : ent(2, 60) / 20; return tria([() => N(n, `Quants mil·lilitres són ${f(a)} l?`, a * 1000, { mal: [a * 100] }), () => N(n, `Quants centilitres són ${f(a)} l?`, a * 100, { mal: [a * 10, a * 1000] })])() }],
  ['Hores i minuts', 1, 10, n => { const h = ent(1, S(n, 3, 12)), m = n < 4 ? 0 : 5 * ent(1, 11); return N(n, `Quants minuts són ${h} h${m ? ` i ${m} min` : ''}?`, h * 60 + m, { mal: [h * 100 + m] }) }],
  ['Minuts i segons', 3, 12, n => { const h = ent(1, S(n, 3, 15)), m = 5 * ent(1, 11); return N(n, `Quants segons són ${h} min i ${m} s?`, h * 60 + m, { mal: [h * 100 + m] }) }],
  ['Dies i hores', 3, 12, n => { const d = ent(2, S(n, 3, 14)); return tria([() => N(n, `Quantes hores són ${d} dies?`, d * 24), () => N(n, `Quants dies són ${d * 3} setmanes?`, d * 21)])() }],
  ['Quant ha durat?', 5, 14, n => { const a = ent(8, 18) * 60 + 5 * ent(0, 11), d = 5 * ent(3, S(n, 12, 60)), h = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; return N(n, `Una pel·lícula comença a les ${h(a)} i acaba a les ${h(a + d)}. Quants minuts dura?`, d, { u: ' min', mal: [d + 40, d - 40] }) }],
  ['Tones', 5, 13, n => { const a = ent(2, 95) / 10; return N(n, `Quants quilos són ${f(a)} tones?`, a * 1000, { mal: [a * 100, a * 1e4] }) }],
  ['Metres quadrats', 9, 15, n => { const a = ent(2, S(n, 9, 40)) / tria([1, 2]); return N(n, `Quants cm² són ${f(a)} m²?`, a * 1e4, { mal: [a * 100, a * 1000] }) }],
  ['Volum i litres', 9, 15, n => { const a = ent(2, S(n, 9, 60)) / tria([1, 2, 4]); return N(n, `Quants litres caben en ${f(a)} m³?`, a * 1000, { mal: [a * 100, a * 10] }) }],
  ['Velocitats', 11, 15, n => { const a = ent(2, 15); return Math.random() < .5 ? N(n, `Quants m/s són ${f(a * 18)} km/h?`, a * 5) : N(n, `Quants km/h són ${a * 5} m/s?`, a * 18) }],
  ['El més llarg', 4, 12, n => { const m = new Map(); while (m.size < quants(n)) { const x = ent(2, 90) * 10; m.set(x, tria([x + ' cm', f(x / 100) + ' m', x * 10 + ' mm', f(x / 1e5) + ' km'].slice(0, n < 7 ? 2 : 4))) } return T(n, 'Quina mida és la més llarga?', m.get(Math.max(...m.keys())), [...m.values()]) }],
] },
{ id: 'm-geo', ic: '📏', nom: 'Geometria amb números', desc: 'Angles, cercles i volums', l: [
  ['Quants costats?', 1, 6, n => { const l = [['un triangle', 3], ['un quadrat', 4], ['un pentàgon', 5], ['un hexàgon', 6], ['un heptàgon', 7], ['un octàgon', 8], ['un decàgon', 10], ['un dodecàgon', 12]], x = tria(l.slice(0, S(n, 4, 14))); return N(n, `Quants costats té ${x[0]}?`, x[1], { min: 2 }) }],
  ['Fins a l\'angle recte', 3, 10, n => { const a = ent(1, 17) * 5 + (n > 6 ? ent(0, 4) : 0); return N(n, `Dos angles junts fan un angle recte (90°). Un fa ${a}°. Quant fa l'altre?`, 90 - a, { u: '°', mal: [180 - a] }) }],
  ['Fins a l\'angle pla', 4, 11, n => { const a = ent(2, 34) * 5 + (n > 6 ? ent(0, 4) : 0); return N(n, `Dos angles junts fan una línia recta (180°). Un fa ${a}°. Quant fa l'altre?`, 180 - a, { u: '°', mal: [360 - a, Math.abs(90 - a)] }) }],
  ['Volum d\'una capsa', 5, 13, n => { const l = rep(3, () => ent(2, S(n, 4, 14))); return N(n, `Quin volum té una capsa de ${l.join(' × ')} cm?`, l[0] * l[1] * l[2], { u: ' cm³', mal: [l[0] + l[1] + l[2]] }) }],
  ['Cares, arestes i vèrtexs', 5, 13, n => { const c = tria([['un cub', 6, 12, 8], ['una piràmide de base quadrada', 5, 8, 5], ['un tetraedre', 4, 6, 4], ['un prisma triangular', 5, 9, 6], ['un prisma hexagonal', 8, 18, 12], ['un octaedre', 8, 12, 6]].slice(0, S(n, 2, 6))), i = ent(1, 3); return N(n, `Quant${i < 3 ? 'e' : ''}s ${['', 'cares', 'arestes', 'vèrtexs'][i]} té ${c[0]}?`, c[i], { min: 2, mal: [c[1], c[2], c[3]] }) }],
  ['El diàmetre i el radi', 3, 9, n => { const r = ent(2, S(n, 9, 60)); return Math.random() < .5 ? N(n, `Un cercle té ${r} cm de radi. Quant fa el diàmetre?`, 2 * r, { u: ' cm' }) : N(n, `Un cercle té ${2 * r} cm de diàmetre. Quant fa el radi?`, r, { u: ' cm' }) }],
  ['La volta al cercle', 8, 15, n => { const r = ent(1, S(n, 5, 30)); return N(n, `Quant fa la volta a un cercle de ${r} cm de radi? (π ≈ 3,14)`, 6.28 * r, { u: ' cm', mal: [3.14 * r, 3.14 * r * r] }) }],
  ['L\'àrea del cercle', 9, 15, n => { const r = ent(1, S(n, 4, 20)); return N(n, `Quina àrea té un cercle de ${r} cm de radi? (π ≈ 3,14)`, 3.14 * r * r, { u: ' cm²', mal: [6.28 * r, 3.14 * r] }) }],
  ['Angles d\'un polígon', 10, 15, n => { const k = ent(4, S(n, 6, 14)); return N(n, `Quant sumen tots els angles de dins d'un polígon de ${k} costats?`, 180 * (k - 2), { u: '°', mal: [180 * k, 360] }) }],
  ['Diagonals', 11, 15, n => { const k = ent(4, S(n, 6, 14)); return N(n, `Quantes diagonals té un polígon de ${k} costats?`, k * (k - 3) / 2, { mal: [k, k * (k - 3), k * (k - 1) / 2] }) }],
  ['La superfície del cub', 9, 15, n => { const a = ent(2, S(n, 5, 15)); return N(n, `Quants cm² de paper calen per folrar un cub de ${a} cm de costat?`, 6 * a * a, { mal: [a ** 3, 4 * a * a] }) }],
  ['Escales i mapes', 8, 15, n => { const e = tria([1000, 5000, 10000, 25000, 50000]), c = ent(2, 15); return N(n, `En un mapa a escala 1:${f(e)}, dos pobles són a ${c} cm. Quants metres hi ha de veritat?`, e * c / 100, { u: ' m', mal: [e * c / 10, e * c / 1000] }) }],
  ['El costat del quadrat', 6, 14, n => { const a = ent(2, S(n, 8, 25)); return Math.random() < .5 ? N(n, `Un quadrat té ${a * a} cm² d'àrea. Quant fa cada costat?`, a, { u: ' cm', mal: [a * a / 4] }) : N(n, `El perímetre d'un quadrat fa ${4 * a} cm. Quina àrea té? (El perímetre és la suma de tots els costats.)`, a * a, { u: ' cm²' }) }],
  ['La diagonal', 11, 15, n => { const [a, b, c] = tria([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]]); return N(n, `Quant fa la diagonal d'un rectangle de ${a} × ${b} cm?`, c, { u: ' cm', mal: [a + b] }) }],
] },
{ id: 'm-atzar', ic: '🎲', nom: 'Dades i atzar', desc: 'Mitjanes, gràfics i daus', l: [
  ['El gràfic', 1, 9, n => { const noms = ['dl.', 'dt.', 'dc.', 'dj.', 'dv.', 'ds.'].slice(0, S(n, 3, 8) > 6 ? 6 : S(n, 3, 8)), v = difs(noms.length, 1, S(n, 7, 18)), M = Math.max(...v), m = Math.min(...v), d = barres(noms, v); return tria([() => T(n, 'Quin dia es van vendre més pans?', noms[v.indexOf(M)], noms, { dib: d }), () => T(n, 'Quin dia es van vendre menys pans?', noms[v.indexOf(m)], noms, { dib: d }), () => N(n, 'Quants pans es van vendre en total?', v.reduce((a, b) => a + b), { dib: d }), () => N(n, `Quants pans més es van vendre el ${noms[v.indexOf(M)]} que el ${noms[v.indexOf(m)]}?`, M - m, { dib: d })])() }],
  ['La mitjana', 4, 14, n => { const k = S(n, 2, 6), m = ent(4, S(n, 9, 60)), l = rep(k - 1, () => m + ent(-3, 3)), u = m * k - l.reduce((a, b) => a + b, 0); return u < 0 ? N(n, 'Quina és la mitjana de 4 i 6?', 5) : N(n, `Quina és la mitjana de ${barreja([...l, u]).join(', ')}?`, m) }],
  ['La mediana', 6, 14, n => { const l = difs(2 * S(n, 1, 4) + 1, 1, S(n, 15, 99)); return T(n, `Quina és la mediana (el del mig, un cop ordenats) de ${l.join(', ')}?`, [...l].sort((a, b) => a - b)[(l.length - 1) / 2], l) }],
  ['La moda', 3, 11, n => { const l = difs(S(n, 3, 7), 1, 30), m = l[0]; return T(n, `Quina és la moda (el que surt més) de ${barreja([...l, m, ...(n > 6 ? [m, l[1]] : [])]).join(', ')}?`, m, l) }],
  ['El rang', 4, 12, n => { const l = difs(S(n, 3, 8), 1, S(n, 20, 200)); return N(n, `Quina diferència hi ha entre el més gran i el més petit de ${l.join(', ')}?`, Math.max(...l) - Math.min(...l)) }],
  ['El dau', 4, 12, n => { const [q, r] = tria([['un 6', 1], ['un número parell', 3], ['un número més gran que 4', 2], ['un número més petit que 6', 5], ['un múltiple de 3', 2], ['un número primer', 3]]); return T(n, `Tires un dau. Quina probabilitat hi ha que surti ${q}?`, fr(r, 6), ['1/6', '1/2', '1/3', '5/6', '2/3', '1/4', '1/5']) }],
  ['Boles de colors', 5, 14, n => { const a = ent(1, S(n, 4, 12)), b = ent(1, S(n, 4, 12)), c = n > 8 ? ent(1, 9) : 0; return F(n, `En una bossa hi ha ${a} boles vermelles, ${b} de blaves${c ? ` i ${c} de verdes` : ''}. En treus una sense mirar. Quina probabilitat hi ha que sigui vermella?`.replace(/^En una bossa hi ha 1 boles vermelles/, 'En una bossa hi ha 1 bola vermella').replace(', 1 de blaves', ', 1 de blava').replace(' i 1 de verdes', ' i 1 de verda'), a, a + b + c, [[a, b + c], [b, a + b + c]]) }],
  ['Monedes', 7, 15, n => { const k = ent(2, S(n, 2, 6)); return T(n, `Tires ${k} monedes. Quina probabilitat hi ha que totes surtin cara?`, `1/${2 ** k}`, [k, 2 * k, 2 ** (k + 1), 2 ** (k - 1), k * k + 1].filter(x => x != 2 ** k).map(x => `1/${x}`)) }],
  ['Vestir-se', 3, 11, n => { const a = ent(2, S(n, 4, 12)), b = ent(2, S(n, 3, 9)), c = n > 7 ? ent(2, 4) : 0; return N(n, `Tens ${a} camises${c ? ',' : ' i'} ${b} pantalons${c ? ` i ${c} barrets` : ''}. De quantes maneres et pots vestir?`, a * b * (c || 1), { mal: [a + b + c] }) }],
  ['Fer cua', 8, 15, n => { const k = ent(3, S(n, 4, 7)); return N(n, `De quantes maneres es poden posar en fila ${k} persones?`, [1, 1, 2, 6, 24, 120, 720, 5040][k], { mal: [k * k, 2 ** k, k * (k - 1)] }) }],
  ['Encaixades de mans', 8, 15, n => { const k = ent(4, S(n, 6, 20)); return N(n, `${k} persones es donen la mà, cadascuna amb totes les altres. Quantes encaixades hi ha?`, k * (k - 1) / 2, { mal: [k * (k - 1), k * k, 2 * k] }) }],
  ['Dos daus', 10, 15, n => { const s = ent(2, 12), r = 6 - Math.abs(7 - s); return F(n, `Tires dos daus. Quina probabilitat hi ha que sumin ${s}?`, r, 36, [[1, 6], [1, 12], [1, 11], [r + 1, 36], [s, 36]]) }],
  ['El número que falta', 9, 15, n => { const k = S(n, 3, 6), m = ent(10, S(n, 15, 50)), l = rep(k - 1, () => m + ent(-4, 4)), x = m * k - l.reduce((a, b) => a + b, 0); return x < 1 ? N(n, 'La mitjana de dos números és 10. Un és 8. Quin és l\'altre?', 12) : N(n, `La mitjana de ${k} números és ${m}. En saps ${k - 1}: ${l.join(', ')}. Quin és l'altre?`, x) }],
] },
{ id: 'm-curiosos', ic: '✨', nom: 'Números curiosos', desc: 'Romans, binaris, Fibonacci...', l: [
  ['Llegir números romans', 2, 13, n => { const x = ent(1, [12, 20, 50, 100, 500, 2030][S(n, 0, 5)]); return N(n, `Quin número és ${roma(x)}?`, x, { min: 1 }) }],
  ['Escriure números romans', 3, 14, n => { const M = [12, 20, 50, 100, 500, 2030][S(n, 0, 5)], x = ent(3, M); return T(n, `Com s'escriu ${x} amb números romans?`, roma(x), genera(8, () => { const y = Math.max(1, x + tria([-10, -5, -2, -1, 1, 2, 4, 5, 10, 40])); return y != x ? roma(y) : null })) }],
  ['Quadrats màgics', 5, 15, n => { const k = ent(1, S(n, 1, 6)), a = ent(0, S(n, 2, 20)); let q = [2, 7, 6, 9, 5, 1, 4, 3, 8].map(x => x * k + a); if (Math.random() < .5) q = [0, 3, 6, 1, 4, 7, 2, 5, 8].map(i => q[i]); if (Math.random() < .5) q = [2, 1, 0, 5, 4, 3, 8, 7, 6].map(i => q[i]); const i = ent(0, 8), amaga = new Set([i, ...(n > 8 ? [(i + 4) % 9] : [])]); return N(n, 'Totes les files, columnes i diagonals sumen igual. Quin número va al «?»?', q[i], { dib: `<svg viewBox="-3 -3 156 156" role="img" aria-label="Quadrat màgic">${q.map((x, j) => `<rect class="${j == i ? 'forma' : 'tros'}" x="${j % 3 * 50}" y="${Math.floor(j / 3) * 50}" width="50" height="50" style="stroke-width:2"/><text x="${j % 3 * 50 + 25}" y="${Math.floor(j / 3) * 50 + 26}" font-size="21" text-anchor="middle" dominant-baseline="central"${j == i ? ' style="fill:#10262e"' : ''}>${j == i ? '?' : amaga.has(j) ? '' : x}</text>`).join('')}</svg>` }) }],
  ['Fibonacci', 5, 14, n => { const F_ = [1, 1]; while (F_.length < 20) F_.push(F_.at(-1) + F_.at(-2)); const i = ent(2, S(n, 4, 12)); return N(n, `Cada número és la suma dels dos d'abans: ${F_.slice(i, i + 4).join(', ')}… Quin ve després?`, F_[i + 4]) }],
  ['Suma de xifres', 2, 11, n => { const l = rep(S(n, 2, 8), () => ent(1, 9)); return N(n, `Quant sumen les xifres de ${f(+l.join(''))}?`, l.reduce((a, b) => a + b)) }],
  ['Capicues', 3, 12, n => { const p = S(n, 1, 3), g = () => { const l = rep(p, () => ent(1, 9)), m = n % 2 ? [ent(0, 9)] : []; return +[...l, ...m, ...[...l].reverse()].join('') }, esC = x => String(x) == [...String(x)].reverse().join(''); return T(n, 'Quin número es llegeix igual del dret i del revés?', f(g()), genera(8, () => { const x = g() + tria([1, 10, -1, 9]); return x > 9 && !esC(x) ? f(x) : null })) }],
  ['De binari a decimal', 9, 15, n => { const x = ent(2, S(n, 7, 63)); return N(n, `En binari (només zeros i uns), quin número és ${x.toString(2)}?`, x) }],
  ['De decimal a binari', 10, 15, n => { const x = ent(3, S(n, 9, 63)); return T(n, `Com s'escriu ${x} en binari?`, x.toString(2), genera(8, () => { const y = Math.max(1, x + ent(-5, 5)); return y != x ? y.toString(2) : null })) }],
  ['Sumar de l\'1 fins a…', 7, 15, n => { const k = ent(4, S(n, 8, 100)); return N(n, `Quant fan 1 + 2 + 3 + … + ${k}?`, k * (k + 1) / 2, { mal: [k * k, k * (k + 1), k * (k - 1) / 2] }) }],
  ['Números triangulars', 6, 14, n => { const i = ent(1, S(n, 3, 12)), t = x => x * (x + 1) / 2; return N(n, `Són els números triangulars: ${[0, 1, 2, 3].map(j => t(i + j)).join(', ')}… Quin ve després?`, t(i + 4)) }],
  ['Un terme molt llunyà', 8, 15, n => { const a = ent(1, 12), d = ent(2, S(n, 5, 13)), k = tria(n < 11 ? [10, 20] : [25, 50, 100]); return N(n, `${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}… Quin serà el número de la posició ${k}?`, a + (k - 1) * d, { mal: [a + k * d, k * d] }) }],
  ['Factorials', 9, 15, n => { const k = ent(3, S(n, 5, 8)); return N(n, `5! vol dir 5 × 4 × 3 × 2 × 1. Quant fa ${k}!?`, rep(k, () => 0).reduce((p, _, i) => p * (i + 1), 1), { mal: [k * k, k * (k + 1) / 2] }) }],
  ['L\'última xifra', 11, 15, n => { const a = tria([2, 3, 7, 8, 4, 9]), k = ent(5, S(n, 10, 60)); let r = 1; for (let i = 0; i < k; i++) r = r * a % 10; return T(n, `Quina és l'última xifra de ${a}${sup(k)}?`, r, [...Array(10).keys()]) }],
  ['Operació inventada', 9, 15, n => { const [a, b, c, d] = rep(4, () => ent(2, 9)), [t, g] = tria([['a ★ b = a × b + a', (a, b) => a * b + a], ['a ★ b = a + 2 × b', (a, b) => a + 2 * b], ['a ★ b = a × a − b', (a, b) => a * a - b], ['a ★ b = (a + b) × 2', (a, b) => (a + b) * 2]]); return N(n, `Si ${t}, quant fa ${a} ★ ${b}?`, g(a, b), { neg: g(a, b) < 0, mal: [a * b, a + b] }) }],
] },
];
// Els exercicis d'un tema que toquen a un nivell (si n'hi ha pocs, també els que hi són a prop)
export function perNivell(l, n) { const d = x => Math.max(x[1] - n, n - x[2], 0), r = l.filter(x => !d(x)); return r.length > 3 ? r : [...l].sort((a, b) => d(a) - d(b)).slice(0, 4) }
