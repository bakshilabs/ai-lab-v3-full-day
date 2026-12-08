// The pictures of the "pressable and clutter" revision (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026), for Power City.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node click.mjs --keep before   copies the pictures of the last whole play (pictures/play) to pictures/click/before
//   ... --keep after                  the same, to pictures/click/after
//   ... --sheets                      before-and-after contact sheets at 1280 by 720, one for each group of screens (pictures/click/sheet-*.jpg)
//   ... --strips                      two strips of twelve frames a third of a second apart: buttons in the band, and pressable things in a 3D picture
//   ... --sizes                       the map, one level and the debrief at 1366x768, 1920x1080 and 1024x768 (pictures/click/sizes)
// Port 8838, with its own web server that it stops at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; }, has = (k) => args.includes(k);
const PICS = path.join(here, 'pictures'), CLICK = path.join(PICS, 'click'); fs.mkdirSync(CLICK, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), problems = [];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };

if (has('--keep')) { const to = path.join(CLICK, opt('--keep', 'before')); fs.mkdirSync(to, { recursive: true }); for (const f of fs.readdirSync(to)) fs.unlinkSync(path.join(to, f));
  const from = path.join(PICS, 'play'); let n = 0; for (const f of fs.readdirSync(from)) if (f.endsWith('.jpg')) { fs.copyFileSync(path.join(from, f), path.join(to, f)); n++; } console.log(`kept ${n} pictures in ${path.relative(here, to)}`); process.exit(0); }

const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(8838);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const B = 'http://localhost:8838/concepts/power-city';

// a contact sheet of the files given, each picture 376 pixels wide, with its name under it
async function sheet(files, to, cols, title = '') { if (!files.length) return; const W = 376, pg = await browser.newPage({ viewport: { width: cols * (W + 6) + 6, height: 400 } });
  await pg.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff">${title ? `<div style="padding:6px 8px;font-size:16px">${title}</div>` : ''}<div style="display:grid;grid-template-columns:repeat(${cols},${W}px);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:${W}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption style="padding:2px">${path.basename(path.dirname(f))}/${path.basename(f, '.jpg')}</figcaption></figure>`).join('')}</div></body>`);
  await sleep(600); await pg.screenshot({ path: to, type: 'jpeg', quality: 80, fullPage: true }); await pg.close(); console.log('sheet', path.relative(here, to), files.length); }

try {
  if (has('--sheets')) { // before and after of every screen, side by side, in groups: the start and the map, each level, the debrief and the questions
    const bef = path.join(CLICK, 'before'), aft = path.join(CLICK, 'after'), list = (d) => (fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.jpg')).sort() : []);
    const strip = (f) => f.replace(/^\d{3}-/, ''), A = list(aft), Bf = list(bef);
    const GROUPS = [['map', /^map-/], ['0-opening', /^opening-/], ['1-demand', /^demand-/], ['2-weather', /^weather-/], ['3-battery', /^battery-/], ['4-balance', /^balance-/], ['5-blackout', /^blackout-/], ['6-closing', /^closing-(?!mission|debrief|question)/], ['debrief-and-questions', /^closing-(mission|debrief|question)/]];
    for (const [name, re] of GROUPS) { const files = []; const names = [...new Set([...Bf, ...A].map(strip))].filter((n) => re.test(n));
      // the same screen before and after, one pair to a row: at most six screens of a group, so that a sheet is at most about 2,300 pixels wide and stays readable
      const pick = name === 'map' ? names.filter((n) => /after-|before-1|before-3/.test(n)).slice(0, 8) : names;
      for (const n of pick) { const b = Bf.find((f) => strip(f) === n), a = A.find((f) => strip(f) === n); if (b) files.push(path.join(bef, b)); else continue; if (a) files.push(path.join(aft, a)); else files.pop(); }
      await sheet(files, path.join(CLICK, `sheet-${name}.jpg`), 4, `${name}: before (left) and after (right), 1280 by 720`); } }
  if (has('--strips')) { // twelve frames a third of a second apart, as stills of the waiting effects
    const strip = async (url, to, crop, w = 1280, h = 720, wait = 4000, before = null) => { const pg = await browser.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => problems.push(`${to}: ${e.message}`));
      await pg.goto(url); await sleep(wait); if (before) await before(pg); const shots = [];
      for (let k = 0; k < 12; k++) { shots.push((await pg.screenshot({ type: 'jpeg', quality: 82, clip: crop })).toString('base64')); await sleep(333); }
      await pg.close(); const cw = Math.min(crop.width, 560), ch = Math.round(crop.height * cw / crop.width), sp = await browser.newPage({ viewport: { width: 4 * (cw + 6) + 6, height: 400 } });
      await sp.setContent(`<body style="margin:0;background:#1f2a44;font:600 13px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,${cw}px);gap:6px;padding:6px">${shots.map((s, k) => `<figure style="margin:0"><img style="width:${cw}px;height:${ch}px;display:block" src="data:image/jpeg;base64,${s}"><figcaption>${(k / 3).toFixed(2)} s</figcaption></figure>`).join('')}</div></body>`);
      await sleep(400); await sp.screenshot({ path: path.join(CLICK, to), type: 'jpeg', quality: 82, fullPage: true }); await sp.close(); console.log('strip', to); };
    // buttons and rings: Battery Boss with its three job plates, the hooks and the band's buttons
    await strip(`${B}/levels/3-battery-boss/index.html`, 'strip-battery-pressable.jpg', { x: 0, y: 140, width: 1280, height: 580 }, 1280, 720, 5000);
    // the city map: open plates with their lures (ground ring, beam, sparkles), played plates quieter, locked ones plain
    await strip(`${B}/game/index.html?map=2`, 'strip-map-3d-lures.jpg', { x: 0, y: 0, width: 1280, height: 520 }, 1280, 720, 6000);
    // the opening's world map: the tram's ring and lure
    await strip(`${B}/levels/0-opening/index.html`, 'strip-opening-tram-lure.jpg', { x: 140, y: 0, width: 1000, height: 520 }, 1280, 720, 5000); }
  if (has('--sizes')) { const to = path.join(CLICK, 'sizes'); fs.mkdirSync(to, { recursive: true });
    for (const [w, h] of [[1366, 768], [1920, 1080], [1024, 768]]) {
      const shot = async (url, name, wait, fn = null) => { const pg = await browser.newPage({ viewport: { width: w, height: h } }); pg.on('pageerror', (e) => problems.push(`${name} ${w}x${h}: ${e.message}`)); await pg.goto(url); await sleep(wait); if (fn) await fn(pg); await pg.screenshot({ path: path.join(to, `${name}-${w}x${h}.jpg`), type: 'jpeg', quality: 82 }); await pg.close(); };
      await shot(`${B}/game/index.html?map=6`, 'map-all-played', 6000);
      await shot(`${B}/game/index.html?map=2`, 'map-two-played', 6000);
      await shot(`${B}/game/index.html?step=1`, 'level-demand-detective', 7000);
      await shot(`${B}/levels/6-closing/index.html?record=sample&at=debrief`, 'debrief', 7000);
      // question 1: the debrief's own button, pressed with the mouse, then question 1 and its answer cards
      await shot(`${B}/levels/6-closing/index.html?record=sample&at=debrief`, 'question-1', 7000, async (pg) => { const b = pg.getByRole('button', { name: /three questions/i }).first(); const r = await b.boundingBox(); await pg.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await sleep(2500);
        const cut = await pg.evaluate(() => [...document.querySelectorAll('.dq-ans, .btn')].filter((e) => e.offsetWidth).map((e) => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim().slice(0, 30), out: r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight }; }).filter((x) => x.out)); if (cut.length) problems.push(`question-1 ${w}x${h}: cut off ${JSON.stringify(cut)}`); });
      await shot(`${B}/levels/3-battery-boss/index.html`, 'battery-amara', 6000); }
    const files = fs.readdirSync(to).filter((f) => f.endsWith('.jpg')).sort().map((f) => path.join(to, f)); await sheet(files, path.join(CLICK, 'sheet-sizes.jpg'), 6, 'after: other sizes'); }
} catch (e) { problems.push(`stopped: ${e.message.split('\n')[0]}`); }
console.log(`problems: ${problems.length}`); for (const p of problems) console.log('  ' + p);
await browser.close(); srv.close();
