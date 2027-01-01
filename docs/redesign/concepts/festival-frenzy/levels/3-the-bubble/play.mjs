// Plays The Bubble whole with a real mouse, as BRIEF.md's sample path says, saves a picture at every step and makes a contact sheet.
// Run it by full path with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node <this folder>/play.mjs play-1 --back             the whole play at 1280 by 720
//   NODE_PATH=... node <this folder>/play.mjs at-1366 --size 1366x768 --at page-1,bubble,outside,window,wheel-try,wheel,hour,result,why,again,earlier,end
//   NODE_PATH=... node <this folder>/play.mjs look-1 --look pixelTent,climbingWall                                                   Bo's hour, one place each
//   NODE_PATH=... node <this folder>/play.mjs one-1 --at bubble                                                                      one test picture
// The first word is the new folder under pictures/ (a new run always writes to a new folder). It serves docs/redesign itself, on port 8907, or on
// 8903 if 8907 is taken, or on any free port, and stops the server at the end. --back also opens the level a second time and uses the skip.
// --quick leaves out the 30-second check of the instruction page.
// --port=N gives another port to try first; --no-glow leaves the glow out, for a machine with no graphics card.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
async function listen(port) { return new Promise((res) => { const bad = () => res(false); srv.once('error', bad); srv.listen(port, () => { srv.off('error', bad); res(true); }); }); }
const ASKED = +((process.argv.find((a) => a.startsWith('--port=')) || '--port=8907').slice(7)); let PORT = ASKED; if (!(await listen(ASKED))) { PORT = 8903; if (!(await listen(8903))) { await listen(0); PORT = srv.address().port; } }
console.log('serving on port', PORT);

const args = process.argv.slice(2), run = args[0] && !args[0].startsWith('--') ? args.shift() : `run-${Date.now()}`;
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const [W, H] = (opt('--size') || '1280x720').split('x').map(Number), ATS = opt('--at') ? opt('--at').split(',') : null, LOOKS = opt('--look') ? opt('--look').split(',') : null, BACK = args.includes('--back'), QUICK = args.includes('--quick');
const out = path.join(here, 'pictures', run); if (fs.existsSync(out)) { console.log('the folder', run, 'is there already; choose a new name'); process.exit(2); } fs.mkdirSync(out, { recursive: true });
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: H } });
// --voice: a pretend voice of this device, so that the speaker buttons show
const voiced = async (c) => { if (!args.includes('--voice')) return; const { pathToFileURL } = await import('url'), { pretend, VOICES } = await import(pathToFileURL(path.join(root, 'concepts/explorer/speak/serve.mjs')).href); await c.addInitScript(pretend, { voices: VOICES, ms: 600 }); };
await voiced(ctx);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function open(q = '') { const p = await ctx.newPage(); p.setDefaultTimeout(300000);   /* a slow page is not a fault */
  p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (/needs both a why and a clue/.test(m.text()) && !/bubble\./.test(m.text())) return; if (m.type() === 'error' || m.type() === 'warning') console.log('CON', m.type(), m.text().slice(0, 300)); if (m.type() === 'error') errors++; });
  await p.goto(`http://localhost:${PORT}/${folder}/index.html?fx=${process.argv.includes('--no-glow') ? 'off' : 'on'}${q}`); await p.waitForFunction(() => window.fest && document.querySelector('#say p'), null, { timeout: 180000 }); await sleep(1500); return p; }
async function shot(p, name) { n++; const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file);
  const words = await p.evaluate(() => document.querySelector('#say') ? document.querySelector('#say').innerText.replace(/\s+/g, ' ') : ''); console.log(path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB', '|', words.slice(0, 170)); }
const until = async (p, fn, arg, ms = 180000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 100 });
const T = (p) => p.evaluate(() => window.fest.targets());
async function press(p, sel) { const el = await p.waitForSelector(sel, { state: 'visible', timeout: 180000 }); await sleep(250); await el.click(); await sleep(300); }
async function at(p, pt, what) { if (!pt) throw new Error(`nothing to click for ${what}`); await p.mouse.move(pt.x, pt.y, { steps: 6 }); await sleep(150); await p.mouse.click(pt.x, pt.y); await sleep(350); console.log('   click', what); }
const settled = (p) => until(p, () => !window.fest.busy && ['set', 'card', 'result'].includes(window.fest.phase) && !document.querySelector('[data-instruct="hold"]'));
async function heldIfAny(p, name, ms = 4000) { try { await p.waitForSelector('[data-instruct="hold"]', { state: 'visible', timeout: ms }); if (name) await shot(p, name); await press(p, '[data-instruct="hold"]'); return true; } catch (e) { return false; } }
// drags the wheel's arrow round from one notch to another along the dial, with the mouse held down all the way
async function turnWheel(p, from, to, mid) { const t = await T(p), c = t.wheelCentre, A = [180, 225, 270, 315], r = 52; const pt = (deg) => ({ x: c.x + Math.cos(deg * Math.PI / 180) * r, y: c.y + Math.sin(deg * Math.PI / 180) * r });
  const s = pt(A[from]); await p.mouse.move(s.x, s.y, { steps: 5 }); await p.mouse.down(); const steps = 14;
  for (let k = 1; k <= steps; k++) { const q = pt(A[from] + (A[to] - A[from]) * k / steps); await p.mouse.move(q.x, q.y); await sleep(40); } if (mid) await shot(p, mid); await p.mouse.up(); await sleep(700); console.log('   wheel', from, '->', to, '| now', await p.evaluate(() => window.fest.wheel())); }
// clicks a pale place, then "Open a window here" on its card
async function openAt(p, id, cardShot) { await settled(p); await at(p, (await T(p)).places[id], id); await sleep(900); if (cardShot) await shot(p, cardShot); await at(p, (await T(p)).openHere, `Open a window here (${id})`); await sleep(900); }
async function test(p, mid) { await settled(p); await at(p, (await T(p)).test, 'Give Bo his hour'); /* a slow page needs longer to show the fair test page: wait until it is there or the hour has begun */ await until(p, () => !!document.querySelector('[data-instruct="hold"]') || window.fest.hourAt() >= 1, null, 60000).catch(() => {}); if (await p.evaluate(() => !!document.querySelector('[data-instruct="hold"]'))) await heldIfAny(p, 'fair', 60000); if (mid) { await until(p, () => window.fest.hourAt() >= 3, null, 180000); await sleep(400); await shot(p, mid); }
  await until(p, () => window.fest.phase === 'result' && !window.fest.busy); await sleep(1400);
  const r = await p.evaluate(() => ({ result: window.fest.result(), lines: window.fest.lines(), wheel: window.fest.wheel(), windows: window.fest.windows() })); console.log('   result', r.result.smiles, 'of 24 |', r.lines.join(' / '), '| wheel', r.wheel, 'windows', r.windows.join('+')); return r; }

try {
  if (ATS || LOOKS) { const list = ATS ? ATS.map((a) => ['at', a]) : LOOKS.map((a) => ['look', a]);
    for (const [kind, a] of list) { let done = false; for (let k = 1; k <= 3 && !done; k++) { try { const p = await open(`&${kind}=${a}`);
      await sleep(kind === 'look' ? 2500 : /hour/.test(a) ? 6000 : /result|why|learns|end|earlier/.test(a) ? 14000 : 3500); await shot(p, `${kind === 'look' ? 'look-' : ''}${a}-${W}x${H}`); if (args.includes('--probe')) console.log('targets', JSON.stringify(await T(p)), '\nprotect', JSON.stringify(await p.evaluate(() => window.fest.protect()))); await p.close(); done = true; } catch (e) { console.log(a, 'attempt', k, 'failed:', e.message.split('\n')[0]); } } } }
  else {
    const p = await open();
    // step 1: the instruction page, and the same words after 30 seconds
    await shot(p, 'page-1'); const w0 = await p.evaluate(() => window.fest.words()); if (!QUICK) { await sleep(30000); const w1 = await p.evaluate(() => window.fest.words()); console.log('   page after 30 seconds:', w0 === w1 ? 'the same words' : `CHANGED to ${w1}`); if (w0 !== w1) errors++; }
    await press(p, '[data-instruct="last"], [data-instruct="next"]'); await settled(p); await sleep(700); await shot(p, 'bubble');
    // step 5 first: the hour with nothing changed
    await test(p, 'hour-closed'); await shot(p, 'result-closed'); await heldIfAny(p, 'learned-1', 15000); await settled(p);
    // step 2: looking out at two pale places
    await at(p, (await T(p)).places.potteryWheel, 'Pottery Wheel'); await sleep(900); await shot(p, 'card-pottery');
    await at(p, (await T(p)).places.climbingWall, 'Climbing Wall'); await sleep(900); await shot(p, 'card-climbing');
    // steps 3 and 4: the music window, the wheel page, Show me, then the child's own turn of the wheel
    await openAt(p, 'littleStage', 'card-stage'); await until(p, () => window.fest.step === 'wheel-try', null, 20000); await sleep(500); await shot(p, 'wheel-page');
    await press(p, '[data-instruct="showme"]'); await sleep(1600); await shot(p, 'show-me'); await sleep(5500); await until(p, () => !document.querySelector('.ins-playing'), null, 20000).catch(() => {});
    await sleep(800); console.log('   wheel after Show me:', await p.evaluate(() => window.fest.wheel())); await turnWheel(p, 0, 2, 'turning'); await press(p, '[data-instruct="last"], [data-instruct="next"]'); await settled(p); await sleep(600); await shot(p, 'music-window');
    // a third place clicked while two windows would be too many is tried after the making window opens
    await openAt(p, 'potteryWheel'); await settled(p); await at(p, (await T(p)).notches[3], 'notch 3 (most)'); await sleep(900); await shot(p, 'two-windows');
    await at(p, (await T(p)).places.pizzaWheel, 'Pizza Wheel'); await sleep(700); if ((await T(p)).openHere) { await at(p, (await T(p)).openHere, 'Open a window here (third)'); await sleep(700); await shot(p, 'two-enough'); }
    await test(p, 'hour-music-making'); await shot(p, 'result-music-making'); await heldIfAny(p, 'learned-2', 15000); await settled(p);
    // Put the bubble back, then the sport window two in four
    await at(p, (await T(p)).again, 'Change the bubble and try again'); await settled(p); await at(p, (await T(p)).putBack, 'Put the bubble back'); await sleep(900); await shot(p, 'put-back');
    await openAt(p, 'climbingWall'); await settled(p); await at(p, (await T(p)).notches[2], 'notch 2'); await sleep(900); await shot(p, 'sport-window');
    const r3 = await test(p, 'hour-sport'); await shot(p, 'result-sport'); await heldIfAny(p, 'learned-3', 15000); await settled(p);
    // step 8: the why card of a sport token
    const sportAt = r3.result ? await p.evaluate(() => { const t = window.fest.tries(); return t.length; }) : 0; void sportAt;
    const toks = (await T(p)).tokens; const visits = await p.evaluate(() => [...document.querySelectorAll('#ov .token')].map((t) => t.getAttribute('aria-label')));
    const si = Math.max(0, visits.findIndex((v) => /Climbing|Bounce|Football|Sport|Wall/i.test(v))); await at(p, toks[si], `token ${si + 1} (${visits[si]})`); await sleep(1000); await shot(p, 'why');
    await p.mouse.click(Math.round(W * 0.5), Math.round(H * 0.42)); await sleep(600);
    // step 10: the first try shown again and used, then the last
    await at(p, (await T(p)).tries[0], 'try 1'); await sleep(1200); await shot(p, 'earlier-1'); if ((await T(p)).use) { await at(p, (await T(p)).use, 'Use this bubble'); await sleep(1200); await shot(p, 'used-1'); }
    const nt = (await T(p)).tries.length; await at(p, (await T(p)).tries[nt - 1], `try ${nt}`); await sleep(1200); if ((await T(p)).use) { await at(p, (await T(p)).use, 'Use this bubble'); await sleep(1500); } await shot(p, 'used-last');
    // step 11: the end
    await at(p, (await T(p)).finish, 'Finish'); await sleep(6000); await shot(p, 'end');
    const res = await p.evaluate(() => ({ counts: window.fest.counts, record: window.fest.record(), got: window.discovery ? window.discovery.got() : [] }));
    console.log('counts', JSON.stringify(res.counts)); console.log('record', JSON.stringify(res.record)); console.log('discoveries', res.got.join(', '));
    await p.close();
    if (BACK) { const q = await open(); await shot(q, 'back-page-1'); await press(q, '[data-instruct="skip"]'); await sleep(900); await shot(q, 'back-skipped'); await q.close(); }
  }
  // the contact sheet, in order
  const cols = 4, cw = 400, ch = Math.round(cw * H / W);
  const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await ctx.newPage(); await sp.setViewportSize({ width: cols * (cw + 10) + 10, height: 400 });
  await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 13px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},${cw}px);gap:10px;padding:10px}figure{margin:0}img{width:${cw}px;height:${ch}px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', shots.length, 'pictures', path.join(out, 'sheet.jpg'));
} catch (e) { errors++; console.log('PLAY STOPPED:', e.message.split('\n')[0]); try { const pages = ctx.pages(); if (pages[0]) { await pages[0].screenshot({ path: path.join(out, 'stopped.jpg'), type: 'jpeg', quality: 80 }); console.log('words now:', await pages[0].evaluate(() => document.querySelector('#say').innerText), 'step', await pages[0].evaluate(() => window.fest.step + ' ' + window.fest.phase)); } } catch (e2) { /* nothing more */ } }
finally { await b.close(); srv.close(); }
console.log(errors ? `${errors} errors` : 'no errors'); process.exit(errors ? 1 : 0);
