// Qui juga en aquest aparell. Cada persona té les seves dades (punts, nivells, lletra...) amb una clau pròpia; no surt res de l'aparell.
const LLISTA = 'cap-clar-gent', CLAU = 'cap-clar-v1';
export const CARES = [['🐱', 'Gat'], ['🐶', 'Gos'], ['🐦', 'Ocell'], ['🦋', 'Papallona'], ['🐢', 'Tortuga'], ['🦊', 'Guineu'], ['🐰', 'Conill'], ['🐝', 'Abella'], ['🌻', 'Gira-sol'], ['🌹', 'Rosa'], ['⛵', 'Barca'], ['⭐', 'Estrella']];
const HERETA = ['mida', 'tema', 'repetits', 'escombra', 'parat', 'veu']; // qui s'apunta comença amb la lletra i els controls que hi havia
export function crea(mag) {
  const llegeix = k => { try { return JSON.parse(mag.getItem(k)) } catch { return null } }, posa = (k, v) => { try { mag.setItem(k, JSON.stringify(v)) } catch { } };
  let G = { l: [], ara: null, seg: 1, ult: 0, ...llegeix(LLISTA) }; const desa = () => posa(LLISTA, G), clau = id => id && id != 'p0' ? CLAU + '-' + id : CLAU; // p0: la primera persona es queda les dades que ja hi havia sense nom
  const pla = s => s.trim().toLocaleLowerCase('ca').normalize('NFD').replace(/[̀-ͯ]/g, '');
  return {
    get llista() { return G.l }, get ara() { return G.l.find(x => x.id == G.ara) || null }, dades: id => llegeix(clau(id)) || {}, llegeix: () => llegeix(clau(G.ara)) || {}, escriu: D => posa(clau(G.ara), D),
    repetit: (nom, menys) => G.l.some(x => x.id != menys && pla(x.nom) == pla(nom)),
    afegeix(nom, ic, D) { const id = G.l.length || G.seg > 1 ? 'p' + G.seg++ : 'p0'; if (id != 'p0') posa(clau(id), Object.fromEntries(HERETA.map(k => [k, D[k]]))); G.l.push({ id, nom, ic }); G.ara = id; desa(); return id },
    canvia(id, nom, ic) { Object.assign(G.l.find(x => x.id == id), { nom, ic }); desa() }, tria(id) { G.ara = id; desa() },
    esborra(id) { try { mag.removeItem(clau(id)) } catch { } G.l = G.l.filter(x => x.id != id); if (G.ara == id) G.ara = G.l[0]?.id || null; if (!G.l.length) G.seg = 1; desa() },
    toca() { G.ult = Date.now(); desa() }, calDir: () => G.l.length > 1 && Date.now() - G.ult > 30 * 60000,
  };
}
