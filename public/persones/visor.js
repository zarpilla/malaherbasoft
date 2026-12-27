import * as THREE from 'three'
import { OrbitControls } from './lib/OrbitControls.js'
import { GLTFLoader } from './lib/GLTFLoader.js'
import { MeshoptDecoder } from './lib/meshopt_decoder.module.js'
import { RoomEnvironment } from './lib/RoomEnvironment.js'
const $ = id => document.getElementById(id), P = new URLSearchParams(location.search)
// qui és cadascú: gènere, edat i origen. El tipus de cos es tria a part, i val per a tothom
const QUI = { baixa: ['dona', 'jove', 'europa'], jove: ['dona', 'jove', 'asia'], atleta: ['dona', 'jove', 'africa'], ampla: ['dona', 'mitjana', 'europa'], prima: ['dona', 'mitjana', 'asia'], mare: ['dona', 'mitjana', 'africa'], avia: ['dona', 'gran', 'europa'], iaia: ['dona', 'gran', 'asia'], padrina: ['dona', 'gran', 'africa'],
  prim: ['home', 'jove', 'europa'], xicot: ['home', 'jove', 'asia'], alt: ['home', 'jove', 'africa'], panxa: ['home', 'mitjana', 'europa'], oncle: ['home', 'mitjana', 'asia'], vei: ['home', 'mitjana', 'africa'], gran: ['home', 'gran', 'europa'], padri: ['home', 'gran', 'asia'], avi: ['home', 'gran', 'africa'],
  sa_dj: ['dona', 'jove', 'sudasia'], mo_hm: ['home', 'mitjana', 'orient'], am_dm: ['dona', 'mitjana', 'llati'], pa_hj: ['home', 'jove', 'pacific'],
  sa_dm: ['dona', 'mitjana', 'sudasia'], sa_dg: ['dona', 'gran', 'sudasia'], sa_hj: ['home', 'jove', 'sudasia'], sa_hm: ['home', 'mitjana', 'sudasia'], sa_hg: ['home', 'gran', 'sudasia'], mo_dj: ['dona', 'jove', 'orient'], mo_dm: ['dona', 'mitjana', 'orient'], mo_dg: ['dona', 'gran', 'orient'], mo_hj: ['home', 'jove', 'orient'], mo_hg: ['home', 'gran', 'orient'], am_dj: ['dona', 'jove', 'llati'], am_dg: ['dona', 'gran', 'llati'], am_hj: ['home', 'jove', 'llati'], am_hm: ['home', 'mitjana', 'llati'], am_hg: ['home', 'gran', 'llati'], pa_dj: ['dona', 'jove', 'pacific'], pa_dm: ['dona', 'mitjana', 'pacific'], pa_dg: ['dona', 'gran', 'pacific'], pa_hm: ['home', 'mitjana', 'pacific'], pa_hg: ['home', 'gran', 'pacific'] }
const TRIA = { genere: { dona: 'Dona', home: 'Home' }, edat: { jove: 'Jove', mitjana: 'Mitjana edat', gran: 'Gran' }, origen: { europa: 'Europa', orient: 'Magrib i Orient Mitjà', africa: 'Àfrica subsahariana', sudasia: 'Àsia del Sud', asia: 'Àsia oriental', pacific: 'Sud-est asiàtic i Pacífic', llati: 'Amèrica Llatina' } }
// to de pell, de 0 (molt clara) a 1 (molt fosca): colors de l'escala, on cau cada textura i marge natural de cada origen
const PELLS = [[0, 219, 178, 153], [.2, 210, 165, 138], [.4, 188, 142, 108], [.55, 160, 112, 80], [.7, 125, 80, 55], [.85, 93, 56, 40], [1, 62, 37, 28]], lin = v => ((v / 255 + .055) / 1.055) ** 2.4
const MARGE = { europa: [.03, .5], orient: [.12, .7], africa: [.64, 1], sudasia: [.3, .92], asia: [.1, .55], pacific: [.3, .8], llati: [.12, .75] }
const TOTEX = { middleage_african_female: 0.83, middleage_african_male: 0.84, middleage_asian_female: 0.18, middleage_asian_male: 0.28, middleage_caucasian_female: 0.23, middleage_caucasian_male: 0.31, old_african_female: 0.91, old_african_male: 0.86, old_asian_female: 0.37, old_asian_male: 0.52, old_caucasian_female: 0.14, old_caucasian_male: 0.12, young_african_female: 0.83, young_african_male: 0.89, young_asian_female: 0.25, young_asian_male: 0.38, young_caucasian_female: 0.24, young_caucasian_male: 0.23 }
const llumPell = t => { let i = 1; while (i < PELLS.length - 1 && PELLS[i][0] < t) i++; const a = PELLS[i - 1], b = PELLS[i], k = (t - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(c => Math.exp(Math.log(lin(a[c])) * (1 - k) + Math.log(lin(b[c])) * k)) }
// cada opció: nom i, si és roba, les zones de pell que tapa
const PECES = {
  cabell: { nom: 'Cabell', op: { short02: 'Curt', short01: 'Curt pentinat', melena: 'Mitja melena', serrell: 'Melena amb serrell', ponytail01: 'Cua', braid01: 'Trena', long01: 'Llarg', afro01: 'Afro', arrissat: 'Arrissat curt', rinxols: 'Arrissat llarg', ondulat: 'Ondulat', trenetes: 'Trenetes', cap: 'Sense' } },
  dalt: { nom: 'Part de dalt', op: { samarreta: 'Samarreta', polo: 'Polo', camisa: 'Camisa', jersei: 'Jersei de punt', dessuadora: 'Dessuadora', top: 'Màniga tres quarts' } },
  baix: { nom: 'Part de baix', op: { texans: 'Texans rectes', pitillo: 'Texans estrets', texamples: 'Texans amples', vestir: 'Pantalons de vestir', palazzo: 'Pantalons amples', xandall: 'Xandall', curts: 'Pantalons curts', curta: 'Faldilla curta', faldilla: 'Faldilla pel genoll', llarga: 'Faldilla llarga' } },
  peus: { nom: 'Sabates', op: { shoes01: 'De cuir', shoes05: 'Esportives' } },
}
const LLARG = ['cuixa', 'sobregenoll', 'genoll', 'cama']
// geo: la malla (dues peces en poden compartir una); gra: textura, repeticions i relleu; punt: amplada (m) del canalé de coll, baix i puny; cus: distància del pespunt a la vora; fil: quant destaca
const ROBA = {
  samarreta: { gra: ['Fabric062', 14, .3], punt: [.017, 0, 0], cus: .02 }, polo: { gra: ['Fabric062', 11, .55], punt: [0, 0, .022], cus: .02, tapa: [] },
  camisa: { gra: ['Fabric030', 16, .25], punt: [0, 0, 0], cus: .012, puny: .055, tapa: ['brac', 'avantbrac'] }, jersei: { gra: ['Fabric045', 7, .5], punt: [.024, .05, .05], tapa: ['brac', 'avantbrac'] },
  dessuadora: { geo: 'jersei', gra: ['Fabric062', 9, .5], punt: [.024, .055, .055], tapa: ['brac', 'avantbrac'] }, top: { gra: ['Fabric062', 14, .25], punt: [0, 0, 0], cus: .015, tapa: ['brac'] },
  texans: { geo: 'pantalons', gra: ['Fabric030', 13, .75], punt: [0, 0, 0], cus: .014, fil: '#c98d4a', tapa: LLARG }, vestir: { geo: 'pantalons', gra: ['Fabric030', 16, .2], punt: [0, 0, 0], tapa: LLARG },
  pitillo: { geo: 'estrets', det: 'texans', gra: ['Fabric030', 13, .7], punt: [0, 0, 0], cus: .012, fil: '#c98d4a', tapa: LLARG }, texamples: { geo: 'amples', det: 'texans', gra: ['Fabric030', 13, .75], punt: [0, 0, 0], cus: .02, fil: '#c98d4a', tapa: LLARG },
  palazzo: { geo: 'amples', det: 'vestir', gra: ['Fabric030', 16, .2], punt: [0, 0, 0], tapa: LLARG }, xandall: { geo: 'pantalons', det: 'malles', gra: ['Fabric062', 9, .5], punt: [0, .05, 0], tapa: LLARG },
  curta: { det: 'faldilla', gra: ['Fabric030', 12, .4], punt: [0, 0, 0], cus: .02, tapa: ['cuixa'] }, llarga: { det: 'faldilla', gra: ['Fabric030', 14, .2], punt: [0, 0, 0], cus: .02, tapa: ['cuixa', 'sobregenoll', 'genoll'] },
  curts: { gra: ['Fabric030', 11, .45], punt: [0, 0, 0], cus: .022, tapa: ['cuixa'] }, faldilla: { gra: ['Fabric030', 14, .25], punt: [0, 0, 0], cus: .025, tapa: ['cuixa', 'sobregenoll'] },
}
const geo = k => ROBA[k].geo ?? k, ESTAMPAT = ['Llis', 'Ratlles', 'Quadres']
// tons de cabell: nom i color dels blens clars. Només n'hi ha de naturals
const CABELLS = { '#17130f': ['Negre', '#27211e'], '#2b1d15': ['Castany fosc', '#5a4030'], '#46301f': ['Castany', '#80593a'], '#6a4a30': ['Castany clar', '#a67c54'], '#80634a': ['Ros fosc', '#b3916c'], '#a58667': ['Ros', '#d3b893'], '#c2a888': ['Ros clar', '#e6d3b5'], '#6b3f28': ['Pèl-roig', '#a8693f'], '#3f221b': ['Caoba', '#6b3d30'], '#6e6963': ['Pebre i sal', '#b5b0a8'], '#9b9690': ['Gris', '#cfcbc4'], '#d2cec6': ['Blanc', '#f2efe8'] }
const NEGRES = ['#17130f', '#17130f', '#2b1d15'], CLARS = ['#6a4a30', '#46301f', '#80634a', '#a58667', '#6b3f28', '#2b1d15'], BLANCS = ['#9b9690', '#6e6963', '#d2cec6'], TOTS = ['brown', 'brownlight', 'green', 'blue', 'grey']
// sense: els tipus de cos que no li van; vell: es mou més a poc a poc
const INI = {
  jove: { dona: 1, ull: 'brown', pels: ['#17130f', '#2b1d15', '#46301f'], ulls: ['brown', 'brownlight'], cabell: 'melena', dalt: 'samarreta', baix: 'texans', peus: 'shoes05', c: ['#2b1d15', '#b5523b', '#3f4f63', '#ffffff'] },
  atleta: { dona: 1, ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['rodo', 'panxa'], forma: { fort: .5, cintura: -.2 }, cabell: 'afro01', dalt: 'top', baix: 'texamples', peus: 'shoes05', c: ['#17130f', '#d8d3c7', '#2a3b52', '#ffffff'] },
  baixa: { dona: 1, ull: 'blue', pels: CLARS, ulls: TOTS, sense: ['musculat'], cabell: 'long01', dalt: 'dessuadora', baix: 'pitillo', peus: 'shoes05', c: ['#a58667', '#7d93a8', '#26282c', '#ffffff'] },
  mare: { dona: 1, ull: 'brown', pels: NEGRES, ulls: ['brown'], cabell: 'trenetes', dalt: 'jersei', baix: 'llarga', peus: 'shoes01', c: ['#17130f', '#c99a3c', '#2a3b52', '#ffffff'] },
  iaia: { dona: 1, vell: 1, ull: 'brown', pels: BLANCS, ulls: ['brown'], sense: ['musculat', 'atletic', 'espatlles', 'corbes'], cabell: 'short02', dalt: 'camisa', baix: 'vestir', peus: 'shoes01', c: ['#6e6963', '#7d93a8', '#3a3f47', '#ffffff'] },
  padrina: { dona: 1, vell: 1, ull: 'brown', pels: BLANCS, ulls: ['brown'], sense: ['musculat', 'atletic', 'espatlles', 'corbes'], cabell: 'trenetes', dalt: 'camisa', estampat: 1, baix: 'faldilla', peus: 'shoes01', c: ['#9b9690', '#5b4a6b', '#33475a', '#ffffff'] },
  oncle: { ull: 'brown', pels: [...NEGRES, '#6e6963'], ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs', 'musculat'], cabell: 'short02', dalt: 'camisa', baix: 'vestir', peus: 'shoes01', c: ['#17130f', '#d8d3c7', '#3a3f47', '#ffffff'] },
  vei: { ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['corbes', 'malucs'], barba: 1, cabell: 'arrissat', dalt: 'dessuadora', baix: 'texans', peus: 'shoes05', c: ['#17130f', '#46505a', '#3b5573', '#ffffff'] },
  padri: { vell: 1, ull: 'brown', pels: BLANCS, ulls: ['brown'], sense: ['musculat', 'corbes', 'malucs', 'atletic', 'robust'], cabell: 'short02', dalt: 'polo', baix: 'vestir', peus: 'shoes01', c: ['#d2cec6', '#7f2f3b', '#6b5d4c', '#ffffff'] },
  prima: { dona: 1, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['musculat', 'robust', 'rodo'], cabell: 'serrell', dalt: 'camisa', baix: 'palazzo', peus: 'shoes01', c: ['#17130f', '#e8e4da', '#3a3f47', '#ffffff'] },
  ampla: { dona: 1, ull: 'green', pels: CLARS, ulls: TOTS, sense: ['musculat', 'prim', 'atletic'], cabell: 'rinxols', dalt: 'camisa', baix: 'faldilla', peus: 'shoes01', imc: 28.5, forma: { malucs: .35, panxa: .3 }, c: ['#6a4a30', '#2f6f73', '#3a3440', '#ffffff'] },
  avia: { dona: 1, vell: 1, ull: 'blue', pels: BLANCS, ulls: TOTS, sense: ['musculat', 'atletic', 'espatlles', 'corbes'], cabell: 'arrissat', dalt: 'jersei', baix: 'faldilla', peus: 'shoes01', c: ['#d2cec6', '#7f2f3b', '#4a4f45', '#ffffff'] },
  prim: { ull: 'green', pels: CLARS, ulls: TOTS, sense: ['corbes', 'malucs', 'rodo'], cabell: 'arrissat', dalt: 'dessuadora', baix: 'texans', peus: 'shoes05', c: ['#46301f', '#c99a3c', '#5d7892', '#ffffff'] },
  xicot: { ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs'], cabell: 'short01', dalt: 'polo', baix: 'vestir', peus: 'shoes05', c: ['#17130f', '#46505a', '#8b7d67', '#ffffff'] },
  alt: { ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['corbes', 'malucs'], barba: 1, alt: 1.86, cabell: 'afro01', dalt: 'samarreta', baix: 'curts', peus: 'shoes05', c: ['#17130f', '#d9a93b', '#46505a', '#ffffff'] },
  panxa: { ull: 'blue', pels: [...CLARS, '#6e6963'], ulls: TOTS, sense: ['corbes', 'malucs', 'musculat', 'atletic', 'prim'], barba: 1, imc: 28.5, forma: { panxa: .9, cintura: .2 }, cabell: 'short01', dalt: 'camisa', estampat: 2, baix: 'texans', peus: 'shoes01', c: ['#46301f', '#8a3a34', '#3b5573', '#ffffff'] },
  gran: { vell: 1, ull: 'grey', pels: BLANCS, ulls: TOTS, sense: ['musculat', 'corbes', 'malucs', 'atletic'], cabell: 'short02', dalt: 'jersei', baix: 'vestir', peus: 'shoes01', c: ['#9b9690', '#4d6350', '#6b5d4c', '#ffffff'] },
  sa_dj: { dona: 1, to: .6, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['musculat'], cabell: 'long01', dalt: 'samarreta', baix: 'palazzo', peus: 'shoes01', c: ['#17130f', '#2f6f73', '#3a3f47', '#ffffff'] },
  mo_hm: { to: .38, ull: 'brown', pels: ['#17130f', '#2b1d15', '#6e6963'], ulls: ['brown', 'brownlight', 'green'], sense: ['corbes', 'malucs', 'musculat'], barba: 2, cabell: 'short01', dalt: 'camisa', baix: 'vestir', peus: 'shoes01', c: ['#17130f', '#7d93a8', '#3a3f47', '#ffffff'] },
  am_dm: { dona: 1, to: .5, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['musculat'], cabell: 'braid01', dalt: 'jersei', baix: 'texans', peus: 'shoes05', c: ['#17130f', '#b5523b', '#3b5573', '#ffffff'] },
  pa_hj: { to: .56, ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['corbes', 'malucs'], cabell: 'short02', dalt: 'polo', baix: 'curts', peus: 'shoes05', c: ['#17130f', '#4d6350', '#8b7d5f', '#ffffff'] },
  sa_dm: { dona: 1, to: 0.66, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['musculat'], cabell: 'braid01', dalt: 'camisa', baix: 'llarga', peus: 'shoes01', c: ['#17130f', '#c98f86', '#5a3b36', '#ffffff'] },
  sa_dg: { dona: 1, vell: 1, to: 0.55, ull: 'brown', pels: BLANCS, ulls: ['brown', 'brownlight'], sense: ['musculat', 'atletic', 'espatlles', 'corbes'], cabell: 'melena', dalt: 'jersei', baix: 'llarga', peus: 'shoes01', c: ['#6e6963', '#7f2f3b', '#3a3440', '#ffffff'] },
  sa_hj: { to: 0.78, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs'], cabell: 'short01', dalt: 'dessuadora', baix: 'texans', peus: 'shoes05', c: ['#17130f', '#46505a', '#5d7892', '#ffffff'] },
  sa_hm: { to: 0.62, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs'], cabell: 'short02', dalt: 'polo', baix: 'vestir', peus: 'shoes01', c: ['#17130f', '#d8d3c7', '#3a3f47', '#ffffff'] },
  sa_hg: { vell: 1, to: 0.62, ull: 'brown', pels: BLANCS, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs', 'musculat', 'atletic'], cabell: 'short01', dalt: 'camisa', baix: 'vestir', peus: 'shoes01', c: ['#d2cec6', '#e8e4da', '#8b7d67', '#ffffff'] },
  mo_dj: { dona: 1, to: 0.33, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight', 'green'], sense: ['musculat'], cabell: 'rinxols', dalt: 'jersei', baix: 'texamples', peus: 'shoes05', c: ['#2b1d15', '#a9b59a', '#2a3b52', '#ffffff'] },
  mo_dm: { dona: 1, to: 0.45, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight', 'green'], sense: ['musculat'], cabell: 'ondulat', dalt: 'camisa', baix: 'vestir', peus: 'shoes01', c: ['#2b1d15', '#2f6f73', '#2b2d33', '#ffffff'] },
  mo_dg: { dona: 1, vell: 1, to: 0.36, ull: 'brown', pels: BLANCS, ulls: ['brown', 'brownlight', 'green'], sense: ['musculat', 'atletic', 'espatlles', 'corbes'], estampat: 1, cabell: 'short02', dalt: 'camisa', baix: 'faldilla', peus: 'shoes01', c: ['#6e6963', '#5b4a6b', '#33475a', '#ffffff'] },
  mo_hj: { to: 0.5, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight', 'green'], sense: ['corbes', 'malucs'], barba: 1, cabell: 'arrissat', dalt: 'samarreta', baix: 'texans', peus: 'shoes05', c: ['#17130f', '#c99a3c', '#3b5573', '#ffffff'] },
  mo_hg: { vell: 1, to: 0.42, ull: 'brown', pels: BLANCS, ulls: ['brown', 'brownlight', 'green'], sense: ['corbes', 'malucs', 'musculat', 'atletic'], cabell: 'short02', dalt: 'jersei', baix: 'vestir', peus: 'shoes01', c: ['#d2cec6', '#4d6350', '#6b5d4c', '#ffffff'] },
  am_dj: { dona: 1, to: 0.42, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['musculat'], cabell: 'ondulat', dalt: 'top', baix: 'curta', peus: 'shoes05', c: ['#17130f', '#e8e4da', '#5a3b36', '#ffffff'] },
  am_dg: { dona: 1, vell: 1, to: 0.58, ull: 'brown', pels: BLANCS, ulls: ['brown', 'brownlight'], sense: ['musculat', 'atletic', 'espatlles', 'corbes'], cabell: 'ondulat', dalt: 'jersei', baix: 'llarga', peus: 'shoes01', c: ['#9b9690', '#c99a3c', '#4a4f45', '#ffffff'] },
  am_hj: { to: 0.48, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs'], cabell: 'arrissat', dalt: 'samarreta', baix: 'xandall', peus: 'shoes05', c: ['#17130f', '#7d93a8', '#3a3f47', '#ffffff'] },
  am_hm: { to: 0.55, ull: 'brown', pels: NEGRES, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs'], estampat: 2, cabell: 'short01', dalt: 'camisa', baix: 'texans', peus: 'shoes01', c: ['#17130f', '#b5523b', '#3b5573', '#ffffff'] },
  am_hg: { vell: 1, to: 0.54, ull: 'brown', pels: BLANCS, ulls: ['brown', 'brownlight'], sense: ['corbes', 'malucs', 'musculat', 'atletic'], cabell: 'short02', dalt: 'polo', baix: 'vestir', peus: 'shoes01', c: ['#9b9690', '#46505a', '#8b7d67', '#ffffff'] },
  pa_dj: { dona: 1, to: 0.45, ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['musculat'], cabell: 'melena', dalt: 'dessuadora', baix: 'pitillo', peus: 'shoes05', c: ['#17130f', '#c98f86', '#26282c', '#ffffff'] },
  pa_dm: { dona: 1, to: 0.66, ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['musculat'], cabell: 'ondulat', dalt: 'samarreta', baix: 'faldilla', peus: 'shoes05', c: ['#17130f', '#2f6f73', '#3a3440', '#ffffff'] },
  pa_dg: { dona: 1, vell: 1, to: 0.5, ull: 'brown', pels: BLANCS, ulls: ['brown'], sense: ['musculat', 'atletic', 'espatlles', 'corbes'], cabell: 'short02', dalt: 'camisa', baix: 'palazzo', peus: 'shoes01', c: ['#6e6963', '#a9b59a', '#3a3f47', '#ffffff'] },
  pa_hm: { to: 0.68, ull: 'brown', pels: NEGRES, ulls: ['brown'], sense: ['corbes', 'malucs'], cabell: 'short01', dalt: 'polo', baix: 'curts', peus: 'shoes05', c: ['#17130f', '#7f2f3b', '#46505a', '#ffffff'] },
  pa_hg: { vell: 1, to: 0.55, ull: 'brown', pels: BLANCS, ulls: ['brown'], sense: ['corbes', 'malucs', 'musculat', 'atletic'], cabell: 'short01', dalt: 'jersei', baix: 'vestir', peus: 'shoes01', c: ['#6e6963', '#7d93a8', '#6b5d4c', '#ffffff'] },
  avi: { vell: 1, ull: 'brown', pels: BLANCS, ulls: ['brown'], sense: ['musculat', 'corbes', 'malucs', 'atletic', 'prim'], barba: 1, imc: 27.5, forma: { fort: .3, panxa: .2 }, cabell: 'short01', dalt: 'polo', baix: 'vestir', peus: 'shoes01', c: ['#6e6963', '#33475a', '#8b7d67', '#ffffff'] },
}
const ORDRE = Object.keys(PECES)
const r = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1
const esc = new THREE.Scene(); esc.background = new THREE.Color('#c9cdca'); esc.fog = new THREE.Fog('#c9cdca', 9, 20)
const pm = new THREE.PMREMGenerator(r); esc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; esc.environmentIntensity = .55; pm.dispose()
const llum = new THREE.DirectionalLight('#fff3e2', 2.3); llum.position.set(2.2, 4.2, 3.4); llum.castShadow = true; llum.shadow.mapSize.set(2048, 2048); llum.shadow.bias = -.0004; llum.shadow.normalBias = .012
Object.assign(llum.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.2, near: .5, far: 11 }); esc.add(llum)
const contra = new THREE.DirectionalLight('#cfe0ff', .9); contra.position.set(-3, 3, -3); esc.add(contra)
const cam = new THREE.PerspectiveCamera(32, 1, .05, 60), ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.minDistance = .35; ctl.maxDistance = 9; ctl.maxPolarAngle = 1.62; ctl.autoRotateSpeed = 1.4
// terra: una quadrícula de mig metre, que corre sota els peus quan caminen
const gc = document.createElement('canvas'); gc.width = gc.height = 256; { const g = gc.getContext('2d'); g.fillStyle = '#b9bfbb'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#a4aca7'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256) }
const gt = new THREE.CanvasTexture(gc); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(80, 80); gt.colorSpace = THREE.SRGBColorSpace; gt.anisotropy = 8
const terra = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); terra.rotation.x = -Math.PI / 2; terra.receiveShadow = true; esc.add(terra)
const tl = new THREE.TextureLoader(), cau = {}
const tex = (n, color = true) => cau[n] ??= (t => { t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (color) t.colorSpace = THREE.SRGBColorSpace; return t })(tl.load(`textures/${n}.webp?v=${VER}`))
const VER = '12' + (location.hostname === 'localhost' ? P.get('x') ?? '' : ''), gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), carrega = u => {     // a la web, els models van amb gzip (.glbz): el servidor no els comprimeix, i pesen un 40 % menys
    if (!location.pathname.startsWith('/persones/')) return gl.loadAsync(u)
    return fetch(u.replace('.glb', '.glbz')).then(r => { if (!r.ok) throw Error(u + ' ' + r.status); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }).then(b => gl.parseAsync(b, 'models/'))
  }
let mov, movInfo, refPelvis
const gent = {}
const DET = await fetch(`textures/detalls.json?v=${VER}`).then(x => x.json())
// la roba: gra de la tela + dibuix de la peça (detalls.py) + vores (canalé i pespunts) segons la distància a la vora, que porta la malla a uv1.
// De la part de baix, el tros que queda sota la de dalt no es dibuixa: així no la pot travessar, amb cap forma ni moviment
const FALDA = ['faldilla', 'curta', 'llarga']
// faldilla: per davant la tela va tibant de la cama més avançada, i per darrere, de la més endarrerida
const TIBA = `mat4 mL = getBoneMatrix(uCames.x), mR = getBoneMatrix(uCames.y), nL = getBoneMatrix(uCames.z), nR = getBoneMatrix(uCames.w); mat4 mX = getBoneMatrix(skinIndex.x), mY = getBoneMatrix(skinIndex.y), mZ = getBoneMatrix(skinIndex.z), mW = getBoneMatrix(skinIndex.w);
  vec4 sV = bindMatrix * vec4(transformed, 1.), sO = vec4(0.); float wC = 0., wP = 0.;
  for (int i = 0; i < 4; i++) { float b = skinIndex[i], w = skinWeight[i]; if (b == uCames.x || b == uCames.y) wC += w; else if (b == uCames.z || b == uCames.w) wP += w; else sO += w * (getBoneMatrix(b) * sV); }
  vec3 pL = (bindMatrixInverse * (sO + wC * (mL * sV) + wP * (nL * sV))).xyz, pR = (bindMatrixInverse * (sO + wC * (mR * sV) + wP * (nR * sV))).xyz, pM = (bindMatrixInverse * (mX * sV * skinWeight.x + mY * sV * skinWeight.y + mZ * sV * skinWeight.z + mW * sV * skinWeight.w)).xyz;
  float dv = smoothstep(-1.2, 1.2, (position.z - uMigZ) / (.15 * uEsc)), dif = pL.z - pR.z, sm = sqrt(dif * dif + .0009), za = .5 * (pL.z + pR.z + sm), zd = .5 * (pL.z + pR.z - sm); pM.z = mix(pM.z, mix(zd, za, dv), .85 * min(1., wC + wP)); pM.y = mix(pM.y, .5 * (pL.y + pR.y), .6); transformed = pM;`
function teixit(p, k) {
  const R = ROBA[k], [t, rep, f] = R.gra, nt = tex(t + '_n', false).clone(); nt.repeat.set(rep * 4, rep * 4); nt.needsUpdate = true; const baix = k in PECES.baix.op
  const m = new THREE.MeshStandardMaterial({ normalMap: nt, normalScale: new THREE.Vector2(f, f), roughness: k === 'camisa' || k === 'vestir' ? .82 : .95, side: 2, vertexColors: true }), net = n => { const x = tex(n, false); x.wrapS = x.wrapT = THREE.ClampToEdgeWrapping; return x }
  p.vora ??= { value: 1e9 }; const u = m.userData.u = { uDetN: { value: net(`det_${R.det ?? k}_n`) }, uDetM: { value: net(`det_${R.det ?? k}_m`) }, uRect: { value: new THREE.Vector4(...DET[R.det ?? k]) }, uPunt: { value: new THREE.Vector3(...R.punt) }, uCus: { value: new THREE.Vector2(R.cus ?? 0, R.puny ?? R.cus ?? 0) }, uFil: { value: new THREE.Color() }, uBoto: { value: new THREE.Color('#e9e4d8') }, uEst: { value: 0 }, uCol2: { value: new THREE.Color() }, uVora: baix ? p.vora : { value: 1e9 }, uBaix: { value: +baix }, uEsc: p.esc, uCames: p.cames, uMigZ: p.migZ }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    if (FALDA.includes(k)) s.vertexShader = 'uniform vec4 uCames; uniform float uMigZ;\n' + s.vertexShader.replace('#include <skinning_vertex>', TIBA)
    s.vertexShader = 'uniform float uVora, uBaix, uEsc; attribute vec2 uv1; attribute vec2 uv2; uniform vec4 uRect; varying vec2 vDet, vVora, vTela, vRep; varying float vAlt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlt = position.y; vDet = (uv - uRect.xy) * uRect.zw; vVora = uv1; vTela = uv * 4.; vRep = vec2(uv2.x, uv2.y);').replace('#include <project_vertex>', '#include <project_vertex>\nif (uBaix > .5) gl_Position = projectionMatrix * vec4(mvPosition.xyz * (1. + .06 * smoothstep(uVora - .125 * uEsc, uVora - .075 * uEsc, position.y) / length(mvPosition.xyz)), 1.);')
    s.fragmentShader = `uniform sampler2D uDetN, uDetM; uniform vec3 uPunt, uFil, uBoto, uCol2; uniform vec2 uCus; uniform float uVora; uniform int uEst; varying vec2 vDet, vVora, vTela, vRep; varying float vAlt;
      float quina(vec2 v) { return floor(v.x / 20. + .001); }
      float ampPunt(float k) { return k < .5 ? uPunt.x : k < 1.5 ? uPunt.y : k < 2.5 ? uPunt.z : 0.; }
      float vorera(vec2 v, float prim) { float k = quina(v), s = v.x - 20. * k, d = 1. - v.y, a = ampPunt(k), h = 0.;
        if (a > 0.) { h += (1. - smoothstep(a - .001, a + .001, d)) * (.0009 * cos(s * 1047.2) * prim + .0006) - .0006 * exp(-pow((d - a) / .0022, 2.)); }
        else if (k > .5 || uPunt.x > 0.) { float c = k > 2.5 ? .005 : k > 1.5 ? uCus.y : uCus.x; if (c > 0.) h -= .0005 * exp(-pow((d - c) / .0016, 2.)) - .0004 * (1. - smoothstep(c - .001, c + .001, d)); }
        return h; }
      ` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        if (vAlt > uVora) discard;
        vec4 dm = texture2D(uDetM, vDet); float kV = quina(vVora), sV = vVora.x - 20. * kV, dV = 1. - vVora.y, aP = ampPunt(kV), enP = aP > 0. ? 1. - smoothstep(aP - .001, aP + .001, dV) : 0., prim = 1. - smoothstep(.0014, .0035, fwidth(vVora.x));
        if (uEst > 0 && kV < 2.5) { bool br = dm.a > .8; vec2 q = br ? vec2(vTela.y, 1. - vRep.y) : vec2(vTela.x, 1. - vRep.x); vec2 w = fwidth(q) + 1e-5;
          if (uEst == 1) { float x = abs(fract(q.y / .044) - .5) * .044; diffuseColor.rgb = mix(diffuseColor.rgb, uCol2 * vColor.r, smoothstep(.0145 - w.y, .0145 + w.y, x) * (1. - enP)); }
          else { vec2 x = abs(fract(q / .058) - .5) * .058, y = smoothstep(vec2(.016) - w, vec2(.016) + w, x), z = 1. - smoothstep(vec2(.0012), vec2(.0012) + w, x); diffuseColor.rgb = mix(diffuseColor.rgb, uCol2 * vColor.r, (y.x + y.y) * .36 * (1. - enP)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .82, .72) * vColor.r, max(z.x, z.y) * .4); } }
        diffuseColor.rgb *= dm.r * 1.5; diffuseColor.rgb = mix(diffuseColor.rgb, uFil * vColor.r, dm.g * .75); diffuseColor.rgb = mix(diffuseColor.rgb, uBoto * vColor.r, dm.b);
        diffuseColor.rgb *= 1. - enP * prim * .22 * (.5 - .5 * cos(sV * 1047.2));
        if (aP <= 0.) { float c = kV > 2.5 ? .005 : kV > 1.5 ? uCus.y : uCus.x; if (c > 0. && kV > .5) diffuseColor.rgb = mix(diffuseColor.rgb, uFil * vColor.r, .6 * exp(-pow((dV - c) / .0011, 2.))); }`)
      .replace('#include <normal_fragment_maps>', `vec3 mapN = texture2D(normalMap, vNormalMapUv).xyz * 2. - 1.; mapN.xy *= normalScale; vec3 dn = texture2D(uDetN, vDet).xyz * 2. - 1.; mapN.xy += dn.xy / max(dn.z, .3); normal = normalize(tbn * mapN);
        if (dV < .08) { vec2 vx = dFdx(vVora), vy = dFdy(vVora); if (abs(vx.x) + abs(vy.x) < .5) { float h0 = vorera(vVora, prim), hx = vorera(vVora + vx, prim) - h0, hy = vorera(vVora + vy, prim) - h0; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float de = dot(sx, r1) * faceDirection; normal = normalize(abs(de) * normal - sign(de) * (hx * r1 + hy * r2)); } }`)
  }
  m.customProgramCacheKey = () => 'teixit' + FALDA.includes(k)
  if (FALDA.includes(k)) { const d = m.userData.ombra = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); d.onBeforeCompile = s => { s.uniforms.uCames = p.cames; s.uniforms.uEsc = p.esc; s.uniforms.uMigZ = p.migZ; s.vertexShader = 'uniform vec4 uCames; uniform float uEsc, uMigZ;\n' + s.vertexShader.replace('#include <skinning_vertex>', TIBA) }; d.customProgramCacheKey = () => 'tiba' }
  return m
}
function vores(p) {      // l'alçada del baix de cada peça de dalt, en les unitats de la malla (en repòs)
  const box = o => { const a = o.geometry.attributes.position; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } return [x0, x1, y0, y1] }
  const u = (box(p.pell.cap)[3] - box(p.peca['peus:shoes01'])[2]) / p.info.alt; p.hem = {}; p.esc.value = u; p.camal = {}
  for (const k of ['pantalons', 'estrets', 'amples']) p.camal[k] = box(p.peca['baix:' + k])[2] + .05 * u     // la sabata, sota el camal, no es dibuixa
  p.falda = {}; for (const k of FALDA) if (p.peca['baix:' + k]) p.falda[k] = box(p.peca['baix:' + k])[2] + .004 * u
  { const o = p.peca['baix:pantalons'], b = o.skeleton.bones, i = n => b.findIndex(x => x.name === n), a = o.geometry.attributes.position; p.cames.value.set(i('Bip01_L_Thigh'), i('Bip01_R_Thigh'), i('Bip01_L_Calf'), i('Bip01_R_Calf')); let z = 0; for (let n = 0; n < a.count; n++) z += a.getZ(n) / a.count; p.migZ.value = z }
  for (const k of new Set(Object.keys(PECES.dalt.op).map(geo))) { const o = p.peca['dalt:' + k]; if (!o) continue; const a = o.geometry.attributes.position, [x0, x1] = box(o), c = (x0 + x1) / 2, l = []; for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i) - c) < .12 * u) l.push(a.getY(i)); p.hem[k] = Math.min(...l) + .07 * u }
}
// la pell: relleu propi, llavis més humits, on hi ha cuir cabellut el color del cabell, la barba, i la llum que hi entra una mica (vermellosa, al límit de l'ombra)
// la cama, de la vora de la faldilla en amunt, es dibuixa com si fos 12 cm més lluny: així el genoll no travessa la tela en caminar
function cama(p, base) {
  const m = base.clone(); m.customProgramCacheKey = () => 'cama' + base.customProgramCacheKey()
  m.onBeforeCompile = s => { base.onBeforeCompile(s); s.uniforms.uFalda = p.uFalda; s.uniforms.uEsc = p.esc; s.vertexShader = 'uniform float uFalda, uEsc;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = projectionMatrix * vec4(mvPosition.xyz * (1. + .12 * smoothstep(uFalda - .05 * uEsc, uFalda + .01 * uEsc, position.y) / length(mvPosition.xyz)), 1.);') }
  return m
}
function pell(p, info) {
  const m = new THREE.MeshStandardMaterial({ map: tex('pell_' + info.pell), normalMap: tex(`pell_${info.pell}_n`, false), normalScale: new THREE.Vector2(.8, .8), roughness: .58, vertexColors: true, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 40 }); p.cuir = { color: { value: new THREE.Color() }, k: { value: 1 }, barba: { value: 0 } }
  m.customProgramCacheKey = () => 'pell' + !!INI[p.q].dona
  m.onBeforeCompile = s => {
    s.uniforms.uCab = p.cuir.color; s.uniforms.uTo = p.uTo; s.uniforms.uCuir = p.cuir.k; s.uniforms.uBarba = p.cuir.barba
    s.fragmentShader = 'uniform vec3 uCab, uTo; uniform float uCuir, uBarba;\nfloat gra(vec2 q) { return fract(sin(dot(floor(q), vec2(12.9898, 78.233))) * 43758.5453); }\n' + s.fragmentShader.replace('#include <color_fragment>', `diffuseColor.rgb *= mix(uTo, uTo * vec3(1., .74, .72), vColor.b * smoothstep(1.2, 2.2, uTo.r)); diffuseColor.rgb = mix(diffuseColor.rgb, uCab * .55, smoothstep(.35, .9, vColor.r) * uCuir);
      if (uBarba > 0.) { float b = vColor.g * uBarba, l = smoothstep(.0012, .0004, fwidth(vMapUv.x)), n = mix(.5, gra(vMapUv * 1500.), l); diffuseColor.rgb = mix(diffuseColor.rgb, uCab * vec3(.62, .55, .47), clamp(b * (.35 + .75 * n) , 0., .93)); }
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * ${INI[p.q].dona ? 'vec3(1., .86, .86)' : 'vec3(.92, .95, .95)'}, vColor.b * .6);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 1., smoothstep(.3, .8, vColor.r)); roughnessFactor = mix(roughnessFactor, .36, vColor.b); roughnessFactor = mix(roughnessFactor, .9, vColor.g * min(1., uBarba));')
      .replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', 'float cru = dot( geometryNormal, directLight.direction ); vec3 irradiance = max( vec3( dotNL ), pow( clamp( ( vec3( cru ) + vec3( .30, .10, .06 ) ) / vec3( 1.30, 1.10, 1.06 ), 0., 1. ), vec3( 1.25 ) ) ) * directLight.color;'))
  }
  return m
}
// els ulls: cadascun gira sobre el seu centre
function ulls(p, o) {
  const m = new THREE.MeshStandardMaterial({ color: '#efe9e4', roughness: .1, alphaTest: .3, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 40 }), a = o.geometry.attributes.position, c = [new THREE.Vector3(), new THREE.Vector3()], n = [0, 0]; let mx = 0; for (let i = 0; i < a.count; i++) mx += a.getX(i) / a.count
  const v = new THREE.Vector3(); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const k = v.x > mx ? 1 : 0; c[k].add(v); n[k]++ } c.forEach((x, i) => x.divideScalar(n[i])); p.mira = { value: new THREE.Vector2() }
  m.onBeforeCompile = s => { Object.assign(s.uniforms, { uMira: p.mira, uC0: { value: c[0] }, uC1: { value: c[1] }, uMig: { value: mx } }); s.vertexShader = 'uniform vec2 uMira; uniform vec3 uC0, uC1; uniform float uMig;\nmat3 gira() { float a = cos(uMira.x), b = sin(uMira.x), c = cos(uMira.y), d = sin(uMira.y); return mat3(a, 0., -b, 0., 1., 0., b, 0., a) * mat3(1., 0., 0., 0., c, -d, 0., d, c); }\n' + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = gira() * objectNormal;').replace('#include <begin_vertex>', 'vec3 cU = position.x > uMig ? uC1 : uC0; vec3 transformed = cU + gira() * (position - cU);') }
  return m
}
async function fes(q) {
  if (gent[q]) return gent[q]
  const [g, info] = await Promise.all([carrega(`models/${q}.glb?v=${VER}`), fetch(`models/${q}.json?v=${VER}`).then(x => x.json())]), p = { q, info, arrel: new THREE.Group(), peca: {}, pell: {}, morfs: [], esc: { value: 1 }, cames: { value: new THREE.Vector4() }, migZ: { value: 0 }, uPeu: { value: 1e9 }, uFalda: { value: 1e9 }, uTo: { value: new THREE.Vector3(1, 1, 1) }, clarCab: { value: new THREE.Color() }, est: { to: TOTEX[info.pell], ...structuredClone(INI[q]), ...FORMA0, ...INI[q].forma, alt: INI[q].alt ?? info.alt, imc: INI[q].imc ?? imcDe(info, 0) }, mats: {} }
  g.scene.traverse(o => {
    if (!o.isMesh) return
    const n = o.material.name; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; let m
    if (n.startsWith('pell_')) { m = p.matPell ??= pell(p, info); if (['sobregenoll', 'genoll', 'cama'].includes(n.slice(5))) m = p.matCama ??= cama(p, m); p.pell[n.slice(5)] = o }
    else if (n === 'ulls') m = p.mats.ulls = ulls(p, o)
    else if (n === 'dents' || n === 'llengua') { m = new THREE.MeshStandardMaterial({ map: n === 'dents' ? null : tex(n), color: n === 'dents' ? '#f3ece0' : '#b98a86', roughness: .3, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 40, emissive: n === 'dents' ? '#3a342e' : '#000' }); o.castShadow = o.receiveShadow = false; (p.boca ??= []).push(o) }
    else if (n === 'celles') { m = p.mats.celles = new THREE.MeshStandardMaterial({ map: tex(info.celles), transparent: true, depthWrite: false, roughness: .9 }); o.castShadow = false }
    else if (n === 'pestanyes') { m = new THREE.MeshStandardMaterial({ map: tex('pestanyes'), color: '#1a1210', opacity: INI[q].dona ? .9 : .45, transparent: true, depthWrite: false, roughness: .9, side: 2 }); o.castShadow = false }
    else if (n.startsWith('cabell_')) { m = p.mats.cabell ??= {}; m = m[n] = new THREE.MeshPhysicalMaterial({ alphaTest: .42, alphaToCoverage: true, roughness: n.endsWith('afro01') ? 1 : .5, specularIntensity: n.endsWith('afro01') ? .15 : 1, anisotropy: n.endsWith('afro01') ? 0 : .6, anisotropyRotation: Math.PI / 2, side: 2 }); p.peca['cabell:' + n.slice(7)] = o
      const nou = ['arrissat', 'rinxols', 'ondulat', 'trenetes'].includes(n.slice(7)); if (nou) { m.roughness = .7; m.specularIntensity = .45; m.anisotropy = 0 }
      m.customProgramCacheKey = () => 'cabell' + nou; m.onBeforeCompile = s => { if (nou) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'))     // blens propis: la normal ja mira enfora per les dues cares
        s.uniforms.uClar = p.clarCab; s.fragmentShader = 'uniform vec3 uClar;\n' + s.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP
        vec4 sampledDiffuseColor = texture2D(map, vMapUv); 
        diffuseColor.a *= sampledDiffuseColor.a; diffuseColor.rgb = sampledDiffuseColor.rgb * mix(diffuseColor.rgb, uClar, smoothstep(.1, .8, sampledDiffuseColor.r) * .6);
        #endif`) } }
    else if (n.startsWith('sabates_')) { m = p.mats[n] = new THREE.MeshStandardMaterial({ map: tex(n.slice(8)), roughness: .6 }); m.onBeforeCompile = s => { s.uniforms.uPeu = p.uPeu; s.vertexShader = 'varying float vAlt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlt = position.y;'); s.fragmentShader = 'varying float vAlt; uniform float uPeu;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif (vAlt > uPeu) discard;') }; p.peca['peus:' + n.slice(8)] = o }
    else { const k = n.slice(5); m = o.material; p.peca[(Object.keys(PECES.dalt.op).some(x => geo(x) === k) ? 'dalt:' : 'baix:') + k] = o }
    o.material = m; if (o.morphTargetDictionary) p.morfs.push(o)
  })
  p.arrel.add(g.scene); p.mixer = new THREE.AnimationMixer(g.scene); const pv = g.scene.getObjectByName('Bip01_Pelvis').position.clone(), k = info.maluc / movInfo.maluc; p.k = k
  p.clips = Object.fromEntries(mov.map(c => [c.name, new THREE.AnimationClip(c.name, c.duration, c.tracks.filter(t => t.name.endsWith('.quaternion') || t.name === 'Bip01_Pelvis.position').map(t => {
    if (!t.name.endsWith('.position')) return t
    const v = t.values.slice(); for (let i = 0; i < v.length; i++) v[i] = pv.getComponent(i % 3) + (v[i] - refPelvis.getComponent(i % 3)) * k; return new THREE.VectorKeyframeTrack(t.name, t.times, v)
  }))]))
  // el tamboret per seure, a l'alçada de cadascú
  p.seient = new THREE.Mesh(new THREE.CylinderGeometry(.19, .17, 1, 28), new THREE.MeshStandardMaterial({ color: '#8b8f8a', roughness: .9 })); p.seient.castShadow = p.seient.receiveShadow = true; p.seient.visible = false; p.arrel.add(p.seient); p.pelvis = g.scene.getObjectByName('Bip01_Pelvis'); p.cap = g.scene.getObjectByName('Bip01_Head'); g.scene.updateMatrixWorld(true); p.cap0 = p.cap.getWorldQuaternion(new THREE.Quaternion()).invert(); p.expr = {}; p.guaita = { t: 0, x: 0, y: 0, cam: 1 }
  p.obre = [['Bip01_L_UpperArm', 1], ['Bip01_R_UpperArm', -1], ['Bip01_L_Thigh', .22], ['Bip01_R_Thigh', -.22]].map(([n, k]) => ({ o: g.scene.getObjectByName(n), k, q: new THREE.Quaternion() })); p.obre.forEach(x => x.q.copy(x.o.quaternion)); p.esp = p.obre.slice(0, 2).map(x => ({ o: x.o, p: x.o.position.clone() }))
  vores(p); vesteix(p); return gent[q] = p
}
// alçada i pes, en calent. IMC de cada barreja prim-gras (mesurat al volum del cos): escalar un cos sencer també n'escala l'IMC
const imcDe = (info, t) => { const L = info.imc, i = Math.min(L.length - 2, Math.max(0, Math.floor((t + 1) * 10))), f = (t + 1) * 10 - i; return L[i][1] + (L[i + 1][1] - L[i][1]) * f }
// la forma del cos, a part del pes: de -1 a 1
const FORMA = { fort: 'Musculatura', espatlles: 'Espatlles', cintura: 'Cintura', malucs: 'Malucs', panxa: 'Panxa', pit: 'Pit' }, FORMA0 = { fort: 0, cintura: 0, espatlles: 0, malucs: 0, panxa: 0, pit: 0 }
// [nom, forma, IMC d'un home, IMC d'una dona]
const TIPUS = {
  normal: ['Normal', {}, 23, 21.5],
  prim: ['Prim', { fort: -.5, panxa: -.3, malucs: -.15 }, 19, 17.6], atletic: ['Atlètic', { fort: .7, espatlles: .4, cintura: -.5, panxa: -.3, malucs: .1 }, 23, 20.5], musculat: ['Molt musculat', { fort: 1, espatlles: .85, cintura: -.4, panxa: -.3 }, 25, 22],
  malucs: ['De malucs amples', { malucs: .9, espatlles: -.25, cintura: -.4, pit: .1 }, 24, 22.5], espatlles: ['D\'espatlles amples', { espatlles: 1, fort: .4, malucs: -.5 }, 23, 20.5], corbes: ['Amb corbes', { malucs: .6, pit: .7, cintura: -.7, panxa: -.2 }, 23, 21.8],
  panxa: ['Amb panxa', { panxa: 1, malucs: -.3, fort: -.2, cintura: .4 }, 26.5, 25], robust: ['Robust', { fort: .8, espatlles: .7, panxa: .3, cintura: .3 }, 28.5, 27], rodo: ['Rodó', { fort: -.4, malucs: .4, panxa: .4, cintura: .5, pit: .4 }, 31, 30],
}
const forma = (p, k) => k !== 'pit' ? p.est[k] : p.info.efecte.pit ? p.est.pit * (p.est.pit > 0 ? 1 - p.info.cup : p.info.cup) : 0
// l'IMC amb la forma: el que hi afegeix cada una, segons si el cos és prim, normal o gras
const imcCos = (p, t) => { let x = imcDe(p.info, t); for (const [k, [a, b, c]] of Object.entries(p.info.efecte)) x += forma(p, k) * (t < 0 ? b + (a - b) * -t : b + (c - b) * t); return x }
const LIM = { alt: [1.45, 2.05], imc: [17.5, 35] }
function cos(p) {
  const e = p.est, s = p.s = e.alt / p.info.alt; let a = -1, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (imcCos(p, m) * s < e.imc) a = m; else b = m }
  p.pes = (a + b) / 2; p.imc = imcCos(p, p.pes) * s; for (const o of p.morfs) { const d = o.morphTargetDictionary; if ('prim' in d) { o.morphTargetInfluences[d.prim] = Math.max(0, -p.pes); o.morphTargetInfluences[d.gras] = Math.max(0, p.pes) } for (const k in p.info.efecte) if (k in d) o.morphTargetInfluences[d[k]] = forma(p, k) }
  for (const x of p.esp) x.o.position.copy(x.p).multiplyScalar(1 + .2 * e.espatlles)
  p.arrel.scale.setScalar(s); p.cap.scale.setScalar(s ** -.55)     // el cap creix menys que el cos
  p.arrel.position.y = -p.info.sola[e.peus] * s; p.graus = p.pes < 0 ? -p.pes * p.info.obre.prim : p.pes * p.info.obre.gras; p.graus += Math.max(0, e.fort) * 5 + Math.max(0, e.malucs) * 3
}
const Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1)
// els ossos que retoquem es desen després del moviment i es tornen a lloc abans del següent
const torna = p => p.ossos?.forEach(x => x.o.quaternion.copy(x.q))
function desa(p) { p.ossos ??= ['L', 'R'].flatMap(c => ['UpperArm', 'Forearm', 'Hand', 'Thigh', 'Calf', 'Foot'].map(n => ({ n: `Bip01_${c}_${n}`, o: p.arrel.getObjectByName(`Bip01_${c}_${n}`), q: new THREE.Quaternion() }))); p.ossos.forEach(x => x.q.copy(x.o.quaternion)) }
// la gent gran: passes i braceig més curts. Cada os s'acosta a la seva postura mitjana del moviment
const PAS_VELL = .7, mitjanes = {}
function pausat(p) {
  if (!movInfo.anims[anim]?.v) return
  const m = mitjanes[anim] ??= (() => { const c = mov.find(c => c.name === anim), o = {}; for (const x of p.ossos) { const t = c.tracks.find(t => t.name === x.n + '.quaternion'); if (!t) continue; const v = t.values, q = new THREE.Vector4(); for (let i = 0; i < v.length; i += 4) { const s = v[i] * v[0] + v[i + 1] * v[1] + v[i + 2] * v[2] + v[i + 3] * v[3] < 0 ? -1 : 1; q.x += s * v[i]; q.y += s * v[i + 1]; q.z += s * v[i + 2]; q.w += s * v[i + 3] } q.normalize(); o[x.n] = new THREE.Quaternion(q.x, q.y, q.z, q.w) } return o })()
  for (const x of p.ossos) if (m[x.n]) x.o.quaternion.slerp(m[x.n], 1 - PAS_VELL)
}
function bracos(p) {     // com més gruix, més oberts: si no, travessarien el cos
  p.arrel.updateMatrixWorld(true)
  for (const x of p.obre) { x.o.parent.getWorldQuaternion(Q1); Q2.setFromAxisAngle(Z, p.graus * x.k * Math.PI / 180).multiply(Q1); x.o.quaternion.premultiply(Q1.invert().multiply(Q2)) }
}
const TRETS = { t_nas: 'Nas', t_nasample: 'Amplada del nas', t_mandibula: 'Mandíbula', t_llavis: 'Llavis', t_galtes: 'Galtes' }, BARBA = ['Afaitat', 'De tres dies', 'Curta'], ULLS = { brown: 'Marrons', brownlight: 'Mel', green: 'Verds', blue: 'Blaus', grey: 'Grisos' }
const clar = c => { const x = new THREE.Color(c); return x.r * .3 + x.g * .59 + x.b * .11 }
// en seure: la faldilla, cenyida a les cames, i les mans, a sobre de la cuixa de cadascú (la captura és d'una persona prima)
const S = [0, 1, 2, 3, 4, 5].map(() => new THREE.Vector3()), Q4 = new THREE.Quaternion(), Q5 = new THREE.Quaternion(), Y1 = new THREE.Vector3(0, 1, 0)
function seu(p, dt) {
  p.assegut = Math.max(0, Math.min(1, (p.assegut ?? 0) + (anim === 'Seu' ? 1 : -1) * dt * 3.5)); for (const k of ['faldilla', 'curta', 'llarga']) { const f = p.peca['baix:' + k]; if (f?.visible) f.morphTargetInfluences[f.morphTargetDictionary.seu] = p.assegut }
  p.ma ??= ['L', 'R'].map(c => ['UpperArm', 'Forearm', 'Hand', 'Finger2', 'Thigh', 'Calf'].map(n => p.arrel.getObjectByName(`Bip01_${c}_${n}`)))
  if (!p.assegut) return
  if (['faldilla', 'curta'].includes(p.est.baix)) {        // amb faldilla, els genolls junts
    p.arrel.updateMatrixWorld(true); const [K0, K1, H0, H1] = S; p.ma[0][5].getWorldPosition(K0); p.ma[1][5].getWorldPosition(K1); p.ma[0][4].getWorldPosition(H0); p.ma[1][4].getWorldPosition(H1)
    const vol = p.info.cuixa[1] * .92 * p.s * (1 + Math.max(0, p.pes) * .35), mig = (H0.x + H1.x) / 2
    for (const [K, H, m, sg] of [[K0, H0, p.ma[0], 1], [K1, H1, p.ma[1], -1]]) { const o = mig + sg * vol / 2, d = Math.max(.15, Math.hypot(K.z - H.z, K.x - H.x)), an = (Math.asin(Math.max(-1, Math.min(1, (o - H.x) / d))) - Math.atan2(K.x - H.x, K.z - H.z)) * p.assegut; m[4].parent.getWorldQuaternion(Q1); m[4].getWorldQuaternion(Q2); Q2.premultiply(Q4.setFromAxisAngle(Y1, an)); m[4].quaternion.copy(Q1.invert().multiply(Q2)) }
  }
  const [a, b, c] = p.info.cuixa, gr = (p.pes < 0 ? b + (a - b) * -p.pes : b + (c - b) * p.pes) * p.s
  for (const [ua, fa, ma, di, cu, ge] of p.ma) for (let n = 0; n < 3; n++) {
    p.arrel.updateMatrixWorld(true); const [E, M, D, A, B, X] = S; fa.getWorldPosition(E); ma.getWorldPosition(M); di.getWorldPosition(D); cu.getWorldPosition(A); ge.getWorldPosition(B); let puja = 0
    for (const q of [M, D]) { X.copy(B).sub(A); const l = X.x * X.x + X.z * X.z, t = Math.max(0, Math.min(1.06, ((q.x - A.x) * X.x + (q.z - A.z) * X.z) / l)), lat = Math.abs(q.x - A.x - X.x * t), k = Math.sqrt(Math.max(0, 1 - (lat / (gr * 1.35)) ** 2)); puja = Math.max(puja, A.y + X.y * t + gr * k + .014 * p.s * Math.min(1, k * 2) - q.y) }
    if (puja < .001) break
    ma.getWorldQuaternion(Q5); X.copy(M).sub(E); const h = Math.hypot(X.x, X.z); B.set(-X.z, 0, X.x).normalize(); fa.parent.getWorldQuaternion(Q1); fa.getWorldQuaternion(Q2); Q4.setFromAxisAngle(B, Math.min(.5, puja / Math.max(h, .08)) * p.assegut); Q2.premultiply(Q4); fa.quaternion.copy(Q1.invert().multiply(Q2)); fa.updateMatrixWorld(true); fa.getWorldQuaternion(Q1); ma.quaternion.copy(Q1.invert().multiply(Q5))
  }
}
function vesteix(p) {
  const e = p.est
  for (const [k, o] of Object.entries(p.peca)) { const [a, b] = k.split(':'); o.visible = (ROBA[e[a]] ? geo(e[a]) : e[a]) === b }
  for (const a of ['dalt', 'baix']) {
    const k = e[a], i = a === 'dalt' ? 1 : 2, m = p.mats[k] ??= teixit(p, k), u = m.userData.u, c = m.color.set(e.c[i]); p.peca[a + ':' + geo(k)].material = m; if (m.userData.ombra) p.peca[a + ':' + geo(k)].customDepthMaterial = m.userData.ombra
    if (ROBA[k].fil) u.uFil.value.set(ROBA[k].fil); else u.uFil.value.copy(c).multiplyScalar(clar(c) > .25 ? .72 : 1.5); u.uBoto.value.set(clar(c) > .45 && k !== 'dessuadora' ? '#b9b2a4' : '#e9e4d8'); u.uEst.value = a === 'dalt' ? e.estampat ?? 0 : 0; u.uCol2.value.set(clar(c) > .3 ? '#2c3a4d' : '#e6dfd0')
  }
  const t = [...(ROBA[e.dalt].tapa ?? []), ...(ROBA[e.baix].tapa ?? [])]; for (const [z, o] of Object.entries(p.pell)) o.visible = !t.includes(z)
  const mc = p.mats.cabell['cabell_' + e.cabell]; if (mc && !mc.map) { mc.map = tex('cabell_' + e.cabell); mc.needsUpdate = true } Object.values(p.mats.cabell).forEach(m => m.color.set(e.c[0])); p.clarCab.value.set(CABELLS[e.c[0]][1])
  { const a = llumPell(e.to), b = llumPell(TOTEX[p.info.pell]); p.uTo.value.set(a[0] / b[0], a[1] / b[1], a[2] / b[2]) }
  p.cuir.color.value.set(e.c[0]); p.cuir.k.value = e.cabell === 'cap' ? .25 : 1; p.cuir.barba.value = [0, .6, 1.25][e.barba ?? 0]; p.mats.celles.color.set(e.c[0]).multiplyScalar(.7); p.mats.ulls.map = tex('ull_' + e.ull)
  for (const k in PECES.peus.op) p.mats['sabates_' + k].color.set(e.c[3])
  for (const o of p.morfs) for (const k in TRETS) if (k in o.morphTargetDictionary) o.morphTargetInfluences[o.morphTargetDictionary[k]] = e[k] ?? 0
  p.vora.value = p.hem[geo(e.dalt)]; p.uPeu.value = p.camal[geo(e.baix)] ?? 1e9; p.uFalda.value = p.falda[geo(e.baix)] ?? 1e9; cos(p)
}
let qui = P.get('qui') ?? 'jove', act = [], anim = P.get('anim') ?? 'Quieta', posat = 0
const te = (p, k, v) => v === 'cap' || !!p.peca[k + ':' + (ROBA[v] ? geo(v) : v)]
function grup() { const l = Object.keys(QUI), n = innerWidth < 760 ? 3 : 4, o = []; while (o.length < n) { const k = l.splice(Math.random() * l.length | 0, 1)[0]; if (o.filter(x => !INI[x].dona === !INI[k].dona).length < 2) o.push(k) } return o }
async function posa(q) {
  const torn = ++posat; $('avis').textContent = 'Carregant…'; const l = await Promise.all((q === 'totes' ? grup() : [q]).map(fes)); if (torn !== posat) return
  act.forEach(p => esc.remove(p.arrel)); act = l; qui = q; if (q !== 'totes') { sol = q; if (tipusTriat) posaTipus(l[0], tipusTriat) } l.forEach((p, i) => { esc.add(p.arrel); p.arrel.position.x = (i - (l.length - 1) / 2) * 1.05 })
  $('avis').textContent = ''; mou(anim, 0); pinta(); enquadra(P.get('pla') === 'cara'); P.delete('pla')
}
function mou(n, fos = .3) {
  anim = n; $('anim').value = n
  for (const p of act) { const a = p.mixer.clipAction(p.clips[n]); if (p.ara === a) continue; a.reset().play(); if (p.ara && fos) p.ara.crossFadeTo(a, fos, false); else p.ara?.stop(); p.ara = a; p.seient.visible = false; if (n === 'Seu') setTimeout(() => { if (anim !== 'Seu') return; const h = p.pelvis.getWorldPosition(new THREE.Vector3()), y = h.y / p.s - .115 * p.info.alt / 1.65; p.seient.scale.y = y; p.seient.position.set((h.x - p.arrel.position.x) / p.s, y / 2 - p.arrel.position.y / p.s, h.z / p.s); p.seient.visible = true }, fos * 1000 + 60) }
}
function enquadra(cara) {
  const H = Math.max(...act.map(p => p.est.alt)), n = act.length
  if (cara) { const y = act[0].est.alt * .925 - act[0].info.gep * .04; ctl.target.set(act[0].arrel.position.x, y, .03); cam.position.set(act[0].arrel.position.x + .28, y + .03, 1.05) }
  else { const d = Math.max(H * 2.15, n > 1 ? 8.6 / cam.aspect : 0) * (cam.aspect < .7 ? 1.25 : 1); ctl.target.set(0, H * .5, 0); cam.position.set(n > 1 ? 0 : d * .3, H * .62, d) } ctl.update()
}
let sol = QUI[qui] ? qui : 'jove', tipusTriat = ''
for (const [k, op] of Object.entries(TRIA)) { for (const [v, n] of Object.entries(op)) $(k).add(new Option(n, v)); $(k).onchange = () => { const v = Object.keys(TRIA).map(x => $(x).value || QUI[sol][Object.keys(TRIA).indexOf(x)]); const j = Object.keys(TRIA).indexOf(k), punts = q => QUI[q].reduce((a, x, i) => a + (x === v[i]) * (i === j ? 4 : 1), 0); posa(Object.keys(QUI).reduce((a, q) => punts(q) > punts(a) ? q : a)) } }
$('grup').onclick = () => posa('totes')
ORDRE.forEach((k, i) => { const d = document.createElement('div'); d.className = 'fila'; d.innerHTML = `<label><span>${PECES[k].nom}</span><select data-k="${k}"><option value="" hidden>Diversos</option>${Object.entries(PECES[k].op).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>${k === 'cabell' ? `<div class="tons" role="group" aria-label="Color del cabell">${Object.entries(CABELLS).map(([c, [n, l]]) => `<button type="button" data-to="${c}" title="${n}" aria-label="${n}" style="background:linear-gradient(135deg,${l},${c} 70%)"></button>`).join('')}</div>` : `<input type="color" data-i="${i}" aria-label="Color: ${PECES[k].nom}">`}`; $('peces').append(d)
  d.querySelectorAll('[data-to]').forEach(b => b.onclick = () => { act.forEach(p => { p.est.c[0] = b.dataset.to; vesteix(p) }); pinta() })
  d.querySelector('select').onchange = e => { act.forEach(p => { if (te(p, k, e.target.value)) { p.est[k] = e.target.value; vesteix(p) } }); pinta() }; const inp = d.querySelector('input'); if (inp) inp.oninput = e => { act.forEach(p => { p.est.c[i] = e.target.value; vesteix(p) }) } })
{ const d = document.createElement('div'); d.innerHTML = `<label><span>Estampat de dalt</span><select id="estampat" style="width:100%">${ESTAMPAT.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select></label>`; $('peces').append(d); $('estampat').onchange = e => act.forEach(p => { p.est.estampat = +e.target.value; vesteix(p) }) }
for (const [k, n] of Object.entries(TRETS)) { const l = document.createElement('label'); l.innerHTML = `<span>${n}</span><input type="range" id="${k}" min="-1" max="1" step=".05" value="0">`; $('trets').append(l); l.lastChild.oninput = e => act.forEach(p => { p.est[k] = +e.target.value; vesteix(p) }) }
for (const [k, n] of Object.entries(ULLS)) $('ull').add(new Option(n, k)); BARBA.forEach((n, i) => $('barba').add(new Option(n, i)))
$('ull').onchange = e => act.forEach(p => { p.est.ull = e.target.value; vesteix(p) }); $('barba').onchange = e => act.forEach(p => { if (!INI[p.q].dona) { p.est.barba = +e.target.value; vesteix(p) } })
const marge = p => MARGE[QUI[p.q][2]]; $('to').oninput = e => act.forEach(p => { const [a, b] = marge(p); p.est.to = a + (b - a) * e.target.value; vesteix(p) })
$('atzarcara').onclick = () => { for (const p of act) { { const [a, b] = marge(p); p.est.to = a + (b - a) * (Math.random() + Math.random()) / 2 } for (const k in TRETS) p.est[k] = Math.round((Math.random() + Math.random() - 1) * 18) / 20; if (!INI[p.q].dona) p.est.barba = Math.random() * 3 | 0; p.est.ull = tria(INI[p.q].ulls); vesteix(p) } pinta() }
function pinta() {
  { const e = act[0].est; for (const k in TRETS) $(k).value = e[k] ?? 0; { const [a, b] = marge(act[0]); $('to').value = (e.to - a) / (b - a) } $('ull').value = e.ull; $('barba').value = e.barba ?? 0; $('barba').parentElement.hidden = act.every(p => INI[p.q].dona); $('estampat').value = e.estampat ?? 0; }
  Object.keys(TRIA).forEach((k, i) => { $(k).value = qui === 'totes' ? '' : QUI[qui][i] }); $('grup').setAttribute('aria-pressed', qui === 'totes'); document.querySelectorAll('select[data-k]').forEach(s => { for (const o of s.options) o.hidden = !o.value || !act.some(p => te(p, s.dataset.k, o.value)) }); const e = act[0].est, mix = k => act.every(p => p.est[k] === e[k])
  document.querySelectorAll('select[data-k]').forEach(s => s.value = mix(s.dataset.k) ? e[s.dataset.k] : ''); document.querySelectorAll('input[data-i]').forEach(s => s.value = e.c[s.dataset.i]); document.querySelectorAll('[data-to]').forEach(b => b.setAttribute('aria-pressed', act.every(p => p.est.c[0] === b.dataset.to)))
  $('peu').textContent = act.length > 1 ? 'La roba i els colors valen per a tothom' : ''; $('mides').hidden = act.length > 1; $('alt').value = e.alt; $('imc').value = e.imc; for (const k in FORMA) $('f-' + k).value = e[k]; $('f-pit').parentElement.hidden = !act[0].info.efecte.pit; $('tipus').value = e.tipus ?? ''; diu()
}
const num = (x, n) => x.toFixed(n).replace('.', ',')
function diu() { const e = act[0].est; $('altv').textContent = num(e.alt, 2) + ' m'; $('imcv').textContent = `${num(act[0].imc, 1)} (${num(act[0].imc * e.alt ** 2, 0)} kg)` }
for (const k of ['alt', 'imc']) { [$(k).min, $(k).max] = LIM[k]; $(k).oninput = e => { const f = k === 'alt' ? e.target.value / act[0].est.alt : 1; ctl.target.multiplyScalar(f); cam.position.multiplyScalar(f); act[0].est[k] = +e.target.value; cos(act[0]); diu() } }
for (const [k, n] of Object.entries(FORMA)) { const l = document.createElement('label'); l.innerHTML = `<span>${n}</span><input type="range" id="f-${k}" min="-1" max="1" step=".05">`; $('forma').append(l)
  l.lastChild.oninput = e => { const p = act[0]; p.est[k] = +e.target.value; p.est.tipus = tipusTriat = ''; $('tipus').value = ''; cos(p); diu() } }
for (const [k, [n]] of Object.entries(TIPUS)) $('tipus').add(new Option(n, k))
const posaTipus = (p, k) => { const d = INI[p.q].dona, f = { ...FORMA0, ...TIPUS[k][1] }; if (d) { f.fort *= .7; f.espatlles *= .6; if (f.panxa > 0) f.panxa *= .6 } Object.assign(p.est, f, { tipus: k, imc: TIPUS[k][INI[p.q].dona ? 3 : 2] }); cos(p) }
$('tipus').onchange = e => { tipusTriat = e.target.value; if (tipusTriat) { posaTipus(act[0], tipusTriat); pinta() } else $('mides0').onclick() }
$('atzarcos').onclick = () => { tipusTriat = ''; for (const p of act) { posaTipus(p, tria(Object.keys(TIPUS).filter(k => !INI[p.q].sense?.includes(k)))); const e = p.est, z = q => (Math.random() * 2 - 1) * q; for (const k in FORMA) e[k] = Math.max(-1, Math.min(1, e[k] + z(.18))); e.imc = Math.max(18.5, Math.min(31, e.imc + z(1.5))); e.alt = Math.round((INI[p.q].dona ? 1.64 : 1.76) * 100 + z(7) + z(9)) / 100; cos(p) } pinta(); enquadra() }
$('mides0').onclick = () => { const p = act[0]; tipusTriat = ''; Object.assign(p.est, FORMA0, INI[p.q].forma, { tipus: '' }); p.est.alt = INI[p.q].alt ?? p.info.alt; p.est.imc = INI[p.q].imc ?? imcDe(p.info, 0); cos(p); pinta(); enquadra() }
$('anim').onchange = e => mou(e.target.value); $('gira').onchange = e => ctl.autoRotate = e.target.checked; $('cos').onclick = () => enquadra(false); $('cara').onclick = () => enquadra(true)
$('malla').onchange = e => act.forEach(p => p.arrel.traverse(o => { if (o.isMesh) o.material.wireframe = e.target.checked }))
const tria = l => l[Math.random() * l.length | 0]
// roba a l'atzar, però que lligui: cada part de dalt amb els baixos i les sabates que li van, i colors amb contrast
const LLIGA = { samarreta: ['texans', 'pitillo', 'texamples', 'curts', 'palazzo', 'curta', 'llarga', 'xandall'], polo: ['vestir', 'texans', 'curts', 'pitillo'], camisa: ['texans', 'vestir', 'palazzo', 'pitillo', 'faldilla', 'llarga'], jersei: ['texans', 'texamples', 'vestir', 'palazzo', 'faldilla', 'llarga'], dessuadora: ['texans', 'texamples', 'pitillo', 'xandall', 'curts'], top: ['texamples', 'pitillo', 'palazzo', 'faldilla', 'curta', 'llarga'] }
const DONA = ['faldilla', 'curta', 'llarga', 'top'], JOVE = ['curts', 'curta', 'xandall', 'pitillo'], tons = k => TONS[k] ?? TONS[{ pitillo: 'texans', texamples: 'texans', palazzo: 'vestir', xandall: 'xandall', curta: 'faldilla', llarga: 'faldilla' }[k]]
const TONS = { dalt: ['#b5523b', '#4d6350', '#2f6f73', '#c99a3c', '#d8d3c7', '#7f2f3b', '#46505a', '#7d93a8', '#a9b59a', '#e8e4da', '#5b4a6b', '#c98f86'], texans: ['#3b5573', '#2a3b52', '#5d7892', '#26282c'], vestir: ['#6b5d4c', '#3a3f47', '#8b7d67', '#2b2d33'], curts: ['#8b7d5f', '#46505a', '#55604a'], xandall: ['#3a3f47', '#2b2d33', '#6f747a', '#2f3f55'], faldilla: ['#3a3440', '#5a3b36', '#33475a', '#4a4f45'] }
$('atzar').onclick = () => { act.forEach(p => { const e = p.est, d = INI[p.q].dona
  e.cabell = tria([...Object.keys(PECES.cabell.op).filter(k => p.peca['cabell:' + k]), ...(d ? [] : ['cap'])]); e.dalt = tria(Object.keys(LLIGA).filter(k => d || k !== 'top')); e.baix = tria(LLIGA[e.dalt].filter(k => (d || !DONA.includes(k)) && !(INI[p.q].vell && JOVE.includes(k)))); e.peus = ['vestir', 'palazzo', 'faldilla', 'llarga'].includes(e.baix) && e.dalt !== 'dessuadora' ? 'shoes01' : 'shoes05'
  const b = tria(tons(e.baix)); e.estampat = e.dalt === 'camisa' ? tria([0, 0, 1, 2]) : ['samarreta', 'top', 'polo'].includes(e.dalt) ? tria([0, 0, 0, 1]) : 0; e.c = [tria(INI[p.q].pels), tria(TONS.dalt.filter(c => Math.abs(clar(c) - clar(b)) > .05)), b, '#ffffff']; vesteix(p) }); pinta() }
function mida() { const v = $('vista'), w = v.clientWidth, h = v.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() }
new ResizeObserver(mida).observe($('vista')); mida()
let ant = performance.now(), parp = 2, t = 0
const EXPR = { auto: ['Segons el moviment'], serena: ['Serena', { somriu: .28, riallera: .3, celles_amunt: 0 }], content: ['Contenta', { somriu: .65, riallera: .55, celles_amunt: .1 }], rialla: ['Rient', { somriu: .95, riallera: .8, boca: .2, celles_amunt: .25 }], sorpresa: ['Sorpresa', { celles_amunt: .8, boca: .22 }], enfadada: ['Enfadada', { celles_avall: 1, riallera: .35 }], trista: ['Trista', { pena: 1 }], pensativa: ['Pensativa', { celles_avall: .35, celles_amunt: .25, riallera: .2 }] }
for (const [k, [n]] of Object.entries(EXPR)) $('expr').add(new Option(n, k)); $('expr').value = P.get('expr') ?? 'auto'
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), Q3 = new THREE.Quaternion()
function cara(p, dt, i) {
  let k = $('expr').value, parla = /parla|telèfon/i.test(anim); if (k === 'auto') k = /riu/i.test(anim) ? 'rialla' : /balla|saluda|aplaud/i.test(anim) ? 'content' : /pensa/i.test(anim) ? 'pensativa' : 'serena'
  const o = { ...EXPR[k][1] }, x = t * 1.0 + i * 7.3; if (parla) { const s = Math.max(0, Math.sin(x * 1.1) + .75); o.boca = (o.boca ?? 0) + Math.min(1, s) * Math.abs(Math.sin(x * 9.1) * .5 + Math.sin(x * 14.3 + 1) * .5) * .3; o.celles_amunt = (o.celles_amunt ?? 0) + Math.max(0, Math.sin(x * .9)) * .35 } else if (k === 'serena') o.celles_amunt += Math.max(0, Math.sin(x * .43) - .6) * .5
  for (const n of ['somriu', 'riallera', 'boca', 'celles_amunt', 'celles_avall', 'pena']) p.expr[n] = (p.expr[n] ?? 0) + ((o[n] ?? 0) - (p.expr[n] ?? 0)) * Math.min(1, dt * (n === 'boca' && parla ? 22 : 7))
  p.boca?.forEach(m => m.visible = p.expr.boca > .03)
  // la mirada: salta d'un punt a un altre, i sovint busca qui mira
  const g = p.guaita; if (t > g.t) { g.t = t + .7 + Math.random() * 2.6; g.cam = Math.random() < .65; g.x = (Math.random() - .5) * .7; g.y = (Math.random() - .6) * .25 }
  let X = g.x, Y = g.y; p.cap.getWorldQuaternion(Q3).multiply(p.cap0); V1.copy(cam.position).sub(p.cap.getWorldPosition(V2)); V1.y -= .09; V1.applyQuaternion(Q3.invert()).normalize(); const a = Math.atan2(V1.x, V1.z), b = Math.asin(V1.y); if (g.cam && Math.abs(a) < .62 && Math.abs(b) < .42) { X = a; Y = b } else if (Math.abs(a) > .62) X += Math.sign(a) * .12
  p.mira.value.x += (X - p.mira.value.x) * Math.min(1, dt * 24); p.mira.value.y += (Y - p.mira.value.y) * Math.min(1, dt * 24)
}
function pas(ara) {
  const dt = Math.min(.05, (ara - ant) / 1000); ant = ara; t += dt; const v = +$('vel').value
  if (t > parp + .22) parp = t + 1.5 + Math.random() * 4
  const x = t - parp, tanca = x > 0 ? Math.sin(Math.min(1, x / .2) * Math.PI) : 0
  for (const p of act) { torna(p); p.mixer.update(dt * v * (INI[p.q].vell && movInfo.anims[anim].v ? .84 : 1)); desa(p); if (INI[p.q].vell) pausat(p); bracos(p); seu(p, dt); cara(p, dt, act.indexOf(p)); for (const o of p.morfs) { const d = o.morphTargetDictionary; if ('parpella' in d) o.morphTargetInfluences[d.parpella] = window.__ulls ?? tanca; for (const n in p.expr) if (n in d) o.morphTargetInfluences[d[n]] = p.expr[n] } }
  if (act.length) gt.offset.y = (gt.offset.y + movInfo.anims[anim].v * act[0].k * act[0].s * v * (INI[act[0].q].vell ? .84 * PAS_VELL : 1) * dt * 2) % 1     // dues rajoles per metre
  ctl.update(); r.render(esc, cam)
}
r.setAnimationLoop(pas)     // el navegador l'atura sol quan la pestanya no es veu
const g = await carrega(`models/moviments.glb?v=${VER}`); mov = g.animations; movInfo = await fetch(`models/moviments.json?v=${VER}`).then(x => x.json()); refPelvis = g.scene.getObjectByName('Bip01_Pelvis').position.clone()
for (const n in movInfo.anims) $('anim').add(new Option(n, n))
await posa(qui)
window.__v = { expr: k => $('expr').value = k, cam, ctl, act: () => act, mou, posa, vesteix, pinta, enquadra, r, esc, THREE }
