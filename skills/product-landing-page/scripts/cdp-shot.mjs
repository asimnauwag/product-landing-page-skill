// Screenshot helper over the Chrome DevTools Protocol (headless Chrome, no extra packages).
// usage: node cdp-shot.mjs <file-or-url> <width> <height> <outPrefix> <js-for-scrollY>...
// Each extra arg is a JS function body that returns the scrollY to capture at.
// Env: CHROME (browser path, needed on Windows and Linux), LOCALE (browser language, e.g. en-AU), DPR (pixel ratio), SETUP (JS run once after load), INFO (JS whose value is printed per shot,
// may be a Promise), HOVER ("x,y" to move the mouse there), SP (folder for the temp Chrome profile).
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [file, W, H, prefix, ...spots] = process.argv.slice(2);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9300 + Math.floor(Math.random() * 500);
const prof = mkdtempSync(join(process.env.SP || tmpdir(), 'prof-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
  '--no-default-browser-check', `--user-data-dir=${prof}`, `--remote-debugging-port=${port}`,
  `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const kill = () => { try { chrome.kill('SIGKILL'); } catch {} };
setTimeout(() => { console.error('timeout'); kill(); process.exit(1); }, 150000);

let tabs;
for (let i = 0; i < 60; i++) {
  try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch {}
  await sleep(250);
}
const page = tabs.find(t => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Page.enable');
if (process.env.LOCALE) {                              // e.g. LOCALE=en-AU: browser language + Intl formatting
  await send('Emulation.setLocaleOverride', { locale: process.env.LOCALE });
  await send('Network.enable');
  await send('Network.setUserAgentOverride', { userAgent: (await evaluate('navigator.userAgent')).replace('HeadlessChrome', 'Chrome'), acceptLanguage: process.env.LOCALE });
}
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: +(process.env.DPR || 1), mobile: +W < 768 });
await send('Page.navigate', { url: /^https?:/.test(file) ? file : 'file://' + file });
for (let i = 0; i < 80; i++) { if (await evaluate('document.readyState') === 'complete') break; await sleep(150); }
await sleep(800);
if (process.env.SETUP) { await evaluate(process.env.SETUP); await sleep(400); }
let n = 0;
for (const spot of spots) {
  const y = await evaluate(`(()=>{${spot}})()`);
  await evaluate(`scrollTo(0,${y})`);
  await sleep(1200);                                   // let the eased motion settle
  const info = await evaluate(process.env.INFO || `JSON.stringify({y:scrollY})`);
  if (process.env.HOVER) { const [hx, hy] = process.env.HOVER.split(',').map(Number);
    for (const d of [-6, -3, 0]) { await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: hx + d, y: hy + d }); await sleep(60); }
    await sleep(500); }
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  const out = `${prefix}-${++n}.png`;
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log(out, info);
}
ws.close(); kill(); process.exit(0);
