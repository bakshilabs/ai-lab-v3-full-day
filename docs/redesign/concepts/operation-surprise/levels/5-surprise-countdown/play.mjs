// Plays Surprise Countdown in a real browser with the mouse, and takes pictures (BRIEF.md, "The sample path for play.mjs").
//   node play.mjs                 the sample path at 1280 by 720 (two runs of the half hour), then a second visit that checks "Skip the instructions"
//   node play.mjs --idle          starts and touches nothing: the quiet surprise, 4 cards, Nook holds 8
//   node play.mjs --off           pulls Nook's main switch and starts: no cards, Dad home at 17:52
//   node play.mjs --twelve        starts from 13 clues and presses "Next" through the two held sentences
//   node play.mjs --at all        the key screens by ?at= at 1366 by 768 (or --at ready,result for some of them)
//   node play.mjs --test          one test picture (?at=ready) at 1280 by 720
//   --size 1366x768 changes the size of a path; --speed 2 plays faster.
// Round 3 (17 Dec 2026): every ending is checked to be inside the Sun Room, and at the surprise every face must be at least 90 pixels wide.
// Round 4 (21 Dec 2026): every page is given the size itself (--size now works on every path, and --at is 1366 by 768 as said above), and the
// --at pictures of the endings, the result, "again" and the end wait for the level's own step, not for a number of seconds.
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
const AT = opt('--at', ''), TEST = args.includes('--test'), IDLE = args.includes('--idle'), OFF = args.includes('--off'), TWELVE = args.includes('--twelve'), SPEED = +opt('--speed', '1');
const [W, H] = (opt('--size', AT ? '1366x768' : '1280x720')).split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const kind = TEST ? 'test' : AT ? 'at' : IDLE ? 'idle' : OFF ? 'off' : TWELVE ? 'twelve' : 'sample';
const out = path.join(here, 'pictures', `run-${stamp}-${kind}`); fs.mkdirSync(out, { recursive: true });
const KEYS = ['twelve-1', 'twelve-2', 'told-1', 'told-2', 'told-3', 'told-4', 'ready', 'ready-set', 'nothing-set', 'music', 'music-ask', 'door', 'guest', 'early', 'early-ask', 'lights-ask', 'teddy',
  'paused', 'main-off', 'question', 'question-tells', 'hide', 'hide-done', 'ending-surprise', 'ending-knew', 'ending-quiet', 'result', 'closer', 'again', 'end'];
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html?speed=${SPEED}${q}`;
// a record on the device in which the welcome dial says anything Nook knows, so that Nook asks about Dad (the rest is the ready-made record)
const DIAL_ANYTHING = JSON.stringify({ spill: { dial: 'anything', kept: { clues: ['dad-coats'] } } });
async function open(ctx, q) { const p = await ctx.newPage(); if (process.platform !== 'darwin') p.setDefaultTimeout(600000); await p.setViewportSize({ width: W, height: H });   /* round 4: a page of a context takes no size of its own, so the size is set here */ p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type().toUpperCase(), m.text().slice(0, 2400)); });
  await p.goto(url(q)); await p.waitForFunction(() => window.ready, null, { timeout: 180000 * (process.platform === "darwin" ? 1 : 6) }); return p; }
async function shot(p, name) { const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file); console.log('picture', path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); }
const sec = (p, s) => p.waitForTimeout(s * 1000 / SPEED);
const until = (p, fn, arg, t = 120000) => p.waitForFunction(fn, arg, { timeout: t * (process.platform === "darwin" ? 1 : 6), polling: 100 });
const mid = async (p, sel, o = {}) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: (o.timeout || 60000) * (process.platform === "darwin" ? 1 : 6) }); const box = await l.boundingBox(); return [box.x + box.width / 2, box.y + box.height / 2]; };
async function press(p, sel, o = {}) { const [x, y] = await mid(p, sel, o); await p.mouse.click(x, y); await p.waitForTimeout(o.after ?? 350); }
const sc = (name) => `[data-sc="${name}"]`;
const next = (p, k = 'next') => press(p, `[data-instruct="${k}"]`, { after: 600 });
const state = (p) => p.evaluate(() => window.surprise.state);
const step = (p) => p.evaluate(() => window.surprise.step);
const atSec = (p, s) => until(p, (v) => window.surprise.step === 'run' && window.surprise.state.sec >= v, s, 600000);   // 10 minutes: on a machine without a graphics card the idle half hour, whose asks each stay open, reaches 17:46 slowly
const asking = (p, k) => until(p, (v) => window.surprise.state.asks.includes(v), k, 180000);
const waitEnded = (p) => until(p, () => window.surprise.step === 'ended' && !!document.querySelector('#tray [data-sc="next"]'), null, 240000);
const waitResult = (p) => until(p, () => window.surprise.step === 'result' && !!document.querySelector('#tray [data-sc="go-on"]') && !!document.querySelector('.sc-mark'), null, 120000);
const nextIs = (p) => p.evaluate(() => [...document.querySelectorAll('.next')].map((x) => x.dataset.sc || x.dataset.instruct || x.className).join(','));
// the count in Florence's sentence, the count beside the hat and the ending must agree
async function agree(p, name, want = {}) { const a = await p.evaluate(() => window.surprise.agree()), r = await p.evaluate(() => window.surprise.result);
  if (!a || !r) { errors++; console.log(name, 'has no result'); return null; }
  let ok = a.ok; for (const [k, v] of Object.entries(want)) if (JSON.stringify(r[k]) !== JSON.stringify(v)) { ok = false; console.log(`  ${name}: ${k} is ${JSON.stringify(r[k])}, expected ${JSON.stringify(v)}`); }
  console.log(name, JSON.stringify({ ending: r.ending, total: r.total, clues: r.clues, boxes: r.boxes, home: r.home, hat: a.hat, said: r.said, florence: r.florence }), '\n  agree:', ok); if (!ok) errors++; return r; }
// round 3: every ending is seen inside the Sun Room; at a surprise (the sample path's second run) every face shown (Dad's back and Mum aside) is at least 90 pixels wide
async function sunCheck(p, name, surprise = false) { const r = await p.evaluate(() => ({ sun: document.body.classList.contains('sc-sun'), faces: window.surprise.sun.faces() }));
  const small = surprise ? Object.entries(r.faces).filter(([id, f]) => id !== 'dad' && id !== 'mum' && f.w < 90).map(([id, f]) => `${id} ${f.w}`) : [];
  console.log(name, 'ending in the Sun Room:', r.sun, JSON.stringify(Object.fromEntries(Object.entries(r.faces).map(([id, f]) => [id, f.w]))));
  if (!r.sun) { errors++; console.log(`  ${name}: the ending is not in the Sun Room`); } if (small.length) { errors++; console.log(`  ${name}: faces under 90 pixels: ${small.join(', ')}`); } }
// a band dragged onto Mr Okoro with the mouse held down all the way, or clicked and then Mr Okoro clicked
async function dragBand(p, v) { const [x0, y0] = await mid(p, sc(`band-${v}`)); await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x0 + 10, y0 - 12, { steps: 3 });
  const [x1, y1] = await mid(p, sc('okoro')); for (let k = 1; k <= 14; k++) { await p.mouse.move(x0 + (x1 - x0) * k / 14, y0 + (y1 + 30 - y0) * k / 14); await p.waitForTimeout(25); } await p.mouse.up(); await p.waitForTimeout(450); }
async function clickBand(p, v) { await press(p, sc(`band-${v}`)); await press(p, sc('okoro'), { after: 450 }); }
async function setChip(p, id, v) { await press(p, sc(`ring-${id}`)); await press(p, sc(`chip-${id}-${v}`)); }

async function samplePath() {
  const ctx = await b.newContext(); await ctx.addInitScript((rec) => { try { if (!localStorage.getItem('opsurprise.v1')) localStorage.setItem('opsurprise.v1', rec); } catch (e) { /* the record is a nicety */ } }, DIAL_ANYTHING);
  let p = await open(ctx, ''); await sec(p, 1.2); await shot(p, 'title'); await sec(p, 2.4); await shot(p, 'juno');
  await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 60000); await sec(p, 0.6); await shot(p, 'told-1');
  await next(p); await sec(p, 0.6); await shot(p, 'told-2');
  await press(p, '[data-instruct="showme"]'); await sec(p, 2.6); await shot(p, 'show-me'); await until(p, () => !!document.querySelector('[data-instruct="next"]'), null, 20000); await sec(p, 0.4);
  await next(p); await sec(p, 0.4); await shot(p, 'told-3'); await next(p); await sec(p, 0.4); await shot(p, 'told-4'); await next(p, 'last'); await sec(p, 0.6);
  console.log('after the pages the step is', await step(p), 'and the next press is', await nextIs(p));
  await press(p, '.os-vision button'); await sec(p, 0.6);
  await press(p, sc('ring-music')); await sec(p, 0.5); await shot(p, 'music-chips'); await press(p, sc('ring-peep')); await sec(p, 0.5); await press(p, sc('ring-meter')); await sec(p, 1.2); await shot(p, 'meter-card');
  await press(p, sc('ring-meter'));   // its chips close again with nothing chosen
  await setChip(p, 'music', 'speakers'); await setChip(p, 'peep', 'chime'); await sec(p, 0.4); await shot(p, 'two-set');
  console.log('the next press is', await nextIs(p));
  await press(p, sc('start-again')); await sec(p, 0.4); await setChip(p, 'music', 'speakers'); await setChip(p, 'peep', 'chime'); await sec(p, 0.3);
  // the half hour
  await press(p, sc('start')); await sec(p, 1.0); await shot(p, 'run-starts');
  await atSec(p, 15); await press(p, sc('pause')); await sec(p, 0.4); const before = await state(p); await press(p, sc('ring-peep')); await press(p, sc('lever')); await sec(p, 0.4);
  const after = await state(p); const same = JSON.stringify(before.set) === JSON.stringify(after.set) && before.off === after.off && before.sec === after.sec; console.log('paused: nothing changed', same); if (!same) errors++;
  await shot(p, 'paused'); await press(p, sc('pause'));
  await atSec(p, 26); await shot(p, 'balloons');
  await asking(p, 'guest'); await sec(p, 0.6); await shot(p, 'guest-bands'); await press(p, sc('pause')); await sec(p, 0.6); await shot(p, 'guest-paused'); await press(p, sc('pause')); await sec(p, 0.3);
  await dragBand(p, 'sun'); await sec(p, 0.5);
  await asking(p, 'early'); await sec(p, 0.8); await shot(p, 'early-ask'); await press(p, sc('chip-dad-somebody')); await sec(p, 0.3);
  await asking(p, 'lights'); await sec(p, 0.6); await shot(p, 'lights-ask'); await until(p, () => !window.surprise.state.asks.includes('lights'), null, 60000);
  await asking(p, 'teddy'); await sec(p, 0.3); await shot(p, 'teddy'); await press(p, sc('teddy')); await sec(p, 0.4);
  await atSec(p, 61.5); await shot(p, 'question');
  await until(p, () => !!document.querySelector('[data-sc="hide"]'), null, 60000); await sec(p, 0.4); await shot(p, 'hide-button'); await press(p, sc('hide')); await sec(p, 0.6); await shot(p, 'hidden');
  await until(p, () => window.surprise.step === 'ending', null, 60000); await sec(p, 4.5); await shot(p, 'ending'); await waitEnded(p); await shot(p, 'ending-lines'); await sunCheck(p, 'first run');
  await press(p, `#tray ${sc('next')}`); await waitResult(p); await sec(p, 0.6); await shot(p, 'result-1'); await agree(p, 'first run');
  await press(p, sc('pic-0')); await sec(p, 0.5); await shot(p, 'closer-music'); await press(p, sc('pic-1')); await sec(p, 1.0); await shot(p, 'closer-door');
  // change the house and run it again
  await press(p, sc('change')); await sec(p, 0.6); await shot(p, 'again');
  await setChip(p, 'music', 'player'); await press(p, sc('ring-blinds')); await sec(p, 0.4); await setChip(p, 'meter', 'house'); await sec(p, 0.3); await shot(p, 'again-set');
  await press(p, sc('start')); const t0 = Date.now();
  await asking(p, 'guest'); await sec(p, 0.4); await clickBand(p, 'sun');
  await asking(p, 'early'); await sec(p, 0.4); await press(p, sc('chip-dad-somebody'));
  await asking(p, 'teddy'); await press(p, sc('teddy'));
  await until(p, () => !!document.querySelector('[data-sc="hide"]'), null, 60000); await press(p, sc('hide'));
  await until(p, () => window.surprise.step === 'ending', null, 60000); console.log('the second run took', Math.round((Date.now() - t0) / 100) / 10, 'seconds to the key');
  await waitEnded(p); await shot(p, 'ending-2'); await sunCheck(p, 'second run', true); await press(p, `#tray ${sc('next')}`); await waitResult(p); await sec(p, 0.6); await shot(p, 'result-2');
  await agree(p, 'second run', { ending: 'surprise', clues: [] });
  console.log('the next press is', await nextIs(p));
  await press(p, sc('go-on')); await sec(p, 1.0); await shot(p, 'end');
  console.log('record', JSON.stringify(await p.evaluate(() => window.surprise.record())));
  console.log('counts', JSON.stringify(await p.evaluate(() => window.surprise.counts)));
  console.log('discoveries', JSON.stringify(await p.evaluate(() => (window.discovery && window.discovery.got ? window.discovery.got() : null))));
  console.log('heights', JSON.stringify(await p.evaluate(() => window.surprise.heights())));
  await p.close();
  // a second visit on the same device: "Skip the instructions" shows and works
  p = await open(ctx, ''); try { await until(p, () => !!document.querySelector('[data-instruct="skip"]'), null, 40000); } catch (e) { /* counted below */ }
  const skip = await p.locator('[data-instruct="skip"]').count(); console.log('second visit, skip shows:', skip > 0); if (!skip) errors++;
  if (skip) { await shot(p, 'second-skip'); await press(p, '[data-instruct="skip"]'); await sec(p, 0.8); const st = await step(p); console.log('after the skip the step is', st); if (st !== 'ready') errors++; await shot(p, 'after-skip'); }
  await p.close(); await ctx.close();
}
async function idle() {
  const ctx = await b.newContext(); const p = await open(ctx, '&at=ready&record=ready'); await sec(p, 1.5); await shot(p, 'ready');
  await press(p, sc('start')); await sec(p, 0.4); await shot(p, 'nothing-set'); await press(p, sc('start')); await sec(p, 1);
  await atSec(p, 40); await shot(p, 'idle-running');
  await waitEnded(p); await shot(p, 'idle-ending'); await sunCheck(p, 'idle'); await press(p, `#tray ${sc('next')}`); await waitResult(p); await sec(p, 0.6); await shot(p, 'idle-result');
  await agree(p, 'idle', { ending: 'quiet', total: 8, home: '17:54' }); await p.close(); await ctx.close();
}
async function off() {
  const ctx = await b.newContext(); const p = await open(ctx, '&at=ready&record=ready'); await sec(p, 1.5);
  await press(p, sc('lever')); await sec(p, 1.2); await shot(p, 'lever-off'); await press(p, sc('start')); await sec(p, 0.3); await press(p, sc('start')); await sec(p, 1);
  await atSec(p, 30); await shot(p, 'off-running');
  // round 3: nobody hid, so the Sun Room opens bright on everybody standing about (the caught picture) before the shout; here the picture is
  // drawn so slowly that it usually catches the shout that follows 1.4 seconds later, so it is named for the Sun Room, not for the caught pose
  await until(p, () => document.body.classList.contains('sc-sun'), null, 240000); await shot(p, 'off-sun'); await waitEnded(p); await shot(p, 'off-ending'); await sunCheck(p, 'main switch off'); await press(p, `#tray ${sc('next')}`); await waitResult(p); await sec(p, 0.6); await shot(p, 'off-result');
  await agree(p, 'main switch off', { clues: [], home: '17:52', total: 4 }); await p.close(); await ctx.close();
}
async function twelve() {
  const ctx = await b.newContext(); const p = await open(ctx, '&start=13&record=ready'); await sec(p, 3.5); await shot(p, 'twelve-1');
  await press(p, '[data-instruct="hold"], [data-instruct="next"]'); await sec(p, 0.6); await shot(p, 'twelve-2'); await press(p, '[data-instruct="hold"], [data-instruct="next"]'); await sec(p, 0.8); await shot(p, 'told-1');
  console.log('counts', JSON.stringify(await p.evaluate(() => window.surprise.counts))); await p.close(); await ctx.close();
}
async function atScreens(list) { for (const name of list) { const ctx = await b.newContext(); for (let i = 0; i < 3; i++) { try { const p = await open(ctx, `&at=${name}&record=ready`);
  // round 4: the late screens wait for the level's own step and not for a number of seconds, because a slow machine reaches them late
  const stepIs = (st, extra = '') => until(p, `window.surprise.step === '${st}'${extra}`, null, 600000);
  if (/^ending/.test(name)) { await stepIs('ended', " && !!document.querySelector('#tray [data-sc=\"next\"]')"); await sec(p, 1.5); }
  else if (/^result$|^closer$/.test(name)) { await stepIs('result', " && !!document.querySelector('.sc-mark')"); await sec(p, 2.5); }
  else if (name === 'again') { await stepIs('ready', ' && !!window.surprise.result'); await sec(p, 2.5); }
  else if (name === 'end') { await stepIs('end'); await sec(p, 2.5); }
  else await sec(p, /question|hide|teddy|lights|early|guest|door|music/.test(name) ? 6 : 3);
  await shot(p, name); await p.close(); break; } catch (e) { console.log(name, 'try', i + 1, 'failed:', e.message.split('\n')[0]); } } await ctx.close(); } }
try {
  if (TEST) await atScreens(['ready']);
  else if (IDLE) await idle();
  else if (OFF) await off();
  else if (TWELVE) await twelve();
  else if (AT) await atScreens(AT === 'all' ? KEYS : AT.split(','));
  else await samplePath();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); if (shots.length) console.log('last picture', path.basename(shots[shots.length - 1])); }
if (shots.length) { const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 520 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,520px);gap:10px;padding:10px}figure{margin:0}img{width:520px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); if (own) srv.close();
console.log(errors ? `${errors} problems` : 'no page errors'); process.exit(errors ? 1 : 0);
