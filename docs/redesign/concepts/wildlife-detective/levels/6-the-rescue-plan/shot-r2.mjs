// A building tool for plan round 2 (game/PROUD-PLAN.md, "Round 2", items 1 and 2): timed pictures of named moments of The Rescue Plan at 1280 by 720,
// with the measures the plan's conditions need printed beside them.
//   node shot-r2.mjs <folder> name name ... [--q "extra=query"]
// <folder> is a NEW folder name under pictures/ (never one that exists). Names:
//   start     the start of the raking, after the cut, with one due loop; prints the rafts' sizes and the measures
//   rake      the start, then one press on the due loop and pictures 1.0, 1.9 and 2.5 seconds into the pull, then after the pull
//   rakeall   all six rafts pulled by pressing their loops one after another, then the picture after six
//   weeks     the weed plan with the barrier below: seconds 2, 6 and 10 of the first-time weeks, the 3-second hold, the Spotter step, the good result
//   wrong     the pipe plan: the weeks and the result that went wrong
//   again     the weeks a second time, after "Move the barrier and see again" with the barrier above the pool
// Each name may carry +tag, which is added to its file names. It prints page errors. It serves docs/redesign on PORT (default 8451) and stops it at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const PORT = +process.env.PORT || 8451, BASE = `http://localhost:${PORT}`, LEVEL = '/concepts/wildlife-detective/levels/6-the-rescue-plan/index.html';
const args = process.argv.slice(2), qi = args.indexOf('--q'), extra = qi >= 0 ? `&${args[qi + 1]}` : '', rest = args.filter((a, i) => !a.startsWith('--') && (qi < 0 || i !== qi + 1));
const [folder, ...names] = rest; if (!folder) { console.log('give a new folder name'); process.exit(1); }
const out = path.join(here, 'pictures', folder); if (fs.existsSync(out)) { console.log(`the folder ${folder} exists already: give a new one`); process.exit(1); }
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.setDefaultTimeout(120000); const errors = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  // the share of pure white (red, green and blue all 250 or more) and the mean brightness ((r + g + b) / 3) of the view above Florence's band
  const light = async (buf) => page.evaluate(async (src) => { const im = new Image(); im.src = src; await im.decode(); const band = document.querySelector('.band'), vr = document.getElementById('view').getBoundingClientRect();
    const h = Math.round(Math.min(band ? band.getBoundingClientRect().top : vr.bottom, vr.bottom)), c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = h; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, h).data; let n = 0, sum = 0; for (let i = 0; i < d.length; i += 4) { if (d[i] >= 250 && d[i + 1] >= 250 && d[i + 2] >= 250) n++; sum += (d[i] + d[i + 1] + d[i + 2]) / 3; }
    return { rows: h, white: +(n / (c.width * h) * 100).toFixed(2), mean: +(sum / (c.width * h)).toFixed(1) }; }, `data:image/jpeg;base64,${buf.toString('base64')}`);
  // a picture never replaces another of the same name in the same run (the second gets -2, -3 and so on)
  const snap = async (n0, measure = false) => { fs.mkdirSync(out, { recursive: true }); let n = n0; for (let k = 2; fs.existsSync(path.join(out, `${n}.jpg`)); k++) n = `${n0}-${k}`; const f = path.join(out, `${n}.jpg`); const buf = await page.screenshot({ path: f, type: 'jpeg', quality: 84 }); const l = await light(buf);
    console.log('picture', path.relative(here, f), `white ${l.white} per cent, mean ${l.mean}, above row ${l.rows}`); if (measure) console.log('  measure', JSON.stringify(await page.evaluate(() => window.wild.measure()))); };
  const open = async (q) => { const u = `${BASE}${LEVEL}?fx=on&ready&dev&speed=1&${q}${extra}${one}`; await page.goto(u); await page.evaluate(() => { try { localStorage.removeItem('wildlife.v1'); } catch (e) { /* none */ } }); await page.goto(u); };
  const W = (fn, a) => page.evaluate(fn, a);
  const stepIs = (s, ms = 120000) => page.waitForFunction((x) => window.wild && [].concat(x).includes(window.wild.step), s, { timeout: ms });
  const T = () => W(() => window.wild.targets());
  const click = async (xy) => { await page.mouse.move(xy[0] - 20, xy[1] - 8, { steps: 3 }); await page.mouse.move(xy[0], xy[1], { steps: 6 }); await sleep(100); await page.mouse.down(); await sleep(60); await page.mouse.up(); };
  const button = async (text) => { const end = Date.now() + 90000; while (Date.now() < end) { const b = (await T()).buttons.find((x) => x.text.startsWith(text) && x.at); if (b) { await click(b.at); console.log('pressed', text); return; } await sleep(200); } throw new Error(`no button ${text}`); };
  const loopNext = async () => { const end = Date.now() + 60000; while (Date.now() < end) { const t = await T(), r = t.rafts.find((x) => !x.done && x.at && x.due) || t.rafts.find((x) => !x.done && x.at); if (r) return r; await sleep(150); } return null; };
  const atStart = async () => { await open('at=rake'); await stepIs('rake'); await page.waitForFunction(() => window.wild.targets().rafts.some((r) => r.at), null, { timeout: 60000 }); await page.mouse.move(5, 300); await sleep(1200); };
  let one = '';   // a name may end with @query, which is added to the address for that name only (for example start+z30@rakecam=-13.5,6,30,-14.5,0.3,18,34)
  for (const full of names) { const [name, q1 = ''] = full.split('@'); one = q1 ? `&${q1}` : ''; const [what, tag = ''] = name.split('+'), t = tag ? `-${tag}` : '';
    if (what === 'start') { await atStart(); await snap(`rake-start${t}`, true); console.log('  sizes', JSON.stringify(await W(() => window.wild.raftSizes()))); console.log('  trees near the family', JSON.stringify(await W(() => window.wild.dev().trees))); }
    else if (what === 'rake') { await atStart(); await snap(`01-rake-start${t}`, true); console.log('  sizes', JSON.stringify(await W(() => window.wild.raftSizes())));
      const r = await loopNext(); const at = r.at; await page.mouse.move(at[0] - 20, at[1] - 8, { steps: 3 }); await page.mouse.move(at[0], at[1], { steps: 6 }); await sleep(100); await page.mouse.down(); await sleep(60); await page.mouse.up(); const t0 = Date.now();
      for (const [s, n] of [[1.0, '02-pull-1_0s'], [1.9, '03-pull-1_9s'], [2.5, '04-pull-2_5s']]) { await sleep(Math.max(0, t0 + s * 1000 - Date.now())); await snap(`${n}${t}`, s === 1.0); }
      await page.waitForFunction(() => window.wild.pulling === false, null, { timeout: 30000 }).catch(() => {}); await page.mouse.move(5, 300); await sleep(1500); await snap(`05-after-one${t}`, true); }
    else if (what === 'rakeall') { await atStart();
      for (let k = 0; k < 8; k++) { await page.waitForFunction(() => window.wild.pulling === false, null, { timeout: 30000 }).catch(() => {}); const left = (await T()).rafts.filter((x) => !x.done); if (!left.length) break; const r = await loopNext(); if (!r) break; await click(r.at); await sleep(400); }
      await page.waitForFunction(() => window.wild.pulling === false, null, { timeout: 30000 }).catch(() => {}); await page.mouse.move(5, 300); await sleep(2600); await snap(`06-after-six${t}`, true); }
    else if (what === 'weeks' || what === 'wrong' || what === 'again') { await open(what === 'wrong' ? 'at=job&plan=pipe' : 'at=test&plan=weed'); await stepIs(['ready', 'rake']); await page.mouse.move(5, 300); await sleep(1500);
      if (what === 'again') { await button('See the river in three weeks'); await stepIs('spotter'); await sleep(800); await button('I agree with Spotter'); await stepIs('result'); await sleep(1500); await button('Move the barrier and see again'); await stepIs('again'); await sleep(1800);
        const b = (await T()).bars.above; await click(b.mid); }
      else await button('See the river in three weeks');
      await page.waitForFunction(() => window.wild.weeksAt > 0, null, { timeout: 60000 }); const t0 = Date.now(), D = await W(() => window.wild.weeksLong);
      for (const s of (D >= 10 ? [2, 6, 10] : [1, 3, 5])) { await sleep(Math.max(0, t0 + s * 1000 - Date.now())); await snap(`weeks-${s}s${t}`); }
      await sleep(Math.max(0, t0 + (D + 1.4) * 1000 - Date.now())); await snap(`weeks-hold${t}`, true); console.log('  step at the hold', await W(() => window.wild.step));
      if (what === 'wrong') { await stepIs('result'); await sleep(4200); await snap(`wrong-result${t}`, true); continue; }
      await stepIs('spotter'); await sleep(1600); await snap(`spotter${t}`); await button('I agree with Spotter'); await stepIs('result'); await sleep(1800); await snap(`result${t}`, true); }
    else console.log('unknown name', what); }
  console.log('errors', errors.length ? errors.join(' | ') : 'none');
} finally { await browser.close(); srv.close(); }
