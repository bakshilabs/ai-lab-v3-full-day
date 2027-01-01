// Plays Go Viral! whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1 --back             the whole play at 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs at-1366 --size 1366x768 --at page-1,surge,loop,why,desk-1,desk-try,desk,paused,plans,hold,result,again,end
//   NODE_PATH=... node <this folder>/play.mjs one-1 --at desk                                                                         one test picture
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself, on port 8907, or on
// 8905 if 8907 is taken, or on any free port, and stops the server at the end. --back also opens the level a second time and uses the skip.
// --quick leaves out the 30-second check of the instruction page.
// --port=N gives another port to try first; --no-glow leaves the glow out, for a machine with no graphics card.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
const ASKED = +((process.argv.find((a) => a.startsWith('--port=')) || '--port=8907').slice(7)); let PORT = ASKED; if (!(await listen(ASKED))) { PORT = 8905; if (!(await listen(8905))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, BACK = args.includes('--back'), QUICK = args.includes('--quick');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } });
// --voice: a pretend voice of this device, so that the speaker buttons show
const voiced = async (c) => { if (!args.includes('--voice')) return; const { pathToFileURL } = await import('url'), { pretend, VOICES } = await import(pathToFileURL(path.join(root, 'concepts/explorer/speak/serve.mjs')).href); await c.addInitScript(pretend, { voices: VOICES, ms: 600 }); };
await voiced(ctx);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(q = '') { const p = await ctx.newPage(); p.setDefaultTimeout(300000);   /* a slow page is not a fault */
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text()) && !/viral\./.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=${process.argv.includes('--no-glow') ? 'off' : 'on'}${q}`); await p.waitForFunction(() => window.fest && document.querySelector('#say p'), null, { timeout: 180000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg, ms = 90000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 180000 }); await sleep(250); const bx = await el.boundingBox(); await p.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2, { steps: 5 }); await sleep(120); await p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2); await sleep(300); }
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(350); console.log('   click', what); }
// drags a slat with the mouse held down all the way, from its place to slot k
async function dragSlat(p, place, k, mid) { const t = await T(p), a = t.slats[place], to = t.slotY[k]; await p.mouse.move(a.x, a.y, { steps: 5 }); await p.mouse.down(); const steps = 16;
  for (let i = 1; i <= steps; i++) { await p.mouse.move(a.x, a.y + (to.y - a.y) * i / steps); await sleep(35); } if (mid) await shot(p, mid); await p.mouse.up(); await sleep(500); console.log('   drag', place, 'to', k + 1, '| desk', (await p.evaluate(() => window.fest.desk().order)).join(' ')); }
const settledDesk = (p) => until(p, () => !window.fest.busy && window.fest.phase === 'desk' && !document.querySelector('[data-instruct="hold"]'));
async function holdAndCount(p, name, mid) { await settledDesk(p); await at(p, (await T(p)).hold, 'Hold this plan and count'); if (mid) { await sleep(2500); await shot(p, mid); }
  await until(p, () => window.fest.result() && !window.fest.busy); await sleep(2400); await shot(p, name);
  const r = await p.evaluate(() => ({ result: window.fest.result(), lines: window.fest.lines(), figures: window.fest.figures(), counters: window.fest.counters(), desk: window.fest.desk() }));
  // Florence's sentence and the three counts must agree, and each counter beside a rope must equal the figures standing there
  const nums = (r.result.say.match(/\d+/g) || []).map(Number), counts = [r.result.outside, r.result.missed, r.result.nobody], shown = r.lines.map((l) => +(l.match(/: (\d+)/) || [0, -1])[1]);
  const agree = nums.every((x) => counts.includes(x)) && shown.every((x, k) => x === counts[k]); if (!agree) { errors++; console.log('   DISAGREE', JSON.stringify(r)); }
  for (const [id, words] of Object.entries(r.counters)) { const m = words.match(/^(\d+) here/); if (m && +m[1] !== (r.figures[id] || 0)) { errors++; console.log('   COUNTER', id, words, 'figures', r.figures[id]); } }
  console.log('   result', counts.join(' / '), '|', r.lines.join(' | '), '|', r.desk.order.join(' '), r.desk.megaphone, r.desk.lunaStage, r.desk.secondShow ? 'second show' : ''); return r; }

try {
  if (ATS) { for (const a of ATS) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&at=${a}`);
      await sleep(/result|again|end/.test(a) ? 16000 : /hold/.test(a) ? 4000 : /trend/.test(a) ? 7000 : /why|loop|desk/.test(a) ? 3500 : 3000); await shot(p, `${a}-${W}x${H}`);
      if (args.includes('--probe')) console.log('protect', JSON.stringify(await p.evaluate(() => window.fest.protect())));
      if (opt('--js')) console.log('js', JSON.stringify(await p.evaluate(opt('--js'))));
      if (opt('--press')) { const t = await T(p), pt = opt('--press').split('.').reduce((o, k) => o && o[k], t); const before = await p.evaluate(() => window.fest.desk()); await at(p, pt, opt('--press')); await sleep(800);
        console.log('press', opt('--press'), JSON.stringify(before), '->', JSON.stringify(await p.evaluate(() => window.fest.desk())), 'step', await p.evaluate(() => window.fest.step), 'events', JSON.stringify(await p.evaluate(() => window.__ev || null))); await shot(p, `${a}-pressed`); }
      await p.close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else {
    const p = await open();
    // step 1: the instruction page, and the same words after 30 seconds
    await shot(p, 'page-1'); const w0 = await p.evaluate(() => window.fest.words()); if (!QUICK) { await sleep(30000); const w1 = await p.evaluate(() => window.fest.words()); console.log('   page after 30 seconds:', w0 === w1 ? 'the same words' : `CHANGED to ${w1}`); if (w0 !== w1) errors++; }
    await press(p, '[data-instruct="last"], [data-instruct="next"]');
    // step 2: the trend, three beats, each held
    for (const k of [1, 2, 3]) { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: 180000 }); await sleep(600); await shot(p, `trend-${k}`);
      if (k === 1 && !QUICK) { const a = await p.evaluate(() => window.fest.words()); await sleep(30000); const c = await p.evaluate(() => window.fest.words()); console.log('   held beat after 30 seconds:', a === c ? 'the same words' : 'CHANGED'); if (a !== c) errors++; }
      await press(p, '[data-instruct="hold"]'); }
    // step 3: the loop, and the top slat
    await until(p, () => window.fest.phase === 'loop'); await sleep(800); await shot(p, 'loop');
    await at(p, (await T(p)).slats.luna, 'the top slat'); await sleep(700); await shot(p, 'why'); await press(p, '[data-instruct="hold"]');
    // step 5: the desk pages; Show me, then the child's own drag
    await until(p, () => window.fest.step === 'desk-1'); await sleep(900); await shot(p, 'desk-1'); await press(p, '[data-instruct="next"]');
    await until(p, () => window.fest.step === 'desk-try'); await sleep(600); await shot(p, 'desk-try'); await press(p, '[data-instruct="showme"]'); await sleep(1500); await shot(p, 'show-me'); await sleep(2500);
    await dragSlat(p, 'pixelTent', 3, 'dragging'); await press(p, '[data-instruct="next"], [data-instruct="last"]'); await settledDesk(p); await sleep(2000); await shot(p, 'desk');
    console.log('   state', JSON.stringify(await p.evaluate(() => { const t = window.fest.targets(), q = t.plates.quiet, e = document.elementFromPoint(q.x, q.y); return { mode: window.fest.phase, step: window.fest.step, busy: window.fest.busy, desk: window.fest.desk(), hit: e ? `${e.tagName}.${e.className && e.className.baseVal !== undefined ? e.className.baseVal : e.className}` : null, instruct: document.body.dataset.instruct || '' }; })));
    // Pause, change the lever, Carry on
    await at(p, (await T(p)).pause, 'Pause'); await sleep(600); await shot(p, 'paused'); await at(p, (await T(p)).plates.quiet, 'Quiet (paused)'); await sleep(600); await shot(p, 'paused-changed');
    await at(p, (await T(p)).pause, 'Carry on'); await sleep(2500);
    // move a slat and put the desk back
    await dragSlat(p, 'climbingWall', 0); await sleep(800); await shot(p, 'moved'); await at(p, (await T(p)).putBack, 'Put the desk back'); await sleep(2500); await shot(p, 'put-back');
    // the lever to Normal and hold
    await at(p, (await T(p)).plates.normal, 'Normal'); const r1 = await holdAndCount(p, 'result-normal', 'counting');
    // Luna Loop's slat to 5, Quiet, hold
    await dragSlat(p, 'luna', 4); await at(p, (await T(p)).plates.quiet, 'Quiet'); await holdAndCount(p, 'result-quiet');
    // Florence's two plans, try Give her room and hold
    await at(p, (await T(p)).ask, 'Ask Florence for two plans'); await sleep(800); await shot(p, 'plans'); await at(p, (await T(p)).room, 'Try: Give her room'); await sleep(4800); await shot(p, 'give-her-room'); await holdAndCount(p, 'result-room');
    // a second show and hold
    await at(p, (await T(p)).second, 'Add a second Luna Loop show'); await sleep(1200); await holdAndCount(p, 'result-second');
    // an earlier plan shown again
    await at(p, (await T(p)).held[0], 'held plan 1'); await sleep(3000); await shot(p, 'earlier'); const hl = (await T(p)).held; await at(p, hl[hl.length - 1], 'last held plan'); await sleep(3000);
    // step 10: the end
    await at(p, (await T(p)).finish, 'Finish'); await sleep(5000); await shot(p, 'end');
    const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), got: window.discovery ? window.discovery.got() : [] }));
    console.log('counts', JSON.stringify(res.counts)); console.log('record', JSON.stringify(res.record)); console.log('discoveries', res.got.join(', ')); void r1;
    await p.close();
    if (BACK) { const q = await open(); await shot(q, 'back-page-1'); await press(q, '[data-instruct="skip"]'); await sleep(1500); await shot(q, 'back-skipped'); await q.close(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 120000 }); await sleep(500);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true, timeout: 180000 }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pages = ctx.pages(); if (pages[0]) { await pages[0].screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pages[0].evaluate(() => document.querySelector('#say').innerText), 'step', await pages[0].evaluate(() => window.fest.step + ' ' + window.fest.phase)); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
