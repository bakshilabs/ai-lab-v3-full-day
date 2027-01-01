// Plays Nook's Clue Chain in a real browser with the mouse, and takes pictures (BRIEF.md, "The sample path for play.mjs").
//   node play.mjs                 the sample path at 1280 by 720, then a second run that checks "Skip the instructions" on both runs of pages
//   node play.mjs --corks         corks all five tubes and runs
//   node play.mjs --at all        the key screens by ?at= at 1366 by 768 (or --at guess,result for some of them)
//   node play.mjs --test          one test picture (?at=result) at 1280 by 720
//   --size 1366x768 changes the size of the sample path; --speed 2 plays faster.
// Each run writes its pictures to a new folder under pictures/ and makes a contact sheet there (sheet.jpg). Port 8909; if another level's script
// already serves the same folder on that port, this one uses it.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const PORT = (process.argv.includes('--port') ? +process.argv[process.argv.indexOf('--port') + 1] : 8909) /* --port gives the port */, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
let own = true;
await new Promise((res) => { srv.once('listening', res); srv.once('error', (e) => { if (e.code === 'EADDRINUSE') { own = false; console.log('port 8909 is already served; using that server'); res(); } else throw e; }); srv.listen(PORT); });
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const AT = opt('--at', ''), TEST = args.includes('--test'), CORKS = args.includes('--corks'), SPEED = +opt('--speed', '1');
const [W, H] = (opt('--size', AT ? '1366x768' : '1280x720')).split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `run-${stamp}-${TEST ? 'test' : AT ? 'at' : CORKS ? 'corks' : 'sample'}`); fs.mkdirSync(out, { recursive: true });
const KEYS = ['told-1', 'told-2', 'start', 'guess', 'trace', 'trace-joined', 'parts-1', 'parts-2', 'parts-3', 'fit', 'run', 'result', 'result-bell', 'result-corks', 'closer', 'again', 'end'];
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
// the part's plate on the hall table (or on a tube top) for a kind of part
const partSel = async (p, kind, from) => { if (from) return `[data-cc="fitted-${from}"]`; if (kind === 'cork') return '[data-cc="corks"]';
  const i = await p.evaluate(() => [0, 1, 2].reverse().find((k) => { const e = document.querySelector(`[data-cc="funnel-${k}"]`); return e && !e.classList.contains('cc-gone'); })); return `[data-cc="funnel-${i}"]`; };
// a part dragged onto the top of a tube, with the mouse held down all the way
async function drag(p, kind, to, o = {}) { const [x0, y0] = await mid(p, await partSel(p, kind, o.from)); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 12, y0 - 12, { steps: 3 });
  const [x1, y1] = await mid(p, `[data-cc="top-${to}"]`); for (let k = 1; k <= 14; k++) { await p.mouse.move(x0 + (x1 - x0) * k / 14, y0 + (y1 - y0) * k / 14); await p.waitForTimeout(25); }
  if (o.shot) await shot(p, o.shot); await p.mouse.up(); await p.waitForTimeout(450); }
// a part clicked and then the top of a tube clicked
async function clickFit(p, kind, to, o = {}) { await press(p, await partSel(p, kind, o.from)); await press(p, `[data-cc="top-${to}"]`, { after: 450 }); }
// a part dragged and dropped on the empty wall: it goes back to the table with Florence's sentence
async function dropAway(p, kind) { const [x0, y0] = await mid(p, await partSel(p, kind)); await p.mouse.move(x0, y0); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(x0 + 40 * k, y0 - 22 * k); await p.waitForTimeout(25); } await p.mouse.up(); await p.waitForTimeout(450); }
const fits = (p) => p.evaluate(() => window.surprise.fittings);
const waitResult = (p) => until(p, () => window.surprise.step === 'result' && !!document.querySelector('[data-cc="go-on"]'), null, 120000);
// the counts on the pan's label, in Florence's sentence and the marbles on the rail must agree
function agree(name, r) { if (!r) { errors++; console.log(name, 'has no result'); return; } const n = r.clues.length;
  const ok = r.pan === `${n} ${n === 1 ? 'clue' : 'clues'} in the pan` && r.said.startsWith(`${n} ${n === 1 ? 'clue' : 'clues'} reached Nook. ${r.jobs} of 5 jobs`) && r.jobsSign.startsWith(`${r.jobs} of 5`) && r.rail === n - (r.clues.filter((c) => c.startsWith('joined')).length * 2);
  console.log(name, JSON.stringify(r), '\n  counts agree:', ok); if (!ok) errors++; }

async function samplePath() {
  const ctx = await b.newContext();
  let p = await open(ctx, ''); await sec(p, 1.2); await shot(p, 'title'); await sec(p, 3.5);
  await until(p, () => !!document.querySelector('[data-instruct="next"]')); await sec(p, 1.6); await shot(p, 'told-1');
  await next(p); await sec(p, 0.6); await shot(p, 'told-2');
  await next(p, 'last'); await sec(p, 3.2); await shot(p, 'run-early'); await sec(p, 3.2); await shot(p, 'run-middle');
  await until(p, () => window.surprise.step === 'guess'); await sec(p, 1.2); await shot(p, 'guess');
  await press(p, '[data-cc="bell"]'); await until(p, () => window.surprise.step === 'back' && !!document.querySelector('[data-cc^="rail-"]')); await sec(p, 1); await shot(p, 'rail');
  await press(p, '[data-cc="rail-joined-eat"]'); await sec(p, 1.2); await shot(p, 'split-plates');
  await press(p, '[data-cc="rail-joined-birthday"]'); await sec(p, 1.2); await shot(p, 'split-song');
  await press(p, '[data-cc="rail-lights"]'); await sec(p, 1.4); await shot(p, 'card-lamp');
  await until(p, () => window.surprise.step === 'parts', null, 20000); await sec(p, 0.8); await shot(p, 'parts-1');
  await next(p); await sec(p, 0.6); await shot(p, 'parts-2'); await next(p); await sec(p, 0.6); await shot(p, 'parts-3');
  await press(p, '[data-instruct="showme"]'); await sec(p, 1.9); await shot(p, 'show-me'); await sec(p, 3);
  await next(p, 'last'); await sec(p, 0.8); await shot(p, 'fit');
  // funnels on Peep (by dragging), the shopping list (click, then click) and the light switches (dragging); and one dropped on the wall
  await dropAway(p, 'funnel'); await sec(p, 0.4); await shot(p, 'dropped-away');
  await drag(p, 'funnel', 'peep', { shot: 'drag-peep' }); await clickFit(p, 'funnel', 'list'); await drag(p, 'funnel', 'lights'); await sec(p, 0.8); await shot(p, 'fitted-1');
  console.log('fittings', JSON.stringify(await fits(p)));
  await pressText(p, 'Run the afternoon'); await sec(p, 3); await shot(p, 'run-1');
  await waitResult(p); await sec(p, 2.6); await shot(p, 'result-1');
  const r1 = await p.evaluate(() => window.surprise.result); agree('first try', r1);
  await press(p, '[data-cc="rail-joined-birthday"]'); await sec(p, 1); await shot(p, 'closer-birthday');
  await pressText(p, 'Change the parts'); await sec(p, 0.8); await shot(p, 'again');
  await drag(p, 'funnel', 'calendar', { from: 'list' }); await sec(p, 0.5); await shot(p, 'moved-list');
  await pressText(p, 'Start again'); await sec(p, 0.6); await shot(p, 'started-again');
  await drag(p, 'funnel', 'calendar', { from: 'list' }); await clickFit(p, 'funnel', 'speaker', { from: 'lights' }); await sec(p, 0.6);
  console.log('fittings', JSON.stringify(await fits(p))); await shot(p, 'fitted-2');
  await pressText(p, 'Run the afternoon'); await sec(p, 2); await shot(p, 'run-2');
  await waitResult(p); await sec(p, 2.6); await shot(p, 'result-2');
  const r2 = await p.evaluate(() => window.surprise.result); agree('second try', r2);
  // a single marble's plate is named after its device (the plates marble comes from the shopping list, `list`); only joined marbles use the card's name
  await press(p, '[data-cc="rail-list"]'); await sec(p, 0.8); await shot(p, 'closer-plates');
  await press(p, '#tray [data-cc="try-0"]'); await sec(p, 1.2); await shot(p, 'first-again'); await press(p, '#tray [data-cc="try-1"]'); await sec(p, 1.2);
  await pressText(p, 'Go on'); await until(p, () => !!document.querySelector('#tray [data-cc="last"]'), null, 60000); await sec(p, 3.5); await shot(p, 'end'); await sec(p, 3); await shot(p, 'end-later');
  const info = await p.evaluate(() => ({ counts: window.surprise.counts, record: window.surprise.record(), got: window.discovery && window.discovery.got && window.discovery.got() }));
  console.log('counts', JSON.stringify(info.counts)); console.log('record', JSON.stringify(info.record)); console.log('discoveries', JSON.stringify(info.got));
  const c = info.counts; const cok = c.moveOn === 2 && c.pages === 4 && c.decisions >= 7 && c.longestWait <= 9.5 && c.firstAction != null && c.firstAction <= 4 + 4.7;
  console.log('counts as the brief expects (first action counted after the 4.7 second title and loading):', cok); if (!cok) errors++;
  await p.close();
  // a second run on the same device: "Skip the instructions" shows on both runs of pages and works
  p = await open(ctx, ''); try { await until(p, () => !!document.querySelector('[data-instruct="skip"]'), null, 30000); } catch (e) { /* counted below */ }
  let skip = await p.locator('[data-instruct="skip"]').count(); console.log('second run, skip shows on the first pages:', skip > 0); if (!skip) errors++;
  if (skip) { await shot(p, 'second-skip-1'); await press(p, '[data-instruct="skip"]'); await sec(p, 0.8); const st = await p.evaluate(() => window.surprise.step); console.log('after the skip the step is', st); if (st !== 'ready') errors++;
    await pressText(p, 'Run the afternoon'); await until(p, () => window.surprise.step === 'guess'); await press(p, '[data-cc="bell"]'); await until(p, () => !!document.querySelector('[data-cc^="rail-"]'));
    for (const id of ['rail-lights', 'rail-joined-eat', 'rail-peep']) { await press(p, `[data-cc="${id}"]`); await sec(p, 0.6); }
    try { await until(p, () => !!document.querySelector('[data-instruct="skip"]'), null, 20000); } catch (e) { /* counted below */ }
    skip = await p.locator('[data-instruct="skip"]').count(); console.log('second run, skip shows on the second pages:', skip > 0); if (!skip) errors++;
    if (skip) { await shot(p, 'second-skip-2'); await press(p, '[data-instruct="skip"]'); await sec(p, 0.8); const st2 = await p.evaluate(() => window.surprise.step); console.log('after the second skip the step is', st2); if (st2 !== 'fit') errors++; } }
  await p.close(); await ctx.close();
}
async function corks() { const ctx = await b.newContext(); const p = await open(ctx, '&at=fit&record=none'); await sec(p, 2);
  await pressText(p, 'Start again'); await sec(p, 0.6); await shot(p, 'cleared');   // takes the sample funnels of ?at=fit back off
  for (const d of ['peep', 'calendar', 'list', 'speaker', 'lights']) await drag(p, 'cork', d); await sec(p, 0.6); await shot(p, 'corked');
  console.log('fittings', JSON.stringify(await fits(p)));
  await pressText(p, 'Run the afternoon'); await sec(p, 3.5); await shot(p, 'run-corks'); await waitResult(p); await sec(p, 2.6); await shot(p, 'result-corks');
  agree('all corked', await p.evaluate(() => window.surprise.result));
  await press(p, '[data-cc="portplate-peep"]'); await sec(p, 1); await shot(p, 'closer-door'); await press(p, '[data-cc="portplate-list"]'); await sec(p, 1); await shot(p, 'closer-list');
  await p.close(); await ctx.close(); }
async function atScreens(list) { for (const name of list) { const ctx = await b.newContext(); for (let i = 0; i < 3; i++) { try { const p = await open(ctx, `&at=${name}&record=none`); await sec(p, name === 'run' ? 6 : name === 'end' ? 6 : /^result|closer/.test(name) ? 4 : 3); await shot(p, name); await p.close(); break; } catch (e) { console.log(name, 'try', i + 1, 'failed:', e.message.split('\n')[0]); } } await ctx.close(); } }
try {
  if (args.includes('--eval')) { const ctx = await b.newContext(); const p = await open(ctx, `&at=${opt('--eval', 'result')}&record=none`); await sec(p, 3); console.log(JSON.stringify(await p.evaluate(opt('--js', '1')))); await shot(p, 'eval'); }
  else if (TEST) await atScreens(['result']);
  else if (CORKS) await corks();
  else if (AT) await atScreens(AT === 'all' ? KEYS : AT.split(','));
  else await samplePath();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); }
// the contact sheet: every picture of this run, small, in order
if (shots.length) { const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 520 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,520px);gap:10px;padding:10px}figure{margin:0}img{width:520px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); if (own) srv.close();
console.log(errors ? `${errors} problems` : 'no page errors'); process.exit(errors ? 1 : 0);
