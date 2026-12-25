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
export const MEDALLES = [
  ['primer', '🎉', 'Benvinguda', 'Acaba el primer joc', D => D.comptes.jocs >= 1],
  ['j10', '🥉', 'Deu jocs', 'Acaba 10 jocs', D => D.comptes.jocs >= 10], ['j50', '🥈', 'Cinquanta jocs', 'Acaba 50 jocs', D => D.comptes.jocs >= 50],
  ['j200', '🥇', 'Dos-cents jocs', 'Acaba 200 jocs', D => D.comptes.jocs >= 200], ['j1000', '🏆', 'Mil jocs', 'Acaba 1.000 jocs', D => D.comptes.jocs >= 1000],
  ['d3', '📅', 'Tres dies', 'Juga 3 dies diferents', D => dies(D) >= 3], ['d10', '🗓️', 'Deu dies', 'Juga 10 dies diferents', D => dies(D) >= 10],
  ['d30', '🌙', 'Trenta dies', 'Juga 30 dies diferents', D => dies(D) >= 30], ['d100', '☀️', 'Cent dies', 'Juga 100 dies diferents', D => dies(D) >= 100],
  ['s5', '🎖️', 'Bona setmana', 'Juga 5 dies d\'una mateixa setmana', (D, x) => x.set >= 5],
  ['avui', '✅', 'Els tres d\'avui', 'Fes els tres jocs de «Per avui»', (D, x) => x.tots], ['supera', '📈', 'Més que l\'últim dia', 'Supera els punts de l\'últim dia', D => D.comptes.superats >= 1],
  ['supera10', '🚀', 'Sempre amunt', 'Supera l\'últim dia 10 vegades', D => D.comptes.superats >= 10], ['grups', '🎨', 'De tot una mica', 'Fes un joc de cada grup', D => Object.keys(D.comptes.grups).length >= 6],
  ['mates', '🧮', 'Cap de números', 'Acaba 50 jocs de matemàtiques', D => D.comptes.grups.Matemàtiques >= 50], ['llengua', '✍️', 'Bona lletra', 'Acaba 50 jocs de llengua', D => D.comptes.grups.Llengua >= 50],
  ['net10', '💎', 'Molt fi', 'Acaba 10 jocs gairebé sense errors', D => D.comptes.nets >= 10], ['n5', '🧗', 'Cap amunt', 'Acaba un joc de nivell 5', D => D.comptes.nivell >= 5],
  ['n10', '🦅', 'Molt amunt', 'Acaba un joc de nivell 10', D => D.comptes.nivell >= 10], ['n15', '👑', 'Geni', 'Acaba un joc de nivell 15', D => D.comptes.nivell >= 15]];
export function prepara(D) { D.punts ||= 0; D.dies ||= {}; D.medalles ||= {}; D.comptes = { jocs: 0, nets: 0, nivell: 0, superats: 0, grups: {}, ...D.comptes }; return D }
// Apunta un joc acabat i torna què s'ha guanyat
export function suma(D, { id, grup, nivell = 1, nota = 0 }, dia, perAvui) {
  prepara(D); const o = objectiu(D, dia), abans = D.dies[dia] || 0, r0 = rang(D.punts).i, parts = [['Joc acabat', 10]];
  if (nivell > 1) parts.push([`Nivell ${nivell}`, nivell * 2]);
  if (nota >= 0) parts.push(nota > 0 ? ['Molt bon resultat', 10] : ['Bon resultat', 5]);
  if (!(dia in D.dies)) { D.dies[dia] = 0; const k = setmana(D, dia).filter(Boolean).length; parts.push([k > 1 ? `${k} dies aquesta setmana` : 'Primer dia de la setmana', k * 10]) }
  if (D.avui?.dia != dia) D.avui = { dia, fets: [] };
  let tots = false; if (perAvui.includes(id) && !D.avui.fets.includes(id)) { D.avui.fets.push(id); parts.push(['Joc de «Per avui»', 10]); if (perAvui.every(x => D.avui.fets.includes(x))) { tots = true; parts.push(['Els tres d\'avui, fets!', 20]) } }
  const punts = parts.reduce((a, p) => a + p[1], 0), c = D.comptes; D.punts += punts; D.dies[dia] += punts;
  c.jocs++; c.grups[grup] = (c.grups[grup] || 0) + 1; if (nota > 0) c.nets++; if (nota >= 0) c.nivell = Math.max(c.nivell, nivell);
  const superat = abans < o.cal && D.dies[dia] >= o.cal; if (superat && o.ultim !== null) c.superats++;
  const x = { set: setmana(D, dia).filter(Boolean).length, tots }, noves = MEDALLES.filter(m => !D.medalles[m[0]] && m[4](D, x)); for (const m of noves) D.medalles[m[0]] = dia;
  const r = rang(D.punts); return { punts, parts, superat, o, avui: D.dies[dia], noves, rang: r.i > r0 ? r : null };
}
