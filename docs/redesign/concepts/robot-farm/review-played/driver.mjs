// The reviewer's hand. It keeps one browser open on the joined game and carries out mouse commands that the reviewer sends one batch at a time
// (do.mjs). It never calls a function of the game to make anything happen: it only moves, presses and releases the mouse, takes pictures and reads.
// Port 8861, its own web server. It stops by itself on the command {"quit":1} or after 20 minutes with no command.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8861, CMDS = path.join(here, 'cmds'), SHOTS = path.join(here, 'shots');
fs.mkdirSync(CMDS, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
let page = await ctx.newPage(); const sheetPage = await ctx.newPage(); await sheetPage.goto(`http://localhost:${PORT}/concepts/robot-farm/review-played/blank.html`).catch(() => {});
const GAME = `http://localhost:${PORT}/concepts/robot-farm/game/index.html`;
const errors = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); }); page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e).slice(0, 300)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const frameOf = () => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
let shotN = fs.readdirSync(SHOTS).filter((f) => /^\d{4}-/.test(f)).length, mouse = [640, 360];
const WORDS = () => { const bad = [], vw = innerWidth, vh = innerHeight; const seen = new Set();
  for (const el of document.querySelectorAll('body *')) { if (el.children.length && ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue; const st = getComputedStyle(el), r = el.getBoundingClientRect();
    if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.05 || !r.width || !el.textContent.trim() || el.closest('[hidden]') || ['SCRIPT', 'STYLE'].includes(el.tagName)) continue;
    if (r.right < 0 || r.left > vw || r.bottom < 0 || r.top > vh) continue;
    const t = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 50), px = parseFloat(st.fontSize); let m = null;
    if (px < 14) m = `SMALL ${px}px "${t}"`; else if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || r.top < -1) m = `PAST WINDOW "${t}" [${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}]`;
    else if (el.scrollWidth > el.clientWidth + 2 && st.overflow !== 'visible') m = `CUT "${t}"`;
    if (m && !seen.has(m)) { seen.add(m); bad.push(m); } }
  return bad; };
const AT = ([x, y]) => { const el = document.elementFromPoint(x, y); if (!el) return null; const st = getComputedStyle(el), r = el.getBoundingClientRect(); return { tag: el.tagName, cls: String(el.className).slice(0, 60), text: (el.textContent || '').trim().slice(0, 60), cursor: st.cursor, bg: st.backgroundColor, box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], isFrame: el.tagName === 'IFRAME' }; };
async function frameBox() { const h = await page.$('iframe'); return h ? await h.boundingBox() : null; }
async function shot(name) { shotN++; const f = path.join(SHOTS, `${String(shotN).padStart(4, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); return f; }
async function sheet(files) { const cols = files.length <= 1 ? 1 : 2, rows = Math.ceil(files.length / cols), vp = page.viewportSize(), cw = cols === 1 ? vp.width : 800, ch = Math.round(cw * vp.height / vp.width);
  const data = files.map((f) => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64'));
  const out = await sheetPage.evaluate(async ({ data, cols, rows, cw, ch, names }) => { const c = document.createElement('canvas'); c.width = cols * cw; c.height = rows * ch; const g = c.getContext('2d');
    for (let i = 0; i < data.length; i++) { const im = new Image(); im.src = data[i]; await im.decode(); const x = (i % cols) * cw, y = Math.floor(i / cols) * ch; g.drawImage(im, x, y, cw, ch); g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(x, y, 260, 20); g.fillStyle = '#fff'; g.font = '13px sans-serif'; g.fillText(names[i], x + 4, y + 15); }
    return c.toDataURL('image/jpeg', 0.8); }, { data, cols, rows, cw, ch, names: files.map((f) => path.basename(f, '.jpg')) });
  const f = path.join(here, 'last-sheet.jpg'); fs.writeFileSync(f, Buffer.from(out.split(',')[1], 'base64')); return f; }
async function move(xy, steps = 8) { await page.mouse.move(xy[0], xy[1], { steps }); mouse = xy; }
async function run(a, res) {
  if (a.goto !== undefined) { await page.goto(a.goto === 1 ? GAME : a.goto.startsWith('http') ? a.goto : GAME + a.goto); }
  else if (a.reload) await page.reload();
  else if (a.size) await page.setViewportSize({ width: a.size[0], height: a.size[1] });
  else if (a.clear) await page.evaluate(() => localStorage.clear());
  else if (a.save) { const o = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }); fs.writeFileSync(path.join(here, a.save), JSON.stringify(o, null, 1)); }
  else if (a.load) { const o = JSON.parse(fs.readFileSync(path.join(here, a.load), 'utf8')); await page.evaluate((o) => { localStorage.clear(); for (const k in o) localStorage.setItem(k, o[k]); }, o); }
  else if (a.m) await move(a.m, a.steps || 8);
  else if (a.d) await page.mouse.down();
  else if (a.u) await page.mouse.up();
  else if (a.c) { await move(a.c); await sleep(a.hover || 160); await page.mouse.down(); await sleep(70); await page.mouse.up(); }
  else if (a.drag) { await move([a.drag[0], a.drag[1]]); await sleep(200); await page.mouse.down(); await sleep(150); await move([a.drag[2], a.drag[3]], a.steps || 25); await sleep(a.hold || 250); await page.mouse.up(); }
  else if (a.wheel) await page.mouse.wheel(0, a.wheel);
  else if (a.w) await sleep(a.w);
  else if (a.s) res.shots.push(await shot(a.s));
  else if (a.e) res.out.push(await page.evaluate(a.e).catch((e) => 'ERR ' + e));
  else if (a.ef) { const f = frameOf(); res.out.push(f ? await f.evaluate(a.ef).catch((e) => 'ERR ' + e) : 'no level frame'); }
  else if (a.at) { let r = await page.evaluate(AT, a.at); const fb = await frameBox(); if (r && r.isFrame && fb && frameOf()) r = { inLevel: await frameOf().evaluate(AT, [a.at[0] - fb.x, a.at[1] - fb.y]).catch((e) => 'ERR ' + e) }; res.out.push({ at: a.at, is: r }); }
  else if (a.words) { const b = await page.evaluate(WORDS).catch(() => []); const f = frameOf(); if (f) b.push(...(await f.evaluate(WORDS).catch(() => [])).map((x) => 'level: ' + x)); res.out.push({ words: b }); }
  else if (a.info) { const f = frameOf(); res.out.push({ url: page.url(), frame: f ? f.url() : null, frameBox: await frameBox(), vp: page.viewportSize(), step: f ? await f.evaluate(() => (window.farm ? { step: window.farm.step, counts: window.farm.counts } : null)).catch(() => null) : null }); }
}
let n = fs.readdirSync(CMDS).filter((f) => /^\d+\.json$/.test(f)).length, last = Date.now(), quit = false;
console.log('driver ready');
while (!quit) { const f = path.join(CMDS, `${n}.json`);
  if (!fs.existsSync(f)) { if (Date.now() - last > 20 * 60 * 1000) break; await sleep(120); continue; }
  await sleep(60); let acts; try { acts = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { fs.writeFileSync(path.join(CMDS, `${n}.out.json`), JSON.stringify({ error: 'bad json ' + e })); n++; continue; }
  const res = { n, shots: [], out: [], errors: [] }, t0 = Date.now();
  for (const a of acts) { if (a.quit) { quit = true; break; } try { await run(a, res); } catch (e) { res.out.push('ACTION FAILED ' + JSON.stringify(a) + ' ' + String(e).slice(0, 200)); } }
  res.ms = Date.now() - t0; res.errors = errors.splice(0); res.mouse = mouse; if (res.shots.length) res.sheet = await sheet(res.shots).catch((e) => 'sheet failed ' + e);
  try { const o = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }); fs.writeFileSync(path.join(here, 'state-latest.json'), JSON.stringify(o, null, 1)); } catch (e) { /* no page yet */ }
  fs.writeFileSync(path.join(CMDS, `${n}.out.json`), JSON.stringify(res, null, 1)); n++; last = Date.now(); }
await browser.close(); srv.close(); console.log('driver stopped');
