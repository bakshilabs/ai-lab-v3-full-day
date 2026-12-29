// Abort Drill: plays the level with the mouse, as BRIEF.md "The sample path for play.mjs" says, and takes a picture at each step.
//   node play.mjs                      the sample path at 1280 by 720 (waits 30 seconds without the mouse on each opening page and on the result)
//   node play.mjs --again              "Skip the instructions" on a second visit, "Show me" on the page for the plug, "Pause" in the first Escape,
//                                      all six plugs in Escape and back with the one button, and engine pressure after lift-off on the pilot first
//   node play.mjs --ats                every ?at= name opened alone, one picture each
//   node play.mjs --hasty              the live drill answered with "Escape" at once in all three alarms
//   --size 1366x768                    another screen size; --short waits 3 seconds instead of 30 (for checking only)
// Port 8912, or the one given with --port. Each run writes to a new folder under pictures/, with a contact sheet (sheet.jpg) at the end.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../../..');
const argv = process.argv.slice(2), PORT = argv.includes('--port') ? +argv[argv.indexOf('--port') + 1] : 8912, folder = path.relative(root, here).split(path.sep).join('/');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); fs.createReadStream(f).pipe(r); });
for (let i = 0; ; i++) { const ok = await new Promise((res) => { srv.once('error', () => res(false)); srv.listen(PORT, () => res(true)); }); if (ok) break; if (i > 90) { console.log('port 8912 stayed busy'); process.exit(2); } console.log('port 8912 is busy; waiting'); await new Promise((r) => setTimeout(r, 10000)); }
const mode = argv.includes('--again') ? 'again' : argv.includes('--ats') ? 'ats' : argv.includes('--hasty') ? 'hasty' : 'sample';
const size = (argv.includes('--size') && argv[argv.indexOf('--size') + 1]) ? argv[argv.indexOf('--size') + 1] : '1280x720'; const [W, Hh] = size.split('x').map(Number);
const LONG = argv.includes('--short') ? 3000 : 30000;
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `play-${mode}-${W}x${Hh}-${stamp}`); fs.mkdirSync(out, { recursive: true });
const URL0 = `http://localhost:${PORT}/${folder}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width: W, height: Hh } }); ctx.setDefaultTimeout(240000);
let page, n = 0, errors = 0, slipsSeen = 0; const shots = [], notes = [];
const log = (...a) => { console.log(...a); notes.push(a.join(' ')); };
async function open(q = '') { page = await ctx.newPage(); page.on('pageerror', (e) => { errors++; log('ERR', e.message); }); page.on('console', (m) => { if (m.type() === 'error') log('CONSOLE', m.text().slice(0, 300)); });
  await page.addInitScript(() => { window.__slips = 0; new MutationObserver((ms) => { for (const m of ms) for (const e of m.addedNodes) if (e.nodeType === 1 && /slip/.test(String(e.className)) && !/ad-/.test(String(e.className))) window.__slips++; }).observe(document, { childList: true, subtree: true }); });
  await page.goto(`${URL0}${q ? `?${q}` : ''}`, { timeout: 180000 }); await page.waitForFunction(() => window.ready, null, { timeout: 240000 }); }
async function shot(name) { n++; const f = path.join(out, `${String(n).padStart(2, '0')}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); shots.push([f, name]);
  const s = await page.evaluate(() => ({ step: window.base && window.base.step, say: (document.getElementById('say') || {}).textContent || '', next: [...document.querySelectorAll('.next, [data-press-pick]')].filter((e) => e.offsetParent).map((e) => e.dataset.ad || e.dataset.instruct || e.className).join(' | ') }));
  log('picture', path.basename(f), 'step', s.step, 'next', s.next || '(none)', '| says', s.say.slice(0, 160)); }
const pause = (ms) => page.waitForTimeout(ms);
async function step(names, timeout = 240000) { names = [].concat(names); await page.waitForFunction((ns) => window.base && ns.includes(window.base.step), names, { timeout, polling: 100 }); }
async function slips() { const k = await page.evaluate(() => window.__slips || 0); if (k > slipsSeen) { slipsSeen = k; await pause(700); await shot('slip'); } }
async function centre(sel, timeout = 240000) { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout }); const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }
async function click(sel, timeout) { const [x, y] = await centre(sel, timeout); await page.mouse.move(x, y, { steps: 8 }); await pause(120); await page.mouse.click(x, y); await pause(300); await slips(); }
const ad = (k) => `[data-ad="${k}"]`;
const state = () => page.evaluate(() => window.base.state());
const sayText = () => page.evaluate(() => document.getElementById('say').textContent);
async function waits(name) { const a = await sayText(); await page.mouse.move(W - 4, Hh - 4); await pause(LONG); const b2 = await sayText(); await shot(`${name}-after-wait`); log(a === b2 ? `waited ${LONG / 1000} s on ${name}: the words did not change` : `FAULT: the words changed while waiting on ${name}`); if (a !== b2) errors++; }
// a plug to a post: by drag, or by click and then click
async function plugTo(sock, post, how = 'drag', o = {}) {
  await page.waitForFunction((s) => { const e = document.querySelector(s); return e && !e.disabled; }, ad(`plug-${sock}`), { timeout: 240000, polling: 100 });
  const [x, y] = await centre(ad(`plug-${sock}`)); await page.mouse.move(x, y, { steps: 6 });
  const pb = await page.locator(ad(`post-${post}`)).boundingBox(); const tx = pb.x + pb.width * 0.68, ty = pb.y + pb.height * 0.5;
  if (how === 'drag') { await page.mouse.down(); await pause(150); await page.mouse.move(tx, ty, { steps: 18 }); await pause(200); if (o.shot) await shot(`held-${sock}`); await page.mouse.up(); }
  else { await page.mouse.click(x, y); await pause(250); await page.mouse.move(tx, ty, { steps: 14 }); await pause(200); if (o.shot) await shot(`held-${sock}`); await page.mouse.click(tx, ty); }
  await pause(500); const st = await state(); if (st.wiring[sock] !== post) { errors++; log(`FAULT: ${sock} is in ${st.wiring[sock]}, not ${post}`); } await slips(); }
// a drill from its disc; the picture is taken when the result is on the board
async function drill(sock, name, o = {}) {
  await page.waitForFunction((s) => { const e = document.querySelector(s); return e && !e.disabled; }, ad(`disc-${sock}`), { timeout: 240000, polling: 100 });
  await click(ad(`disc-${sock}`)); await pause(1200); if (o.during) await shot(`${name}-running`);
  if (o.escape) { await page.waitForFunction(() => { const c = window.base.probe().capsule; return !c || c[3] < 380; }, null, { timeout: 240000, polling: 50 }).catch(() => log('the capsule was not seen leaving'));
    await shot(`${name}-leap`);
    if (o.pause) { await click(ad('pause')); const a = await state(); await pause(2500); const b2 = await state(); await shot(`${name}-paused`); log(a.mode === b2.mode && a.clock === b2.clock ? 'paused: nothing moved' : 'FAULT: something moved while paused'); await click(ad('pause')); }
    await page.waitForFunction(() => window.base.state().mode === 'beach', null, { timeout: 240000, polling: 100 }); await pause(1600); await shot(`${name}-beach`);
    await page.waitForFunction(() => window.base.state().mode !== 'beach', null, { timeout: 240000, polling: 100 }); await pause(700); await shot(`${name}-crane`); }
  await page.waitForFunction(() => !window.base.state().running, null, { timeout: 240000, polling: 100 }); await pause(500); await shot(name); await slips();
  const st = await state(); log('drill', sock, st.wiring[sock], '->', st.results[sock], '| clock', st.clock, st.msg); }
async function lamp(t, name) { await click(ad(`lamp-${t}`)); await pause(600); if (name) await shot(name); }
// the full drill and its result; Florence's counts must equal the strip and the six result pictures
async function fullDrill(name, expect) {
  await page.waitForFunction(() => { const e = document.querySelector('[data-ad="runall"]'); return e && !e.hidden && !e.disabled; }, null, { timeout: 240000, polling: 100 });
  await click(ad('runall')); await pause(3500); await shot(`${name}-running`);
  await step('result-done', 480000); await pause(800); await shot(name);
  const st = await state(); const v = Object.values(st.results), safe = v.filter((o) => o !== 'none').length, kept = v.filter((o) => o === 'goesOn').length;
  const stripText = await page.evaluate(() => document.querySelector('[data-ad="strip"]').textContent);
  // (proud test, round 1, item A3: the two counts are in the strip and on the newest chip; Florence's band keeps one sentence without them)
  const chipText = await page.evaluate(() => { const c = [...document.querySelectorAll('.ad-chip')]; return c.length ? c[c.length - 1].textContent : ''; });
  const ok = !/\d of 6/.test(st.say) && stripText.includes(`${safe} of 6 drills`) && stripText.includes(`${kept} of 6 flights`) && chipText.includes(`${safe} of 6 drills ended safely`) && chipText.includes(`${kept} of 6 flights went on`);
  log(`full drill: ${safe} safe, ${kept} went on; Florence and the strip ${ok ? 'agree with the six pictures' : 'DO NOT AGREE'}`); if (!ok) errors++;
  if (expect && (expect[0] !== safe || expect[1] !== kept)) { errors++; log(`FAULT: expected ${expect[0]} safe and ${expect[1]} went on`); } await slips(); }
async function opening(o = {}) {
  await centre('[data-instruct="next"]'); await pause(1500); await shot('told-1'); if (o.wait) await waits('told-1'); await click('[data-instruct="next"]');
  await centre('[data-instruct="last"], [data-instruct="next"]'); await pause(2500); await shot('told-2'); if (o.wait) await waits('told-2'); await click('[data-instruct="last"], [data-instruct="next"]'); }
async function firstDrill(sock) { await step('board'); await pause(800); await shot('board'); await drill(sock, 'first-drill', { during: true }); await step('stopped'); await pause(400); await shot('stopped');
  await click('[data-instruct="hold"]'); await step('plug'); await pause(1000); await shot('plug'); }

// ---- the live drill (BRIEF.md, "The live drill") ----
// one alarm: answered by the child's hand (post) or by the board (post null), with or without a look at the lamp's card
const ALARM = { 'hatch.pad': ['hatch', 1], 'compass.pad': ['compass', 2], 'pressure.air': ['pressure', 3] };
async function alarm(sock, post, name, o = {}) { const [t, k] = ALARM[sock]; await step(`alarm-${k}`); await page.waitForFunction(() => window.base.state().bar, null, { timeout: 240000, polling: 100 }); await pause(400);
  if (o.look) { await click(ad(`lamp-${t}`)); await pause(400); }
  if (o.pause) { await click(ad('pause')); const a = await state(); await pause(2000); const c = await state(); await shot(`${name}-paused`); const left = [a.bar.left, c.bar.left], still = await page.evaluate(() => document.querySelectorAll('.ad-post.ask').length); if (left[0] !== left[1] || still) { errors++; log('FAULT: the live drill went on while paused', JSON.stringify(left), still); } else log('the bar waited while paused and the posts were plain'); await click(ad('pause')); await pause(300); }
  await shot(`${name}-alarm`); if (post) await click(ad(`post-${post}`)); await step(`answered-${k}`, 480000); await pause(700); await shot(name);
  const st = await state(), r = st.live[sock]; log('alarm', sock, 'answered by', r.by, '->', r.outcome, '| says', st.say.slice(0, 140)); if (r.by !== (post ? 'hand' : 'board')) { errors++; log('FAULT: the wrong one answered'); }
  while (await page.evaluate(() => { const e = document.querySelector('[data-instruct="hold"]'); return !!e && !!e.offsetParent && !!document.querySelector('.ad-layer[data-ad-busy]'); })) await click('[data-instruct="hold"]'); }
async function liveDrill(ans, end) { await click(ad('live-go')); await step('live'); await pause(900); await shot('live-told'); await click('[data-instruct="hold"]');
  let i = 0; for (const [sock, post, o] of ans) await alarm(sock, post, `live-${++i}`, o); await centre('[data-instruct="hold"]'); await pause(400); await shot('live-end'); const s = await sayText(); if (end && !s.includes(end)) { errors++; log('FAULT: Florence says at the end', s); }
  await click('[data-instruct="hold"]'); await step('live-done'); await pause(500); await shot('live-result'); }
async function liveAgain(sock, post, name) { await click(ad(`disc-${sock}`)); await alarm(sock, post, name); await step('live-done'); await pause(500); await shot(`${name}-both`); }

try {
  if (mode === 'ats') {
    for (const at of ['told-1', 'told-2', 'board', 'first-drill', 'stopped', 'plug', 'lamps', 'wiring', 'escape', 'beach', 'full-drill', 'result', 'live', 'alarm', 'live-result', 'end']) {
      await open(`at=${at}&record=none`); await pause({ 'first-drill': 3500, escape: 2600, beach: 7000, 'full-drill': 6000, result: 9000, live: 3000, alarm: 9000, end: 5000 }[at] || 3000); await shot(`at-${at}`); await page.close(); }
  } else if (mode === 'sample') {
    await open(); await pause(700); await shot('title'); await opening({ wait: true });
    await firstDrill('hatch.pad');
    // the page for the plug: pick a plug up and put it back on its own post, then "Next"
    { const [x, y] = await centre(ad('plug-hatch.pad')); await page.mouse.move(x, y, { steps: 6 }); await page.mouse.click(x, y); await pause(400); await shot('plug-picked-up');
      const pb = await page.locator(ad('post-carryOn')).boundingBox(); await page.mouse.move(pb.x + pb.width * 0.7, pb.y + pb.height / 2, { steps: 10 }); await page.mouse.click(pb.x + pb.width * 0.7, pb.y + pb.height / 2); await pause(500); }
    await click('[data-instruct="last"], [data-instruct="next"]'); await step('wiring'); await pause(600); await shot('wiring-start');
    await lamp('hatch', 'lamp-hatch'); await lamp('compass'); await lamp('pressure', 'lamp-pressure');
    await plugTo('hatch.pad', 'hold', 'drag', { shot: true }); await shot('hatch-pad-hold'); await drill('hatch.pad', 'hold-on-pad', { during: true });
    await plugTo('hatch.air', 'hold', 'click'); await drill('hatch.air', 'hold-after-lift-off', { during: true });
    await plugTo('hatch.air', 'pilot', 'drag'); await drill('hatch.air', 'pilot-after-lift-off', { during: true });
    await plugTo('compass.pad', 'hold', 'drag'); await plugTo('compass.air', 'escape', 'click'); await plugTo('pressure.pad', 'escape', 'drag'); await plugTo('pressure.air', 'escape', 'drag');
    await pause(400); await shot('wired-escapes'); await drill('pressure.air', 'first-escape', { escape: true });
    await fullDrill('first-full-drill', [6, 3]);
    await click(ad('change')); await step('wiring'); await pause(500); await shot('change-board');
    await plugTo('compass.air', 'pilot', 'drag'); await plugTo('pressure.pad', 'hold', 'click'); await pause(300); await shot('best-board');
    await fullDrill('second-full-drill', [6, 5]); if (LONG > 3000) await waits('result');
    await click(ad('chip-1')); await pause(600); await shot('first-drill-shown-again');
    await liveDrill([['hatch.pad', 'hold', { look: true }], ['compass.pad', 'hold', {}], ['pressure.air', null, {}]], 'The aim was the safest answer');
    await liveAgain('hatch.pad', null, 'live-hatch-again');
    await click(ad('finish')); await step('end'); await pause(4500); await shot('end');
  } else if (mode === 'hasty') {
    await open('at=result&record=none'); await step('result-done', 480000); await pause(800); await shot('result');
    await liveDrill([['hatch.pad', 'escape', {}], ['compass.pad', 'escape', {}], ['pressure.air', 'escape', {}]], 'You can run any alarm again');
    log('hasty', JSON.stringify((await state()).live)); await click(ad('finish')); await step('end'); await pause(4500); await shot('end');
  } else {
    await open(); await opening({}); await page.close();
    await open(); await centre('[data-instruct="skip"]'); await shot('second-visit-skip'); await click('[data-instruct="skip"]');
    await firstDrill('hatch.air');
    await click('[data-instruct="showme"]'); await pause(900); await shot('show-me'); await centre('[data-instruct="last"], [data-instruct="next"]', 240000); await shot('after-show-me');
    log('after Show me', JSON.stringify((await state()).wiring));
    await click('[data-instruct="last"], [data-instruct="next"]'); await step('wiring');
    // a plug dropped where there is no post goes back, with a word from Florence
    { const [x, y] = await centre(ad('plug-compass.pad')); await page.mouse.move(x, y, { steps: 6 }); await page.mouse.down(); await page.mouse.move(W * 0.25, Hh * 0.3, { steps: 12 }); await page.mouse.up(); await pause(600); await shot('missed-plug'); }
    await lamp('compass', 'lamp-compass');
    await plugTo('pressure.air', 'escape', 'click'); await drill('pressure.air', 'first-escape', { escape: true, pause: true });
    for (const s of ['hatch.pad', 'hatch.air', 'compass.pad', 'compass.air', 'pressure.pad']) await plugTo(s, 'escape', 'drag');
    await pause(300); await shot('all-in-escape'); await click(ad('reset')); await pause(500); await shot('all-back');
    await plugTo('hatch.pad', 'hold', 'drag'); await drill('hatch.pad', 'hold-on-pad');
    await plugTo('compass.pad', 'hold', 'click'); await plugTo('pressure.pad', 'hold', 'drag'); await plugTo('hatch.air', 'pilot', 'drag'); await plugTo('compass.air', 'pilot', 'click'); await plugTo('pressure.air', 'pilot', 'drag');
    await drill('pressure.air', 'pilot-without-engines'); await lamp('hatch'); await lamp('pressure');
    await fullDrill('first-full-drill', [5, 5]);
    await click(ad('change')); await step('wiring'); await plugTo('pressure.air', 'escape', 'drag'); await pause(300); await shot('best-board');
    await fullDrill('second-full-drill', [6, 5]);
    await liveDrill([['hatch.pad', null, {}], ['compass.pad', 'hold', { pause: true }], ['pressure.air', 'hold', {}]], 'You can run any alarm again');
    await liveAgain('pressure.air', 'escape', 'live-pressure-again'); await liveAgain('pressure.air', null, 'live-pressure-third');
    await click(ad('change')); await step('wiring'); await pause(500); await shot('change-after-live'); await fullDrill('third-full-drill', [6, 5]); await centre(ad('finish'));
    await click(ad('finish')); await step('end'); await pause(4500); await shot('end');
  }
  if (page && !page.isClosed()) { const info = await page.evaluate(() => ({ counts: window.base.counts, record: window.base.record(), keys: Object.keys(localStorage).filter((k) => /rocketbase|instruct|discover/i.test(k)).map((k) => [k, localStorage.getItem(k).slice(0, 700)]) }));
    log('counts', JSON.stringify(info.counts)); log('record', JSON.stringify(info.record)); for (const [k, v] of info.keys) log('stored', k, v); log('slips seen', slipsSeen); const earned = Object.keys(JSON.parse(await page.evaluate(() => localStorage.getItem('rocketbase.discovery.v1')) || '{}').got || {}); log('discoveries earned', earned.join(' ') || '(none)');
    if (['sample', 'again'].includes(mode) && !earned.includes('abort.timing')) { errors++; log('FAULT: abort.timing was not earned'); } }
} catch (e) { errors++; log('FAILED', e.message.split('\n')[0]); try { await shot('failed'); } catch (e2) { /* no picture */ } }

// the contact sheet: every picture in order, small, with its name
const sheet = await ctx.newPage(); const cols = 4, tw = 316, th = Math.round(tw * Hh / W);
const cells = shots.map(([f, name], i) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${i + 1}. ${name}</figcaption></figure>`).join('');
await sheet.setViewportSize({ width: cols * (tw + 8) + 8, height: 400 });
await sheet.setContent(`<style>body{margin:0;padding:4px;background:#1f2a44;font:12px system-ui;color:#fff;display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px}figure{margin:0}img{width:${tw}px;height:${th}px;display:block}figcaption{padding:2px 0}</style>${cells}`);
await sheet.screenshot({ path: path.join(out, 'sheet.jpg'), type: 'jpeg', quality: 78, fullPage: true });
log('sheet', path.join(out, 'sheet.jpg'), 'pictures', shots.length, 'errors', errors);
fs.writeFileSync(path.join(out, 'log.txt'), notes.join('\n'));
await b.close(); srv.close(); process.exit(errors ? 1 : 0);
