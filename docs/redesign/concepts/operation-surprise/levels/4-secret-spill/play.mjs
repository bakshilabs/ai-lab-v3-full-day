// Plays Secret Spill! in a real browser with the mouse, and takes pictures (BRIEF.md, "The sample path for play.mjs").
//   node play.mjs                 the sample path at 1280 by 720, then a second run that checks "Skip the instructions" on both runs of pages
//   node play.mjs --clicks        hangs every tag by click-then-click, drops one on the wall, and tries the other two dial positions
//   node play.mjs --at all        the key screens by ?at= at 1366 by 768 (or --at dial,result for some of them)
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
const AT = opt('--at', ''), TEST = args.includes('--test'), CLICKS = args.includes('--clicks'), SPEED = +opt('--speed', '1');
const [W, H] = (opt('--size', AT ? '1366x768' : '1280x720')).split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `run-${stamp}-${TEST ? 'test' : AT ? 'at' : CLICKS ? 'clicks' : 'sample'}`); fs.mkdirSync(out, { recursive: true });
const KEYS = ['ravi', 'told-1', 'told-2', 'fork1', 'tag-1', 'tag-2', 'tag-3', 'check-ravi-job', 'check-ravi-ask', 'check-ravi-off', 'teddy', 'fork2', 'check-teddy-job', 'check-teddy-ask', 'check-teddy-off',
  'phone-told', 'box', 'box-told', 'dial', 'call-anything', 'call-hello', 'call-nothing', 'result', 'again', 'end'];
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html?speed=${SPEED}${q}`;
async function open(ctx, q) { const p = await ctx.newPage(); if (process.platform !== 'darwin') p.setDefaultTimeout(600000); await p.setViewportSize({ width: W, height: H }); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type().toUpperCase(), m.text().slice(0, 2400)); });
  await p.goto(url(q)); await p.waitForFunction(() => window.ready, null, { timeout: 180000 * (process.platform === "darwin" ? 1 : 6) }); return p; }
async function shot(p, name) { const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file); console.log('picture', path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); }
const sec = (p, s) => p.waitForTimeout(s * 1000 / SPEED);
const until = (p, fn, arg, t = 120000) => p.waitForFunction(fn, arg, { timeout: t * (process.platform === "darwin" ? 1 : 6), polling: 100 });
const mid = async (p, sel, o = {}) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: (o.timeout || 60000) * (process.platform === "darwin" ? 1 : 6) }); const box = await l.boundingBox(); return [box.x + box.width / 2, box.y + box.height / 2]; };
async function press(p, sel, o = {}) { const [x, y] = await mid(p, sel, o); await p.mouse.click(x, y); await p.waitForTimeout(o.after ?? 350); }
const ss = (name) => `[data-ss="${name}"]`;
const next = (p, kind = 'next') => press(p, `[data-instruct="${kind}"]`, { after: 600 });
const step = (p) => p.evaluate(() => window.surprise.step);
const still = (p) => until(p, () => !window.ss || !window.ss.camState.moving, null, 30000);
// a tag dragged onto the ringed device, with the mouse held down all the way
async function drag(p, kind, dev, o = {}) { const [x0, y0] = await mid(p, ss(`tag-${kind}`)); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 10, y0 - 12, { steps: 3 });
  const [x1, y1] = await mid(p, ss(`ring-${dev}`)); for (let k = 1; k <= 16; k++) { await p.mouse.move(x0 + (x1 - x0) * k / 16, y0 + (y1 - y0) * k / 16); await p.waitForTimeout(25); }
  if (o.shot) await shot(p, o.shot); await p.mouse.up(); await p.waitForTimeout(450); }
async function clickHang(p, kind, dev) { await press(p, ss(`tag-${kind}`)); await press(p, ss(`ring-${dev}`), { after: 450 }); }
async function dropAway(p, kind) { const [x0, y0] = await mid(p, ss(`tag-${kind}`)); await p.mouse.move(x0, y0); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(x0 + 30 * k, y0 - 30 * k); await p.waitForTimeout(25); } await p.mouse.up(); await p.waitForTimeout(450); }
// a check plays the greeting and ends with "Next" (and "Choose another tag" after "Switch it off")
const waitChecked = (p) => until(p, () => window.surprise.step === 'checked' && !!document.querySelector('#tray [data-ss="next"]'), null, 90000);
const waitResult = (p) => until(p, () => window.surprise.step === 'result' && !!document.querySelector('#tray [data-ss="go-on"]') && !!document.querySelector('.ss-mark'), null, 120000);
// Florence's counts, the notes over the people and the marks must agree
function agree(name, r) { if (!r) { errors++; console.log(name, 'has no result'); return; } const n = r.clues.length;
  const ok = r.said === `Nook greeted ${r.greeted} people. ${r.unwanted} of them heard something they did not want said. ${r.jobs} of 2 devices still do their own job. Nook collected ${n} ${n === 1 ? 'clue' : 'clues'}.`
    && r.notes === 3 && r.unwantedNotes === r.unwanted && r.jobsShown === r.jobs;
  console.log(name, JSON.stringify(r), '\n  counts agree:', ok); if (!ok) errors++; }

async function samplePath() {
  const ctx = await b.newContext();
  let p = await open(ctx, ''); await sec(p, 1.4); await shot(p, 'title'); await sec(p, 2.6); await shot(p, 'ravi-walks'); await sec(p, 2.2); await shot(p, 'ravi-greeted');
  await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 60000); await sec(p, 0.8); await shot(p, 'told-1');
  await next(p); await sec(p, 0.6); await shot(p, 'told-2');
  await press(p, '[data-instruct="showme"]'); await sec(p, 2.6); await shot(p, 'show-me'); await sec(p, 2.4);
  await press(p, ss('knot')); await sec(p, 0.9); await shot(p, 'glide'); await still(p); await sec(p, 0.6); await shot(p, 'living');
  await next(p, 'last'); await sec(p, 0.8); await shot(p, 'fork1');
  await press(p, ss('ring-sofaLamp')); await sec(p, 0.6); await shot(p, 'card-lamp');
  await press(p, ss('ring-smokeEar')); await sec(p, 1.2); await shot(p, 'card-ear');
  // the brief chooses the lamp first: its card is opened again for its button, and Florence answers
  await press(p, ss('ring-sofaLamp')); await sec(p, 0.4); await press(p, ss('from-sofaLamp')); await sec(p, 0.7); await shot(p, 'chose-lamp');
  await press(p, ss('ring-smokeEar')); await sec(p, 0.4); await press(p, ss('from-smokeEar')); await sec(p, 0.4);
  await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 20000); await sec(p, 0.6); await shot(p, 'tag-1');
  await next(p); await sec(p, 0.5); await shot(p, 'tag-2'); await next(p); await sec(p, 0.5); await shot(p, 'tag-3');
  await drag(p, 'off', 'smokeEar', { shot: 'drag-off' }); await sec(p, 0.6); await shot(p, 'hung-off');
  await next(p, 'last'); await sec(p, 3); await shot(p, 'check-off-walk');
  await waitChecked(p); await sec(p, 0.6); await shot(p, 'checked-off');
  await press(p, `#tray ${ss('choose')}`); await still(p); await sec(p, 0.6); await shot(p, 'choose-again');
  await drag(p, 'job', 'smokeEar'); await waitChecked(p); await sec(p, 0.6); await shot(p, 'checked-job');
  await press(p, `#tray ${ss('next')}`); await sec(p, 2.6); await shot(p, 'teddy-slides'); await sec(p, 3); await shot(p, 'teddy-greeted');
  await until(p, () => window.surprise.step === 'chase', null, 60000); await sec(p, 0.6); await shot(p, 'teddy-thread');
  for (let k = 0; k < 2; k++) { await press(p, ss('knot')); await still(p); await sec(p, 0.6); await shot(p, `teddy-knot-${k + 1}`); }
  await until(p, () => window.surprise.step === 'fork', null, 20000);
  await press(p, ss('ring-tap')); await sec(p, 0.6); await press(p, ss('from-tap')); await sec(p, 0.8); await shot(p, 'chose-tap');
  await press(p, ss('ring-toothbrush')); await sec(p, 0.6); await shot(p, 'card-stand'); await press(p, ss('from-toothbrush')); await sec(p, 0.8); await shot(p, 'stand-tags');
  await drag(p, 'ask', 'toothbrush'); await waitChecked(p); await sec(p, 0.4); await shot(p, 'checked-ask');
  await press(p, `#tray ${ss('next')}`); await until(p, () => !!document.querySelector('[data-instruct="hold"]'), null, 30000); await sec(p, 0.6); await shot(p, 'phone-told');
  await next(p, 'hold'); await sec(p, 0.8); await shot(p, 'box');
  await press(p, ss('ring-welcomeBox')); await sec(p, 1.4); await shot(p, 'box-open'); await until(p, () => !!document.querySelector('[data-instruct="hold"]'), null, 30000); await sec(p, 0.4); await shot(p, 'box-told');
  await next(p, 'hold'); await sec(p, 0.8); await shot(p, 'dial');
  await press(p, `#tray ${ss('answer')}`, { timeout: 30000 }); await sec(p, 3); await shot(p, 'call-anything');
  await until(p, () => !!document.querySelector('#tray [data-ss="next"]'), null, 60000); await sec(p, 0.6); await shot(p, 'called');
  await press(p, `#tray ${ss('next')}`); await waitResult(p); await sec(p, 0.8); await shot(p, 'result-1');
  agree('first try', await p.evaluate(() => window.surprise.result));
  await press(p, `#tray ${ss('change')}`); await sec(p, 0.6); await shot(p, 'again');
  await press(p, `#tray ${ss('portrait-welcomeBox')}`); await still(p); await sec(p, 0.6); await shot(p, 'dial-again');
  await press(p, ss('stud-hello')); await sec(p, 0.4); await shot(p, 'dial-hello');
  await press(p, `#tray ${ss('answer')}`, { timeout: 30000 }); await sec(p, 1.6); await shot(p, 'call-hello');
  await waitResult(p); await sec(p, 0.8); await shot(p, 'result-2');
  agree('second try', await p.evaluate(() => window.surprise.result));
  await press(p, `#tray ${ss('try-0')}`); await sec(p, 1); await shot(p, 'first-again'); await press(p, `#tray ${ss('try-1')}`); await sec(p, 1);
  await press(p, `#tray ${ss('go-on')}`); await until(p, () => !!document.querySelector('#tray [data-ss="last"]'), null, 60000); await sec(p, 2.5); await shot(p, 'end');
  const info = await p.evaluate(() => ({ counts: window.surprise.counts, record: window.surprise.record(), got: window.discovery && window.discovery.got && window.discovery.got() }));
  console.log('counts', JSON.stringify(info.counts)); console.log('record', JSON.stringify(info.record)); console.log('discoveries', JSON.stringify(info.got));
  const c = info.counts; const cok = c.pages === 7 && c.decisions >= 5 && c.longestWait <= 9 && c.firstAction != null && c.firstAction <= 14;
  console.log('counts as the brief expects (moveOn counted to "Go on"; the last button is not pressed here):', cok, 'moveOn', c.moveOn); if (!cok) errors++;
  await p.close();
  // a second run on the same device: "Skip the instructions" shows on both runs of pages and works
  p = await open(ctx, ''); try { await until(p, () => !!document.querySelector('[data-instruct="skip"]'), null, 40000); } catch (e) { /* counted below */ }
  let skip = await p.locator('[data-instruct="skip"]').count(); console.log('second run, skip shows on the first pages:', skip > 0); if (!skip) errors++;
  if (skip) { await shot(p, 'second-skip-1'); await press(p, '[data-instruct="skip"]'); await sec(p, 0.8); console.log('after the skip the step is', await step(p));
    await press(p, '.os-vision button'); await sec(p, 0.6); await press(p, ss('knot')); await still(p); await until(p, () => window.surprise.step === 'fork', null, 20000);
    await press(p, ss('ring-smokeEar')); await sec(p, 0.4); await press(p, ss('from-smokeEar'));
    try { await until(p, () => !!document.querySelector('[data-instruct="skip"]'), null, 20000); } catch (e) { /* counted below */ }
    skip = await p.locator('[data-instruct="skip"]').count(); console.log('second run, skip shows on the second pages:', skip > 0); if (!skip) errors++;
    if (skip) { await shot(p, 'second-skip-2'); await press(p, '[data-instruct="skip"]'); await sec(p, 0.8); const st2 = await step(p); console.log('after the second skip the step is', st2); if (st2 !== 'tag') errors++; await shot(p, 'after-skip-2'); } }
  await p.close(); await ctx.close();
}
async function clicks() { const ctx = await b.newContext(); let p = await open(ctx, '&at=fork1&record=none'); await sec(p, 2);
  await press(p, ss('ring-sofaLamp')); await sec(p, 0.4); await press(p, ss('from-sofaLamp')); await sec(p, 0.6); await shot(p, 'chose-lamp');
  await press(p, ss('ring-smokeEar')); await sec(p, 0.4); await shot(p, 'card-ear');
  { const [fx, fy] = await mid(p, ss('from-smokeEar')); console.log('the ear\'s choice button is at', Math.round(fx), Math.round(fy), 'and the thing on top there is', await p.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); return t ? `${t.tagName}.${t.className} ${t.dataset ? t.dataset.ss || '' : ''}` : 'nothing'; }, [fx, fy])); }
  await press(p, ss('from-smokeEar')); await sec(p, 0.8); await shot(p, 'chose-ear'); console.log('after choosing the ear the step is', await step(p));
  await until(p, () => !!document.querySelector('[data-instruct]'), null, 20000); await next(p); await next(p); await sec(p, 0.5);
  await dropAway(p, 'ask'); await sec(p, 0.4); await shot(p, 'dropped-away');
  await clickHang(p, 'ask', 'smokeEar'); await sec(p, 0.4); await shot(p, 'click-hung'); await next(p, 'last'); await waitChecked(p); await sec(p, 0.4); await shot(p, 'checked-ask');
  await p.close();
  for (const d of ['anything', 'hello', 'nothing']) { p = await open(ctx, `&at=call-${d}&record=none`); await until(p, () => !!document.querySelector('#tray [data-ss="next"]'), null, 60000); await sec(p, 0.4); await shot(p, `called-${d}`);
    await press(p, `#tray ${ss('next')}`); await waitResult(p); await sec(p, 0.6); await shot(p, `result-${d}`); agree(`dial ${d}`, await p.evaluate(() => window.surprise.result)); await p.close(); }
  await ctx.close(); }
async function atScreens(list) { for (const name of list) { const ctx = await b.newContext(); for (let i = 0; i < 3; i++) { try { const p = await open(ctx, `&at=${name}&record=none`); await sec(p, /^check|^call|ravi|teddy/.test(name) ? 7 : /result|again|end/.test(name) ? 4 : 3); await shot(p, name); await p.close(); break; } catch (e) { console.log(name, 'try', i + 1, 'failed:', e.message.split('\n')[0]); } } await ctx.close(); } }
try {
  if (args.includes('--eval')) { const ctx = await b.newContext(); const p = await open(ctx, `&at=${opt('--eval', 'result')}&record=none`); await sec(p, 3); console.log(JSON.stringify(await p.evaluate(opt('--js', '1')))); await shot(p, 'eval'); }
  else if (TEST) await atScreens(['result']);
  else if (CLICKS) await clicks();
  else if (AT) await atScreens(AT === 'all' ? KEYS : AT.split(','));
  else await samplePath();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); if (shots.length) console.log('last picture', path.basename(shots[shots.length - 1])); }
if (shots.length) { const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 520 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,520px);gap:10px;padding:10px}figure{margin:0}img{width:520px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); if (own) srv.close();
console.log(errors ? `${errors} problems` : 'no page errors'); process.exit(errors ? 1 : 0);
