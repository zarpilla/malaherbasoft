// Els ninots de les pauses: cada exercici té dues postures. Es veuen l'una darrere l'altra o, amb moviment reduït, de costat (estil.css, .postures)
const L = (...p) => 'M' + p.map(q => q.join(' ')).join('L');
// c: cap, t: espatlles, p: malucs; b: braços [colze, mà]; k: cames [genoll, taló, punta]. El primer de cada parella és el del darrere, més clar
function ninot({ c, t, p, b, k }, sota = '', sobre = '', cara = c[0] == p[0]) { // cara: es veu de cara, i no hi ha cap costat més lluny
  const cama = ([g, a, d]) => `<path d="${L(p, g, a, d)}"/>`, brac = ([e, m]) => `<path d="${L(t, e, m)}"/>`;
  return `<svg viewBox="0 0 220 200" aria-hidden="true"><path class="terra" d="M8 194H212"/>${sota}<g class="ninot"><g${cara ? '' : ' class="lluny"'}>${cama(k[0])}${brac(b[0])}</g>${cama(k[1])}<path class="cos" d="${L(p, t)}"/><circle cx="${c[0]}" cy="${c[1]}" r="17"/>${brac(b[1])}</g>${sobre}</svg>`;
}
const CADIRA = '<path class="moble" d="M50 64V192M50 134H104V192"/><path class="moble" d="M34 20V194"/>', TAULA = '<path class="moble taula" d="M152 112H206M160 112V192M198 112V192"/>', FRONT = '<path class="moble" d="M72 66H148M72 66V134M148 66V134M66 134H154M70 134V192M150 134V192"/>';
const pil = (x, y) => `<circle class="pil" cx="${x}" cy="${y}" r="10"/>`, fletxa = d => `<path class="fletxa" d="${d}"/>`;
// De costat, mirant cap a la dreta
const seg = [[118, 134], [116, 187], [134, 189]], sg = { c: [80, 48], t: [76, 78], p: [74, 124] }, bs = [[88, 104], [108, 118]];
const dret = { c: [108, 36], t: [106, 66], p: [104, 116] }, cd = [[106, 152], [104, 187], [121, 189]], ce = [[100, 152], [96, 187], [113, 189]], pe = [[124, 92], [152, 106]], bd = [[104, 92], [110, 114]];
const amunt = [[136, 118], [132, 154], [149, 157]], segAmunt = [[122, 108], [122, 158], [139, 160]];
// De cara
const F = { c: [110, 36], t: [110, 66], p: [110, 116] }, fe = [[102, 152], [100, 187], [92, 190]], fd = [[118, 152], [120, 187], [128, 190]], fs = [[[92, 138], [90, 187], [82, 190]], [[128, 138], [130, 187], [138, 190]]], Fs = { c: [110, 48], t: [110, 78], p: [110, 126] };
const JUNTS = [[[107, 152], [106, 187], [98, 190]], [[113, 152], [114, 187], [122, 190]]];
const bra = (x, y, u, v) => [[[Math.min(94, x + 6), 96], [x, y]], [[Math.max(126, u - 6), 96], [u, v]]];
const mans = [[[88, 92], [90, 114]], [[132, 92], [130, 114]]];
const quiet = (P, k, b1, b2, s) => [ninot({ ...P, k, b: b1 }, s), ninot({ ...P, k, b: b2 }, s)];
const seuF = (b, sobre) => ninot({ ...Fs, k: fs, b }, FRONT, sobre), dretF = (b, sobre, sota) => ninot({ ...F, k: [fe, fd], b }, sota, sobre);
const vuit = '<path class="fletxa" d="M110 104C128 78 160 82 160 104S128 130 110 104S60 82 60 104S92 130 110 104"/>', PARET = '<path class="moble" d="M200 10V194"/>';

export const DIBUIXOS = {
  alca: [ninot({ ...sg, k: [seg, seg], b: [bs, bs] }, CADIRA), ninot({ ...dret, c: [116, 32], t: [114, 62], p: [112, 114], k: [[[116, 152], [114, 187], [132, 189]], [[116, 152], [114, 187], [132, 189]]], b: [bd, [[116, 90], [124, 110]]] }, CADIRA)],
  'alca-seu': [ninot({ ...sg, k: [seg, seg], b: [bs, bs] }, CADIRA), ninot({ c: [112, 64], t: [98, 88], p: [74, 124], k: [seg, seg], b: [bs, [[108, 108], [122, 126]]] }, CADIRA)],
  escales: [ninot({ ...dret, k: [ce, amunt], b: [bd, pe] }, TAULA), ninot({ ...dret, k: [amunt, cd], b: [bd, pe] }, TAULA)],
  'escales-seu': [ninot({ ...sg, k: [seg, segAmunt], b: [bs, bs] }, CADIRA), ninot({ ...sg, k: [segAmunt, seg], b: [bs, bs] }, CADIRA)],
  puntetes: [ninot({ ...dret, k: [ce, cd], b: [bd, pe] }, TAULA), ninot({ c: [110, 22], t: [108, 52], p: [106, 102], k: [[[104, 138], [100, 172], [112, 189]], [[108, 138], [106, 172], [120, 189]]], b: [[[106, 78], [112, 100]], [[126, 82], [152, 106]]] }, TAULA)],
  'puntetes-seu': [ninot({ ...sg, k: [seg, seg], b: [bs, bs] }, CADIRA), ninot({ ...sg, k: [[[120, 122], [114, 172], [128, 189]], [[120, 122], [114, 172], [128, 189]]], b: [bs, bs] }, CADIRA)],
  junts: quiet(F, JUNTS, [[[92, 92], [90, 114]], [[130, 90], [154, 108]]], [[[92, 92], [88, 112]], [[130, 88], [154, 108]]], TAULA),
  'junts-seu': quiet(Fs, [[[104, 138], [105, 187], [97, 190]], [[116, 138], [115, 187], [123, 190]]], bra(90, 122, 130, 122), bra(88, 120, 132, 120), FRONT),
  tandem: [0, 1].map(i => ninot({ ...dret, k: i ? [[[112, 152], [116, 187], [136, 189]], [[98, 152], [90, 187], [110, 189]]] : [[[98, 152], [90, 187], [110, 189]], [[112, 152], [116, 187], [136, 189]]], b: [bd, pe] }, TAULA)),
  'tandem-seu': [0, 1].map(i => { const a = [[122, 134], [126, 187], [146, 189]], b = [[114, 134], [100, 187], [120, 189]]; return ninot({ ...sg, t: [82, 78], c: [86, 48], k: i ? [a, b] : [b, a], b: [bs, bs] }, CADIRA) }),
  coix: [0, 1].map(i => { const a = [[122, 148], [106, 172], [120, 180]]; return ninot({ ...dret, k: i ? [a, cd] : [ce, a], b: [bd, pe] }, TAULA) }),
  'coix-seu': [0, 1].map(i => { const a = [[122, 128], [166, 134], [172, 118]]; return ninot({ ...sg, k: i ? [a, seg] : [seg, a], b: [bs, bs] }, CADIRA) }),
  creuat: [dretF([[[90, 92], [88, 114]], [[134, 90], [156, 108]]], '', TAULA), ninot({ ...F, k: [fe, [[134, 118], [126, 152], [132, 158]]], b: [[[104, 98], [130, 114]], [[134, 90], [156, 108]]] }, TAULA)],
  'creuat-seu': [ninot({ ...Fs, k: [fs[0], [[132, 116], [130, 164], [138, 167]]], b: [[[100, 102], [128, 114]], [[130, 102], [138, 124]]] }, FRONT), ninot({ ...Fs, k: [[[88, 116], [90, 164], [82, 167]], fs[1]], b: [[[90, 102], [82, 124]], [[120, 102], [92, 114]]] }, FRONT)],
  marxa: [ninot({ ...dret, k: [ce, [[128, 136], [118, 170], [134, 176]]], b: [[[122, 90], [130, 106]], [[92, 92], [88, 112]]] }), ninot({ ...dret, k: [[[128, 136], [118, 170], [134, 176]], cd], b: [[[92, 92], [88, 112]], [[122, 90], [130, 106]]] })],
  'marxa-seu': [ninot({ ...sg, k: [seg, [[120, 124], [120, 174], [138, 176]]], b: [bs, bs] }, CADIRA), ninot({ ...sg, k: [[[120, 124], [120, 174], [138, 176]], seg], b: [bs, bs] }, CADIRA)],
  passa: [66, 154].map(x => ninot({ ...F, k: JUNTS, b: bra(72, 104, 148, 104) }, '', pil(x, 98))), // de peu només surt amb els peus junts
  'passa-seu': [seuF(bra(72, 108, 148, 108), pil(66, 102)), seuF(bra(72, 108, 148, 108), pil(154, 102))],
  'vuit-seu': [seuF([[[90, 106], [102, 116]], [[136, 92], [156, 98]]], vuit + pil(160, 100)), seuF([[[84, 92], [64, 98]], [[130, 106], [118, 116]]], vuit + pil(60, 100))],
  amunt: [dretF(mans, pil(110, 106)), dretF([[[88, 88], [94, 70]], [[132, 88], [126, 70]]], fletxa('M150 74V26M142 36L150 24L158 36') + pil(110, 12))],
  'amunt-seu': [seuF([[[90, 100], [100, 112]], [[130, 100], [120, 112]]], pil(110, 106)), seuF([[[88, 96], [94, 78]], [[132, 96], [126, 78]]], fletxa('M164 74V26M156 36L164 24L172 36') + pil(110, 18))],
  bota: [ninot({ ...dret, k: [ce, cd], b: [bd, [[124, 92], [146, 100]]] }, '', pil(150, 112)), ninot({ ...dret, k: [ce, cd], b: [bd, [[124, 92], [146, 106]]] }, '', fletxa('M172 176V122M164 132L172 120L180 132') + pil(150, 182))],
  'bota-seu': [seuF([[[90, 100], [88, 122]], [[136, 98], [168, 106]]], pil(172, 116)), seuF([[[90, 100], [88, 122]], [[136, 98], [168, 110]]], fletxa('M196 176V122M188 132L196 120L204 132') + pil(172, 182))],
  paret: [ninot({ ...dret, c: [68, 36], t: [66, 66], p: [64, 116], k: [[[60, 152], [56, 187], [73, 189]], [[70, 152], [72, 187], [89, 189]]], b: [[[82, 92], [102, 88]], [[84, 88], [104, 84]]] }, PARET, pil(114, 80)), ninot({ ...dret, c: [68, 36], t: [66, 66], p: [64, 116], k: [[[60, 152], [56, 187], [73, 189]], [[70, 152], [72, 187], [89, 189]]], b: [[[82, 92], [102, 88]], [[84, 88], [104, 84]]] }, PARET, fletxa('M174 104H124M134 96L122 104L134 112') + pil(188, 78))],
  'paret-seu': [ninot({ ...sg, k: [seg, seg], b: [[[94, 100], [114, 92]], [[96, 96], [116, 90]]] }, CADIRA + PARET, pil(126, 86)), ninot({ ...sg, k: [seg, seg], b: [[[94, 100], [114, 92]], [[96, 96], [116, 90]]] }, CADIRA + PARET, fletxa('M176 110H132M142 102L130 110L142 118') + pil(188, 84))],
  galleda: (() => { const G = '<path class="moble" d="M150 150H206M154 150V192M202 150V192"/><path class="moble ple" d="M158 116H198L192 148H164Z"/>', o = { ...dret, c: [68, 36], t: [66, 66], p: [64, 116], k: [[[60, 152], [56, 187], [73, 189]], [[70, 152], [72, 187], [89, 189]]] }; return [ninot({ ...o, b: [[[60, 92], [66, 114]], [[86, 90], [108, 88]]] }, G, pil(118, 82)), ninot({ ...o, b: [[[60, 92], [66, 114]], [[88, 84], [112, 78]]] }, G, fletxa('M126 66Q156 48 174 76M160 72L175 80L180 63') + pil(178, 102))] })(),
  'galleda-seu': (() => { const G = '<path class="moble ple" d="M150 158H194L187 193H157Z"/>'; return [ninot({ ...sg, k: [seg, seg], b: [bs, [[96, 98], [120, 98]]] }, CADIRA + G, pil(132, 94)), ninot({ ...sg, k: [seg, seg], b: [bs, [[98, 94], [124, 94]]] }, CADIRA + G, fletxa('M140 86Q170 80 174 116M162 108L175 120L184 105') + pil(172, 146))] })(),
};
