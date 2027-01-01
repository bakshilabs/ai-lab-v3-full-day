// Plays Cake Smuggler in a real browser with the mouse, and takes pictures (BRIEF.md, "Sample path for play.mjs").
//   node play.mjs                 the sample path at 1280 by 720 (kitchen, then the garden, keep the garden run), then a second run that checks "Skip the instructions"
//   node play.mjs --route tubes   the same, with the tubes in place of the garden (one scan, one loop, Pause and Carry on, a lever clicked while paused)
//   node play.mjs --at all        the key screens by ?at= at 1366 by 768 (or --at kitchen-beep,result for some of them)
//   node play.mjs --discovery     two ways with the same number of clues earn nothing for being compared, and two ways that differ do (game/PART-2-PLAN.md, section 3); --port gives the port
//   node play.mjs --test          one test picture (?at=choose) at 1280 by 720
//   --size 1366x768 changes the size of the sample path; --speed 2 plays faster.
// Each run writes its pictures to a new folder under pictures/ and makes a contact sheet there (sheet.jpg). Port 8909.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = process.argv.includes('--port') ? +process.argv[process.argv.indexOf('--port') + 1] : 8909, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const AT = opt('--at', ''), ROUTE = opt('--route', 'garden'), TEST = args.includes('--test'), SPEED = +opt('--speed', '1');
const [W, H] = (opt('--size', AT ? '1366x768' : '1280x720')).split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `run-${stamp}-${TEST ? 'test' : AT ? 'at' : ROUTE}`); fs.mkdirSync(out, { recursive: true });
const KEYS = ['told-1', 'told-2', 'choose', 'choose-again', 'kitchen-told', 'kitchen-beep', 'kitchen-frosty', 'kitchen-ladle', 'garden-told-1', 'garden-lawn', 'garden-pond', 'garden-greenhouse', 'tubes-told-1', 'tubes-told-2', 'tubes', 'tubes-paused', 'arrival', 'result', 'card', 'keep', 'end'];
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html?speed=${SPEED}${q}`;
async function open(ctx, q) { const p = await ctx.newPage(); if (process.platform !== 'darwin') p.setDefaultTimeout(600000); await p.setViewportSize({ width: W, height: H }); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type().toUpperCase(), m.text().slice(0, 300)); });
  await p.goto(url(q)); await p.waitForFunction(() => window.ready, null, { timeout: 180000 }); return p; }
async function shot(p, name) { const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file); console.log('picture', path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); }
const sec = (p, s) => p.waitForTimeout(s * 1000 / SPEED);
const step = (p) => p.evaluate(() => window.surprise && window.surprise.step);
const until = (p, fn, arg, t = 120000) => p.waitForFunction(fn, arg, { timeout: t * (process.platform === "darwin" ? 1 : 6), polling: 100 });
// a real mouse click in the middle of an element
async function press(p, sel, o = {}) { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: o.timeout || 30000 }); const box = await l.boundingBox(); await p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(o.after ?? 300); }
const pressText = (p, text, o) => press(p, `#tray button:has-text("${text}")`, o);
const next = (p, kind = 'next') => press(p, `[data-instruct="${kind}"]`, { after: 500 });

async function kitchenRun(p) {
  await press(p, '[data-cs="sign-kitchen"]'); await sec(p, 4.2); await shot(p, 'kitchen-page');
  await press(p, '[data-cs="tile"]'); await sec(p, 1.6); await next(p, 'last'); await sec(p, 0.8); await shot(p, 'kitchen-beep');
  await pressText(p, 'Read the label'); await sec(p, 2.4);
  // be seen by Blink: step onto tile 2 while the cone is on it
  await until(p, () => !window.surprise.kitchen.coneOn(2) && !window.surprise.kitchen.lock && !window.surprise.kitchen.moving);
  await until(p, () => window.surprise.kitchen.coneOn(2)); await press(p, '[data-cs="tile"]'); await sec(p, 1.4); await shot(p, 'kitchen-seen'); await sec(p, 2.2);
  await until(p, () => window.surprise.kitchen.coneOn(2) && !window.surprise.kitchen.moving); await press(p, '[data-cs="tile"]'); await sec(p, 1.4);
  await until(p, () => !window.surprise.kitchen.moving); await press(p, '[data-cs="tile"]'); await sec(p, 1.6); await shot(p, 'kitchen-frosty');
  await pressText(p, 'Yes, and have a look inside'); await sec(p, 4.4);
  await press(p, '[data-cs="tile"]'); await sec(p, 1.6); await shot(p, 'kitchen-ladle');
  await pressText(p, 'Let Ladle unpack it'); await sec(p, 4.5);
  await press(p, '[data-cs="tile"]'); await until(p, () => window.surprise.step === 'result'); await sec(p, 6); await shot(p, 'kitchen-result');
}
async function gardenRun(p) {
  await press(p, '[data-cs="sign-garden"]'); await sec(p, 4.2); await shot(p, 'garden-page-1');
  const cv = await p.locator('#c').boundingBox(), mx = cv.x + cv.width * 0.5, my = cv.y + cv.height * 0.55;
  await p.mouse.move(mx, my); await p.mouse.down(); await sec(p, 1.2);
  await until(p, () => { const n = document.querySelector('[data-instruct="next"]'); return n && n.getClientRects().length > 0; });   // drawn slowly, 1.2 seconds of the wall clock may not be a step yet
  await p.mouse.up(); await sec(p, 0.4);
  await next(p, 'next'); await shot(p, 'garden-page-2'); await next(p, 'last'); await sec(p, 0.4);
  // walk by holding the mouse button, and let go before a danger; one stepping stone is taken out of time on purpose (one splash)
  let down = false, shotLawn = false, shotGreen = false; const t0 = Date.now(); gardenRun.logs = 0;
  while (Date.now() - t0 < 180000 * (process.platform === 'darwin' ? 1 : 6)) {
    const g = await p.evaluate(() => { const G = window.surprise.garden, st = window.surprise.step; if (!G) return { st }; const [e, s] = G.at();
      return { st, scene: G.scene, u: G.u, len: G.len(), fork: G.fork, e, s, wet: [G.sprWet(0), G.sprWet(1)], munch: G.munchE(), lined: [G.lined(1), G.lined(3)], doors: [G.doorK(0), G.doorK(1)] }; });
    if (g.st !== 'garden') break;
    // the level stops Juno when the picture cuts to the next scene, so a child lets go and holds again there
    if (g.scene !== gardenRun.lastScene) { gardenRun.lastScene = g.scene; if (down) { await p.mouse.up(); down = false; await sec(p, 0.4); } }
    if (Date.now() - (gardenRun.logT || 0) > 5000) { gardenRun.logT = Date.now(); console.log('garden', JSON.stringify(g), 'mouse down:', down); if (++gardenRun.logs % 6 === 0) await shot(p, 'garden-walking'); }
    if (g.fork) { if (down) { await p.mouse.up(); down = false; } await sec(p, 0.5); await shot(p, 'garden-fork'); await press(p, '[data-cs="arm-stones"]'); await p.mouse.move(mx, my); continue; }
    let go = true;
    if (g.scene === 'lawn') { if (!shotLawn && g.s > 11.6) { shotLawn = true; await shot(p, 'garden-lawn'); }
      [10.9, 12.45].forEach((sv, i) => { if (sv - g.s > 0 && sv - g.s < 0.75 && (g.wet[i])) go = false; });
      if (14.0 - g.s > 0 && 14.0 - g.s < 0.8 && Math.abs(g.munch - 43.6) < 1.6) go = false; }
    if (g.scene === 'pond' && g.e - 47.8 > 0 && g.e - 47.8 < 0.5 && !g.lined[0]) go = false;      // the second stone is waited for; the fourth is not
    if (g.scene === 'green') { if (!shotGreen && g.u > 2.0) { shotGreen = true; await shot(p, 'garden-greenhouse'); } [52.0, 46.0].forEach((de, i) => { if (g.e - de > -0.1 && g.e - de < 0.8 && g.doors[i] < 0.99) go = false; }); }
    if (go && !down) { await p.mouse.move(mx, my); await p.mouse.down(); down = true; } else if (!go && down) { await p.mouse.up(); down = false; }
    await p.waitForTimeout(60);
  }
  if (down) await p.mouse.up();
  await until(p, () => window.surprise.step === 'result'); await sec(p, 6); await shot(p, 'garden-result');
}
async function tubesRun(p) {
  await press(p, '[data-cs="sign-tubes"]'); await sec(p, 4.2); await shot(p, 'tubes-page-1');
  await press(p, '[data-cs="lever-1"]'); await sec(p, 0.4); await next(p, 'next'); await shot(p, 'tubes-page-2'); await next(p, 'last'); await sec(p, 1);
  await pressText(p, 'Scan it and take the fast track'); await sec(p, 3); await shot(p, 'tubes-running');
  await until(p, () => window.surprise.tubes.piece === 'j1on' || window.surprise.tubes.piece === 'j1loop'); await pressText(p, 'No scan, go round');
  await press(p, '[data-cs="pause"]'); const before = await p.evaluate(() => window.surprise.tubes.levers[1]);
  await press(p, '[data-cs="lever-2"]'); const after = await p.evaluate(() => window.surprise.tubes.levers[1]); await shot(p, 'tubes-paused');
  console.log('lever clicked while paused', before === after ? 'did not move (right)' : 'MOVED (wrong)'); if (before !== after) errors++;
  await press(p, '[data-cs="pause"]');
  await until(p, () => window.surprise.step === 'result', null, 180000); await sec(p, 6); await shot(p, 'tubes-result');
}
async function samplePath() {
  const ctx = await b.newContext();
  let p = await open(ctx, ''); await sec(p, 1); await shot(p, 'title');
  await press(p, '[data-instruct="showme"]'); await sec(p, 6.5); await shot(p, 'show-me');
  await press(p, '[data-cs="ring-blink"]'); await sec(p, 0.6); await shot(p, 'blink-card');
  await next(p, 'next'); await sec(p, 1.2); await shot(p, 'told-2'); await next(p, 'last');
  await press(p, '[data-cs="ring-squint"]'); await press(p, '[data-cs="ring-tubeMouth"]'); await sec(p, 0.5); await shot(p, 'choose');
  await kitchenRun(p);
  await press(p, '.cs-clue'); await sec(p, 0.8); await shot(p, 'card');
  await press(p, '[data-cs="again"]'); await sec(p, 1.5); await shot(p, 'choose-again');
  if (ROUTE === 'tubes') await tubesRun(p); else await gardenRun(p);
  await press(p, '[data-cs="keep"]'); await sec(p, 1); await shot(p, 'keep');
  await press(p, `[data-cs="run-${ROUTE}"]`); await until(p, () => window.surprise.step === 'end'); await sec(p, 1.5); await shot(p, 'end');
  const info = await p.evaluate(() => ({ counts: window.surprise.counts, record: window.surprise.record(), got: window.discovery && window.discovery.got && window.discovery.got() }));
  console.log('counts', JSON.stringify(info.counts)); console.log('record', JSON.stringify(info.record)); console.log('discoveries', JSON.stringify(info.got));
  await p.close();
  // a second run on the same device: "Skip the instructions" shows and works on each run
  p = await open(ctx, ''); await sec(p, 1);
  const skip1 = await p.locator('[data-instruct="skip"]').count(); console.log('second run, part one, skip shows:', skip1 > 0); if (!skip1) errors++;
  await press(p, '[data-instruct="skip"]'); await shot(p, 'second-skip'); await press(p, '[data-cs="sign-kitchen"]'); await sec(p, 4.2);
  const skip2 = await p.locator('[data-instruct="skip"]').count(); console.log('second run, kitchen, skip shows:', skip2 > 0); if (!skip2) errors++;
  await press(p, '[data-instruct="skip"]'); await sec(p, 0.5); const tile = await p.locator('[data-cs="tile"]').isVisible(); console.log('after the skip, tile 1 can be pressed:', tile); if (!tile) errors++;
  await shot(p, 'second-kitchen'); await p.close(); await ctx.close();
}
async function atScreens(list) { for (const name of list) { const ctx = await b.newContext(); for (let i = 0; i < 3; i++) { try { const p = await open(ctx, `&at=${name}&record=none`); await sec(p, /tubes$|paused/.test(name) ? 3 : /garden-lawn|kitchen-beep|kitchen-frosty|kitchen-ladle/.test(name) ? 2.5 : 5); await shot(p, name); await p.close(); break; } catch (e) { console.log(name, 'try', i + 1, 'failed:', e.message.split('\n')[0]); } } await ctx.close(); } }
// the discovery for comparing two ways: only when the numbers of clues differ
async function discovery() { for (const [at, want] of [['result-same', false], ['result-differ', true]]) { const ctx = await b.newContext(), p = await open(ctx, `&at=${at}&record=none`); await until(p, () => !!document.querySelector('[data-cs="keep"]')); await sec(p, 1.5); await shot(p, at); const got = (await p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('opsurprise.discovery.v1') || '{}').got || {}); } catch (e) { return []; } })), yes = got.includes('cake.ways'); console.log(at, 'found:', got.join(' ') || 'nothing', yes === want ? '(right)' : '(WRONG)'); if (yes !== want) errors++; await ctx.close(); } }
try {
  if (args.includes('--discovery')) await discovery();
  else if (TEST) await atScreens(['choose']);
  else if (AT) await atScreens(AT === 'all' ? KEYS : AT.split(','));
  else await samplePath();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); }
// the contact sheet: every picture of this run, small, in order
if (shots.length) { const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 520 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,520px);gap:10px;padding:10px}figure{margin:0}img{width:520px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); srv.close();
console.log(errors ? `${errors} problems` : 'no page errors'); process.exit(errors ? 1 : 0);
