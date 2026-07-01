#!/usr/bin/env node
// Zero-dep headless-Chrome screenshotter for the render→critique gate.
// Node 18+ (global WebSocket on 21+; on 18–20 it still works via the ws bundled
// with most setups — if not, run on Node 21+). macOS Chrome path baked in; edit CHROME for other OSes.
//
//   node screenshot.mjs <url> <outdir> [--width 1300] [--scheme light|dark]
//                       [--full] [--sel ".hero,.chart,.timeline"]
//
// Default: a focused clip per --sel selector (best for tall infographics — full-page
// shots of a long explainer are too tall to read back). --full adds a whole-page PNG.
// Always emulates prefers-reduced-motion:reduce so scroll-reveal content is captured.
// Gotcha baked in: --force-device-scale-factor=1 to dodge mobile fake-overflow.

import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const [url, outdir] = args;
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
const has = (f) => args.includes(f);
if (!url || !outdir) { console.error('usage: node screenshot.mjs <url> <outdir> [--width N] [--scheme light|dark] [--full] [--sel a,b]'); process.exit(1); }

const width = parseInt(opt('--width', '1300'), 10);
const scheme = opt('--scheme', 'light');
const selectors = (opt('--sel', '') || '').split(',').map(s => s.trim()).filter(Boolean);
const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor((width % 50));
mkdirSync(outdir, { recursive: true });

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`,
  '--force-device-scale-factor=1', '--hide-scrollbars', '--no-first-run',
  '--no-default-browser-check', `--window-size=${width},1000`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const cleanup = () => { try { chrome.kill('SIGKILL'); } catch {} };
process.on('exit', cleanup);

async function pageWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json`);
      const p = (await r.json()).find(t => t.type === 'page' && t.webSocketDebuggerUrl);
      if (p) return p.webSocketDebuggerUrl;
    } catch {}
    await sleep(100);
  }
  throw new Error('Chrome devtools page target never came up');
}

const ws = new WebSocket(await pageWs());
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await new Promise(r => ws.addEventListener('open', r));

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setEmulatedMedia', { features: [
  { name: 'prefers-color-scheme', value: scheme },
  { name: 'prefers-reduced-motion', value: 'reduce' },
] });
await send('Emulation.setDeviceMetricsOverride', { width, height: 20000, deviceScaleFactor: 1, mobile: width < 600 });
await send('Page.navigate', { url });
await sleep(1900); // fonts + layout settle

const shoot = async (name, y, h) => {
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y, width, height: h, scale: 1 } });
  const f = join(outdir, `${name}.png`);
  writeFileSync(f, Buffer.from(shot.result.data, 'base64'));
  console.log('wrote', f, `(${width}x${h} @${y})`);
};

if (has('--full') || selectors.length === 0) {
  const e = await send('Runtime.evaluate', { expression: 'Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)', returnByValue: true });
  await shoot(`full-${scheme}`, 0, Math.ceil(e.result.result.value));
}
for (const sel of selectors) {
  const e = await send('Runtime.evaluate', { expression: `(()=>{const el=document.querySelector(${JSON.stringify(sel)});if(!el)return null;const r=el.getBoundingClientRect();return JSON.stringify([Math.max(0,Math.round(r.top+scrollY-24)),Math.round(r.height+48)]);})()`, returnByValue: true });
  if (!e.result.result.value) { console.warn('no match:', sel); continue; }
  const [y, h] = JSON.parse(e.result.result.value);
  await shoot(`${sel.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')}-${scheme}`, y, Math.min(h, 1400));
}

ws.close(); cleanup(); process.exit(0);
