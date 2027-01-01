// Plays Guest Pass Dash in a real browser with the mouse, and takes pictures (BRIEF.md, "The sample path for play.mjs").
//   node play.mjs                 the sample path at 1280 by 720, then a second run that checks "Skip the instructions"
//   node play.mjs --at all        the key screens by ?at= at 1366 by 768 (or --at porch,result for some of them)
//   node play.mjs --discovery     two visitors with bands of the same width earn nothing for being compared, and a third with another width does (game/PART-2-PLAN.md, section 3); --port gives the port
//   node play.mjs --test          one test picture (?at=porch-3) at 1280 by 720
//   --size 1366x768 changes the size of the sample path; --speed 2 plays faster.
// Each run writes its pictures to a new folder under pictures/ and makes a contact sheet there (sheet.jpg). Port 8909; if another level's script
// already serves the same folder on that port, this one uses it.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = process.argv.includes('--port') ? +process.argv[process.argv.indexOf('--port') + 1] : 8909, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let own = true;
await new Promise((res) => { srv.once('listening', res); srv.once('error', (e) => { if (e.code === 'EADDRINUSE') { own = false; console.log('port 8909 is already served; using that server'); res(); } else throw e; }); srv.listen(PORT); });
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const AT = opt('--at', ''), TEST = args.includes('--test'), SPEED = +opt('--speed', '1');
const [W, H] = (opt('--size', AT ? '1366x768' : '1280x720')).split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `run-${stamp}-${TEST ? 'test' : AT ? 'at' : 'sample'}`); fs.mkdirSync(out, { recursive: true });
const KEYS = ['trolley', 'told-1', 'told-2', 'told-3', 'told-4', 'length', 'porch', 'porch-2', 'porch-3', 'ready', 'run', 'tuesday', 'tuesday-quiet', 'result', 'closer', 'again', 'before-after', 'end'];
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html?speed=${SPEED}${q}`;
async function open(ctx, q) { const p = await ctx.newPage(); if (process.platform !== 'darwin') p.setDefaultTimeout(600000); await p.setViewportSize({ width: W, height: H }); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type().toUpperCase(), m.text().slice(0, 2400)); });
  await p.goto(url(q)); await p.waitForFunction(() => window.ready, null, { timeout: 180000 * (process.platform === "darwin" ? 1 : 6) }); return p; }
async function shot(p, name) { const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file); console.log('picture', path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); }
const sec = (p, s) => p.waitForTimeout(s * 1000 / SPEED);
const until = (p, fn, arg, t = 120000) => p.waitForFunction(fn, arg, { timeout: t * (process.platform === "darwin" ? 1 : 6), polling: 100 });
const mid = async (p, sel, o = {}) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: (o.timeout || 60000) * (process.platform === "darwin" ? 1 : 6) }); const box = await l.boundingBox(); return [box.x + box.width / 2, box.y + box.height / 2]; };
// a real mouse click in the middle of an element
async function press(p, sel, o = {}) { const [x, y] = await mid(p, sel, o); await p.mouse.click(x, y); await p.waitForTimeout(o.after ?? 350); }
const pressText = (p, text, o) => press(p, `#tray button:has-text("${text}")`, o);
const next = (p, kind = 'next') => press(p, `[data-instruct="${kind}"]`, { after: 600 });
// a band dragged from its plate onto a visitor's ring, with the mouse held down all the way
// where a visitor stands, in the page's pixels (the level gives the middle of the visitor, which does not move while the ring waits to be pressed)
const spot = async (p, id) => { await mid(p, `[data-gp="ring-${id}"]`); return p.evaluate((id) => { const t = window.surprise.targets[id], r = document.querySelector('#view').getBoundingClientRect(); return [r.left + t[0], r.top + t[1]]; }, id); };
async function drag(p, width, id, o = {}) { const [x0, y0] = await mid(p, `[data-gp="band-${width}"]`); const [x1, y1] = await spot(p, id);
  await p.mouse.move(x0, y0); await p.mouse.down(); for (let k = 1; k <= 14; k++) { await p.mouse.move(x0 + (x1 - x0) * k / 14, y0 + (y1 - y0) * k / 14); await p.waitForTimeout(25); }
  if (o.shot) await shot(p, o.shot); await p.mouse.up(); await p.waitForTimeout(350); }
// a band clicked and then the visitor clicked
async function clickGive(p, width, id) { await press(p, `[data-gp="band-${width}"]`); const [x, y] = await spot(p, id); await p.mouse.move(x - 30, y - 20); await p.mouse.move(x, y, { steps: 4 }); await p.mouse.click(x, y); await p.waitForTimeout(350); }
const length = (p, L) => press(p, `[data-gp="chip-${L}"]`, { after: 500 });
const waitHere = (p, ids) => until(p, (ids) => ids.every((id) => { const r = document.querySelector(`[data-gp="ring-${id}"]`); return r && !r.hidden; }), ids);
async function giveAll(p, bands, o = {}) { for (const [id, width, L] of bands) { await waitHere(p, [id]); await sec(p, 0.6); if (o.click) await clickGive(p, width, id); else await drag(p, width, id, { shot: o.dragShot === id ? `drag-${id}` : null }); await length(p, L); } }

async function samplePath() {
  const ctx = await b.newContext();
  let p = await open(ctx, ''); await sec(p, 1.2); await shot(p, 'title'); await sec(p, 4.5); await shot(p, 'trolley');
  await until(p, () => !!document.querySelector('[data-instruct="next"]')); await sec(p, 1); await shot(p, 'told-1');
  await next(p); await sec(p, 0.6); await shot(p, 'told-2');
  await press(p, '[data-instruct="showme"]'); await sec(p, 3.2); await shot(p, 'show-me'); await sec(p, 3.5);
  await next(p); await sec(p, 0.6); await shot(p, 'told-3');
  await drag(p, 'thin', 'trolley', { shot: 'drag-trolley' }); await sec(p, 0.6); await shot(p, 'told-3-given');
  await next(p); await sec(p, 0.5); await shot(p, 'told-4'); await next(p, 'last'); await sec(p, 0.8); await shot(p, 'length');
  await length(p, 'short'); await waitHere(p, ['dot', 'pop']); await sec(p, 1.5); await shot(p, 'porch');
  await p.mouse.click(...(await spot(p, 'dot'))); await sec(p, 0.8); await shot(p, 'heard-dot'); await p.mouse.click(...(await spot(p, 'pop'))); await sec(p, 0.6);
  await giveAll(p, [['dot', 'thin', 'short'], ['pop', 'broad', 'always']], { dragShot: 'pop' });
  await waitHere(p, ['mabel']); await sec(p, 1.6); await p.mouse.click(...(await spot(p, 'mabel'))); await sec(p, 0.8); await shot(p, 'heard-mabel');
  await giveAll(p, [['mabel', 'thin', 'short']], { click: true }); await shot(p, 'mabel-given');
  await giveAll(p, [['cousins', 'thin', 'party'], ['okoro', 'middle', 'short']]); await sec(p, 0.5); await shot(p, 'ready');
  await pressText(p, 'Start again'); await sec(p, 0.6); await shot(p, 'started-again');
  await giveAll(p, [['dot', 'thin', 'short'], ['pop', 'broad', 'always'], ['mabel', 'thin', 'short'], ['cousins', 'thin', 'party'], ['okoro', 'middle', 'short']], { click: true });
  await pressText(p, 'Open the front door'); await sec(p, 3); await shot(p, 'run-early'); await sec(p, 4); await shot(p, 'run-middle');
  await until(p, () => window.surprise.step === 'tuesday'); await sec(p, 1.5); await shot(p, 'tuesday');
  await next(p, 'hold'); await until(p, () => window.surprise.step === 'result'); await sec(p, 4); await shot(p, 'result');
  const r1 = await p.evaluate(() => window.surprise.result); console.log('first try', JSON.stringify(r1));
  await press(p, '[data-gp="face-pop"]'); await sec(p, 0.8); await shot(p, 'closer-pop'); await press(p, '[data-gp="face-mabel"]'); await sec(p, 1); await shot(p, 'closer-mabel');
  await pressText(p, 'Change the bands'); await sec(p, 1); await shot(p, 'again');
  await giveAll(p, [['pop', 'thin', 'short'], ['mabel', 'thin', 'party'], ['okoro', 'thin', 'short']]);
  await pressText(p, 'Open the front door'); await sec(p, 3); await shot(p, 'run-2');
  await until(p, () => window.surprise.step === 'tuesday'); await sec(p, 1.5); await shot(p, 'tuesday-2');
  await next(p, 'hold'); await until(p, () => window.surprise.step === 'result'); await sec(p, 4); await shot(p, 'result-2');
  const r2 = await p.evaluate(() => window.surprise.result); console.log('second try', JSON.stringify(r2));
  await press(p, '[data-gp="face-pop"]'); await sec(p, 1); await shot(p, 'before-after');
  await press(p, '[data-gp="try-0"]'); await sec(p, 1); await shot(p, 'first-again'); await press(p, '[data-gp="try-1"]'); await sec(p, 1);
  await pressText(p, 'Go on'); await until(p, () => !!document.querySelector('[data-gp="last"]'), null, 60000); await sec(p, 1.5); await shot(p, 'end');
  const info = await p.evaluate(() => ({ counts: window.surprise.counts, record: window.surprise.record(), got: window.discovery && window.discovery.got && window.discovery.got() }));
  console.log('counts', JSON.stringify(info.counts)); console.log('record', JSON.stringify(info.record)); console.log('discoveries', JSON.stringify(info.got));
  // the counts Florence says must equal the sentences under the portraits
  for (const [name, r] of [['first', r1], ['second', r2]]) { if (!r) { errors++; console.log(name, 'try has no result'); continue; } const s = Object.values(r.sentences);
    const wand = s.filter((x) => /did not need/.test(x)).length, alw = s.filter((x) => /next week/.test(x)).length, ok = r.wandered === wand && r.always === alw && (r.served === 6 ? /^(All 6 visitors|Every visitor) got what they came for/.test(r.said) : r.said.startsWith(`${r.served} of 6`));
    console.log(name, 'try, counts equal the sentences:', ok); if (!ok) errors++; }
  await p.close();
  // a second run on the same device: "Skip the instructions" shows and works
  p = await open(ctx, ''); try { await until(p, () => !!document.querySelector('[data-instruct="skip"]'), null, 30000); } catch (e) { /* counted below */ }
  const skip = await p.locator('[data-instruct="skip"]').count(); console.log('second run, skip shows:', skip > 0); if (!skip) errors++;
  if (skip) { await press(p, '[data-instruct="skip"]'); await sec(p, 1.2); const st = await p.evaluate(() => window.surprise.step); console.log('after the skip the step is', st); if (st !== 'building') errors++; }
  await shot(p, 'second-skip'); await p.close(); await ctx.close();
}
async function atScreens(list) { for (const name of list) { const ctx = await b.newContext(); for (let i = 0; i < 3; i++) { try { const p = await open(ctx, `&at=${name}&record=none`); await sec(p, name === 'run' ? 5 : name === 'trolley' ? 5 : name === 'end' ? 6 : 3); await shot(p, name); await p.close(); break; } catch (e) { console.log(name, 'try', i + 1, 'failed:', e.message.split('\n')[0]); } } await ctx.close(); } }
// the discovery for comparing two trails: only when the two bands have different widths
async function discovery() { const ctx = await b.newContext(), p = await open(ctx, '&at=result&record=none'); await until(p, () => !!document.querySelector('[data-gp="go-on"]')); await sec(p, 1); const bands = await p.evaluate(() => window.surprise.bands), ids = Object.keys(bands), a = ids.find((x) => ids.some((y) => y !== x && bands[y].width === bands[x].width)), same = ids.find((y) => y !== a && bands[y].width === bands[a].width), other = ids.find((y) => bands[y].width !== bands[a].width);
  const got = async () => (await p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('opsurprise.discovery.v1') || '{}').got || {}); } catch (e) { return []; } })).includes('pass.trails'), face = (id) => press(p, `[data-gp="face-${id}"]`); await face(a); await face(same); await sec(p, 1); const one = await got(); await shot(p, 'two-of-one-width'); await face(other); await sec(p, 1); const two = await got(); await shot(p, 'another-width');
  console.log(`${a} and ${same}, both ${bands[a].width}: ${one ? 'found (WRONG)' : 'nothing (right)'}; then ${other}, ${bands[other].width}: ${two ? 'found (right)' : 'nothing (WRONG)'}`); if (one || !two) errors++; await ctx.close(); }
try {
  if (args.includes('--discovery')) await discovery();
  else if (args.includes('--drag')) { const [at, id, width] = opt('--drag').split(','); const ctx = await b.newContext(); const p = await open(ctx, `&at=${at}&record=none`); await sec(p, 3);
    await drag(p, width, id, { shot: 'dragging' }); await sec(p, 0.6); await shot(p, 'dropped'); console.log('chips', await p.locator('[data-gp="chip-short"]').count(), 'bands', JSON.stringify(await p.evaluate(() => window.surprise.bands))); }
  else if (args.includes('--eval')) { const ctx = await b.newContext(); const p = await open(ctx, `&at=${opt('--eval', 'porch-3')}&record=none`); await sec(p, 3); console.log(JSON.stringify(await p.evaluate(opt('--js', '1')))); await shot(p, 'eval');
    if (opt('--clip', '')) { const [x, y, w, h] = opt('--clip').split(',').map(Number); const file = path.join(out, 'clip.png'); await p.screenshot({ path: file, clip: { x, y, width: w, height: h } }); shots.push(file); console.log('clip', file); } }
  else if (TEST) await atScreens(['porch-3']);
  else if (AT) await atScreens(AT === 'all' ? KEYS : AT.split(','));
  else await samplePath();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); }
// the contact sheet: every picture of this run, small, in order
if (shots.length) { const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 520 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,520px);gap:10px;padding:10px}figure{margin:0}img{width:520px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); if (own) srv.close();
console.log(errors ? `${errors} problems` : 'no page errors'); process.exit(errors ? 1 : 0);
