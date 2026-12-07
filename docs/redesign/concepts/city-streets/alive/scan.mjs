// The proof of ALIVE-PLAN.md, section 7, for the scenes of one part. It uses real mouse moves and clicks at pixel positions.
//   node scan.mjs                 scans the sample: the opening, from the view from the bridge to the six places
//   node scan.mjs opening board   scans only the scenes that are named (bridge, board, visit-shops, visit-school, visit-hospital, visit-work, visit-park, visit-homes)
//   node scan.mjs closing         scans every scene of another part (closing, traffic-detective, build-the-network, redesign-the-street, shuttle-test, morning-rush, journey, game)
// For each scene it does five things, and prints them:
//   1. every toy on show responds to a hover (where its kind has one) and to a click: it measurably moves, or shows its piece, and asks for its sound;
//   2. a grid of 16 by 9 points over the picture and 16 by 3 over the band: every point has an owner (a control, a task target, a toy, the ground, the sky or the paper);
//   3. nothing changed: the record citystreets.v1, the step title, Florence's words and the tray are the same before and after;
//   4. a picture 150 milliseconds after a click on the scene's most special toy, saved in pictures/;
//   5. page errors (there must be none).
// It also checks that the page's words are the same with ?alive=off, that everything is back at rest at the end, and how long one look takes.
// Then it takes the sample pictures: for each kind it can reach, a close view at rest and one held in the middle of its click reaction, and puts them on one
// contact sheet, pictures/sample/sheet.jpg (with Python's PIL). It serves docs/redesign on port 8823 and uses the pre-installed Playwright Chromium.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = 8823, WAIT = 300000, out = path.join(here, 'pictures');
// Each part: its page and its scenes. A scene is [the address switches, the step name the opening's page waits for (or null), and an optional drive(p)
// that presses the part's own buttons to reach a scene that has no switch]. A scene is ready when the band's words have stayed the same for three seconds.
const press = async (p, t) => { const b = p.getByRole('button', { name: t, exact: true }); await b.waitFor({ timeout: WAIT }); const r = await b.boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); };
const until = (p, fn, arg = null) => p.waitForFunction(fn, arg, { timeout: WAIT });
const PARTS = {
  opening: { page: 'opening-and-recap/index.html', scenes: { bridge: ['', 'bridge'], board: ['jump=board', 'board'], ...Object.fromEntries(['shops', 'school', 'hospital', 'work', 'park', 'homes'].map((id) => [`visit-${id}`, [`jump=visit-${id}`, 'visit']])) } },
  closing: { page: 'opening-and-recap/closing.html', scenes: { ride: ['', null], goals: ['jump=goals', null], open: ['jump=open', null] } },
  'traffic-detective': { page: 'traffic-detective/index.html', scenes: { board: ['', null], driver: ['go=driver', null], walker: ['go=walker', null], nurse: ['go=nurse', null], bus: ['go=bus', null], van: ['go=van', null], count: ['go=count', null] } },
  'build-the-network': { page: 'build-the-network/index.html', scenes: { room: ['', null], mornings: ['try=two', null], street: ['street', null] } },
  'redesign-the-street': { page: 'redesign-the-street/index.html', scenes: { street: ['', null],
    build: ['', null, async (p) => { await until(p, () => window.part && window.part.state.phase === 'intro'); await press(p, 'Start the street'); await until(p, () => window.part.state.phase === 'result'); await press(p, 'Change the street'); await until(p, () => window.part.state.phase === 'build'); }] } },
  'shuttle-test': { page: 'shuttle-test/index.html', scenes: { hall: ['', null], board: ['at=board', null], bay: ['at=bay', null], plate: ['at=plate', null] } },
  'morning-rush': { page: 'morning-rush/index.html', scenes: { high: ['at=look', null], run: ['at=run', null], compare: ['at=compare', null], gate: ['at=gate', null], nights: ['at=nights', null] } },
  journey: { page: 'journey/index.html', scenes: { map: ['', null], green: ['at=4.6', null], ride: ['at=12', null], arrive: ['at=20', null] } },
  game: { page: 'game/index.html', scenes: { home: ['', null] } },
};
const SAMPLE = process.env.SAMPLE === '1';   // SAMPLE=1 takes only the sample pictures (it skips the checks of every toy)
const args = process.argv.slice(2), part = PARTS[args[0]] ? args.shift() : 'opening', P = PARTS[part], names = args.length ? args : Object.keys(P.scenes);
const sample = path.join(out, part === 'opening' ? 'sample' : part);   // the close pictures and the contact sheet of each part
const KINDS_HOVER = (k) => !['ground', 'sky', 'paper', 'water'].includes(k);
const SPECIAL = ['clock', 'family', 'bell', 'shop', 'bus', 'tree', 'person', 'car', 'lamp', 'signal', 'sign', 'building'];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
fs.mkdirSync(sample, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const url = (q, mode) => `http://localhost:${PORT}/concepts/city-streets/${P.page}?fx=on&alive=${mode}${q ? '&' + q : ''}`;
const report = [], tiles = [], kindsShot = new Set(); let failed = 0;
async function open(q, mode, stepName, drive) { const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto(url(q, mode));
  if (stepName) await p.waitForFunction((st) => window.part && window.part.G.step === st && !window.part.busy && !document.querySelector('.veil.on'), stepName, { timeout: WAIT });
  else await p.waitForFunction(() => document.querySelector('canvas') && document.getElementById('say') && document.getElementById('say').innerText.trim() && !document.querySelector('.veil.on'), null, { timeout: WAIT });
  if (drive) await drive(p);
  // ready when the band's words and the step title have not changed for three seconds (at most two minutes)
  let lastW = '', same = 0; for (let i = 0; i < 120 && same < 3; i++) { await p.waitForTimeout(1000); const w = await p.evaluate(() => [...document.querySelectorAll('.band, .step')].map((e) => e.innerText).join('|')); if (w === lastW) same++; else { same = 0; lastW = w; } }
  await p.waitForTimeout(1500); return { ctx, p, errors }; }
const words = (p) => p.evaluate(() => { const fps = document.getElementById('fps'); return [...document.querySelectorAll('.top, .band, #plates')].map((e) => e.innerText).join('\n').replace(fps ? fps.innerText : '\u0000', ''); });
const state = (p) => p.evaluate(() => JSON.stringify({ record: localStorage.getItem('citystreets.v1'), step: (document.querySelector('.step') || {}).innerText, say: (document.getElementById('say') || {}).innerText, tray: (document.getElementById('tray') || {}).innerText, g: window.part && window.part.G ? window.part.G.step : null }));
const last = (p, n) => p.evaluate((n) => ({ r: window.aliveScan.reactions.slice(n), a: window.aliveScan.asked.length }), n);
// how well a thing suits a close view: whole inside the picture, and as large as possible up to 300 pixels (a thing that fills the view shows no movement)
const fit = (t) => { const r = t.rect, px = t.px || 0; if (!r) return -1e4 + px; const inside = r[0] >= 0 && r[1] >= 0 && r[2] <= 1280 && r[3] <= 640; return (inside ? 1000 : 0) + Math.min(px, 300) - 2 * Math.max(0, px - 300); };
// the close view is framed on the thing: its box on the screen fills about two thirds of the height, between 150 and 600 pixels high, and the sheet scales every view to one size
async function shotAt(p, file, at, rect = null) { let h = 300; if (rect) h = Math.max(150, Math.min(600, Math.max(rect[3] - rect[1], (rect[2] - rect[0]) / 1.4) * 1.6)); const w = Math.round(h * 1.4); h = Math.round(h);
  const cx = rect ? (rect[0] + rect[2]) / 2 : at[0], cy = rect ? (rect[1] + rect[3]) / 2 : at[1], x = Math.max(0, Math.min(1280 - w, cx - w / 2)), y = Math.max(0, Math.min(720 - h, cy - h / 2)); await p.screenshot({ path: file, type: 'jpeg', quality: 86, clip: { x, y, width: w, height: h }, timeout: 180000 }); }

for (const name of names) { const [q, stepName, drive] = P.scenes[name]; const line = { scene: name };
  try {
    // the words of the page with the module off
    const off = await open(q, 'off', stepName, drive); const wordsOff = await words(off.p); line.errorsOff = off.errors.length; await off.ctx.close();
    const { ctx, p, errors } = await open(q, 'scan', stepName, drive); line.sameWords = (await words(p)) === wordsOff; const before = await state(p);
    // 1. every toy
    const toys = await p.evaluate(() => window.aliveScan.toys()); line.toys = toys.length; line.reachable = 0; line.unreachable = []; line.hoverOk = 0; line.hoverNo = []; line.clickOk = 0; line.clickNo = []; line.kinds = {};
    const hoverless = new Set(['ground', 'sky']);
    for (const t of SAMPLE ? [] : toys) { const at = await p.evaluate((nm) => window.aliveScan.reach(nm), t.name); if (!at) { if (t.dom || t.seen) line.unreachable.push(`${t.kind} ${t.name}`); else line.outside = (line.outside || 0) + 1; continue; } line.reachable++; line.kinds[t.kind] = (line.kinds[t.kind] || 0) + 1;
      let n = (await p.evaluate(() => window.aliveScan.reactions.length)); const a0 = (await last(p, n)).a;
      await p.mouse.move(at[0], at[1]); await p.waitForTimeout(450);
      // frames are slow in the software renderer, so the hover is waited for up to three seconds
      for (let i = 0; i < 10 && !hoverless.has(t.kind) && !(await last(p, n)).r.some((r) => r.mode === 'hover'); i++) await p.waitForTimeout(250);
      // a thing that walks or drives may have left the pixel while the software renderer drew one frame: it is found again and tried once more
      if (!hoverless.has(t.kind) && !(await last(p, n)).r.some((r) => r.mode === 'hover')) { const again = await p.evaluate((nm) => window.aliveScan.reach(nm), t.name); if (again) { line.retried = (line.retried || 0) + 1; await p.mouse.move(again[0], again[1]); for (let i = 0; i < 12 && !(await last(p, n)).r.some((r) => r.mode === 'hover'); i++) await p.waitForTimeout(250); } }
      let got = await last(p, n); if (!hoverless.has(t.kind)) { const h = got.r.find((r) => r.mode === 'hover'); if (h && got.a > a0) line.hoverOk++; else line.hoverNo.push(`${t.kind} ${t.name}${h ? ' (no sound)' : ''}`); }
      await p.waitForTimeout(250); const at2 = (await p.evaluate((nm) => window.aliveScan.reach(nm), t.name)) || at; n = await p.evaluate(() => window.aliveScan.reactions.length); const a1 = (await last(p, n)).a;
      await p.mouse.click(at2[0], at2[1]); await p.waitForTimeout(750);
      for (let i = 0; i < 10 && !(await last(p, n)).r.some((r) => r.mode === 'click'); i++) await p.waitForTimeout(250);
      got = await last(p, n); const c = got.r.find((r) => r.mode === 'click'); if (c && (c.moved) && got.a > a1) line.clickOk++; else line.clickNo.push(`${t.kind} ${t.name}${c ? (c.moved ? ' (no sound)' : ' (did not move)') : ' (no reaction)'}`); }
    // the open places: the ground, the sky and the paper of the band, clicked once each where the grid finds them
    // 2. the grid
    const grid = await p.evaluate(() => { const v = document.querySelector('.view').getBoundingClientRect(), bd = document.querySelector('.band').getBoundingClientRect(), count = {}, none = [], pts = [];
      for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) pts.push([v.left + v.width * (i + 0.5) / 16, v.top + v.height * (j + 0.5) / 9]);
      for (let j = 0; j < 3; j++) for (let i = 0; i < 16; i++) pts.push([bd.left + bd.width * (i + 0.5) / 16, bd.top + bd.height * (j + 0.5) / 3]);
      const first = {}; for (const [x, y] of pts) { const o = window.aliveScan.ownerAt(x, y), k = o.type === 'toy' || o.type === 'dom' ? 'toy' : o.type; count[k] = (count[k] || 0) + 1; if (o.type === 'none') none.push([x, y]); if (!first[o.type]) first[o.type] = [Math.round(x), Math.round(y)]; } return { count, none, first }; });
    line.grid = grid.count; line.gridNone = grid.none.length;
    line.open = {}; for (const k of ['ground', 'sky', 'paper']) { const at = grid.first[k]; if (!at) continue; const n = await p.evaluate(() => window.aliveScan.reactions.length), a0 = (await last(p, n)).a; await p.mouse.click(at[0], at[1]); await p.waitForTimeout(500); const got = await last(p, n); line.open[k] = !!got.r.find((r) => r.kind === k) && got.a > a0; }
    // 4. the scene's most special toy, 150 milliseconds after a click
    await p.mouse.move(640, 715); await p.waitForTimeout(1600);
    const all = (await p.evaluate(() => window.aliveScan.toys())).filter((t) => t.at); const sp = SPECIAL.map((k) => all.find((t) => t.kind === k)).find(Boolean);
    if (sp) { const at = await p.evaluate((nm) => window.aliveScan.reach(nm), sp.name) || sp.at; await p.evaluate(() => window.aliveScan.freeze('peak')); await p.mouse.click(at[0], at[1]); await p.evaluate(() => window.aliveScan.freeze('peak')); await p.waitForTimeout(900); await p.screenshot({ path: path.join(out, `${part}-${name}.jpg`), type: 'jpeg', quality: 84, timeout: 180000 }); await p.evaluate(() => window.aliveScan.freeze(null)); line.special = `${sp.kind} (${sp.name})`; await p.waitForTimeout(900); }
    // the sample pictures: each kind not yet pictured, at rest and then held in the middle of its click reaction (the hold is set before the click, so that a slow frame cannot let the reaction end first)
    for (const t of [...all].sort((a, b) => fit(b) - fit(a))) { if (kindsShot.has(t.kind)) continue;   /* the largest thing of each kind in the picture, capped so that a thing that fills the view is not chosen first */ const at = await p.evaluate((nm) => window.aliveScan.reach(nm), t.name); if (!at) continue; kindsShot.add(t.kind);
      await p.mouse.move(640, 715); await p.waitForTimeout(1700); const base = path.join(sample, `${t.kind}`); await shotAt(p, `${base}-rest.jpg`, at, t.rect);
      // the hover, held at its largest
      let hover = null; if (KINDS_HOVER(t.kind)) { const n = await p.evaluate(() => window.aliveScan.reactions.length); await p.evaluate(() => window.aliveScan.freeze('peak')); await p.mouse.move(at[0], at[1]);
        for (let i = 0; i < 16 && !(await last(p, n)).r.some((r) => r.mode === 'hover'); i++) await p.waitForTimeout(200); await p.evaluate(() => window.aliveScan.freeze('peak')); await p.waitForTimeout(700);
        if ((await last(p, n)).r.some((r) => r.mode === 'hover')) { hover = `${base}-hover.jpg`; await shotAt(p, hover, at, t.rect); } await p.evaluate(() => window.aliveScan.freeze(null)); await p.mouse.move(640, 715); await p.waitForTimeout(1300); }
      // the click, held at its largest
      await p.evaluate(() => window.aliveScan.freeze('peak')); await p.mouse.click(at[0], at[1]); await p.evaluate(() => window.aliveScan.freeze('peak')); await p.waitForTimeout(900); await shotAt(p, `${base}-mid.jpg`, at, t.rect); await p.evaluate(() => window.aliveScan.freeze(null));
      tiles.push({ kind: t.kind, scene: name, rest: `${base}-rest.jpg`, hover, mid: `${base}-mid.jpg` }); await p.waitForTimeout(900); }
    for (const k of ['ground', 'sky', 'paper']) { const at = grid.first[k]; if (!at || kindsShot.has(k)) continue; kindsShot.add(k); await p.waitForTimeout(1200); const base = path.join(sample, k); await shotAt(p, `${base}-rest.jpg`, at);
      await p.evaluate(() => window.aliveScan.freeze('peak')); await p.mouse.click(at[0], at[1]); await p.evaluate(() => window.aliveScan.freeze('peak')); await p.waitForTimeout(900); await shotAt(p, `${base}-mid.jpg`, at); await p.evaluate(() => window.aliveScan.freeze(null)); tiles.push({ kind: k, scene: name, rest: `${base}-rest.jpg`, hover: null, mid: `${base}-mid.jpg` }); }
    // 3. nothing changed, and everything is back at rest
    await p.mouse.move(640, 715); await p.waitForTimeout(1800); const after = await state(p); line.unchanged = after === before; if (!line.unchanged) line.changed = { before: JSON.parse(before), after: JSON.parse(after) };
    line.rest = await p.evaluate(() => window.aliveScan.atRest());
    const looks = await p.evaluate(() => window.aliveScan.looks); line.look = { n: looks.length, mean: +(looks.reduce((s, v) => s + v, 0) / Math.max(1, looks.length)).toFixed(3), max: +Math.max(0, ...looks).toFixed(2) };
    line.nods = await p.evaluate(() => window.aliveScan.nods || 0);
    // 5. page errors
    line.errors = errors; await ctx.close();
    const ok = line.sameWords && line.unchanged && !line.errors.length && !line.errorsOff && !line.gridNone && !line.hoverNo.length && !line.clickNo.length && !line.rest.reacting && !line.rest.wraps && !line.rest.dom && Object.values(line.open).every(Boolean);
    if (!ok) failed++; line.ok = ok;
  } catch (e) { line.failed = e.message.split('\n')[0]; failed++; }
  report.push(line); console.log(JSON.stringify(line)); }
if (!SAMPLE) fs.writeFileSync(path.join(out, `${part}-scan.json`), JSON.stringify(report, null, 1));
// the contact sheet: for each kind, the close view at rest and the same view held in the middle of its reaction
if (tiles.length) { fs.writeFileSync(path.join(sample, 'tiles.json'), JSON.stringify(tiles));
  execFileSync('python3', ['-I', '-c', `
import json, sys
from PIL import Image, ImageDraw, ImageFont
tiles = json.load(open(sys.argv[1])); W, H, L = 300, 214, 26; cols = 2
rows = (len(tiles) + cols - 1) // cols; sheet = Image.new('RGB', (cols * (3 * W + 30) + 12, rows * (H + L + 14) + 12), '#f4efe2'); d = ImageDraw.Draw(sheet)
try: f = ImageFont.truetype('DejaVuSans-Bold.ttf', 15)
except Exception: f = ImageFont.load_default()
for i, t in enumerate(tiles):
    c, r = i % cols, i // cols; x, y = 12 + c * (3 * W + 30), 12 + r * (H + L + 14)
    d.text((x, y + 4), t['kind'] + '  (' + t['scene'] + ')     at rest   |   hover   |   click', fill='#1f2a44', font=f)
    for j, k in enumerate(['rest', 'hover', 'mid']):
        if not t.get(k):
            d.rectangle((x + j * (W + 4), y + L, x + j * (W + 4) + W, y + L + H), fill='#e6dfcf'); d.text((x + j * (W + 4) + 90, y + L + 98), 'no hover', fill='#6b6458', font=f); continue
        im = Image.open(t[k]).convert('RGB').resize((W, H)); sheet.paste(im, (x + j * (W + 4), y + L))
sheet.save(sys.argv[2], quality=86)
`, path.join(sample, 'tiles.json'), path.join(sample, 'sheet.jpg')]); console.log('sheet', path.join(sample, 'sheet.jpg'), tiles.length, 'kinds'); }
await b.close(); srv.close(); process.exit(failed ? 1 : 0);
