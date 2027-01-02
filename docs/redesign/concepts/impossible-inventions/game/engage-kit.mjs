// Used by engage.mjs beside this file (docs/redesign/engagement/BUILD-PLAN.md, section 0.3): a small server, a page whose own clock is moved on by hand, so that every
// flight is the same on every run and pictures are exactly 0.15 seconds apart, and a printed line for each check.
//   --old <folder>   serves the files of an unchanged copy of impossible-inventions/ in place of today's, for the record from before
//   --view 1366x768  another size of the page
//   --port 7490      the port;  --only a,b   only the parts with these names;  --calm   with less movement asked for
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..'), II = path.join(root, 'concepts/impossible-inventions');
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
export const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
export const VIEW = opt('--view', '1280x720').split('x').map(Number), WIDE = VIEW[0] === 1280 ? '' : `-${VIEW[0]}`;   // at another size the names of the pictures end in its width
export const PORT = +opt('--port', 7490), OLD = opt('--old', ''), CALM = args.includes('--calm'), ONLY = opt('--only', '').split(',').filter(Boolean), want = (n) => !ONLY.length || ONLY.includes(n);
export async function lab(folder) {   // folder: the folder of the level, for its pictures/engage/
  const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (OLD && f.startsWith(II + path.sep)) { const o = path.join(OLD, path.relative(II, f)); if (fs.existsSync(o)) f = o; }
    if (!f.startsWith(root) && !(OLD && f.startsWith(OLD)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  await new Promise((ok) => srv.once('listening', ok));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] }); const L = { faults: 0, errors: 0 };
  const dir = path.join(folder, 'pictures/engage'); if (!OLD) fs.mkdirSync(dir, { recursive: true });
  L.check = (name, ok, more = '') => { if (!ok) L.faults++; console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${more ? `  (${more})` : ''}`); };
  L.say = (...a) => console.log(...a);
  L.open = async (url, { ready, clock = true, calm = CALM, record = null } = {}) => { const p = await browser.newPage({ viewport: { width: VIEW[0], height: VIEW[1] } }); p.setDefaultTimeout(600000); if (calm) await p.emulateMedia({ reducedMotion: 'reduce' });
    p.on('pageerror', (e) => { L.errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) { L.errors++; console.log('CONSOLE', m.text().slice(0, 200)); } });
    await p.addInitScript((rec) => { try { if (!sessionStorage.getItem('begun')) { localStorage.clear(); if (rec) for (const k in rec) localStorage.setItem(k, typeof rec[k] === 'string' ? rec[k] : JSON.stringify(rec[k])); sessionStorage.setItem('begun', '1'); } } catch (e) { /* no record */ }
      // the blocks of a burst on the page run on the browser's own clock, which no script can hold still: here each follows the page's clock, so that a picture shows it where a child would see it
      const own = Element.prototype.animate; Element.prototype.animate = function (...q) { const a = own.apply(this, q); if (this.parentElement && this.parentElement.className === 'engage-burst') { const t0 = performance.now(); a.pause(); const f = () => { a.currentTime = performance.now() - t0; if (this.isConnected) requestAnimationFrame(f); }; f(); } return a; };
      window.__music = []; window.addEventListener('engage:music', (e) => window.__music.push(e.detail)); }, record);
    if (clock) await p.clock.install({ time: 0 }); await p.goto(`http://localhost:${PORT}/concepts/impossible-inventions/${url}`); await p.waitForFunction(ready, null, { timeout: 600000 }); if (clock) { await p.waitForTimeout(1500); await p.clock.pauseAt(600000); }
    // go(ms): the page's clock runs on by ms, one picture of the scene for every `per` ms. fastForward fires each waiting timer once, so one step is one frame
    p.go = async (ms, per = 50) => { for (let t = 0; t < ms - 0.5; t += per) await p.clock.fastForward(Math.min(per, ms - t)); };
    p.until = async (fn, arg = null, { max = 90000, per = 100, each = null } = {}) => { for (let t = 0; t < max; t += per) { if (await p.evaluate(fn, arg)) return true; if (each) await each(); await p.go(per, per); } console.log('   (a wait of', max / 1000, 'seconds of the level came to nothing)', String(fn).slice(0, 90)); return false; };
    p.snap = async (name) => { if (OLD) return; await p.clock.fastForward(1); const f = path.join(dir, `${name}${WIDE}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 300000 }); console.log(`   picture ${name}${WIDE}.jpg ${fs.statSync(f).size} bytes`); };
    // three pictures 0.15 seconds apart, and one `later` ms after them
    p.three = async (name, later = 1500) => { for (const x of ['a', 'b', 'c']) { await p.snap(`${name}-${x}`); await p.go(150); } if (later) { await p.go(later); await p.snap(`${name}-d`); } };
    return p; };
  L.page = () => browser.newPage();
  L.close = async () => { await browser.close(); srv.close(); console.log(`${L.faults} faults, ${L.errors} page errors`); };
  return L; }
