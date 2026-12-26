// Qui juga en aquest aparell. Cada persona té les seves dades (punts, nivells, lletra...) amb una clau pròpia; no surt res de l'aparell.
const LLISTA = 'cap-clar-gent', CLAU = 'cap-clar-v1';
const c = t => t.split(',').map(x => { const [e, ...n] = x.trim().split(' '); return [e, n.join(' ')] });
// Dibuixos per triar. Els que comencen amb # són samarretes dibuixades (colors, sense cap escut): fons i ratlles
export const GRUPS_CARES = [
  ['Festa i música', c('💃 Balladora,🕺 Ballador,🎸 Guitarra,🎷 Saxo,🥁 Tambor,🎤 Micròfon,🪗 Acordió,🎉 Festa,🎩 Barret,😎 Ulleres de sol')],
  ['Futbol i esports', c('⚽ Pilota,#fff-#fff Samarreta blanca,#a50044-#004d98 Samarreta blaugrana,#fff-#1b63b5 Samarreta blanc-i-blava,#d0021b-#fff Samarreta vermella i blanca,🏆 Copa,🏀 Bàsquet,🎾 Tennis,🚴 Ciclista,🏊 Nedador,🥊 Boxa,🎳 Bitlles')],
  ['Beure i menjar', c('🍺 Cervesa,🍻 Brindis,🍷 Vi,🥂 Cava,☕ Cafè,🥘 Paella,🍕 Pizza,🍔 Hamburguesa,🧀 Formatge,🦐 Gamba,🍫 Xocolata,🍩 Dònut')],
  ['Motor i viatges', c('🏍️ Moto,🏎️ Cotxe de curses,🚜 Tractor,🚚 Camió,🚂 Tren,✈️ Avió,⛵ Barca,🚀 Coet,🏖️ Platja,⛰️ Muntanya')],
  ['Jocs i aficions', c('🃏 Cartes,🎲 Dau,♟️ Escacs,🎯 Diana,🎣 Pesca,🛠️ Eines,📻 Ràdio,📷 Càmera,🎨 Pintura,🧶 Llana')],
  ['Bèsties i natura', c('🐱 Gat,🐶 Gos,🐴 Cavall,🐂 Toro,🦁 Lleó,🦅 Àguila,🐺 Llop,🦈 Tauró,🐢 Tortuga,🐦 Ocell,🦊 Guineu,🐰 Conill,🦋 Papallona,🐝 Abella,🌹 Rosa,🌻 Gira-sol,🌵 Cactus,⭐ Estrella,🔥 Foc')]];
export const CARES = GRUPS_CARES.flatMap(g => g[1]);
const HERETA = ['mida', 'tema', 'repetits', 'escombra', 'parat', 'veu']; // qui s'apunta comença amb la lletra i els controls que hi havia
// De cada persona: { id, nom, ic, edat }. L'edat és opcional: qui ja hi era no en té, i només serveix per proposar el primer nivell de la pausa
export function crea(mag) {
  const llegeix = k => { try { return JSON.parse(mag.getItem(k)) } catch { return null } }, posa = (k, v) => { try { mag.setItem(k, JSON.stringify(v)) } catch { } };
  let G = { l: [], ara: null, seg: 1, ult: 0, ...llegeix(LLISTA) }; const desa = () => posa(LLISTA, G), clau = id => id && id != 'p0' ? CLAU + '-' + id : CLAU; // p0: la primera persona es queda les dades que ja hi havia sense nom
  const pla = s => s.trim().toLocaleLowerCase('ca').normalize('NFD').replace(/[̀-ͯ]/g, '');
  return {
    get llista() { return G.l }, get ara() { return G.l.find(x => x.id == G.ara) || null }, dades: id => llegeix(clau(id)) || {}, llegeix: () => llegeix(clau(G.ara)) || {}, escriu: D => posa(clau(G.ara), D),
    repetit: (nom, menys) => G.l.some(x => x.id != menys && pla(x.nom) == pla(nom)),
    afegeix(nom, ic, D, edat) { const id = G.l.length || G.seg > 1 ? 'p' + G.seg++ : 'p0'; if (id != 'p0') posa(clau(id), Object.fromEntries(HERETA.map(k => [k, D[k]]))); G.l.push({ id, nom, ic, edat }); G.ara = id; desa(); return id },
    canvia(id, nom, ic, edat) { Object.assign(G.l.find(x => x.id == id), { nom, ic, edat }); desa() }, tria(id) { G.ara = id; desa() },
    esborra(id) { try { mag.removeItem(clau(id)) } catch { } G.l = G.l.filter(x => x.id != id); if (G.ara == id) G.ara = G.l[0]?.id || null; if (!G.l.length) G.seg = 1; desa() },
    toca() { G.ult = Date.now(); desa() }, calDir: () => G.l.length > 1 && Date.now() - G.ult > 30 * 60000,
  };
}
