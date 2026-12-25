// Punts, rangs, setmana i medalles. Tot suma i res no es perd mai: ni punts per dies sense jugar ni per errors.
// Els dies són números de dia seguits (hora local), i es guarden a D.dies = { dia: punts }.
export const RANGS = [[0, '🌰', 'Llavor'], [100, '🌱', 'Brot'], [300, '🪴', 'Planta'], [700, '🌷', 'Flor'], [1500, '🌻', 'Gira-sol'], [3000, '🌳', 'Arbre'], [6000, '🍎', 'Fruiter'], [10000, '🫒', 'Olivera'], [16000, '🌲', 'Pi centenari'], [25000, '🏞️', 'Bosc'], [50000, '🏔️', 'Muntanya'], [100000, '⭐', 'Estrella']];
export const PRIMER = 60, SOSTRE = 300; // objectiu del primer dia, i màxim que es demana: superar-se cada dia no ha de voler dir jugar cada dia més hores
export const diaDe = d => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
export const dilluns = dia => dia - (dia + 3) % 7;
export const rang = p => { const i = RANGS.findLastIndex(r => p >= r[0]); return { i, ic: RANGS[i][1], nom: RANGS[i][2], des: RANGS[i][0], seguent: RANGS[i + 1] } };
export const setmana = (D, dia) => Array.from({ length: 7 }, (_, i) => dilluns(dia) + i in D.dies);
export function objectiu(D, dia) { const abans = Object.keys(D.dies).map(Number).filter(x => x < dia), u = abans.length ? Math.max(...abans) : null, p = u === null ? 0 : D.dies[u]; return { ultim: u, punts: p, cal: u === null ? PRIMER : Math.min(p + 1, SOSTRE) } }
const dies = D => Object.keys(D.dies).length;
// Medalles: [id, dibuix, nom, com es guanya, (D, x) => [en porta, en calen]], per temes. x és el joc que s'acaba d'acabar (buit quan només es miren)
const be = (D, ...ids) => ids.reduce((a, id) => a + (D.comptes.bons[id] || 0), 0), prou = (D, q, ...ids) => [be(D, ...ids), q], ara = c => [c ? 1 : 0, 1];
const fins = (D, id, n) => ara((D.comptes.max[id] || 0) >= n), data = (x, ...l) => ara(x.data && l.includes(`${x.data.getDate()}/${x.data.getMonth() + 1}`)), un = (x, id, tipus) => ara(x.id == id && x.tipus == tipus && x.nota >= 0);
export const TEMES = [
  ['De números', [
    ['pastisser', '🍕', 'Mestre del pastís', 'Fes bé 3 jocs de Fraccions', D => prou(D, 3, 'm-fraccions')], ['botiga', '💶', 'A la botiga', 'Fes bé 3 jocs de Monedes', D => prou(D, 3, 'monedes')],
    ['rebaixes', '🏷️', 'Rei de les rebaixes', 'Fes bé 3 jocs de Percentatges', D => prou(D, 3, 'm-percent')], ['rellotger', '🕓', 'Mans de rellotger', 'Fes bé 3 jocs d\'El rellotge', D => prou(D, 3, 'rellotge')],
    ['roma', '🏛️', 'Com els romans', 'A Números curiosos, tria «Llegir números romans» i fes-ho bé', (D, x) => un(x, 'm-curiosos', 'Llegir números romans')], ['einstein', '🧪', 'Com l\'Einstein', 'Fes bé unes Equacions de nivell 10', D => fins(D, 'm-algebra', 10)]]],
  ['De paraules', [
    ['dites', '👵', 'Savi de les dites', 'Fes bé 3 jocs de Dites', D => prou(D, 3, 'dites')], ['mestra', '🍎', 'Sense faltes', 'Fes una Ortografia gairebé sense errors', (D, x) => ara(x.id == 'l-ortografia' && x.nota > 0)],
    ['poeta', '🪶', 'Ànima de poeta', 'Fes bé 3 jocs de Jugar amb les paraules', D => prou(D, 3, 'l-lletres')], ['flor', '🌼', 'Tots els pètals', 'Fes una Margarida gairebé sense errors', (D, x) => ara(x.id == 'margarida' && x.nota > 0)],
    ['espia', '🕵️', 'Agent secret', 'A Enginy, tria «Missatge secret» i fes-ho bé', (D, x) => un(x, 'e-enginy', 'Missatge secret')], ['bibliotecari', '📚', 'Pou de ciència', 'Fes bé 3 jocs de Cultura general', D => prou(D, 3, 'cultura')]]],
  ['De cap i de vista', [
    ['elefant', '🐘', 'Memòria d\'elefant', 'Fes bé un joc de Memòria de nivell 6', D => ara(['parelles', 'compra', 'ordre'].some(id => (D.comptes.max[id] || 0) >= 6))], ['linx', '👁️', 'Ull de linx', 'Fes bé El diferent i la Sopa de lletres', D => [['diferent', 'sopa'].filter(id => be(D, id)).length, 2]],
    ['detectiu', '🔎', 'Detectiu', 'Fes bé El codi secret i Qui és qui', D => [['codi', 'quiesqui'].filter(id => be(D, id)).length, 2]], ['arquitecte', '🏗️', 'Arquitecte', 'Fes bé Les torres, Compta els cubs i El cub desplegat', D => [['torres', 'cubs', 'cub'].filter(id => be(D, id)).length, 3]],
    ['sudoku', '🧩', 'Sudoku dels grossos', 'Fes bé un sudoku de nivell 6: ja és de nou per nou', D => fins(D, 'sudoku', 6)], ['ratlla', '🤖', 'Més llest que la màquina', 'Guanya l\'ordinador al Quatre en ratlla', (D, x) => ara(x.id == 'ratlla' && x.nota > 0)]]],
  ['D\'explorar', [
    ['explora10', '🧭', 'Cul inquiet', 'Prova 10 jocs diferents', D => [Object.keys(D.comptes.max).length, 10]], ['explora30', '🗺️', 'La volta al món', 'Prova 30 jocs diferents', D => [Object.keys(D.comptes.max).length, 30]],
    ['arc', '🌈', 'Arc de Sant Martí', 'Juga a 4 grups diferents en un sol dia', D => [D.avui?.grups?.length || 0, 4]], ['cafe', '☕', 'Bona companyia', 'Parleu de 5 preguntes a Fem-la petar', D => ara(D.comptes.max.converses)]]],
  ['De caràcter', [
    ['torna', '💪', 'No em rendeixo', 'Un joc que t\'ha costat, torna\'l a fer i que surti bé', (D, x) => ara(x.revenja)], ['ratxa', '🔥', 'En ratxa', 'Fes 3 jocs seguits gairebé sense errors', D => [D.comptes.ratxa, 3]],
    ['supera', '📈', 'Més que l\'últim dia', 'Supera els punts de l\'últim dia', D => ara(D.comptes.superats)], ['avui', '✅', 'Els tres d\'avui', 'Fes els tres jocs de «Per avui»', (D, x) => ara(x.tots)],
    ['n10', '🦅', 'Molt amunt', 'Fes bé un joc de nivell 10', D => ara(D.comptes.nivell >= 10)], ['n15', '👑', 'Geni', 'Fes bé un joc de nivell 15', D => ara(D.comptes.nivell >= 15)]]],
  ['De cada dia', [
    ['primer', '🎉', 'Benvinguda', 'Acaba el primer joc', D => ara(D.comptes.jocs)], ['mati', '🐓', 'Amb el gall', 'Acaba un joc abans de les 9 del matí', (D, x) => ara(x.data && x.data.getHours() >= 5 && x.data.getHours() < 9)],
    ['migdia', '🍲', 'Fent gana', 'Acaba un joc entre les 12 i les 2 del migdia', (D, x) => ara(x.data && [12, 13].includes(x.data.getHours()))], ['s5', '🎖️', 'Bona setmana', 'Juga 5 dies d\'una mateixa setmana', (D, x) => [x.set || 0, 5]],
    ['d30', '🌙', 'Trenta dies', 'Juga 30 dies diferents', D => [dies(D), 30]], ['retorn', '🤗', 'Quina alegria veure\'t!', 'Torna a jugar després d\'uns quants dies sense venir', (D, x) => ara(x.fora >= 5)]]],
  ['De festa', [
    ['reis', '🐪', 'Els Reis', 'Juga el 5 o el 6 de gener', (D, x) => data(x, '5/1', '6/1')], ['santjordi', '🌹', 'Sant Jordi', 'Juga el 23 d\'abril', (D, x) => data(x, '23/4')],
    ['santjoan', '🎆', 'Sant Joan', 'Juga el 23 o el 24 de juny', (D, x) => data(x, '23/6', '24/6')], ['castanya', '🌰', 'La castanyada', 'Juga el 31 d\'octubre o l\'1 de novembre', (D, x) => data(x, '31/10', '1/11')],
    ['nadal', '🎄', 'Nadal', 'Juga el dia de Nadal o de Sant Esteve', (D, x) => data(x, '25/12', '26/12')], ['capdany', '🍇', 'Cap d\'any', 'Juga el 31 de desembre o l\'1 de gener', (D, x) => data(x, '31/12', '1/1')]]]];
export const MEDALLES = TEMES.flatMap(t => t[1]);
// Les de la primera versió ja no es guanyen, però qui en tenia alguna la conserva
export const ANTIGUES = [['j10', '🥉', 'Deu jocs'], ['j50', '🥈', 'Cinquanta jocs'], ['j200', '🥇', 'Dos-cents jocs'], ['j1000', '🏆', 'Mil jocs'], ['d3', '📅', 'Tres dies'], ['d10', '🗓️', 'Deu dies'], ['d100', '☀️', 'Cent dies'], ['supera10', '🚀', 'Sempre amunt'], ['grups', '🎨', 'De tot una mica'], ['mates', '🧮', 'Cap de números'], ['llengua', '✍️', 'Bona lletra'], ['net10', '💎', 'Molt fi'], ['n5', '🧗', 'Cap amunt']];
const assolida = ([a, b]) => a >= b;
export function prepara(D) { D.punts ||= 0; D.dies ||= {}; D.medalles ||= {}; D.comptes = { jocs: 0, nets: 0, nivell: 0, superats: 0, ratxa: 0, grups: {}, bons: {}, max: {}, costa: {}, ...D.comptes }; return D }
// Apunta un joc acabat i torna què s'ha guanyat
export function suma(D, { id, grup, nivell = 1, nota = 0 }, dia, perAvui, { data, tipus } = {}) { // comptes.max: nivell més alt fet bé de cada joc (0 si només s'ha provat); costa: jocs que l'últim cop han anat malament
  prepara(D); const o = objectiu(D, dia), abans = D.dies[dia] || 0, r0 = rang(D.punts).i, parts = [['Joc acabat', 10]];
  if (nivell > 1) parts.push([`Nivell ${nivell}`, nivell * 2]);
  if (nota >= 0) parts.push(nota > 0 ? ['Molt bon resultat', 10] : ['Bon resultat', 5]);
  if (!(dia in D.dies)) { D.dies[dia] = 0; const k = setmana(D, dia).filter(Boolean).length; parts.push([k > 1 ? `${k} dies aquesta setmana` : 'Primer dia de la setmana', k * 10]) }
  if (D.avui?.dia != dia) D.avui = { dia, fets: [] }; D.avui.grups = [...new Set([...(D.avui.grups || []), grup])];
  let tots = false; if (perAvui.includes(id) && !D.avui.fets.includes(id)) { D.avui.fets.push(id); parts.push(['Joc de «Per avui»', 10]); if (perAvui.every(x => D.avui.fets.includes(x))) { tots = true; parts.push(['Els tres d\'avui, fets!', 20]) } }
  const punts = parts.reduce((a, p) => a + p[1], 0), c = D.comptes; D.punts += punts; D.dies[dia] += punts;
  c.jocs++; c.grups[grup] = (c.grups[grup] || 0) + 1; if (nota > 0) c.nets++; if (nota >= 0) c.nivell = Math.max(c.nivell, nivell);
  const revenja = nota >= 0 && !!c.costa[id]; if (nota < 0) c.costa[id] = 1; else { delete c.costa[id]; c.bons[id] = (c.bons[id] || 0) + 1 } c.max[id] = Math.max(c.max[id] || 0, nota >= 0 ? nivell : 0); c.ratxa = nota > 0 ? c.ratxa + 1 : 0;
  const superat = abans < o.cal && D.dies[dia] >= o.cal; if (superat && o.ultim !== null) c.superats++;
  const x = { set: setmana(D, dia).filter(Boolean).length, tots, id, nota, tipus, data, revenja, fora: o.ultim === null || abans ? 0 : dia - o.ultim }, noves = MEDALLES.filter(m => !D.medalles[m[0]] && assolida(m[4](D, x))); for (const m of noves) D.medalles[m[0]] = dia;
  const r = rang(D.punts); return { punts, parts, superat, o, avui: D.dies[dia], noves, rang: r.i > r0 ? r : null };
}
