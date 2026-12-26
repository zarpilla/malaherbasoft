// Les pauses actives: nivells, exercicis i com se'n tria una tanda. Aquí no hi ha res de pantalla (això és a pausa.js).
//
// ATENCIÓ: tots els valors d'aquest primer tros (repeticions, suport, edats, durades) són ORIENTATIUS i els ha de revisar un fisioterapeuta.
// Són tots aquí: canviant-los en aquest lloc, canvien a tot el joc.
export const NIVELLS = {
  suau: {
    nom: 'Suau', desc: '5 vegades cada exercici, amb l\'ajuda de les mans.', reps: 5, respiracions: 3, // respiracions: el que s'aguanta un exercici d'equilibri
    alcar: 'Ajuda\'t amb les mans.', suport: 'Agafa\'t bé al suport.', reptes: ['compta'], pilotaSempreSeu: true, estimul: 8, // estimul: segons entre un color o número i el següent
  },
  mitja: {
    nom: 'Mitjà', desc: '8 vegades cada exercici, amb un dit de suport.', reps: 8, respiracions: 4,
    alcar: 'Prova-ho sense les mans. Si et cal, ajuda-t\'hi.', suport: 'Recolza només un dit al suport.', reptes: ['categoria', 'parells', 'gestos'], estimul: 6,
  },
  actiu: {
    nom: 'Actiu', desc: '12 vegades cada exercici, amb el suport a prop.', reps: 12, respiracions: 5,
    alcar: 'Fes-ho sense les mans.', suport: 'Tingues el suport a prop, sense tocar-lo.', reptes: ['resta', 'colors', 'parells', 'gestos', 'pilota'], estimul: 4,
  },
};
// Nivell que es proposa el primer cop. Qui no s'aixeca sense les mans comença sempre pel suau; la resta, segons l'edat (des de quants anys, quin nivell)
export const PER_EDAT = [[80, 'suau'], [65, 'mitja'], [0, 'actiu']], SENSE_EDAT = 'mitja';
export const CADA = 3; // cada quants jocs acabats surt la pausa
export const DURADA = [180, 240]; // segons que ha de durar una pausa, comptant LLEGIR per cada exercici
export const LLEGIR = 20, RESPIRACIO = 5;

export const proposa = (edat, senseMans) => !senseMans ? 'suau' : edat ? PER_EDAT.find(x => edat >= x[0])[1] : SENSE_EDAT;

// --- Exercicis. text i seu (la versió asseguda) poden dependre del nivell. s: segons de cada repetició.
// aguanta: no es compten vegades sinó respiracions; costats: es fa un cop per banda; mig: el que es diu a mitja sèrie; nivells: si no hi és, a tots.
const seuRecte = 'Seu ben recte, amb els peus a terra.', terra = 'Si cau, no cal córrer a buscar-la.';
export const EXERCICIS = {
  alca: { bloc: 'forca', nom: 'Seu i alça\'t', s: 4, text: n => `Alça't de la cadira i torna a seure, a poc a poc. ${n.alcar}`, seu: 'Sense alçar-te: inclina\'t endavant, prem els peus a terra i torna enrere.' },
  escales: { bloc: 'forca', nom: 'Puja escales', s: 4, text: n => `Fes com si pugessis i baixessis escales, sense moure't de lloc: un genoll amunt i després l'altre. ${n.suport}`, seu: `${seuRecte} Aixeca un genoll i després l'altre.` },
  puntetes: { bloc: 'forca', nom: 'De puntetes', s: 4, text: n => `Posa't de puntetes a poc a poc i torna a baixar els talons. ${n.suport}`, seu: `${seuRecte} Aixeca els talons i torna'ls a baixar.` },
  junts: { bloc: 'equilibri', nom: 'Peus junts', aguanta: true, text: n => `Posa't de peu, amb els peus ben junts, i aguanta respirant a poc a poc. ${n.suport}`, seu: 'Seu ben recte, sense tocar el respatller i amb els peus junts, i aguanta.' },
  tandem: { bloc: 'equilibri', nom: 'Un peu davant de l\'altre', aguanta: true, costats: true, mig: 'Canvia de peu', text: n => `Posa un peu just davant de l'altre, com damunt d'una ratlla, i aguanta. Després, canvia de peu. ${n.suport}`, seu: 'Seu sense tocar el respatller. Posa un peu just davant de l\'altre i aguanta. Després, canvia de peu.' },
  coix: { bloc: 'equilibri', nom: 'A peu coix', nivells: ['mitja', 'actiu'], aguanta: true, costats: true, mig: 'Canvia de peu', text: n => `Aixeca un peu de terra, només una mica, i aguanta. Després, l'altre. ${n.suport}`, seu: `${seuRecte} Estira una cama endavant i aguanta. Després, l'altra.` },
  creuat: { bloc: 'equilibri', nom: 'Mà i genoll contrari', s: 4, mig: n => n.reps < 12 ? 'Canvia de mà' : '', text: n => `Aixeca un genoll i toca'l amb la mà contrària. ${n.suport} ${n.reps < 12 ? 'A la meitat, canvia de mà i de genoll.' : 'Ara un costat, ara l\'altre.'}`, seu: `${seuRecte} Aixeca un genoll i toca'l amb la mà contrària. Ara un costat, ara l'altre.` },
  marxa: { bloc: 'equilibri', nom: 'Camina sense avançar', s: 3, text: n => `Camina sense moure't de lloc, a poc a poc. ${n.suport}`, seu: `${seuRecte} Mou els peus com si caminessis.` },
  passa: { bloc: 'pilota', nom: 'De mà a mà', sempreSeu: true, s: 2, seu: 'Seu i passa\'t la pilota d\'una mà a l\'altra.' },
  vuit: { bloc: 'pilota', nom: 'Un vuit amb la pilota', sempreSeu: true, s: 5, seu: 'Seu i mou la pilota a poc a poc, dibuixant un vuit. Segueix-la només amb els ulls, sense moure el cap.' },
  amunt: { bloc: 'pilota', nom: 'Amunt i agafa-la', s: 2.5, mig: 'Ara, amb una mà', text: 'De peu, llança la pilota una mica amunt i agafa-la amb dues mans. A la meitat, prova-ho amb una.', seu: 'Seu. Llança la pilota una mica amunt i agafa-la amb dues mans. A la meitat, prova-ho amb una.' },
  bota: { bloc: 'pilota', nom: 'Fes-la botar', bota: true, s: 2.5, text: 'De peu, fes botar la pilota i agafa-la. Ara amb una mà, ara amb l\'altra.', seu: 'Seu i fes botar la pilota al costat de la cadira. Agafa-la. Ara amb una mà, ara amb l\'altra.' },
  paret: { bloc: 'pilota', nom: 'Contra la paret', bota: true, s: 4, text: 'De peu, a un parell de passes d\'una paret, llança-hi la pilota fluixet i agafa-la quan torni.', seu: 'Seu de cara a una paret, a prop. Llança-hi la pilota fluixet i agafa-la quan torni.' },
  galleda: { bloc: 'pilota', nom: 'Dins la galleda', s: 5, text: 'Posa una galleda o una caixa damunt d\'una cadira, a un pas. De peu, tira-hi la pilota i torna-la a agafar.', seu: 'Seu i posa una galleda o una caixa tocant els peus. Tira-hi la pilota i torna-la a agafar sense alçar-te.' },
};
// Tasca dual: el mateix exercici (base), fent treballar el cap alhora
const DUALS = { alca: ['compta', 'categoria', 'resta'], escales: ['compta', 'categoria', 'resta'], puntetes: ['compta', 'categoria'], junts: ['compta', 'categoria', 'colors', 'pilota'], tandem: ['compta', 'categoria'], marxa: ['compta', 'parells'], creuat: ['compta'], passa: ['compta', 'categoria'], bota: ['gestos'], amunt: ['gestos'] };
const CATEGORIES = [['un animal', 'animals'], ['una fruita', 'fruites'], ['una ciutat', 'ciutats']];
export const COLORS = { blau: '#1549c4', vermell: '#c4122f', verd: '#137a35', negre: '#111', groc: '#ffd21f' };
const NOMS_DUAL = { compta: 'comptant', resta: 'restant', colors: 'amb colors', parells: 'amb números', gestos: 'amb colors', pilota: 'amb pilota' };

const sol = id => ({ id, base: id, bloc: EXERCICIS[id].bloc, cal: [] });
// cal: exercicis que s'han d'haver fet abans, sols
function dual(base, repte, rnd = Math.random) {
  return { id: `${base}+${repte}`, base, repte, bloc: 'dual', cal: [base, ...(repte == 'gestos' || repte == 'pilota' ? ['passa'] : [])], cat: Math.floor(rnd() * 3), inici: 60 + 3 * Math.floor(rnd() * 13) };
}
export const ambPilota = x => EXERCICIS[x.base].bloc == 'pilota' || x.repte == 'pilota';
const pot = (id, niv) => !EXERCICIS[id].nivells || EXERCICIS[id].nivells.includes(niv);

// Quantes vegades (o quantes respiracions)
export const quantes = (x, niv) => EXERCICIS[x.base].aguanta && x.repte != 'colors' && x.repte != 'pilota' ? NIVELLS[niv].respiracions : NIVELLS[niv].reps;
export const teEstimul = x => ['colors', 'parells', 'gestos'].includes(x.repte);
export function segons(x, niv) { const e = EXERCICIS[x.base], q = quantes(x, niv);
  return LLEGIR + (teEstimul(x) ? q * NIVELLS[niv].estimul : x.repte == 'pilota' ? q * EXERCICIS.passa.s : e.aguanta ? q * RESPIRACIO * (e.costats ? 2 : 1) : q * e.s) }
export const total = (pla, niv) => pla.reduce((a, x) => a + segons(x, niv), 0);

// Una tanda de 3-4 minuts. pilota: '' (sense), 'pilota' o 'mitjons' (que no boten). abans: els id de les últimes pauses, per no repetir-se.
export function tria(niv, pilota, abans = [], rnd = Math.random) {
  const atzar = l => l[Math.floor(rnd() * l.length)], N = NIVELLS[niv], serveix = id => pot(id, niv) && (EXERCICIS[id].bloc != 'pilota' || pilota && !(EXERCICIS[id].bota && pilota == 'mitjons'));
  const ids = Object.keys(EXERCICIS).filter(serveix), seuPrimer = ids.filter(id => EXERCICIS[id].sempreSeu);
  const duals = ids.flatMap(b => (DUALS[b] || []).filter(r => N.reptes.includes(r) && (pilota || r != 'pilota') && !(r == 'gestos' && b != (pilota == 'mitjons' ? 'amunt' : 'bota'))).map(r => [b, r]));
  // Primer es tria la tasca dual (així surten totes per igual) i després el que l'acompanya
  let millor = null, parella; const mesPilota = pilota && rnd() < .5; // la meitat de les vegades, més d'un exercici amb la pilota
  for (let i = 0; i < 100 || !millor; i++) {
    if (i % 100 == 0) { const l = duals.filter(d => !abans.includes(d.join('+'))), r = atzar([...new Set(l.map(d => d[1]))]); parella = atzar(l.filter(d => d[1] == r)) } // primer el repte i després amb quin exercici
    const d = dual(...parella, rnd), sols = new Set(d.cal); let t = segons(d, niv) + [...sols].reduce((a, id) => a + segons(sol(id), niv), 0);
    const afegeix = id => { if (!sols.has(id)) { sols.add(id); t += segons(sol(id), niv) } };
    if (pilota && !seuPrimer.some(id => sols.has(id))) afegeix(atzar(seuPrimer));
    while (t < DURADA[0]) afegeix(atzar(ids));
    const blocs = new Set([...sols].map(id => EXERCICIS[id].bloc)); if (t > DURADA[1] || blocs.size < 2 || !blocs.has('forca') && !blocs.has('equilibri')) continue;
    const punts = [...sols, d.id].filter(id => abans.includes(id)).length + rnd() * .9 - (mesPilota ? [...sols].filter(id => EXERCICIS[id].bloc == 'pilota').length : blocs.size) * .7; if (!millor || punts < millor.punts) millor = { punts, sols: [...sols], d };
  }
  // Ordre: primer els de peu, amb el de la tasca dual al davant perquè n'hi pugui haver un altre entremig; la pilota al final, i sempre es comença seient
  const { sols, d } = millor, p = sols.filter(id => EXERCICIS[id].bloc == 'pilota').sort((a, b) => !!EXERCICIS[b].sempreSeu - !!EXERCICIS[a].sempreSeu), r = sols.filter(id => !p.includes(id)).sort((a, b) => (b == d.base) - (a == d.base));
  return (ambPilota(d) ? [...r.map(sol), ...p.map(sol), d] : [...r.map(sol), d, ...p.map(sol)]);
}

// El que queda de la tanda quan se'n salta un: la tasca dual no surt mai si no s'ha fet abans el mateix exercici sol
export const treu = (queden, id) => queden.filter(x => !x.cal.includes(id));
// Canvi de nivell a mitja pausa: els exercicis que no són d'aquest nivell es canvien de repte o es treuen
export const adapta = (queden, niv) => queden.map(x => { if (!x.repte) return pot(x.id, niv) ? x : null; if (NIVELLS[niv].reptes.includes(x.repte)) return x; const r = DUALS[x.base].find(r => NIVELLS[niv].reptes.includes(r) && r != 'gestos' && r != 'pilota'); return r && pot(x.base, niv) ? dual(x.base, r) : null }).filter(Boolean);

// Es fa seient? fets: { id: 'seu' | 'dret' }. Torna '' (de peu) o per què s'ha de seure
export function seient(x, niv, fets, volSeure) {
  const e = EXERCICIS[x.base]; if (e.sempreSeu) return 'sempre'; if (volSeure) return 'vol';
  if (ambPilota(x) && (NIVELLS[niv].pilotaSempreSeu || !Object.keys(fets).some(id => EXERCICIS[id]?.bloc == 'pilota' && fets[id] == 'seu'))) return 'pilota'; // la pilota es comença sempre seient
  return x.cal.some(id => !EXERCICIS[id].sempreSeu && fets[id] == 'seu') ? 'abans' : ''; // sol s'ha fet seient: amb la tasca dual, també
}

// El que es veu i es llegeix d'un exercici
export function fitxa(x, niv, seu, pilota) {
  const N = NIVELLS[niv], e = EXERCICIS[x.base], q = quantes(x, niv), v = t => typeof t == 'function' ? t(N) : t || '', linies = [v(seu ? e.seu : e.text)], c = CATEGORIES[x.cat];
  const aguanta = e.aguanta && !teEstimul(x) && x.repte != 'pilota';
  if (x.repte == 'parells' && !seu) linies[0] = 'Camina sense moure\'t de lloc, a poc a poc, davant mateix del suport.'; // per picar de mans s'ha de deixar anar
  if (x.repte == 'gestos') linies[0] = seu ? 'Seu amb la pilota a les mans.' : 'Posa\'t de peu amb la pilota a les mans.';
  if (x.repte == 'compta') linies.push(aguanta ? 'Mentre aguantes, compta en veu alta fins a deu.' : 'Cada vegada, digues el número en veu alta: un, dos, tres...');
  if (x.repte == 'categoria') linies.push(aguanta ? `Mentre aguantes, digues ${c[1]} en veu alta.` : `Cada vegada, digues ${c[0]} diferent.`);
  if (x.repte == 'resta') linies.push(`Cada vegada, resta 3 en veu alta: ${x.inici}, ${x.inici - 3}, ${x.inici - 6}...`);
  if (x.repte == 'colors') linies.push('Sortiran paraules. Digues de quin color són les lletres, no el que hi ha escrit.');
  if (x.repte == 'parells') linies.push('Sortiran números. Pica de mans només quan el número sigui parell.');
  if (x.repte == 'gestos') linies.push('Sortiran colors. Cada color vol dir una cosa. A la meitat, canviarà.');
  if (x.repte == 'pilota') linies.push('Alhora, passa\'t la pilota d\'una mà a l\'altra.');
  if (ambPilota(x)) linies.push(pilota == 'mitjons' ? 'Si cauen els mitjons, no cal córrer a buscar-los.' : terra);
  return { nom: x.repte ? `${e.nom}, ${NOMS_DUAL[x.repte] || 'dient ' + c[1]}` : e.nom, linies, quant: aguanta ? `${q} respiracions${e.costats ? ' amb cada peu' : ''}` : teEstimul(x) ? `${q} ${x.repte == 'parells' ? 'números' : 'colors'}` : `${q} vegades`, dibuix: (x.repte == 'pilota' ? 'passa' : x.base) + (seu ? '-seu' : ''), dual: !!x.repte };
}
export const regla = (pilota, girada) => { const m = ['Agafa-la amb la mà dreta', 'Agafa-la amb la mà esquerra']; return { blau: m[girada ? 1 : 0], vermell: m[girada ? 0 : 1], groc: pilota == 'mitjons' ? 'Llança\'ls una mica amunt' : 'Fes-la botar' } };

// La sèrie que va sortint quan es demana el compte o els colors: { t: text gros, diu, s: segons, mig, color }. Mai no compta enrere.
export function serie(x, niv, seu, rnd = Math.random) {
  const e = EXERCICIS[x.base], q = quantes(x, niv), N = NIVELLS[niv], r = [], atzar = l => l[Math.floor(rnd() * l.length)], mig = x.repte == 'gestos' || x.repte == 'pilota' || x.repte == 'colors' ? '' : typeof e.mig == 'function' ? (seu ? '' : e.mig(N)) : e.mig || '';
  let ant; for (let i = 0; i < q; i++) {
    if (x.repte == 'colors') { const l = Object.keys(COLORS).filter(c => c != 'groc'); const color = atzar(l.filter(c => c != ant)); ant = color; r.push({ t: atzar(l.filter(c => c != color)), color, s: N.estimul }) }
    else if (x.repte == 'parells') { const n = atzar(Array.from({ length: 20 }, (_, k) => k + 1).filter(k => k != ant && (i > 1 && r.slice(-2).every(z => z.t % 2 == k % 2) ? false : true))); ant = n; r.push({ t: String(n), diu: String(n), s: N.estimul }) }
    else if (x.repte == 'gestos') { const m = Math.ceil(q / 2), k = i < m ? i : i - m; if (i == m) r.push({ girada: true }); const c = k < 3 ? (k == 0 ? (ant = atzar(['blau', 'vermell'])) : k == 1 ? (ant = ant == 'blau' ? 'vermell' : 'blau') : (ant = 'groc')) : (ant = atzar(['blau', 'vermell', 'groc'].filter(c => c != ant))); r.push({ t: c, diu: c, panell: c, s: N.estimul }) }
    else { if (mig && !e.costats && i == Math.ceil(q / 2)) r.push({ mig, diu: mig, s: 4 }); r.push({ t: String(i + 1), diu: String(i + 1), s: e.aguanta && x.repte != 'pilota' ? RESPIRACIO : x.repte == 'pilota' ? EXERCICIS.passa.s : e.s }) }
  }
  return e.costats ? [...r, { mig, diu: mig, s: 5 }, ...r] : r;
}
