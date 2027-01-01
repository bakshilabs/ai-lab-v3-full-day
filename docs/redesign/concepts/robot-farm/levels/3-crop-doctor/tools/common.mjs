// What play.mjs and mouse.mjs share: a small server for docs/redesign on port 8814, the browser on the Mac's own graphics, a real mouse that
// moves, presses and releases at pixel positions, and the contact sheet. Neither script calls a function of the game: they read the screen
// positions the level publishes on window.farm.targets(), and read window.farm only to check and print what happened.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'); export const { chromium } = require('playwright');
export const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const PORT = +process.env.PORT || 8814;
export async function serve() { const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  await new Promise((r) => srv.once('listening', r)); return srv; }
export const URL0 = `http://localhost:${PORT}/concepts/robot-farm/levels/3-crop-doctor/index.html`;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export function hand(page, dir, errors) {
  let n = 0; const shots = [];
  const H = {
    page, shots,
    async shot(name) { n++; const f = path.join(dir, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 86 }); shots.push(f); return f; },
    targets: () => page.evaluate(() => window.farm.targets()),
    async where(name, timeout = 15000) { const t0 = Date.now(); for (;;) { const t = await H.targets(); if (t[name]) return t[name]; if (Date.now() - t0 > timeout) throw new Error(`no target ${name} (have ${Object.keys(t).join(', ')})`); await sleep(150); } },
    async move(x, y, steps = 10) { await page.mouse.move(x, y, { steps }); },
    async press(x, y) { await H.move(x, y); await sleep(140); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(160); },
    async click(name, timeout) { const p = await H.where(name, timeout); await H.press(p[0], p[1]); return p; },
    async until(fn, timeout = 30000, arg) { const t0 = Date.now(); for (;;) { if (await page.evaluate(fn, arg)) return; if (Date.now() - t0 > timeout) throw new Error(`waited too long for ${fn}`); await sleep(150); } },
    farm: (fn, arg) => page.evaluate(fn, arg),
  };
  page.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); });
  page.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('CONSOLE ERROR', m.text()); } });
  return H; }
// a contact sheet of the pictures, made in the browser: four across, each with its file name
export async function sheet(browser, files, out, title) {
  const p = await browser.newPage({ viewport: { width: 1600, height: 900 } }); const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  await p.setContent(`<html><body style="margin:0;background:#1f2a44;font:600 13px system-ui;color:#fff"><h1 style="font-size:18px;margin:10px 14px">${title}</h1><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 10px 10px">${cells}</div><style>figure{margin:0}img{width:100%;display:block;border-radius:4px}figcaption{padding:2px 2px 4px}</style></body></html>`);
  await p.waitForTimeout(500); await p.screenshot({ path: out, type: 'jpeg', quality: 80, fullPage: true }); await p.close(); }
