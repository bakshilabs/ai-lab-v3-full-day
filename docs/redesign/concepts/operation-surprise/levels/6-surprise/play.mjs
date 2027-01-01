// Plays the closing, "Surprise!", in a real browser with the mouse, and takes pictures (BRIEF.md).
//   node play.mjs                 the whole level at 1280 by 720 on an empty device (every level's fact comes from the ready-made record):
//                                 candles, the debrief (a card enlarged, page 2, back), the three questions (a hint, another answer, the one meant),
//                                 the clues forgotten, the last moment and Finish
//   node play.mjs --keep          the same to the clues, then "Keep them for now", then "Forget today's clues" after all
//   node play.mjs --seg-debrief   the piece the game's ending plays (?seg=debrief) in a frame, with the clues forgotten, to its two messages; with --keep
//                                 the clues are kept, and with --skip the questions are skipped
//   node play.mjs --from-questions | --from-clues | --seg-farewell    the other pieces, in the same way
//   node play.mjs --knew          a record in which Nook told Dad: the candles and the debrief
//   node play.mjs --eat           a record in which Nook joined the visitors and the plates: question 1
//   node play.mjs --birthday      a record in which Nook joined the song and the calendar: question 1
//   node play.mjs --at all        the key screens by ?at= at 1366 by 768 (or --at debrief,quiz-1 for some of them)
//   node play.mjs --test          one test picture (?at=candles) at 1280 by 720
//   --size 1366x768 changes the size of a path; --speed 2 plays faster.
// Each run writes its pictures to a new folder under pictures/ and makes a contact sheet there (sheet.jpg). Port 9641, or the next free one.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
let PORT = (process.argv.includes('--port') ? +process.argv[process.argv.indexOf('--port') + 1] : 9641) /* --port gives the port */; const folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { if (q.url.startsWith('/frame.html?')) { r.setHeader('content-type', types['.html']); return r.end(`<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%}iframe{display:block;border:0;width:100vw;height:100vh}</style><script>window.told=[];addEventListener('message',(e)=>{if(e.data&&e.data.operationSurprise)told.push(e.data.operationSurprise+' '+e.data.part)})</script><iframe src="${q.url.slice(12)}"></iframe>`); }
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise((res) => { srv.once('listening', res); srv.on('error', (e) => { if (e.code === 'EADDRINUSE' && PORT < 9649) srv.listen(++PORT); else throw e; }); srv.listen(PORT); });
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const AT = opt('--at', ''), TEST = args.includes('--test'), KEEP = args.includes('--keep'), SEG = ['--seg-debrief', '--from-questions', '--from-clues', '--seg-farewell'].find((a) => args.includes(a)), SKIP = args.includes('--skip'), KNEW = args.includes('--knew'), EAT = args.includes('--eat'), BDAY = args.includes('--birthday'), SPEED = +opt('--speed', '1');
const [W, H] = (opt('--size', AT ? '1366x768' : '1280x720')).split('x').map(Number);
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const kind = TEST ? 'test' : AT ? 'at' : SEG ? `${SEG.slice(2)}${KEEP ? '-keep' : ''}${SKIP ? '-skip' : ''}` : KEEP ? 'keep' : KNEW ? 'knew' : EAT ? 'eat' : BDAY ? 'birthday' : 'sample';
const out = path.join(here, 'pictures', `run-${stamp}-${kind}`); fs.mkdirSync(out, { recursive: true });
const KEYS = ['candles', 'debrief', 'debrief-card', 'debrief-notes', 'quiz-1', 'quiz-1-hint', 'quiz-1-other', 'quiz-1-yes', 'quiz-2', 'quiz-2-hint', 'quiz-2-other', 'quiz-2-yes',
  'quiz-3', 'quiz-3-hint', 'quiz-3-other', 'quiz-3-yes', 'thanks', 'clues-1', 'clues-2', 'forget', 'keep', 'end'];
const shots = []; let errors = 0, n = 0;
const b = await chromium.launch({ timeout: 180000, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const url = (q = '') => `http://localhost:${PORT}/${folder}/index.html?speed=${SPEED}${q}`;
const REC = {
  knew: { countdown: { kept: { ending: 'knew', total: 13 }, total: 13, set: { music: 'player', mainOff: false } } },
  eat: { chain: { first: { clues: ['chain-visitors', 'chain-plates', 'joined-eat'] }, kept: { clues: ['chain-song', 'chain-lamp'] }, fittings: { peep: 'funnel', calendar: 'funnel', list: 'open', speaker: 'funnel', lights: 'open' } } },
  birthday: { chain: { first: { clues: ['chain-calendar', 'chain-song', 'joined-birthday'] }, kept: { clues: ['chain-plates', 'chain-lamp'] }, fittings: { peep: 'funnel', calendar: 'funnel', list: 'open', speaker: 'funnel', lights: 'open' } } },
};
async function open(ctx, q) { const p = await ctx.newPage(); if (process.platform !== 'darwin') p.setDefaultTimeout(600000); await p.setViewportSize({ width: W, height: H }); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); }); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type().toUpperCase(), m.text().slice(0, 2400)); });
  await p.goto(url(q)); await p.waitForFunction(() => window.ready, null, { timeout: 400000 }); return p; }
async function shot(p, name) { const file = path.join(out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 84 }); shots.push(file); console.log('picture', path.basename(file), Math.round(fs.statSync(file).size / 1024) + ' KB'); }
const sec = (p, s) => p.waitForTimeout(s * 1000 / SPEED);
const until = (p, fn, arg, t = 400000) => p.waitForFunction(fn, arg, { timeout: t, polling: 100 });
const mid = async (p, sel, o = {}) => { const l = p.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: o.timeout || 400000 }); const box = await l.boundingBox(); return [box.x + box.width / 2, box.y + box.height / 2]; };
async function press(p, sel, o = {}) { const [x, y] = await mid(p, sel, o); await p.mouse.move(x - 30, y - 10); await p.mouse.move(x, y, { steps: 4 }); await p.mouse.click(x, y); await p.waitForTimeout(o.after ?? 350); }
const os6 = (k) => `[data-os6="${k}"]`;
const step = (p) => p.evaluate(() => window.surprise.step);
const nextIs = (p) => p.evaluate(() => [...document.querySelectorAll('.next')].map((x) => x.dataset.os6 || x.dataset.instruct || x.className).join(','));
// the text that stands in the picture: nothing may say trial or placeholder
async function words(p, name) { const t = await p.evaluate(() => document.body.innerText); if (/placeholder|trial/i.test(t)) { errors++; console.log(name, 'shows the word placeholder or trial'); } }
async function answer(p, which) { const r = await p.evaluate(() => window.surprise.right); const i = which === 'yes' ? r : [0, 1, 2].find((k) => k !== r); await press(p, `.dq-q .dq-ans >> nth=${i}`, { after: 500 }); return i; }
async function oneQuestion(p, k, o = {}) {
  await until(p, (v) => window.surprise.step === `quiz-${v}` && !!document.querySelector('.dq-q .dq-ans'), k); await sec(p, 0.8); await shot(p, `quiz-${k}`);
  if (o.hint) { await press(p, '.dq-hint'); await sec(p, 0.5); await shot(p, `quiz-${k}-hint`); await press(p, '.dq-hint'); }
  if (o.other) { await answer(p, 'other'); await sec(p, 0.6); await shot(p, `quiz-${k}-other`); }
  await answer(p, 'yes'); await sec(p, 2.6); await shot(p, `quiz-${k}-yes`); await words(p, `quiz-${k}`);
  await press(p, '.dq-on', { after: 700 }); }
async function samplePath() {
  const ctx = await b.newContext(); const p = await open(ctx, '');
  await sec(p, 1.2); await shot(p, 'title'); await sec(p, 3.0); await shot(p, 'blowing');
  await until(p, () => !!document.querySelector('[data-os6="see"]'), null); await sec(p, 0.4); await shot(p, 'cheer'); await words(p, 'candles');
  console.log('heights', JSON.stringify(await p.evaluate(() => window.surprise.heights())), 'next press', await nextIs(p));
  // poke Dad and the cake: they answer as toys
  const dad = await p.evaluate(() => window.surprise.targets['person-dad']); if (dad) { await p.mouse.move(dad[0], dad[1] + 60); await p.mouse.click(dad[0], dad[1] + 60); await sec(p, 0.5); }
  await press(p, os6('see'), { after: 900 }); await shot(p, 'debrief'); await words(p, 'debrief');
  await press(p, '[data-card="happened"]', { after: 700 }); await shot(p, 'debrief-card'); await press(p, '.dq-big', { after: 500 });
  await press(p, os6('turn'), { after: 800 }); await shot(p, 'debrief-notes'); await press(p, os6('back'), { after: 700 }); await shot(p, 'debrief-back');
  console.log('next press', await nextIs(p));
  await press(p, os6('questions'), { after: 900 });
  await oneQuestion(p, 1, { hint: true, other: true }); await oneQuestion(p, 2, { other: true }); await oneQuestion(p, 3, { hint: true });
  await until(p, () => !!document.querySelector('[data-os6="hold"]'), null); await sec(p, 0.4); await shot(p, 'clues-1'); await words(p, 'clues');
  await press(p, os6('hold'), { after: 700 }); await shot(p, 'clues-2');
  if (KEEP) { await press(p, os6('keep'), { after: 1200 }); await shot(p, 'keep'); }
  await press(p, os6('forget'), { after: 900 }); await shot(p, 'forget-confetti'); await sec(p, 2.2); await shot(p, 'hat-on-lamp');
  await until(p, () => !!document.querySelector('#tray [data-os6="next"]'), null); await sec(p, 0.3); await shot(p, 'forgotten');
  await press(p, os6('next'), { after: 1500 });
  await sec(p, 2.0); await shot(p, 'turning'); await until(p, () => !!document.querySelector('[data-os6="finish"]'), null); await sec(p, 0.4); await shot(p, 'end'); await words(p, 'end');
  console.log('record', JSON.stringify(await p.evaluate(() => window.surprise.record())));
  console.log('saved', await p.evaluate(() => { try { return JSON.stringify(JSON.parse(localStorage.getItem('opsurprise.v1')).party); } catch (e) { return 'nothing'; } }));
  console.log('counts', JSON.stringify(await p.evaluate(() => window.surprise.counts)));
  await press(p, os6('finish'), { after: 1500 }); console.log('after Finish the step is', await step(p));
  await p.close(); await ctx.close();
}
// one piece of the ending, inside a frame as the game page holds it. A frame's step is read inside the frame; the mouse moves over the whole page
const good = (v, what) => { if (!v) errors++; console.log(`${v ? 'ok  ' : 'FAIL'} ${what}`); };
async function piece() {
  const q = SEG === '--seg-debrief' ? 'seg=debrief' : SEG === '--from-questions' ? 'seg=debrief&from=questions' : SEG === '--from-clues' ? 'seg=debrief&from=clues' : 'seg=farewell';
  const ctx = await b.newContext(), p = await ctx.newPage(); await p.setViewportSize({ width: W, height: H }); p.setDefaultTimeout(400000); p.on('pageerror', (e) => { errors++; console.log('ERR', e.message); });
  const before = SEG === '--from-clues' ? { party: { quiz: [0, 1, 1], forgot: true } } : {}; await p.addInitScript((r) => { try { if (!localStorage.getItem('opsurprise.v1')) localStorage.setItem('opsurprise.v1', r); } catch (e) { /* */ } }, JSON.stringify(before));
  await p.goto(`http://localhost:${PORT}/frame.html?/${folder}/index.html?speed=${SPEED}&${q}`); let f = null; while (!(f = p.frames()[1]) || !(await f.evaluate(() => !!window.surprise).catch(() => false))) await p.waitForTimeout(300);
  const told = () => p.evaluate(() => window.told.join(', ')), stepIs = (re) => f.waitForFunction((r) => new RegExp(r).test(window.surprise.step), re, { timeout: 400000, polling: 100 }), see = (sel) => f.locator(sel).first().waitFor({ state: 'visible' });
  const go = async (sel) => { await see(sel); await p.waitForTimeout(700); const x = await f.locator(sel).first().boundingBox(); await p.mouse.move(x.x + x.width / 2, x.y + x.height / 2, { steps: 4 }); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(500); };
  const party = () => f.evaluate(() => { try { return JSON.parse(localStorage.getItem('opsurprise.v1')).party || null; } catch (e) { return null; } });
  const title = () => f.evaluate(() => !!document.querySelector('.press-title')); good((await title()) === (SEG === '--seg-debrief'), SEG === '--seg-debrief' ? 'the title shows at the start' : 'no title');
  if (SEG === '--seg-debrief') { await see(os6('see')); await shot(p, 'candles'); await go(os6('see')); await see(os6('questions')); await shot(p, 'debrief'); good(await told() === '', 'nothing is told before the questions'); await go(os6('questions')); good(await told() === 'debriefed 6-surprise', `"debriefed" is told at the press (${await told()})`); }
  if (SEG === '--seg-debrief' || SEG === '--from-questions') { await stepIs('^quiz-1$'); await see('.dq-q .dq-ans'); await shot(p, 'question-1');
    if (SKIP) await go('.dq-skip'); else for (let k = 1; k <= 3; k++) { await stepIs(`^quiz-${k}$`); await see('.dq-q .dq-ans'); const r = await f.evaluate(() => window.surprise.right); await go(`.dq-q .dq-ans >> nth=${r}`); await go('.dq-on'); } }
  if (SEG !== '--seg-farewell') { await stepIs('^clues-1$'); await see(os6('hold')); const said = await f.evaluate(() => document.querySelector('#say').innerText); good(/three questions/.test(said) === !SKIP, SKIP ? 'after skipping, Florence does not thank the child for answers' : 'Florence thanks the child for the answers'); await shot(p, 'clues');
    const q0 = await party(); good(q0 && q0.quiz.length === 3 && (!SKIP || q0.quiz.includes('skipped')), `the answers are in the record (${JSON.stringify(q0)})`); await go(os6('hold'));
    await go(os6(KEEP ? 'keep' : 'forget')); await stepIs(KEEP ? '^keep$' : '^forget$'); await see('#tray [data-os6="next"]'); const n0 = (await told()).split(', ').length; await go('#tray [data-os6="next"]'); await p.waitForTimeout(1500); await shot(p, 'asked');
    const all = (await told()).split(', '); good(all.at(-1) === 'asked 6-surprise' && all.length === n0 + (SEG === '--seg-debrief' ? 1 : n0 === 1 && all.length === 1 ? 0 : 1), `"asked" is told once, at the last "Next" (${all.join(', ')})`); good(await f.evaluate(() => window.surprise.step) === (KEEP ? 'keep' : 'forget'), 'and the picture stays as it is'); good((await party()).forgot === !KEEP, 'the choice is in the record'); }
  else { await stepIs('^end$'); good(await told() === 'end 6-surprise', '"end" is told when the last moment begins'); await shot(p, 'farewell-first'); await see(os6('finish')); await shot(p, 'farewell-last'); await go(os6('finish')); good(await told() === 'end 6-surprise, next 6-surprise', '"next" is told on "Finish"'); }
  good(!(await f.locator('.disc-glass').count()), 'no discovery glass in a piece of the ending'); await ctx.close();
}
async function seeded(rec, list) { for (const name of list) { const ctx = await b.newContext(); await ctx.addInitScript((r) => { try { localStorage.setItem('opsurprise.v1', r); } catch (e) { /* the record is a nicety */ } }, JSON.stringify(rec));
  const p = await open(ctx, `&at=${name}`); await sec(p, /candles/.test(name) ? 8 : 4); await shot(p, `${kind}-${name}`); await p.close(); await ctx.close(); } }
async function atScreens(list) { for (const name of list) { const ctx = await b.newContext(); for (let i = 0; i < 3; i++) { try { const q = `&at=${name}`; const p = await open(ctx, `${q}&record=ready`);
  const s = name === 'candles' ? 8 : /^quiz-\d-yes/.test(name) ? 4.5 : /forget|keep/.test(name) ? 5 : name === 'end' ? 11 : /clues|thanks/.test(name) ? 6 : 3; await sec(p, s); await shot(p, name); await words(p, name); await p.close(); break; } catch (e) { console.log(name, 'try', i + 1, 'failed:', e.message.split('\n')[0]); } } await ctx.close(); } }
try {
  if (TEST) await atScreens(['candles']);
  else if (SEG) await piece();
  else if (KNEW) await seeded(REC.knew, ['candles', 'debrief']);
  else if (EAT) await seeded(REC.eat, ['quiz-1', 'quiz-1-yes']);
  else if (BDAY) await seeded(REC.birthday, ['quiz-1', 'quiz-1-yes']);
  else if (AT) await atScreens(AT === 'all' ? KEYS : AT.split(','));
  else await samplePath();
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); if (shots.length) console.log('last picture', path.basename(shots[shots.length - 1])); }
if (shots.length) { const cells = shots.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('');
  const sp = await b.newPage({ viewport: { width: 3 * 520 + 40, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(3,520px);gap:10px;padding:10px}figure{margin:0}img{width:520px;display:block;border-radius:4px}figcaption{padding:2px 0 0}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log('sheet', path.join(out, 'sheet.jpg')); }
await b.close(); srv.close();
console.log(errors ? `${errors} problems` : 'no page errors'); process.exit(errors ? 1 : 0);
