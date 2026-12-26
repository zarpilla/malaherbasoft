import * as THREE from 'three'
import { OrbitControls } from './lib/OrbitControls.js'
import { GLTFLoader } from './lib/GLTFLoader.js'
import { MeshoptDecoder } from './lib/meshopt_decoder.module.js'
import { RoomEnvironment } from './lib/RoomEnvironment.js'
const $ = id => document.getElementById(id), P = new URLSearchParams(location.search)
const GENT = { jove: 'Dona jove', gran: 'Home gran', ampla: 'Dona corpulenta', alt: 'Home molt alt' }
// cada opció: nom i, si és roba, les zones de pell que tapa
const PECES = {
  cabell: { nom: 'Cabell', op: { short02: 'Curt', melena: 'Mitja melena', ponytail01: 'Cua', afro01: 'Afro', cap: 'Sense' } },
  dalt: { nom: 'Part de dalt', op: { samarreta: 'Samarreta', jersei: 'Jersei', top: 'Màniga tres quarts' } },
  baix: { nom: 'Part de baix', op: { pantalons: 'Pantalons', curts: 'Pantalons curts', faldilla: 'Faldilla' } },
  peus: { nom: 'Sabates', op: { shoes01: 'De cuir', shoes05: 'Esportives' } },
}
const TAPA = { jersei: ['brac', 'avantbrac'], top: ['brac'], pantalons: ['cuixa', 'sobregenoll', 'genoll', 'cama'], faldilla: ['cuixa', 'sobregenoll'], curts: ['cuixa'] }
const GRA = { samarreta: ['Fabric062', 14, .35], top: ['Fabric062', 14, .3], jersei: ['Fabric045', 7, .9], pantalons: ['Fabric030', 9, .5], curts: ['Fabric030', 9, .5], faldilla: ['Fabric030', 9, .4] }
const INI = {
  jove: { dona: 1, cabell: 'melena', dalt: 'samarreta', baix: 'pantalons', peus: 'shoes05', c: ['#2a1d18', '#c8573a', '#34495e', '#ffffff'] },
  gran: { cabell: 'short02', dalt: 'jersei', baix: 'pantalons', peus: 'shoes01', c: ['#c9c6c0', '#4d6350', '#6b5d4c', '#ffffff'] },
  ampla: { dona: 1, fort: .55, cabell: 'ponytail01', dalt: 'top', baix: 'faldilla', peus: 'shoes01', imc: 30, c: ['#7a4526', '#2f6f73', '#3a3440', '#ffffff'] },
  alt: { cabell: 'afro01', dalt: 'samarreta', baix: 'curts', peus: 'shoes05', c: ['#1d1613', '#d9a93b', '#46505a', '#ffffff'] },
}
const ORDRE = Object.keys(PECES)
const r = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1
const esc = new THREE.Scene(); esc.background = new THREE.Color('#c9cdca'); esc.fog = new THREE.Fog('#c9cdca', 9, 20)
const pm = new THREE.PMREMGenerator(r); esc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; esc.environmentIntensity = .55; pm.dispose()
const sol = new THREE.DirectionalLight('#fff3e2', 2.3); sol.position.set(2.2, 4.2, 3.4); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0004; sol.shadow.normalBias = .012
Object.assign(sol.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.2, near: .5, far: 11 }); esc.add(sol)
const contra = new THREE.DirectionalLight('#cfe0ff', .9); contra.position.set(-3, 3, -3); esc.add(contra)
const cam = new THREE.PerspectiveCamera(32, 1, .05, 60), ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.minDistance = .35; ctl.maxDistance = 9; ctl.maxPolarAngle = 1.62; ctl.autoRotateSpeed = 1.4
// terra: una quadrícula de mig metre, que corre sota els peus quan caminen
const gc = document.createElement('canvas'); gc.width = gc.height = 256; { const g = gc.getContext('2d'); g.fillStyle = '#b9bfbb'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#a4aca7'; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256) }
const gt = new THREE.CanvasTexture(gc); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(80, 80); gt.colorSpace = THREE.SRGBColorSpace; gt.anisotropy = 8
const terra = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 })); terra.rotation.x = -Math.PI / 2; terra.receiveShadow = true; esc.add(terra)
const tl = new THREE.TextureLoader(), cau = {}
const tex = (n, color = true) => cau[n] ??= (t => { t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (color) t.colorSpace = THREE.SRGBColorSpace; return t })(tl.load(`textures/${n}.webp?v=${VER}`))
const VER = '3', gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), carrega = u => gl.loadAsync(u)
let mov, movInfo, refPelvis
const gent = {}
// de la part de baix, el tros que queda sota la de dalt no es dibuixa: així no la pot travessar, amb cap forma ni moviment
function tallat(m, p) {
  p.vora ??= { value: 1e9 }
  m.onBeforeCompile = s => { s.uniforms.uVora = p.vora; s.vertexShader = 'varying float vAlt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAlt = position.y;'); s.fragmentShader = 'varying float vAlt; uniform float uVora;\n' + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif (vAlt > uVora) discard;') }
  return m
}
function vores(p) {      // l'alçada del baix de cada peça de dalt, en les unitats de la malla (en repòs)
  const box = o => { const a = o.geometry.attributes.position; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y) } return [x0, x1, y0, y1] }
  const u = (box(p.pell.cap)[3] - box(p.peca['peus:shoes01'])[2]) / p.info.alt; p.hem = {}
  for (const k in PECES.dalt.op) { const o = p.peca['dalt:' + k], a = o.geometry.attributes.position, [x0, x1] = box(o), c = (x0 + x1) / 2, l = []; for (let i = 0; i < a.count; i++) if (Math.abs(a.getX(i) - c) < .12 * u) l.push(a.getY(i)); p.hem[k] = Math.min(...l) + .07 * u }
}
// la pell: on hi ha cuir cabellut, el color del cabell (si en porta)
function pell(p, info) {
  const m = new THREE.MeshStandardMaterial({ map: tex('pell_' + info.pell), roughness: .62, vertexColors: true, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }); p.cuir = { color: { value: new THREE.Color() }, k: { value: 1 } }
  m.onBeforeCompile = s => { s.uniforms.uCab = p.cuir.color; s.uniforms.uCuir = p.cuir.k; s.fragmentShader = 'uniform vec3 uCab; uniform float uCuir;\n' + s.fragmentShader.replace('#include <color_fragment>', 'diffuseColor.rgb = mix(diffuseColor.rgb, uCab * .55, smoothstep(.35, .9, vColor.r) * uCuir);') }
  return m
}
async function fes(q) {
  if (gent[q]) return gent[q]
  const [g, info] = await Promise.all([carrega(`models/${q}.glb?v=${VER}`), fetch(`models/${q}.json?v=${VER}`).then(x => x.json())]), p = { q, info, arrel: new THREE.Group(), peca: {}, pell: {}, morfs: [], est: { ...structuredClone(INI[q]), ...FORMA0, alt: info.alt, imc: INI[q].imc ?? imcDe(info, 0) }, mats: {} }
  g.scene.traverse(o => {
    if (!o.isMesh) return
    const n = o.material.name; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; let m
    if (n.startsWith('pell_')) { m = p.matPell ??= pell(p, info); p.pell[n.slice(5)] = o }
    else if (n === 'ulls') m = new THREE.MeshStandardMaterial({ map: tex('ull_' + (q === 'gran' ? 'grey' : q === 'ampla' ? 'green' : 'brown')), roughness: .12, transparent: false, alphaTest: .3 })
    else if (n === 'celles') { m = p.mats.celles = new THREE.MeshStandardMaterial({ map: tex(info.celles), transparent: true, depthWrite: false, roughness: .9 }); o.castShadow = false }
    else if (n === 'pestanyes') { m = new THREE.MeshStandardMaterial({ map: tex('pestanyes'), color: '#1a1210', opacity: q === 'jove' || q === 'ampla' ? .9 : .45, transparent: true, depthWrite: false, roughness: .9, side: 2 }); o.castShadow = false }
    else if (n.startsWith('cabell_')) { m = p.mats.cabell ??= {}; m = m[n] = new THREE.MeshStandardMaterial({ map: tex(n), alphaTest: .42, alphaToCoverage: true, roughness: n.endsWith('afro01') ? 1 : .55, side: 2 }); p.peca['cabell:' + n.slice(7)] = o }
    else if (n.startsWith('sabates_')) { m = p.mats[n] = new THREE.MeshStandardMaterial({ map: tex(n.slice(8)), roughness: .6 }); p.peca['peus:' + n.slice(8)] = o }
    else { const k = n.slice(5), [t, rep0, f] = GRA[k], rep = rep0 * 4, nt = tex(t + '_n', false).clone(); nt.repeat.set(rep, rep); nt.needsUpdate = true; m = p.mats[k] = (PECES.baix.op[k] ? tallat : x => x)(new THREE.MeshStandardMaterial({ normalMap: nt, normalScale: new THREE.Vector2(f, f), roughness: .93, side: 2, vertexColors: true }), p); p.peca[(PECES.dalt.op[k] ? 'dalt:' : 'baix:') + k] = o }
    o.material = m; if (o.morphTargetDictionary) p.morfs.push(o)
  })
  p.arrel.add(g.scene); p.mixer = new THREE.AnimationMixer(g.scene); const pv = g.scene.getObjectByName('Bip01_Pelvis').position.clone(), k = info.maluc / movInfo.maluc; p.k = k
  p.clips = Object.fromEntries(mov.map(c => [c.name, new THREE.AnimationClip(c.name, c.duration, c.tracks.filter(t => t.name.endsWith('.quaternion') || t.name === 'Bip01_Pelvis.position').map(t => {
    if (!t.name.endsWith('.position')) return t
    const v = t.values.slice(); for (let i = 0; i < v.length; i++) v[i] = pv.getComponent(i % 3) + (v[i] - refPelvis.getComponent(i % 3)) * k; return new THREE.VectorKeyframeTrack(t.name, t.times, v)
  }))]))
  // el tamboret per seure, a l'alçada de cadascú
  p.seient = new THREE.Mesh(new THREE.CylinderGeometry(.19, .17, 1, 28), new THREE.MeshStandardMaterial({ color: '#8b8f8a', roughness: .9 })); p.seient.castShadow = p.seient.receiveShadow = true; p.seient.visible = false; p.arrel.add(p.seient); p.pelvis = g.scene.getObjectByName('Bip01_Pelvis'); p.cap = g.scene.getObjectByName('Bip01_Head')
  p.obre = [['Bip01_L_UpperArm', 1], ['Bip01_R_UpperArm', -1], ['Bip01_L_Thigh', .22], ['Bip01_R_Thigh', -.22]].map(([n, k]) => ({ o: g.scene.getObjectByName(n), k, q: new THREE.Quaternion() })); p.obre.forEach(x => x.q.copy(x.o.quaternion)); p.esp = p.obre.slice(0, 2).map(x => ({ o: x.o, p: x.o.position.clone() }))
  vores(p); vesteix(p); return gent[q] = p
}
// alçada i pes, en calent. IMC de cada barreja prim-gras (mesurat al volum del cos): escalar un cos sencer també n'escala l'IMC
const imcDe = (info, t) => { const L = info.imc, i = Math.min(L.length - 2, Math.max(0, Math.floor((t + 1) * 10))), f = (t + 1) * 10 - i; return L[i][1] + (L[i + 1][1] - L[i][1]) * f }
// la forma del cos, a part del pes: de -1 a 1
const FORMA = { fort: 'Musculatura', espatlles: 'Espatlles', cintura: 'Cintura', malucs: 'Malucs', panxa: 'Panxa', pit: 'Pit' }, FORMA0 = { fort: 0, cintura: 0, espatlles: 0, malucs: 0, panxa: 0, pit: 0 }
// [nom, forma, IMC d'un home, IMC d'una dona]
const TIPUS = {
  prim: ['Prim', { fort: -.3, panxa: -.2 }, 20, 17.8], atletic: ['Atlètic', { fort: .7, espatlles: .4, cintura: -.5, panxa: -.3, malucs: .1 }, 22.5, 19.6], musculat: ['Molt musculat', { fort: 1, espatlles: .85, cintura: -.4, panxa: -.3 }, 25, 21.5],
  malucs: ['De malucs amples', { malucs: .9, espatlles: -.25, cintura: -.4, pit: .1 }, 24, 22.5], espatlles: ['D\'espatlles amples', { espatlles: 1, fort: .4, malucs: -.5 }, 23, 20.5], corbes: ['Amb corbes', { malucs: .6, pit: .7, cintura: -.7, panxa: -.2 }, 23, 21.8],
  panxa: ['Amb panxa', { panxa: 1, malucs: -.3, fort: -.2, cintura: .4 }, 27, 25], robust: ['Robust', { fort: .8, espatlles: .7, panxa: .3, cintura: .3 }, 31, 29], rodo: ['Rodó', { fort: -.4, malucs: .4, panxa: .4, cintura: .5, pit: .4 }, 34, 33],
}
const forma = (p, k) => k === 'fort' ? p.est.fort * (INI[p.q].fort ?? 1) : k !== 'pit' ? p.est[k] : p.info.efecte.pit ? p.est.pit * (p.est.pit > 0 ? 1 - p.info.cup : p.info.cup) : 0
// l'IMC amb la forma: el que hi afegeix cada una, segons si el cos és prim, normal o gras
const imcCos = (p, t) => { let x = imcDe(p.info, t); for (const [k, [a, b, c]] of Object.entries(p.info.efecte)) x += forma(p, k) * (t < 0 ? b + (a - b) * -t : b + (c - b) * t); return x }
const LIM = { alt: [1.45, 2.05], imc: [17, 38] }
function cos(p) {
  const e = p.est, s = p.s = e.alt / p.info.alt; let a = -1, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (imcCos(p, m) * s < e.imc) a = m; else b = m }
  p.pes = (a + b) / 2; p.imc = imcCos(p, p.pes) * s; for (const o of p.morfs) { const d = o.morphTargetDictionary; if ('prim' in d) { o.morphTargetInfluences[d.prim] = Math.max(0, -p.pes); o.morphTargetInfluences[d.gras] = Math.max(0, p.pes) } for (const k in p.info.efecte) if (k in d) o.morphTargetInfluences[d[k]] = forma(p, k) }
  for (const x of p.esp) x.o.position.copy(x.p).multiplyScalar(1 + .2 * e.espatlles)
  p.arrel.scale.setScalar(s); p.cap.scale.setScalar(s ** -.55)     // el cap creix menys que el cos
  p.arrel.position.y = -p.info.sola[e.peus] * s; p.graus = p.pes < 0 ? -p.pes * p.info.obre.prim : p.pes * p.info.obre.gras; p.graus += Math.max(0, e.fort) * 5 + Math.max(0, e.malucs) * 3
}
const Q1 = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1)
function bracos(p) {     // com més gruix, més oberts: si no, travessarien el cos
  p.arrel.updateMatrixWorld(true)
  for (const x of p.obre) { x.q.copy(x.o.quaternion); x.o.parent.getWorldQuaternion(Q1); Q2.setFromAxisAngle(Z, p.graus * x.k * Math.PI / 180).multiply(Q1); x.o.quaternion.premultiply(Q1.invert().multiply(Q2)) }
}
function vesteix(p) {
  const e = p.est
  for (const [k, o] of Object.entries(p.peca)) { const [a, b] = k.split(':'); o.visible = e[a] === b }
  const t = [...(TAPA[e.dalt] ?? []), ...(TAPA[e.baix] ?? [])]; for (const [z, o] of Object.entries(p.pell)) o.visible = !t.includes(z)
  Object.values(p.mats.cabell).forEach(m => m.color.set(e.c[0])); p.cuir.color.value.set(e.c[0]); p.cuir.k.value = e.cabell === 'cap' ? .25 : 1; p.mats.celles.color.set(e.c[0]).multiplyScalar(.7)
  for (const k in PECES.dalt.op) p.mats[k].color.set(e.c[1]); for (const k in PECES.baix.op) p.mats[k].color.set(e.c[2]); for (const k in PECES.peus.op) p.mats['sabates_' + k].color.set(e.c[3])
  p.vora.value = p.hem[e.dalt]; cos(p)
}
let qui = P.get('qui') ?? 'jove', act = [], anim = P.get('anim') ?? 'Quieta', posat = 0
async function posa(q) {
  const torn = ++posat; $('avis').textContent = 'Carregant…'; const l = await Promise.all((q === 'totes' ? Object.keys(GENT) : [q]).map(fes)); if (torn !== posat) return
  act.forEach(p => esc.remove(p.arrel)); act = l; qui = q; l.forEach((p, i) => { esc.add(p.arrel); p.arrel.position.x = (i - (l.length - 1) / 2) * 1.05 })
  $('avis').textContent = ''; mou(anim, 0); pinta(); enquadra(P.get('pla') === 'cara'); P.delete('pla')
}
function mou(n, fos = .3) {
  anim = n; $('anim').value = n
  for (const p of act) { const a = p.mixer.clipAction(p.clips[n]); if (p.ara === a) continue; a.reset().play(); if (p.ara && fos) p.ara.crossFadeTo(a, fos, false); else p.ara?.stop(); p.ara = a; p.seient.visible = false; if (n === 'Seu') setTimeout(() => { if (anim !== 'Seu') return; const h = p.pelvis.getWorldPosition(new THREE.Vector3()), y = h.y / p.s - .115 * p.info.alt / 1.65; p.seient.scale.y = y; p.seient.position.set((h.x - p.arrel.position.x) / p.s, y / 2 - p.arrel.position.y / p.s, h.z / p.s); p.seient.visible = true }, fos * 1000 + 60) }
}
function enquadra(cara) {
  const H = Math.max(...act.map(p => p.est.alt)), n = act.length
  if (cara) { const y = act[0].est.alt * .925 - (act[0].q === 'gran' ? .04 : 0); ctl.target.set(act[0].arrel.position.x, y, .03); cam.position.set(act[0].arrel.position.x + .28, y + .03, 1.05) }
  else { const d = Math.max(H * 2.15, n > 1 ? 8.6 / cam.aspect : 0) * (cam.aspect < .7 ? 1.25 : 1); ctl.target.set(0, H * .5, 0); cam.position.set(n > 1 ? 0 : d * .3, H * .62, d) } ctl.update()
}
for (const [k, n] of [...Object.entries(GENT), ['totes', 'Totes quatre']]) { const b = document.createElement('button'); b.textContent = n; b.dataset.q = k; b.onclick = () => posa(k); $('gent').append(b) }
ORDRE.forEach((k, i) => { const d = document.createElement('div'); d.className = 'fila'; d.innerHTML = `<label><span>${PECES[k].nom}</span><select data-k="${k}"><option value="" hidden>Diversos</option>${Object.entries(PECES[k].op).map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label><input type="color" data-i="${i}" aria-label="Color: ${PECES[k].nom}">`; $('peces').append(d)
  d.querySelector('select').onchange = e => { act.forEach(p => { p.est[k] = e.target.value; vesteix(p) }); pinta() }; d.querySelector('input').oninput = e => { act.forEach(p => { p.est.c[i] = e.target.value; vesteix(p) }) } })
function pinta() {
  document.querySelectorAll('#gent button').forEach(b => b.setAttribute('aria-pressed', b.dataset.q === qui)); const e = act[0].est, mix = k => act.every(p => p.est[k] === e[k])
  document.querySelectorAll('select[data-k]').forEach(s => s.value = mix(s.dataset.k) ? e[s.dataset.k] : ''); document.querySelectorAll('input[data-i]').forEach(s => s.value = e.c[s.dataset.i])
  $('peu').textContent = act.length > 1 ? 'La roba i els colors valen per a totes quatre' : ''; $('mides').hidden = act.length > 1; $('alt').value = e.alt; $('imc').value = e.imc; for (const k in FORMA) $('f-' + k).value = e[k]; $('f-pit').parentElement.hidden = !act[0].info.efecte.pit; $('tipus').value = e.tipus ?? ''; diu()
}
const num = (x, n) => x.toFixed(n).replace('.', ',')
function diu() { const e = act[0].est; $('altv').textContent = num(e.alt, 2) + ' m'; $('imcv').textContent = `${num(act[0].imc, 1)} (${num(act[0].imc * e.alt ** 2, 0)} kg)` }
for (const k of ['alt', 'imc']) { [$(k).min, $(k).max] = LIM[k]; $(k).oninput = e => { const f = k === 'alt' ? e.target.value / act[0].est.alt : 1; ctl.target.multiplyScalar(f); cam.position.multiplyScalar(f); act[0].est[k] = +e.target.value; cos(act[0]); diu() } }
for (const [k, n] of Object.entries(FORMA)) { const l = document.createElement('label'); l.innerHTML = `<span>${n}</span><input type="range" id="f-${k}" min="-1" max="1" step=".05">`; $('forma').append(l)
  l.lastChild.oninput = e => { const p = act[0]; p.est[k] = +e.target.value; p.est.tipus = ''; $('tipus').value = ''; cos(p); diu() } }
for (const [k, [n]] of Object.entries(TIPUS)) $('tipus').add(new Option(n, k))
const posaTipus = (p, k) => { Object.assign(p.est, FORMA0, TIPUS[k][1], { tipus: k, imc: TIPUS[k][INI[p.q].dona ? 3 : 2] }); cos(p) }
$('tipus').onchange = e => { posaTipus(act[0], e.target.value); pinta() }
$('atzarcos').onclick = () => { for (const p of act) { posaTipus(p, tria(Object.keys(TIPUS))); const e = p.est, z = q => (Math.random() * 2 - 1) * q; for (const k in FORMA) e[k] = Math.max(-1, Math.min(1, e[k] + z(.25))); e.imc = Math.max(17.5, Math.min(37, e.imc + z(2))); e.alt = Math.round((INI[p.q].dona ? 1.64 : 1.76) * 100 + z(7) + z(9)) / 100; cos(p) } pinta(); enquadra() }
$('mides0').onclick = () => { const p = act[0]; Object.assign(p.est, FORMA0, { tipus: '' }); p.est.alt = p.info.alt; p.est.imc = INI[p.q].imc ?? imcDe(p.info, 0); cos(p); pinta(); enquadra() }
$('anim').onchange = e => mou(e.target.value); $('gira').onchange = e => ctl.autoRotate = e.target.checked; $('cos').onclick = () => enquadra(false); $('cara').onclick = () => enquadra(true)
$('malla').onchange = e => act.forEach(p => p.arrel.traverse(o => { if (o.isMesh) o.material.wireframe = e.target.checked }))
const tria = l => l[Math.random() * l.length | 0]
$('atzar').onclick = () => { act.forEach(p => { for (const k of ORDRE) p.est[k] = tria(Object.keys(PECES[k].op).filter(x => x !== 'cap')); p.est.c = [tria(['#1d1613', '#2a1d18', '#7a4526', '#b98a4e', '#c9c6c0', '#8c3b1f']), ...[0, 1].map(() => tria(['#c8573a', '#34495e', '#4d6350', '#6b5d4c', '#2f6f73', '#d9a93b', '#3a3440', '#d8d3c7', '#8a2f3c', '#46505a'])), '#ffffff']; vesteix(p) }); pinta() }
function mida() { const v = $('vista'), w = v.clientWidth, h = v.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() }
new ResizeObserver(mida).observe($('vista')); mida()
let ant = performance.now(), parp = 2, t = 0
function pas(ara) {
  const dt = Math.min(.05, (ara - ant) / 1000); ant = ara; t += dt; const v = +$('vel').value
  if (t > parp + .22) parp = t + 1.5 + Math.random() * 4
  const x = t - parp, tanca = x > 0 ? Math.sin(Math.min(1, x / .2) * Math.PI) : 0
  for (const p of act) { p.obre.forEach(x => x.o.quaternion.copy(x.q)); p.mixer.update(dt * v); bracos(p); for (const o of p.morfs) { const d = o.morphTargetDictionary; if ('parpella' in d) o.morphTargetInfluences[d.parpella] = window.__ulls ?? tanca; if ('somriu' in d) o.morphTargetInfluences[d.somriu] = +$('riu').value } }
  if (act.length) gt.offset.y = (gt.offset.y + movInfo.anims[anim].v * act[0].k * act[0].s * v * dt * 2) % 1     // dues rajoles per metre
  ctl.update(); r.render(esc, cam)
}
r.setAnimationLoop(pas)     // el navegador l'atura sol quan la pestanya no es veu
const g = await carrega(`models/moviments.glb?v=${VER}`); mov = g.animations; movInfo = await fetch(`models/moviments.json?v=${VER}`).then(x => x.json()); refPelvis = g.scene.getObjectByName('Bip01_Pelvis').position.clone()
for (const n in movInfo.anims) $('anim').add(new Option(n, n))
await posa(qui)
window.__v = { cam, ctl, act: () => act, mou, posa, vesteix, pinta, enquadra, r, esc, THREE }
