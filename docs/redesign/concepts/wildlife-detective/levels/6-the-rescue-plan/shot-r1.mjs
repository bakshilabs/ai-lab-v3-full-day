// A building tool for plan round 1 (game/PROUD-PLAN.md, items 2 and 3): timed pictures of named moments of The Rescue Plan at 1280 by 720.
//   node shot-r1.mjs <folder> name name ... [--q "extra=query"]
// <folder> is a NEW folder name under pictures/ (never one that exists). Names:
//   info      prints facts about the place (the heap, the jetty, the carpet) and the camera, and takes no picture
//   rake      the raking: the start (after the cut), 0.9 s into a pull, 1.9 s into it, and when the raft is on the heap; then a pointer on the heap
//   rakeall   all six rafts pulled by pressing their loops one after another, then the picture of the bank and the open pool
//   weeks     the three weeks (the weed plan, barrier below): pictures at seconds 2, 6 and 10 of the weeks, the hold after Day 21, the Spotter step,
//             and the result after "I agree with Spotter", with the pointer on a proof card
//   wrong     the pipe plan: the weeks and the result that went wrong
//   again     the weeks a second time (repeats are 6 seconds), after "Move the barrier and see again" with the barrier above the pool
// Each name may carry +tag, which is added to its file names. It prints page errors. It serves docs/redesign on port 8836 and stops the server at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const PORT = +process.env.PORT || 8836, BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/6-the-rescue-plan/index.html';
const args = process.argv.slice(2), qi = args.indexOf('--q'), extra = qi >= 0 ? `&${args[qi + 1]}` : '', rest = args.filter((a, i) => !a.startsWith('--') && (qi < 0 || i !== qi + 1));
const [folder, ...names] = rest; if (!folder) { console.log('give a new folder name'); process.exit(1); }
const out = path.join(here, 'pictures', folder); if (fs.existsSync(out) && !names.every((n) => n.startsWith('info'))) { console.log(`the folder ${folder} exists already: give a new one`); process.exit(1); }
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.setDefaultTimeout(120000); const errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  const snap = async (n) => { fs.mkdirSync(out, { recursive: true }); const f = path.join(out, `${n}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); console.log('picture', path.relative(here, f)); };
  const open = async (q) => { const u = `${BASE}${LEVEL}?fx=on&ready&dev&speed=1&${q}${extra}`; await page.goto(u); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } }); await page.goto(u); };
  const W = (fn, a) => page.evaluate(fn, a);
  const stepIs = (s, ms = 120000) => page.waitForFunction((x) => window.wild && [].concat(x).includes(window.wild.step), s, { timeout: ms });
  const T = () => W(() => window.wild.targets());
  const click = async (xy) => { await page.mouse.move(xy[0] - 20, xy[1] - 8, { steps: 3 }); await page.mouse.move(xy[0], xy[1], { steps: 6 }); await sleep(100); await page.mouse.down(); await sleep(60); await page.mouse.up(); };
  const button = async (text) => { const end = Date.now() + 90000; while (Date.now() < end) { const b = (await T()).buttons.find((x) => x.text.startsWith(text) && x.at); if (b) { await click(b.at); console.log('pressed', text); return; } await sleep(200); } throw new Error(`no button ${text}`); };
  const loopNext = async () => { const end = Date.now() + 60000; while (Date.now() < end) { const t = await T(), r = t.rafts.find((x) => !x.done && x.at && x.due) || t.rafts.find((x) => !x.done && x.at); if (r) return r; await sleep(150); } return null; };
  for (const name of names) { const [what, tag = ''] = name.split('+'), t = tag ? `-${tag}` : '';
    if (what === 'info') { await open('at=rake'); await stepIs('rake'); await sleep(2500); console.log('dev', JSON.stringify(await W(() => window.wild.dev()))); console.log('debug', JSON.stringify(await W(() => window.wild.debug()))); console.log('targets', JSON.stringify(await T())); }
    else if (what === 'rake') { await open('at=rake'); await stepIs('rake'); await page.mouse.move(5, 300); await sleep(3200); await snap(`04-rake-start${t}`);
      console.log('targets', JSON.stringify((await T()).rafts)); console.log('sizes', JSON.stringify(await W(() => window.wild.raftSizes ? window.wild.raftSizes() : null)));
      const r = await loopNext(); await click(r.at); const t0 = Date.now(); for (const s of [0.9, 1.9]) { await sleep(Math.max(0, t0 + s * 1000 - Date.now())); await snap(`rake-pull-${String(s).replace('.', '_')}s${t}`); }
      await sleep(Math.max(0, t0 + 3600 - Date.now())); await snap(`rake-on-heap${t}`); await page.waitForFunction(() => window.wild.pulling === false, null, { timeout: 30000 }).catch(() => {});
      const hp = await W(() => window.wild.heapAt ? window.wild.heapAt() : null); if (hp) { await page.mouse.move(hp[0], hp[1], { steps: 8 }); await sleep(700); await snap(`rake-heap-pointer${t}`); } }
    else if (what === 'start') { await open(`at=rake${/^[\d.]+$/.test(tag) ? `&rakeback=${tag}` : ''}`); await stepIs('rake'); await page.mouse.move(5, 300); await sleep(3200); await snap(`rake-start${t}`);
      console.log('sizes', JSON.stringify(await W(() => window.wild.raftSizes())), 'heap', JSON.stringify(await W(() => window.wild.heapBox())), 'view', JSON.stringify(await W(() => window.wild.view()))); }
    else if (what === 'rakeall') { await open('at=rake'); await stepIs('rake'); await page.mouse.move(5, 300); await sleep(3000);
      for (let k = 0; k < 8; k++) { await page.waitForFunction(() => window.wild.pulling === false, null, { timeout: 30000 }).catch(() => {}); const left = (await T()).rafts.filter((x) => !x.done); if (!left.length) break; const r = await loopNext(); if (!r) break; await click(r.at); await sleep(400); if (k === 2) { await sleep(1400); await snap(`rake-third-pulling${t}`); } }
      await page.waitForFunction(() => window.wild.pulling === false, null, { timeout: 30000 }).catch(() => {}); await page.mouse.move(5, 300); await sleep(2600); await snap(`rake-six-done${t}`); }
    else if (what === 'weeks' || what === 'wrong' || what === 'again') { await open(what === 'wrong' ? 'at=job&plan=pipe' : 'at=test&plan=weed'); await stepIs(['ready', 'rake']); await page.mouse.move(5, 300); await sleep(1500);
      if (what === 'again') { await button('See the river in three weeks'); await stepIs('spotter'); await sleep(800); await button('I agree with Spotter'); await stepIs('result'); await sleep(1500); await button('Move the barrier and see again'); await stepIs('again'); await sleep(1800);
        const b = (await T()).bars.above; await click(b.mid); }
      else await button('See the river in three weeks');
      await page.waitForFunction(() => window.wild.weeksAt > 0, null, { timeout: 60000 }); const t0 = Date.now(), D = await W(() => window.wild.weeksLong);
      for (const s of (D >= 10 ? [2, 6, 10] : [1, 3, 5])) { await sleep(Math.max(0, t0 + s * 1000 - Date.now())); await snap(`weeks-${s}s${t}`); }
      await sleep(Math.max(0, t0 + (D + 1.4) * 1000 - Date.now())); await snap(`weeks-hold${t}`); console.log('step at the hold', await W(() => window.wild.step));
      if (what === 'wrong') { await stepIs('result'); await sleep(4200); await snap(`wrong-result${t}`); continue; }
      await stepIs('spotter'); await sleep(1600); await snap(`spotter${t}`); await button('I agree with Spotter'); await stepIs('result'); await sleep(1800); await snap(`result${t}`);
      const fig = await W(() => { const f = document.querySelectorAll('.proofs .proof')[1]; if (!f) return null; const r = f.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      if (fig) { await page.mouse.move(fig[0], fig[1], { steps: 8 }); await sleep(800); await snap(`result-pointer-on-proof${t}`); } }
    else console.log('unknown name', what); }
  console.log('errors', errors.length ? errors.join(' | ') : 'none');
} finally { await browser.close(); srv.close(); }
