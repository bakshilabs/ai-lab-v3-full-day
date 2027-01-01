// Shared by the engage.mjs scripts of the levels (docs/redesign/engagement/BUILD-PLAN.md, section 0.3): a small server, a page whose own clock is moved on by hand, so that every
// flight is the same on every run and pictures are exactly 0.15 seconds apart, and a printed line for each check.
//   --old <folder>   serves the files of an unchanged copy of wildlife-detective/ in place of today's, for the record from before
//   --port 7460      the port;  --only a,b   only the parts with these names;  --calm   with less movement asked for
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire('/')('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..'), SR = path.join(root, 'concepts/wildlife-detective');
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
export const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
export const PORT = +opt('--port', 7460), OLD = opt('--old', ''), CALM = args.includes('--calm'), ONLY = opt('--only', '').split(',').filter(Boolean), want = (n) => !ONLY.length || ONLY.includes(n);
export async function lab(folder) {   // folder: the folder of the level, for its pictures/engage/
  const srv = http.createServer((q, r) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (OLD && f.startsWith(SR + path.sep)) { const o = path.join(OLD, path.relative(SR, f)); if (fs.existsSync(o)) f = o; }
    if (!f.startsWith(root) && !(OLD && f.startsWith(OLD)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', TYPE[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
  await new Promise((ok) => srv.once('listening', ok));
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] }); const L = { faults: 0, errors: 0 };
  const dir = path.join(folder, 'pictures/engage'); if (!OLD) fs.mkdirSync(dir, { recursive: true });
  L.check = (name, ok, more = '') => { if (!ok) L.faults++; console.log(`${ok ? 'pass' : 'FAIL'}  ${name}${more ? `  (${more})` : ''}`); };
  L.say = (...a) => console.log(...a);
  L.open = async (url, { ready, clock = true, calm = CALM, record = null } = {}) => { const p = await browser.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(600000); if (calm) await p.emulateMedia({ reducedMotion: 'reduce' });
    p.on('pageerror', (e) => { L.errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) { L.errors++; console.log('CONSOLE', m.text().slice(0, 200)); } });
    await p.addInitScript((rec) => { try { if (!sessionStorage.getItem('begun')) { localStorage.clear(); if (rec) for (const k in rec) localStorage.setItem(k, typeof rec[k] === 'string' ? rec[k] : JSON.stringify(rec[k])); sessionStorage.setItem('begun', '1'); } } catch (e) { /* no record */ }
      window.__music = []; window.addEventListener('engage:music', (e) => window.__music.push(e.detail)); }, record);
    await p.addInitScript(() => { try { for (const k of ['cameras', 'ripple', 'water', 'picture', 'board']) localStorage.setItem(`instruct:seen:wildlife.${k}.told`, '1'); } catch (e) { /* none */ } });   // the instruction pages count as read before, so that they offer "Skip the instructions"
    // between the pictures nothing is painted (the level itself runs every frame): on software 3D the painting is nearly all of the time. Before a picture three whole frames are painted
    if (!process.argv.includes('--full')) await p.addInitScript(() => { window.__paint = true; let skip = false; const G = WebGL2RenderingContext.prototype;
      window.__lean = () => { const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (cb) => raf((t) => { skip = !window.__paint; try { cb(t); } finally { skip = false; } }); };
      for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'clear', 'clearBufferfv', 'clearBufferfi', 'blitFramebuffer', 'multiDrawElementsWEBGL']) { const f = G[k]; if (f) G[k] = function (...a) { if (!skip) return f.apply(this, a); }; } });
    if (clock) await p.clock.install({ time: 0 }); await p.goto(`http://localhost:${PORT}/concepts/wildlife-detective/${url}`); await p.waitForFunction(ready, null, { timeout: 600000 }); if (clock) { await p.waitForTimeout(1500); await p.clock.pauseAt(600000); await p.evaluate(() => { if (window.__lean) { window.__lean(); window.__paint = false; } }); }
    // go(ms): the page's clock runs on by ms, one picture of the scene for every `per` ms. fastForward fires each waiting timer once, so one step is one frame
    p.go = async (ms, per = 50) => { for (let t = 0; t < ms - 0.5; t += per) await p.clock.fastForward(Math.min(per, ms - t)); };
    p.until = async (fn, arg = null, { max = 90000, per = 100, each = null } = {}) => { for (let t = 0; t < max; t += per) { if (await p.evaluate(fn, arg)) return true; if (each) await each(); await p.go(per, per); } console.log('   (a wait of', max / 1000, 'seconds of the level came to nothing)', String(fn).slice(0, 90)); return false; };
    p.snap = async (name) => { if (OLD) return; await p.evaluate(() => { window.__paint = true; }); for (let i = 0; i < 3; i++) await p.clock.fastForward(17); const f = path.join(dir, `${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 300000 }); await p.evaluate(() => { window.__paint = false; }); console.log(`   picture ${name}.jpg ${fs.statSync(f).size} bytes`); };
    // three pictures 0.15 seconds apart, and one `later` ms after them
    p.three = async (name, later = 1500) => { for (const x of ['a', 'b', 'c']) { await p.snap(`${name}-${x}`); await p.go(150); } if (later) { await p.go(later); await p.snap(`${name}-d`); } };
    return p; };
  L.sheet = async (html, file) => { const p = await browser.newPage({ viewport: { width: 1920, height: 800 } }); await p.setContent(html, { timeout: 300000 }); await p.waitForTimeout(1500); await p.screenshot({ path: file, type: 'jpeg', quality: 80, fullPage: true, timeout: 300000 }); await p.close(); };
  L.close = async () => { await browser.close(); srv.close(); console.log(`${L.faults} faults, ${L.errors} page errors`); };
  return L; }
