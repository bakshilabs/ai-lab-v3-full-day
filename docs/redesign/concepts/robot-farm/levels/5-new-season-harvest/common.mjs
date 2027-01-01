// What play.mjs and mouse.mjs share: a small server for the docs folder on port 8816, the browser with the Mac's own graphics, a real mouse
// that moves before it clicks, pictures, and a contact sheet made in the same browser.
import { fast, picsOr } from '../../farm/fast.mjs';
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright');
export const here = path.dirname(fileURLToPath(import.meta.url)); const root = path.resolve(here, '../../../../..');
export const PORT = +process.env.PORT || 8816, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
export async function open(outDir) {
  const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  await new Promise((r) => srv.once('listening', r));
  const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] }); const out = picsOr(path.join(here, 'pictures', outDir)); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const errors = [], shots = [];
  async function page(w = 1280, h = 720, query = '') { const p = await fast(await browser.newPage({ viewport: { width: w, height: h } })); p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=on${query ? `&${query}` : ''}`); return p; }
  let n = 0; const shot = async (p, name, note = '') => { const f = `${String(++n).padStart(2, '0')}-${name}.jpg`; await p.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 82 }); shots.push({ f, note: note || name }); return f; };
  // the real mouse: it travels to the point in small steps, then presses
  const move = async (p, x, y) => { await p.mouse.move(x, y, { steps: 10 }); await p.waitForTimeout(120); };
  const clickAt = async (p, x, y) => { await move(p, x, y); await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); await p.waitForTimeout(250); };
  // a button found by the words on it or by its role, clicked in its dead middle with the real mouse
  const box = async (p, sel) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: 60000 }); return l.boundingBox(); };
  const press = async (p, sel) => { const b = await box(p, sel); await clickAt(p, b.x + b.width / 2, b.y + b.height / 2); return b; };
  const until = async (p, fn, arg, ms = 60000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
  const step = (p, name, ms) => until(p, (n) => window.farm && window.farm.step === n && !window.farm.busy(), name, ms);
  async function sheet(name = 'sheet.jpg', cols = 4, to = path.join(picsOr(path.join(here, 'pictures')), name)) { const p = await browser.newPage({ viewport: { width: 1640, height: 900 } });
    const items = shots.map((s) => `<figure><img src="http://localhost:${PORT}/${folder}/pictures/${outDir}/${s.f}"><figcaption>${s.f.replace('.jpg', '')}: ${s.note}</figcaption></figure>`).join('');
    await p.setContent(`<style>body{margin:0;padding:10px;background:#2b2b30;font:13px/1.2 system-ui;color:#eee;display:grid;grid-template-columns:repeat(${cols},1fr);gap:8px}figure{margin:0}img{width:100%;display:block;border-radius:4px}figcaption{padding:3px 2px}</style>${items}`);
    await p.waitForTimeout(800); await p.screenshot({ path: to, type: 'jpeg', quality: 80, fullPage: true }); await p.close(); return to; }
  const close = async () => { await browser.close(); srv.close(); };
  return { browser, page, shot, move, clickAt, press, box, until, step, sheet, close, errors, out };
}
