// serve.mjs: the server, the browser and the pretend voice of the read-aloud checks. The edits of ../PENDING-EDITS.md that are not made yet are laid over the files as they are served,
// so nothing on the disk changes. Ports 9544 to 9549.
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
export const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HERE, '../../../../..'), ROOT = path.join(REPO, 'docs/redesign');
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
export function overlay() { const files = new Map(); let laid = 0, there = 0;
  for (const [, name, old, now] of fs.readFileSync(path.join(HERE, '../PENDING-EDITS.md'), 'utf8').matchAll(/^## Edit \d+: `([^`]+)`$[\s\S]*?^Old:\n\n~~~js\n([\s\S]*?)\n~~~\n\nNew:\n\n~~~js\n([\s\S]*?)\n~~~$/gm)) { const f = path.join(REPO, name), t = files.get(f) ?? fs.readFileSync(f, 'utf8');
    if (t.includes(now) && (!old.includes(now) || !t.includes(old))) { there++; continue; } if (t.split(old).length !== 2) throw new Error(`an edit to ${name} does not fit`); files.set(f, t.replace(old, () => now)); laid++; }
  return { files, laid, there }; }
export async function serve() { const o = overlay(); console.log(`     ${o.laid} waiting edits laid over the files, ${o.there} already made`);
  const s = createServer(async (q, r) => { try { const p = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!p.startsWith(ROOT)) throw 0; const b = o.files.get(p) ?? await readFile(p); r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(b); } catch (e) { r.writeHead(404); r.end(); } });
  let port = 9544; for (;; port++) { const ok = await new Promise((y) => { s.once('error', () => y(false)); s.listen(port, '127.0.0.1', () => y(true)); }); if (ok) break; if (port >= 9549) throw new Error('no free port'); }
  return { url: `http://127.0.0.1:${port}/concepts/`, close: () => { s.closeAllConnections(); s.close(); } }; }
const { chromium } = createRequire(import.meta.url)('playwright');
export const browser = () => chromium.launch({ timeout: 180000, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
export const VOICES = [{ name: 'Google UK English Female', lang: 'en-GB', localService: false }, { name: 'Microsoft Libby Online (Natural) - English (United Kingdom)', lang: 'en-GB', localService: false }, { name: 'Microsoft Hedda', lang: 'de-DE', localService: true }, { name: 'Microsoft David', lang: 'en-US', localService: true }, { name: 'Microsoft Hazel', lang: 'en-GB', localService: true }];
// the pretend voice: it says nothing, keeps what it was handed in top.__said, and ends each sentence after ms milliseconds. late: the voices are named only after that long
export const pretend = ({ voices, ms = 600, late = 0 }) => { const said = (window.top.__said = window.top.__said || []), calls = (window.top.__calls = window.top.__calls || []); let t = 0, cur = null, list = late ? [] : voices; const bus = new EventTarget();
  const synth = { getVoices: () => list, addEventListener: (...a) => bus.addEventListener(...a), set(v) { list = v; bus.dispatchEvent(new Event('voiceschanged')); },
    speak(u) { said.push({ text: u.text, voice: u.voice.name, rate: u.rate }); cur = u; clearTimeout(t); t = setTimeout(() => { cur = null; u.onend && u.onend(); }, ms); }, cancel() { calls.push('cancel'); clearTimeout(t); const u = cur; cur = null; if (u) setTimeout(() => u.onerror && u.onerror({ error: 'interrupted' }), 0); }, pause() {}, resume() {} };
  if (late) setTimeout(() => synth.set(voices), late);
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true }); window.SpeechSynthesisUtterance = function (text) { this.text = text; }; };
export function errorsOf(page) { const e = []; page.on('pageerror', (x) => e.push(String(x))); page.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load/.test(m.text())) e.push(m.text()); }); return e; }
