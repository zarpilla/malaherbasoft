// Punts, rangs, setmana i medalles. Tot suma i res no es perd mai: ni punts per dies sense jugar ni per errors.
// Els dies són números de dia seguits (hora local), i es guarden a D.dies = { dia: punts }.
export const RANGS = [[0, '🌰', 'Llavor'], [100, '🌱', 'Brot'], [300, '🪴', 'Planta'], [700, '🌷', 'Flor'], [1500, '🌻', 'Gira-sol'], [3000, '🌳', 'Arbre'], [6000, '🍎', 'Fruiter'], [10000, '🫒', 'Olivera'], [16000, '🌲', 'Pi centenari'], [25000, '🏞️', 'Bosc'], [50000, '🏔️', 'Muntanya'], [100000, '⭐', 'Estrella']];
export const PAUSA = 20; // una pausa activa val sempre igual: ni pel nivell, ni per les repeticions, ni per anar de pressa, ni per acabar-la
export const PRIMER = 60, SOSTRE = 300; // objectiu del primer dia, i màxim que es demana: superar-se cada dia no ha de voler dir jugar cada dia més hores
export const diaDe = d => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
export const dilluns = dia => dia - (dia + 3) % 7;
export const rang = p => { const i = RANGS.findLastIndex(r => p >= r[0]); return { i, ic: RANGS[i][1], nom: RANGS[i][2], des: RANGS[i][0], seguent: RANGS[i + 1] } };
export const setmana = (D, dia) => Array.from({ length: 7 }, (_, i) => dilluns(dia) + i in D.dies);
export function objectiu(D, dia) { const abans = Object.keys(D.dies).map(Number).filter(x => x < dia), u = abans.length ? Math.max(...abans) : null, p = u === null ? 0 : D.dies[u]; return { ultim: u, punts: p, cal: u === null ? PRIMER : Math.min(p + 1, SOSTRE) } }
const dies = D => Object.keys(D.dies).length;
// Medalles: [id, dibuix, nom, com es guanya, (D, x) => [en porta, en calen]], per temes. x és el joc que s'acaba d'acabar (buit quan només es miren).
// Són per a mesos: el primer dia en cauen dues o tres i després van a poc a poc. Moltes compten dies diferents, i així no es poden fer totes en una tarda
// (prova-premis.mjs simula mig any de partides i mira que el ritme sigui aquest).
const ara = c => [c ? 1 : 0, 1], bons = (D, q, id) => [D.comptes.dB[id] || 0, q], fins = (D, n, ...ids) => [ids.filter(id => (D.comptes.max[id] || 0) >= n).length, ids.length], alts = (D, n, q) => [Object.values(D.comptes.max).filter(v => v >= n).length, q];
const data = (x, ...l) => ara(x.data && l.includes(`${x.data.getDate()}/${x.data.getMonth() + 1}`)), un = (x, id, n, tipus) => ara(x.id == id && (!tipus || x.tipus == tipus) && x.nivell >= n && x.nota > 0);
export const TEMES = [
  ['Per començar', [
    ['primer', '🎉', 'Benvinguda', 'Acaba el primer joc', D => ara(D.comptes.jocs)], ['tasta', '🥄', 'Un tastet', 'Prova 5 jocs diferents', D => [Object.keys(D.comptes.max).length, 5]],
    ['avui', '✅', 'Els tres d\'avui', 'Fes els tres jocs de «Per avui»', (D, x) => ara(x.tots)], ['s5', '🎖️', 'Bona setmana', 'Juga 5 dies d\'una mateixa setmana', (D, x) => [x.set || 0, 5]]]],
  ['De números', [
    ['pastisser2', '🍕', 'Mestre del pastís', 'Fes bé Fraccions en 15 dies diferents', D => bons(D, 15, 'm-fraccions')], ['botiga2', '💶', 'A la botiga', 'Fes bé Monedes en 15 dies diferents', D => bons(D, 15, 'monedes')],
    ['rebaixes2', '🏷️', 'Rei de les rebaixes', 'Fes bé Percentatges en 20 dies diferents', D => bons(D, 20, 'm-percent')], ['rellotger2', '🕓', 'Mans de rellotger', 'Fes bé El rellotge en 15 dies diferents', D => bons(D, 15, 'rellotge')],
    ['roma2', '🏛️', 'Com els romans', 'A Números curiosos, fes «Llegir números romans» a nivell 7, gairebé sense errors', (D, x) => un(x, 'm-curiosos', 7, 'Llegir números romans')], ['einstein2', '🧪', 'Com l\'Einstein', 'Fes bé unes Equacions de nivell 9', D => fins(D, 9, 'm-algebra')]]],
  ['De paraules', [
    ['dites2', '👵', 'Savi de les dites', 'Fes bé Dites en 20 dies diferents', D => bons(D, 20, 'dites')], ['mestra2', '🍎', 'Sense faltes', 'Fes una Ortografia de nivell 8, gairebé sense errors', (D, x) => un(x, 'l-ortografia', 8)],
    ['poeta2', '🪶', 'Ànima de poeta', 'Fes bé Jugar amb les paraules en 20 dies diferents', D => bons(D, 20, 'l-lletres')], ['flor2', '🌼', 'Tots els pètals', 'Fes bé La margarida en 15 dies diferents', D => bons(D, 15, 'margarida')],
    ['espia2', '🕵️', 'Agent secret', 'A Enginy, fes «Missatge secret» a nivell 8, gairebé sense errors', (D, x) => un(x, 'e-enginy', 8, 'Missatge secret')], ['ciencia2', '📚', 'Pou de ciència', 'Fes bé Cultura general en 30 dies diferents', D => bons(D, 30, 'cultura')]]],
  ['De cap i de vista', [
    ['elefant2', '🐘', 'Memòria d\'elefant', 'Fes bé els tres jocs de Memòria a nivell 7', D => fins(D, 7, 'parelles', 'compra', 'ordre')], ['linx2', '👁️', 'Ull de linx', 'Fes bé El diferent i la Sopa de lletres a nivell 9', D => fins(D, 9, 'diferent', 'sopa')],
    ['detectiu2', '🔎', 'Detectiu', 'Fes bé El codi secret i Qui és qui a nivell 8', D => fins(D, 8, 'codi', 'quiesqui')], ['arquitecte2', '🏗️', 'Arquitecte', 'Fes bé Les torres, Compta els cubs i El cub desplegat a nivell 8', D => fins(D, 8, 'torres', 'cubs', 'cub')],
    ['sudoku2', '🧩', 'Sudoku dels grossos', 'Fes bé un sudoku de nivell 8', D => fins(D, 8, 'sudoku')], ['ratlla2', '🤖', 'Més llest que la màquina', 'Guanya l\'ordinador al Quatre en ratlla 25 vegades', D => [D.comptes.guanyades, 25]]]],
  ['D\'explorar', [
    ['explora2', '🧭', 'Cul inquiet', 'Prova 25 jocs diferents', D => [Object.keys(D.comptes.max).length, 25]], ['volta2', '🗺️', 'La volta al món', 'Prova 54 jocs diferents', D => [Object.keys(D.comptes.max).length, 54]],
    ['arc2', '🌈', 'Arc de Sant Martí', 'Juga a tots sis grups en un sol dia, 5 vegades', D => bons(D, 5, '_arc')], ['cafe2', '☕', 'Bona companyia', 'Feu-la petar en 10 dies diferents', D => bons(D, 10, 'converses')]]],
  ['De caràcter', [
    ['torna2', '💪', 'No em rendeixo', '20 vegades, torna a un joc que t\'ha costat i que surti bé', D => [D.comptes.revenges, 20]], ['ratxa2', '🔥', 'En ratxa', 'Fes 8 jocs seguits de nivell 5 o més, gairebé sense errors', D => [D.comptes.ratxa, 8]],
    ['supera2', '📈', 'Sempre amunt', 'Supera l\'últim dia 40 vegades', D => [D.comptes.superats, 40]], ['avui2', '🗝️', 'Paraula donada', 'Fes els tres jocs de «Per avui» en 40 dies diferents', D => bons(D, 40, '_avui')],
    ['alt2', '🦅', 'Molt amunt', 'Fes bé 15 jocs diferents a nivell 8', D => alts(D, 8, 15)], ['geni2', '👑', 'Geni', 'Fes bé 20 jocs diferents a nivell 10', D => alts(D, 10, 20)]]],
  ['De cada dia', [
    ['mati2', '🐓', 'Amb el gall', 'Juga abans de les 9 del matí en 15 dies diferents', D => bons(D, 15, '_mati')], ['migdia2', '🍲', 'Fent gana', 'Juga entre les 12 i les 2 del migdia en 15 dies diferents', D => bons(D, 15, '_migdia')],
    ['retorn', '🤗', 'Quina alegria veure\'t!', 'Torna a jugar després d\'uns quants dies sense venir', (D, x) => ara(x.fora >= 5)], ['d30', '🌙', 'Una lluna sencera', 'Juga 30 dies diferents', D => [dies(D), 30]],
    ['setmanes', '🗓️', 'Costum de la casa', 'Fes 10 setmanes de 5 dies', D => bons(D, 10, '_setmana')], ['d150', '☀️', 'Cent cinquanta dies', 'Juga 150 dies diferents', D => [dies(D), 150]]]],
  ['De festa', [
    ['reis', '🐪', 'Els Reis', 'Juga el 5 o el 6 de gener', (D, x) => data(x, '5/1', '6/1')], ['santjordi', '🌹', 'Sant Jordi', 'Juga el 23 d\'abril', (D, x) => data(x, '23/4')],
    ['santjoan', '🎆', 'Sant Joan', 'Juga el 23 o el 24 de juny', (D, x) => data(x, '23/6', '24/6')], ['castanya', '🌰', 'La castanyada', 'Juga el 31 d\'octubre o l\'1 de novembre', (D, x) => data(x, '31/10', '1/11')],
    ['nadal', '🎄', 'Nadal', 'Juga el dia de Nadal o de Sant Esteve', (D, x) => data(x, '25/12', '26/12')], ['capdany', '🍇', 'Cap d\'any', 'Juga el 31 de desembre o l\'1 de gener', (D, x) => data(x, '31/12', '1/1')]]]];
export const MEDALLES = TEMES.flatMap(t => t[1]);
// Les d'abans ja no es guanyen, però qui en tenia alguna la conserva
export const ANTIGUES = [['pastisser', '🍕', 'Mestre del pastís'], ['botiga', '💶', 'A la botiga'], ['rebaixes', '🏷️', 'Rei de les rebaixes'], ['rellotger', '🕓', 'Mans de rellotger'], ['roma', '🏛️', 'Com els romans'], ['einstein', '🧪', 'Com l\'Einstein'], ['dites', '👵', 'Savi de les dites'], ['mestra', '🍎', 'Sense faltes'], ['poeta', '🪶', 'Ànima de poeta'], ['flor', '🌼', 'Tots els pètals'], ['espia', '🕵️', 'Agent secret'], ['bibliotecari', '📚', 'Pou de ciència'], ['elefant', '🐘', 'Memòria d\'elefant'], ['linx', '👁️', 'Ull de linx'], ['detectiu', '🔎', 'Detectiu'], ['arquitecte', '🏗️', 'Arquitecte'], ['sudoku', '🧩', 'Sudoku dels grossos'], ['ratlla', '🤖', 'Més llest que la màquina'], ['explora10', '🧭', 'Cul inquiet'], ['explora30', '🗺️', 'La volta al món'], ['arc', '🌈', 'Arc de Sant Martí'], ['cafe', '☕', 'Bona companyia'], ['torna', '💪', 'No em rendeixo'], ['ratxa', '🔥', 'En ratxa'], ['supera', '📈', 'Més que l\'últim dia'], ['n10', '🦅', 'Molt amunt'], ['n15', '👑', 'Geni'], ['mati', '🐓', 'Amb el gall'], ['migdia', '🍲', 'Fent gana'], ['j10', '🥉', 'Deu jocs'], ['j50', '🥈', 'Cinquanta jocs'], ['j200', '🥇', 'Dos-cents jocs'], ['j1000', '🏆', 'Mil jocs'], ['d3', '📅', 'Tres dies'], ['d10', '🗓️', 'Deu dies'], ['d100', '☀️', 'Cent dies'], ['supera10', '🚀', 'Sempre amunt'], ['grups', '🎨', 'De tot una mica'], ['mates', '🧮', 'Cap de números'], ['llengua', '✍️', 'Bona lletra'], ['net10', '💎', 'Molt fi'], ['n5', '🧗', 'Cap amunt']];
const assolida = ([a, b]) => a >= b;
export function prepara(D) { D.punts ||= 0; D.dies ||= {}; D.medalles ||= {}; D.comptes = { jocs: 0, nets: 0, nivell: 0, superats: 0, ratxa: 0, grups: {}, bons: {}, max: {}, costa: {}, dB: {}, uB: {}, revenges: 0, guanyades: 0, ...D.comptes }; return D }
// Apunta un joc acabat i torna què s'ha guanyat
export function suma(D, { id, grup, nivell = 1, nota = 0 }, dia, perAvui, { data, tipus, pausa } = {}) { // comptes.max: nivell més alt fet bé de cada joc (0 si només s'ha provat); costa: jocs que l'últim cop han anat malament
  prepara(D); const o = objectiu(D, dia), abans = D.dies[dia] || 0, r0 = rang(D.punts).i, parts = [pausa ? ['Pausa activa', PAUSA] : ['Joc acabat', 10]];
  if (!pausa && nivell > 1) parts.push([`Nivell ${nivell}`, nivell * 3]);
  if (!pausa && nota >= 0) parts.push(nota > 0 ? ['Molt bon resultat', 10] : ['Bon resultat', 5]);
  if (!(dia in D.dies)) { D.dies[dia] = 0; const k = setmana(D, dia).filter(Boolean).length; parts.push([k > 1 ? `${k} dies aquesta setmana` : 'Primer dia de la setmana', k * 10]) }
  if (D.avui?.dia != dia) D.avui = { dia, fets: [] }; D.avui.grups = [...new Set([...(D.avui.grups || []), ...(pausa ? [] : [grup])])];
  let tots = false; if (perAvui.includes(id) && !D.avui.fets.includes(id)) { D.avui.fets.push(id); parts.push(['Joc de «Per avui»', 10]); if (perAvui.every(x => D.avui.fets.includes(x))) { tots = true; parts.push(['Els tres d\'avui, fets!', 20]) } }
  const punts = parts.reduce((a, p) => a + p[1], 0), c = D.comptes; D.punts += punts; D.dies[dia] += punts;
  if (!pausa) { // la pausa no és cap joc: no compta per a les medalles de jocs ni talla la ratxa
  c.jocs++; c.grups[grup] = (c.grups[grup] || 0) + 1; if (nota > 0) c.nets++; if (nota >= 0) c.nivell = Math.max(c.nivell, nivell);
  const revenja = nota >= 0 && !!c.costa[id]; if (nota < 0) c.costa[id] = 1; else { delete c.costa[id]; c.bons[id] = (c.bons[id] || 0) + 1 } c.max[id] = Math.max(c.max[id] || 0, nota >= 0 ? nivell : 0); c.ratxa = nota <= 0 ? 0 : c.ratxa + (nivell >= 5 ? 1 : 0);
  if (revenja) c.revenges++; if (id == 'ratlla' && nota > 0) c.guanyades++; }
  const marca = (k, si) => { if (si && c.uB[k] != dia) { c.uB[k] = dia; c.dB[k] = (c.dB[k] || 0) + 1 } }, hora = data?.getHours(), set = setmana(D, dia).filter(Boolean).length; // dies diferents que ha passat cada cosa
  marca(id, nota >= 0); marca('_avui', tots); marca('_arc', D.avui.grups.length >= 6); marca('_mati', hora >= 5 && hora < 9); marca('_migdia', hora == 12 || hora == 13); marca('_setmana', set == 5 && !abans);
  const superat = abans < o.cal && D.dies[dia] >= o.cal; if (superat && o.ultim !== null) c.superats++;
  const x = { set, tots, id, nota, nivell, tipus, data, fora: o.ultim === null || abans ? 0 : dia - o.ultim }, noves = MEDALLES.filter(m => !D.medalles[m[0]] && assolida(m[4](D, x))); for (const m of noves) D.medalles[m[0]] = dia;
  const r = rang(D.punts); return { punts, parts, superat, o, avui: D.dies[dia], noves, rang: r.i > r0 ? r : null };
}
