// The reviewer's hand. One run plays one session file from its start: it opens the joined game in its own browser, carries out the mouse
// commands in the file one after another (moves, presses and releases at pixel positions the reviewer chose from pictures), takes pictures and
// reads what is on the page. It never calls a function of the game or of a level to make anything happen. It starts and stops its own web
// server on port 8861 and its own browser.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node run.mjs sessions/<name>.jsonl
// A session file has one command in JSON on each line. The device memory at the end is saved in state/<name>.json so that the next session
// can start from it ({"start":{"storage":"state/<earlier>.json"}} on the first line).
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8861, SHOTS = path.join(here, 'shots'), STATE = path.join(here, 'state'), sessionFile = path.resolve(here, process.argv[2]), sessionName = path.basename(sessionFile, '.jsonl');
fs.mkdirSync(SHOTS, { recursive: true }); fs.mkdirSync(STATE, { recursive: true });
const acts = fs.readFileSync(sessionFile, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).map((l, i) => { try { return JSON.parse(l); } catch (e) { throw new Error(`line ${i + 1}: ${l}`); } });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const start = (acts[0] && acts[0].start) || {}, size = start.size || [1280, 720];
const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: 1 });
const page = await ctx.newPage(), sheetPage = await ctx.newPage(); await sheetPage.goto(`http://localhost:${PORT}/concepts/robot-farm/review-played/blank.html`);
const GAME = `http://localhost:${PORT}/concepts/robot-farm/game/index.html`;
const errors = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); }); page.on('pageerror', (e) => errors.push('PAGEERROR ' + String(e).slice(0, 300)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), T0 = Date.now(), secs = () => ((Date.now() - T0) / 1000).toFixed(1);
const frameOf = () => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
const WORDS = () => { const bad = [], vw = innerWidth, vh = innerHeight; const seen = new Set();
  for (const el of document.querySelectorAll('body *')) { if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue; const st = getComputedStyle(el), r = el.getBoundingClientRect();
    if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.05 || !r.width || el.closest('[hidden]') || ['SCRIPT', 'STYLE'].includes(el.tagName)) continue;
    let hid = false; for (let p = el; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.05) { hid = true; break; } } if (hid) continue;
    if (r.right < 0 || r.left > vw || r.bottom < 0 || r.top > vh) continue;
    const t = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 50), px = parseFloat(st.fontSize); let m = null;
    if (px < 14) m = `SMALL ${px}px "${t}"`; else if (r.left < -1 || r.right > vw + 1 || r.bottom > vh + 1 || r.top < -1) m = `PAST WINDOW "${t}" [${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.right)},${Math.round(r.bottom)}]`;
    else if (el.scrollWidth > el.clientWidth + 2 && st.overflow !== 'visible') m = `CUT "${t}"`;
    if (m && !seen.has(m)) { seen.add(m); bad.push(m); } }
  return bad; };
const AT = ([x, y]) => { const el = document.elementFromPoint(x, y); if (!el) return null; const st = getComputedStyle(el), r = el.getBoundingClientRect(); return { tag: el.tagName, cls: String(el.className).slice(0, 60), text: (el.textContent || '').trim().slice(0, 60), cursor: st.cursor, bg: st.backgroundColor, box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], isFrame: el.tagName === 'IFRAME' }; };
const frameBox = async () => { const h = await page.$('iframe'); return h ? await h.boundingBox() : null; };
const storage = () => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
let sheetShots = [], out = [], lastMark = 0;
process.on('exit', () => { for (const o of out.slice(0, lastMark)) if (typeof o === 'string' && /WAITED|FAILED|STOPPED/.test(o)) console.log('EARLIER:', o); });
async function sheet(files) { const cols = files.length <= 1 ? 1 : 2, rows = Math.ceil(files.length / cols), vp = page.viewportSize(), cw = cols === 1 ? vp.width : 800, ch = Math.round(cw * vp.height / vp.width);
  const data = files.map((f) => 'data:image/jpeg;base64,' + fs.readFileSync(f).toString('base64'));
  const res = await sheetPage.evaluate(async ({ data, cols, rows, cw, ch, names }) => { const c = document.createElement('canvas'); c.width = cols * cw; c.height = rows * ch; const g = c.getContext('2d');
    for (let i = 0; i < data.length; i++) { const im = new Image(); im.src = data[i]; await im.decode(); const x = (i % cols) * cw, y = Math.floor(i / cols) * ch; g.drawImage(im, x, y, cw, ch); g.fillStyle = 'rgba(0,0,0,.7)'; g.fillRect(x, y, 300, 20); g.fillStyle = '#fff'; g.font = '13px sans-serif'; g.fillText(names[i], x + 4, y + 15); }
    return c.toDataURL('image/jpeg', 0.8); }, { data, cols, rows, cw, ch, names: files.map((f) => path.basename(f, '.jpg')) });
  fs.writeFileSync(path.join(here, 'last-sheet.jpg'), Buffer.from(res.split(',')[1], 'base64')); }
const move = (xy, steps = 8) => page.mouse.move(xy[0], xy[1], { steps });
async function run(a) {
  if (a.start) { await page.goto(GAME); if (a.start.storage) { const o = JSON.parse(fs.readFileSync(path.join(here, a.start.storage), 'utf8')); await page.evaluate((o) => { localStorage.clear(); for (const k in o) localStorage.setItem(k, o[k]); }, o); } else if (!a.start.keep) await page.evaluate(() => localStorage.clear()); await page.goto(a.start.url ? GAME + a.start.url : GAME); }
  else if (a.reload) await page.reload();
  else if (a.size) await page.setViewportSize({ width: a.size[0], height: a.size[1] });
  else if (a.m) await move(a.m, a.steps || 8);
  else if (a.d) await page.mouse.down();
  else if (a.u) await page.mouse.up();
  else if (a.c) { await move(a.c); await sleep(a.hover || 160); await page.mouse.down(); await sleep(70); await page.mouse.up(); }
  else if (a.cb) { // click a button by the words on it: its place is read from the page, and the real mouse is then moved there and pressed
    const find = (t) => { for (const el of document.querySelectorAll('button, [role=button], .btn')) { const r = el.getBoundingClientRect(), st = getComputedStyle(el); if (r.width && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.3 && !el.disabled && el.textContent.trim().replace(/\s+/g, ' ') === t) return [r.left + r.width / 2, r.top + r.height / 2]; } return null; };
    let xy = null; const f = frameOf(), fb = await frameBox(); if (f) { const p = await f.evaluate(find, a.cb).catch(() => null); if (p) xy = [p[0] + fb.x, p[1] + fb.y]; } if (!xy) xy = await page.evaluate(find, a.cb).catch(() => null);
    if (!xy) out.push(`[${secs()}s] NO BUTTON "${a.cb}"`); else { await move(xy); await sleep(a.hover || 160); await page.mouse.down(); await sleep(70); await page.mouse.up(); out.push(`[${secs()}s] pressed "${a.cb}" at ${Math.round(xy[0])},${Math.round(xy[1])}`); } }
  else if (a.buttons) { const list = () => [...document.querySelectorAll('button, [role=button], .btn')].filter((el) => { const r = el.getBoundingClientRect(), st = getComputedStyle(el); return r.width && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.3; }).map((el) => { const r = el.getBoundingClientRect(); return `${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)} @${Math.round(r.left + r.width / 2)},${Math.round(r.top + r.height / 2)} ${getComputedStyle(el).backgroundColor}${el.disabled ? ' disabled' : ''}`; }); const f = frameOf(); out.push({ buttons: [...(f ? await f.evaluate(list).catch(() => []) : []).map((x) => 'level: ' + x), ...(await page.evaluate(list).catch(() => []))] }); }
  else if (a.drag) { await move([a.drag[0], a.drag[1]]); await sleep(200); await page.mouse.down(); await sleep(150); await move([a.drag[2], a.drag[3]], a.steps || 25); await sleep(a.hold || 250); await page.mouse.up(); }
  else if (a.wheel) await page.mouse.wheel(0, a.wheel);
  else if (a.w) await sleep(a.w);
  else if (a.until) { const t0 = Date.now(), sec = a.sec || 40; for (;;) { let ok = false; try { const f = a.page ? page : frameOf(); ok = f ? await f.evaluate(a.until) : false; } catch (e) { /* busy */ } if (ok) break; if (Date.now() - t0 > sec * 1000) { out.push(`[${secs()}s] WAITED TOO LONG for ${a.until}`); break; } await sleep(150); } }
  else if (a.mark) { sheetShots = []; lastMark = out.length; }
  else if (a.s) { const f = path.join(SHOTS, `${a.s}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); sheetShots.push(f); out.push(`[${secs()}s] picture ${a.s}`); }
  else if (a.e) out.push({ e: a.e, is: await page.evaluate(a.e).catch((e) => 'ERR ' + e) });
  else if (a.ef) { const f = frameOf(); out.push({ ef: a.ef, is: f ? await f.evaluate(a.ef).catch((e) => 'ERR ' + e) : 'no level frame' }); }
  else if (a.at) { let r = await page.evaluate(AT, a.at); const fb = await frameBox(); if (r && r.isFrame && fb && frameOf()) r = { inLevel: await frameOf().evaluate(AT, [a.at[0] - fb.x, a.at[1] - fb.y]).catch((e) => 'ERR ' + e) }; out.push({ at: a.at, is: r }); }
  else if (a.words) { const b = await page.evaluate(WORDS).catch(() => []); const f = frameOf(); if (f) b.push(...(await f.evaluate(WORDS).catch(() => [])).map((x) => 'level: ' + x)); out.push({ words: a.words, bad: b }); }
  else if (a.info) { const f = frameOf(); out.push({ t: secs(), url: page.url(), frame: f ? f.url() : null, frameBox: await frameBox(), step: f ? await f.evaluate(() => (window.farm ? { step: window.farm.step, counts: window.farm.counts } : null)).catch(() => null) : null }); }
  else if (a.save) fs.writeFileSync(path.join(STATE, a.save), JSON.stringify(await storage(), null, 1));
}
for (const a of acts) { if (Date.now() - T0 > 8.3 * 60 * 1000) { out.push('STOPPED: the run reached its time limit'); break; } try { await run(a); } catch (e) { out.push('ACTION FAILED ' + JSON.stringify(a) + ' ' + String(e).slice(0, 200)); } }
try { fs.writeFileSync(path.join(STATE, `${sessionName}.json`), JSON.stringify(await storage(), null, 1)); } catch (e) { out.push('could not save the device memory'); }
if (sheetShots.length) await sheet(sheetShots).catch((e) => out.push('sheet failed ' + e));
for (const o of out.slice(lastMark)) console.log(typeof o === 'string' ? o : JSON.stringify(o));
if (errors.length) console.log('CONSOLE ERRORS', JSON.stringify(errors));
console.log(`done in ${secs()}s`);
await browser.close(); srv.close();
