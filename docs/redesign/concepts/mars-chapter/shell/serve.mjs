// serve.mjs: the small local server and browser that shots.mjs and play.mjs share. Ports 9530 to 9539 only.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
export const HERE = path.dirname(fileURLToPath(import.meta.url)); const ROOT = path.resolve(HERE, '../../..');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.jpg': 'image/jpeg', '.png': 'image/png' };
export async function serve(port) { const s = createServer(async (q, r) => { try { const p = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!p.startsWith(ROOT)) throw 0; const b = await readFile(p); r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }); r.end(b); } catch (e) { r.writeHead(404); r.end(); } });
  await new Promise((ok, no) => { s.once('error', no); s.listen(port, '127.0.0.1', ok); }); return { url: `http://127.0.0.1:${port}/concepts/mars-chapter/shell/demo.html`, close: () => s.close() }; }
export const browser = () => chromium.launch({ timeout: 180000, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
export function errorsOf(page) { const e = []; page.on('pageerror', (x) => e.push(String(x))); page.on('console', (m) => { if (m.type() === 'error') e.push(m.text()); }); page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('favicon.ico')) e.push(`missing ${r.url()}`); }); return e; }
