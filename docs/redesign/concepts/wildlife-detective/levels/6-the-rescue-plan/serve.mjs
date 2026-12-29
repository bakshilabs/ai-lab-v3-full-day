// The small web server and browser that the scripts of The Rescue Plan share. It serves docs/redesign on port 8827 and stops with the script.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/');
export const { chromium } = require('playwright');
export const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
export const PORT = +(process.env.PORT || 8827), BASE = `http://localhost:${PORT}/concepts/wildlife-detective/levels/6-the-rescue-plan/`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
export async function serve() { const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  await new Promise((r) => srv.once('listening', r)); return srv; }
export const launch = () => chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
export const args = () => Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => { const t = a.slice(2), i = t.indexOf('='); return i < 0 ? [t, true] : [t.slice(0, i), t.slice(i + 1)]; }));
export const plain = () => process.argv.slice(2).filter((a) => !a.startsWith('--'));
export function outDir(name, clear = false) { const d = path.join(here, 'pictures', name); fs.mkdirSync(d, { recursive: true }); if (clear) for (const f of fs.readdirSync(d)) if (f.endsWith('.jpg')) fs.unlinkSync(path.join(d, f)); return d; }
