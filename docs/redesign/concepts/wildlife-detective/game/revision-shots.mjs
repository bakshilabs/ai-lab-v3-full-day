// Pictures for the owner's revision of 8 December 2026 (docs/redesign/CLICKABLE-AND-CLUTTER.md, last section; pressable/REVISION-BRIEF.md):
// no glow, one turning outline on the next press, white words with a thin dark edge on the picture, one map button instead of the corner list,
// and the placeholder note shown nowhere. Pictures at 1280x720 go into pictures/revision-dec8/.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node revision-shots.mjs shots [first last]   the screens, by number in the list
//   ... strip        five frames a third of a second apart round the next press, on the map and in a level (strip-*.jpg)
//   ... sheet        the contact sheet of every picture (sheet.jpg)
// Each picture also reports how many things are marked as the next press, any yellow glow, and whether the placeholder note shows. Port 8829.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8829, [MODE = 'shots', A = '0', B = '999'] = process.argv.slice(2);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const GAME = `http://localhost:${PORT}/concepts/wildlife-detective/game/index.html`, OUT = path.join(here, 'pictures', 'revision-dec8');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), problems = [], log = (...a) => console.log(...a);

// the screens: [name, address of the joined game, what to wait for]. One or more screens of every level, chosen for the most buttons, and the
// darkest (Night Cameras at night) and palest (the misty landing, the dawn) scenes for the white words
const L = (n, at, tag = '') => [`level${n}-${at || 'start'}${tag}`, `?step=${n}${at ? `&part=at=${at}` : ''}`, 'level'];
const SCREENS = [
  ['map-after-0', '?map=0', 'map'], ['map-after-3', '?map=3', 'map'], ['map-after-6', '?map=6', 'map'], ['map-new-game-question', '?map=3', 'ask'], ['map-after-7', '?map=7', 'map'],
  L(0, 'landing'), L(0, 'jetty'),
  L(1, 'photo'), L(1, 'window'), L(1, 'wall'),
  L(2, 'fork'), L(2, 'compare'),
  L(3, 'deck'), L(3, 'bench'), L(3, 'trust'),
  L(4, 'patches'), L(4, 'ring'),
  L(5), L(5, 'reason'),
  L(6, 'plans'), L(6, 'rake'), L(6, 'spotter'),
  L(7, 's1'), L(7, 'debrief'), L(7, 'book'), L(7, 'q1'),
];
const frameOf = (page) => page.frames().find((f) => f !== page.mainFrame() && /\/levels\//.test(f.url())) || null;
async function open(addr, size = [1280, 720]) {
  const ctx = await browser.newContext({ viewport: { width: size[0], height: size[1] } }), page = await ctx.newPage();
  page.on('pageerror', (e) => problems.push(`${addr}: page error: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) problems.push(`${addr}: console error: ${m.text().slice(0, 200)}`); });
  await page.addInitScript(() => { try { if (window.top === window && !sessionStorage.getItem('wd-shot')) { localStorage.clear(); sessionStorage.setItem('wd-shot', '1'); } } catch (e) { /* none */ } });
  await page.goto(`${GAME}${addr ? `${addr}&` : '?'}fx=on`); await page.waitForFunction(() => window.game, null, { timeout: 60000 }); return { ctx, page }; }
async function settle(page, kind) {
  if (kind === 'map' || kind === 'ask') { await page.waitForFunction(() => window.game.playing < 0 && !window.game.busy && !window.game.arriving, null, { timeout: 90000 }); await sleep(1600);
    if (kind === 'ask') { const t = await page.evaluate(() => window.game.targets()), xy = t['Start a new game']; if (!xy) throw new Error('no "Start a new game" on the map'); await page.mouse.click(xy[0], xy[1]); await sleep(900); } return; }
  const t0 = Date.now(); for (;;) { const f = frameOf(page); if (f) { try { if (await f.evaluate(() => !!(window.wild && window.wild.ready))) break; } catch (e) { /* loading */ } } if (Date.now() - t0 > 120000) throw new Error('the level did not open'); await sleep(250); }
  await sleep(1700); }

const PROBE = () => { const vis = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && !el.closest('[hidden]'); };
  const name = (e) => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) || e.getAttribute('aria-label') || e.getAttribute('data-name') || (e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className) || e.tagName;
  const nexts = [...document.querySelectorAll('[data-press="next"]')].filter(vis).map((e) => `${name(e)}${e.dataset.pressRing === 'no' ? ' [plain outline]' : ''}`);
  const yellow = (c) => { const m = (c || '').match(/[\d.]+/g); if (!m) return false; const [r, g, b, a = 1] = m.map(Number); return r > 200 && g > 150 && b < 140 && a > 0.15; };
  const glow = new Set();
  for (const el of document.querySelectorAll('body *')) { const s = getComputedStyle(el); if (s.boxShadow === 'none' && !s.filter.includes('drop-shadow')) continue; if (!vis(el)) continue;
    if (s.boxShadow !== 'none') for (const part of s.boxShadow.split(/,(?![^(]*\))/)) { if (part.includes('inset')) continue; const col = (part.match(/rgba?\([^)]*\)/) || [''])[0], px = part.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g) || []; if (px.length >= 3 && parseFloat(px[2]) > 2 && yellow(col)) glow.add(`${name(el)} (box-shadow ${part.trim()})`); }
    for (const m of s.filter.matchAll(/drop-shadow\((rgba?\([^)]*\)) (-?[\d.]+px) (-?[\d.]+px) (-?[\d.]+px)\)/g)) if (parseFloat(m[4]) > 2 && yellow(m[1])) glow.add(`${name(el)} (drop-shadow ${m[1]} ${m[4]})`); }
  const trial = [...document.querySelectorAll('.trial')].some(vis), corner = [...document.querySelectorAll('.press-corner-btn')].filter(vis).length, lists = document.querySelectorAll('.press-corner-menu').length;
  return { nexts, glow: [...glow].slice(0, 6), trial, corner, lists }; };
const summary = [];
async function probe(page, name) { const parts = [await page.evaluate(PROBE).catch(() => null)]; const f = frameOf(page); if (f && (await page.evaluate(() => window.game.playing >= 0))) parts.push(await f.evaluate(PROBE).catch(() => null));
  const ok = parts.filter(Boolean), nexts = ok.flatMap((o) => o.nexts); summary.push([name, nexts]);
  for (const o of ok) { for (const g of o.glow) problems.push(`${name}: a yellow glow on ${g}`); if (o.trial) problems.push(`${name}: the placeholder note is on show`); if (o.lists) problems.push(`${name}: a corner list is on the page`); }
  log(`${name}: next ${nexts.length} ${JSON.stringify(nexts)}; corner map buttons ${ok.reduce((n, o) => n + o.corner, 0)}`); }

async function sheet(files, to, cols, labels) { const W = Math.floor((2400 - 6) / cols) - 6, pg = await browser.newPage({ viewport: { width: cols * (W + 6) + 6, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 15px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},${W}px);gap:6px;padding:6px">${files.map((f, i) => `<figure style="margin:0"><img style="width:${W}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${labels[i]}</figcaption></figure>`).join('')}</div></body>`);
  await sleep(600); await pg.screenshot({ path: to, type: 'jpeg', quality: 80, fullPage: true }); await pg.close(); log(`sheet ${to}`); }

try {
  if (MODE === 'shots') {
    for (const [k, [name, addr, kind]] of SCREENS.entries()) { if (k < +A || k > +B) continue; const t0 = Date.now(); const { ctx, page } = await open(addr);
      try { await settle(page, kind); const f = path.join(OUT, `${String(k).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); await probe(page, name); log(`  ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
      catch (e) { problems.push(`${name}: ${e.message.split('\n')[0]}`); }
      await ctx.close(); }
    const odd = summary.filter(([, n]) => n.length !== 1); log(`\nscreens: ${summary.length}; exactly one next press: ${summary.length - odd.length}`); for (const [n, x] of odd) log(`  ${n}: ${x.length} ${JSON.stringify(x)}`);
  } else if (MODE === 'strip') { // five frames a third of a second apart, cropped round the next press
    for (const [name, addr, kind] of [['strip-map-open-plate', '?map=3', 'map'], ['strip-level-next-button', '?step=7&part=at=debrief', 'level']]) { const { ctx, page } = await open(addr);
      try { await settle(page, kind); let box = null;
        const inPage = await page.evaluate(() => { const e = [...document.querySelectorAll('[data-press="next"]')].find((x) => x.getBoundingClientRect().width > 1); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
        if (inPage) box = inPage; else { const f = frameOf(page), fb = await (await page.$('#hold iframe')).boundingBox(), r = await f.evaluate(() => { const e = [...document.querySelectorAll('[data-press="next"]')].find((x) => x.getBoundingClientRect().width > 1); if (!e) return null; const q = e.getBoundingClientRect(); return [q.x, q.y, q.width, q.height]; }); if (r) box = [r[0] + fb.x, r[1] + fb.y, r[2], r[3]]; }
        if (!box) throw new Error('no next press on the screen');
        const pad = 40, clip = { x: Math.max(0, box[0] - pad), y: Math.max(0, box[1] - pad), width: Math.min(1280 - Math.max(0, box[0] - pad), box[2] + pad * 2), height: Math.min(720 - Math.max(0, box[1] - pad), box[3] + pad * 2) };
        await page.mouse.move(5, 715); const files = [], labels = []; for (let i = 0; i < 5; i++) { const f = path.join(OUT, `tmp-${i}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 85, clip }); files.push(f); labels.push(`${(i / 3).toFixed(2)} s`); await sleep(333); }
        await sheet(files, path.join(OUT, `${name}.jpg`), 5, labels); for (const f of files) fs.unlinkSync(f); } catch (e) { problems.push(`${name}: ${e.message.split('\n')[0]}`); } await ctx.close(); }
  } else if (MODE === 'sheet') { const files = fs.readdirSync(OUT).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort(); await sheet(files.map((f) => path.join(OUT, f)), path.join(OUT, 'sheet.jpg'), 4, files.map((f) => f.replace('.jpg', ''))); }
} catch (e) { problems.push(`stopped: ${e.message}`); }
console.log(`\nproblems: ${problems.length}`); for (const p of [...new Set(problems)]) console.log('  ' + p);
await browser.close(); srv.close();
