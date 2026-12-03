// Captures de les landings: va a una sala, i en fa una foto a cada línia del diàleg d'entrada i una al final.
//
// Ús: node eines/captures.mjs <url del joc> <llista.json> <carpeta>   (joc amb `npm run dev`; Node 22 o més nou)
//
// La llista: [{ "n": "nom", "s": { "rooms": {...}, "items": {...}, "active": "vet", "estat": { "flags": {...}, "vars": {...} } },
//   "espera": 1500, "max": 9, "passos": [["click", x, y], ["move", x, y], ["wait", ms]] }]
// `s` és com a grava.mjs; `max` és quantes línies com a molt; `passos` es fan abans de la foto final (coordenades 640×360).
// La consola diu què es diu a cada foto. Amb l'estat equivocat, la sala pot fer passar a una altra: mira les fotos.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [url, llista, out] = process.argv.slice(2);
if (!out) { console.error('Ús: node eines/captures.mjs <url> <llista.json> <carpeta>'); process.exit(1); }
const escenes = JSON.parse(fs.readFileSync(llista, 'utf8'));
fs.mkdirSync(out, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 9600 + Math.floor(Math.random() * 300);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'captures-'));
const chrome = spawn(process.env.CHROME ?? 'google-chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--use-angle=gl', '--mute-audio', '--window-size=1280,720', 'about:blank',
], { stdio: 'ignore' });
let targets;
for (let i = 0; i < 50 && !targets; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await wait(200); }
}
if (!targets) { console.error("No s'ha pogut obrir Chrome"); chrome.kill(); process.exit(1); }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
const linies = []; // el motor escriu cada línia de diàleg a la consola
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method !== 'Runtime.consoleAPICalled') return;
  const t = String(m.params.args[0]?.value ?? '');
  if (/^\[(Player|Character)/.test(t)) linies.push(t);
});
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
const mouse = (type, x, y) => send('Input.dispatchMouseEvent', {
  type, x: x * 2 + 1, y: y * 2 + 1, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1,
});
async function tap(x, y) {
  await mouse('mouseMoved', x, y); await wait(120);
  await mouse('mousePressed', x, y); await wait(60); await mouse('mouseReleased', x, y);
}
async function foto(nom) {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(out, `${nom}.png`), Buffer.from(r.result.data, 'base64'));
}

await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false });
for (const { n, s, espera = 1500, max = 9, passos = [] } of escenes) {
  await send('Page.navigate', { url });
  // Amb Vite en fred, el primer cop pot trigar més d'un minut (el motor importa totes les veus d'entrada)
  for (let i = 0; i < 600 && !(await ev('!!window.__aventura')); i++) await wait(200);
  await wait(1500);
  let vistes = linies.length;
  await ev(`(() => { const a = window.__aventura, st = a.narrative.snapshot();
    const fusiona = (d, o) => { for (const [k, v] of Object.entries(o)) { if (v && typeof v === 'object' && !Array.isArray(v) && d[k] && typeof d[k] === 'object') fusiona(d[k], v); else d[k] = v; } };
    fusiona(st, ${JSON.stringify(s.estat ?? {})});
    a.provar({ state: st, rooms: ${JSON.stringify(s.rooms)}, items: ${JSON.stringify(s.items ?? {})}, active: ${JSON.stringify(s.active)} }); })()`);
  await wait(espera);
  for (let k = 0, quiet = 0; quiet < 26 && k < max;) {
    if (linies.length > vistes) {
      vistes = linies.length; quiet = 0;
      await wait(450);
      await foto(`${n}-${++k}`);
      console.log(`${n}-${k}`, linies[vistes - 1]);
      await tap(639, 1);
    } else {
      await wait(250);
      if (++quiet % 6 === 5) await tap(639, 1); // rètols i narrador: s'hi ha de clicar
    }
  }
  await mouse('mouseMoved', 639, 359);
  await wait(1200);
  for (const [que, a, b] of passos) {
    if (que === 'click') await tap(a, b);
    else if (que === 'move') await mouse('mouseMoved', a, b);
    else if (que === 'wait') await wait(a);
  }
  await foto(n);
}
ws.close();
chrome.kill();
setTimeout(() => { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); process.exit(0); }, 500);
