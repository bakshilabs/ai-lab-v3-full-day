// Shared by the scripts of this folder: a small server for docs/redesign and one browser at a time.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); export const { chromium } = require('playwright');
export const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..'), OUT = path.join(HERE, 'pictures');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.json': 'application/json' };
export async function serve(port) { const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
  await new Promise((ok, no) => { server.on('error', no); server.listen(port, ok); }); fs.mkdirSync(OUT, { recursive: true }); return { U: (p) => `http://localhost:${port}/concepts/${p}`, close: () => server.close() }; }
// opens one page, does act(page), and takes the picture; three tries. errors gathers what the page complained of
export async function shot({ url, file, size: [w, h] = [1280, 720], act, settle = 2500, errors = [] }) {
  for (let n = 1; n <= 3; n++) { const browser = await chromium.launch(); try { const page = await (await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })).newPage(); page.setDefaultTimeout(240000);
    page.on('pageerror', (e) => errors.push(`${file}: ${e.message}`)); page.on('console', (m) => { if (m.type() === 'error') errors.push(`${file} (console): ${m.text()}`); });
    await page.goto(url, { waitUntil: 'load', timeout: 240000 }); await page.waitForFunction(() => window.ready || window.mars || window.demo, null, { timeout: 240000 }); let got = null; if (act) got = await act(page); await page.waitForTimeout(settle);
    fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true }); await page.screenshot({ path: path.join(OUT, `${file}.jpg`), type: 'jpeg', quality: 86, timeout: 240000 }); console.log('saved', file); return got === null || got === undefined ? true : got;
  } catch (e) { console.log('failed', file, n, e.message.split('\n')[0]); } finally { await browser.close(); } } return null; }
