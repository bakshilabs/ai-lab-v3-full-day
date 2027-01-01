// Plays Battery Boss with real mouse moves, presses and drags at the places a child would use, and saves a picture of every step.
// Run it from this folder with the Mac's own graphics:
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs --test      two test pictures (the start, and the day half run)
//   NODE_PATH=... node play.mjs                 the sample path to the end, with a second try (pictures/play/)
//   NODE_PATH=... node play.mjs --careless      a careless path (pictures/careless/)
//   NODE_PATH=... node play.mjs --sizes         the main steps at 1280x680 and 1024x768 (pictures/sizes/)
//   NODE_PATH=... node play.mjs --drag          slow, quick and edge-to-edge drags of the plates, timing every frame (pictures/drag/)
//   NODE_PATH=... node play.mjs --toys          rests on and clicks twenty things that are not buttons, counting the sounds
//   NODE_PATH=... node play.mjs --sheet         makes the contact sheets from the pictures already saved
// It serves docs/redesign on port 8834 with its own small server, uses the pre-installed Playwright Chromium, prints every page error, the four
// counts and the record powercity.v1, and stops the server at the end. It never calls the level's functions: it reads where things are on the
// page (the elements, and window.pc for people in the picture) and acts with the mouse.
import { easier } from '../../game/easier.mjs';   // GAP=600 and PLAIN=1 help a slow machine
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const args = process.argv.slice(2), has = (a) => args.includes(a), PORT = +process.env.PORT || 8834;
const OUT_AT = (process.argv.find((a) => a.startsWith('--out=')) || `--out=${here}`).slice(6);   // --out=<folder> writes the pictures there and leaves the kept ones as they are
// the discoveries that this path has earned (game/PART-2-PLAN.md section 11)
const discoveries = async (p) => { const got = await p.evaluate(() => { try { return Object.keys(JSON.parse(localStorage.getItem('powercity.discovery.v1') || '{}').got || {}); } catch (e) { return []; } }); console.log('DISCOVERIES', got.length, got.join(', ') || 'none'); return got; };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const URL = `http://localhost:${PORT}/concepts/power-city/levels/3-battery-boss/index.html`;
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
let errors = 0;
const open = async (W, H, query = '', rec = null) => { const p = await browser.newPage({ viewport: { width: W, height: H } }); await easier(p); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE', m.text().slice(0, 300)); } });
  await p.addInitScript((r) => { try { localStorage.removeItem('powercity.v1'); if (r) localStorage.setItem('powercity.v1', r); } catch (e) { /* none */ } }, rec);
  if (has('--voice')) { const v = await import('../../../explorer/speak/serve.mjs'); await p.addInitScript(v.pretend, { voices: v.VOICES, ms: 600, late: 0 }); }
  await p.addInitScript(() => { window.__snd = 0; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; for (const f of ['createOscillator', 'createBufferSource']) { const o = A.prototype[f]; A.prototype[f] = function (...a) { window.__snd++; return o.apply(this, a); }; } });
  await p.goto(`${URL}?fx=on${query ? '&' + query : ''}`); await p.waitForFunction(() => window.pc && window.pc.ready); await p.waitForTimeout(1200); await practise(p); return p; };
let shotN = 0;
const shot = async (p, dir, name) => { fs.mkdirSync(path.join(OUT_AT, dir), { recursive: true }); const f = path.join(OUT_AT, dir, `${String(++shotN).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 86 });
  const st = await p.evaluate(() => ({ step: window.pc.step, jars: window.pc.jars.toFixed(1), say: document.getElementById('say').innerText.replace(/\s+/g, ' ').slice(0, 100) })); console.log(path.relative(here, f), Math.round(fs.statSync(f).size / 1024) + ' KB', st.step, 'jars', st.jars, '|', st.say); };
// whether anything in the band or over the picture is cut, outside the window, smaller than 14 pixels, or covering a tube or a hook
const fitCheck = (p, label) => p.evaluate(() => { const vw = innerWidth, vh = innerHeight, bad = [];
  for (const el of document.querySelectorAll('.band *, .top *, #ov > *')) { if (!el.getClientRects().length || getComputedStyle(el).display === 'none') continue; const r = el.getBoundingClientRect();
    if (r.width && (r.right > vw + 0.5 || r.bottom > vh + 0.5 || r.left < -0.5)) bad.push(`${el.className || el.tagName} outside the window`);
    if (el.matches('p, span, b, button, .jname') && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') bad.push(`${el.className || el.tagName} cut`); }
  // no card, name or plate may cover a tube or an empty hook, and no two names may touch
  const R = (e) => e.getBoundingClientRect(), hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const tubes = [...document.querySelectorAll('.tube')].map(R), names = [...document.querySelectorAll('.jname')], cards = [...document.querySelectorAll('.card2')], plates = [...document.querySelectorAll('.job')];
  for (const e of [...names, ...cards, ...plates]) for (const t of tubes) if (hit(R(e), t)) bad.push(`${e.className.split(' ')[0]} covers a tube`);
  for (let i = 0; i < names.length; i++) for (let k = i + 1; k < names.length; k++) if (hit(R(names[i]), R(names[k]))) bad.push('two names touch');
  for (const n of names) for (const c of cards) if (hit(R(n), R(c))) bad.push('a name covers a card');
  const band = document.querySelector('.band'), bandOver = band.scrollHeight > band.clientHeight + 2;
  const small = [...document.querySelectorAll('.band *, .top *, #ov *')].filter((el) => el.getClientRects().length && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(el).fontSize) < 14).map((el) => el.className || el.tagName);
  const hooks = [...document.querySelectorAll('.hook')].map((h) => Math.round(R(h).width)), tb = tubes.map((t) => `${Math.round(t.width)}x${Math.round(t.height)}`);
  return { bad: [...new Set(bad)], small: [...new Set(small)], bandOver, view: document.getElementById('view').clientHeight, hook: Math.min(...hooks), tube: tb[0] }; })
  .then((r) => { if (r.bad.length || r.small.length || r.bandOver) console.log('  FIT', label, JSON.stringify(r)); else console.log('  fit ok', label, 'picture height', r.view, 'hook', r.hook, 'tube', r.tube); return r; });
const box = async (p, sel) => { const b = await p.locator(sel).first().boundingBox(); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
// the practice "Try the jars first" and the plan's pages (backlog plan section 6.2): the script plays it with the real mouse, as a child does: it clicks the
// window with the yellow ring, "Show me" on the page that asks for a plate to be moved, and "Next" on every page, until the hanging step stands
const visibleBox = async (p, sel) => { const l = p.locator(sel).first(); if (!(await l.count()) || !(await l.isVisible().catch(() => false))) return null; const b = await l.boundingBox(); return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; };
async function practise(p) { for (let k = 0; k < 80; k++) {
  if (await p.evaluate(() => window.pc.step === 'hang' && !document.body.dataset.instruct)) return;
  const b = (await visibleBox(p, '[data-instruct="next"], [data-instruct="last"]')) || (await visibleBox(p, '.panel.ptry')) || (await visibleBox(p, '[data-instruct="showme"]'));
  if (b) await clickAt(p, b); await p.waitForTimeout(900); } console.log('  THE PRACTICE DID NOT END'); }
const clickAt = async (p, xy) => { await p.mouse.move(xy[0], xy[1], { steps: 6 }); await p.waitForTimeout(80); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); };
const press = async (p, words) => { const b = await box(p, `button:text-is("${words}")`); if (!b) { console.log('  NO BUTTON', words); return false; } await clickAt(p, b); return true; };
const plate = (p, j) => box(p, `.job[data-job="${j}"]`), hook = (p, i) => box(p, `.hook[data-i="${i}"]`);
const waitStep = (p, st, ms = 300000) => p.waitForFunction((s) => [].concat(s).includes(window.pc.step), st, { timeout: ms });
const rest = async (p, xy, ms = 700) => { await p.mouse.move(xy[0] - 20, xy[1] - 6, { steps: 3 }); await p.mouse.move(xy[0], xy[1], { steps: 5 }); await p.waitForTimeout(ms); };
// drags from one point to another as a hand would; mid (0 to 1) takes a picture part of the way
async function drag(p, from, to, steps = 26, mid = null) { await p.mouse.move(from[0], from[1], { steps: 4 }); await p.waitForTimeout(60); await p.mouse.down();
  for (let k = 1; k <= steps; k++) { const e = k / steps; await p.mouse.move(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e - Math.sin(e * Math.PI) * 30); await p.waitForTimeout(16);
    if (mid && !mid.done && e >= mid.at) { mid.done = true; await p.waitForTimeout(250); await shot(p, mid.dir, mid.name); } }
  await p.waitForTimeout(120); await p.mouse.up(); await p.waitForTimeout(600); }
const hooks = (p) => p.evaluate(() => window.pc.hooks());
const counts = async (p) => { const c = await p.evaluate(() => ({ ...window.pc.counts, decisions_log: window.pc.log, record: window.pc.record() })); console.log('COUNTS: presses that only move the story on', c.moveOn, '| real decisions', c.decisions, '| longest wait', c.longestWait, 's | first action', c.firstAction, 's'); console.log('DECISIONS', c.decisions_log.join('; ')); console.log('RECORD', c.record); return c; };

async function samplePath(dir) {
  const p = await open(1280, 720); await shot(p, dir, 'the-jar-hall'); await fitCheck(p, 'start');
  await p.waitForTimeout(2600); await shot(p, dir, 'florence-says-what-to-do');
  await rest(p, await box(p, '.puf[data-i="7"] i')); await shot(p, dir, 'resting-on-the-puff-at-night');
  await rest(p, await box(p, '.sprk[data-i="4"] i')); await shot(p, dir, 'resting-on-the-sparks-at-noon');
  await rest(p, await box(p, '.card2[data-i="6"]')); await shot(p, dir, 'resting-on-the-evening-card');
  await drag(p, await plate(p, 'trams'), await hook(p, 3), 30, { at: 0.6, dir, name: 'dragging-the-trams-the-hooks-light' }); await shot(p, dir, 'trams-under-9');
  await clickAt(p, await plate(p, 'glasshouses')); await p.waitForTimeout(500); await shot(p, dir, 'glasshouses-picked-the-empty-hooks-pulse');
  await clickAt(p, await hook(p, 4)); await p.waitForTimeout(700); await shot(p, dir, 'glasshouses-under-12');
  await drag(p, await plate(p, 'water'), await hook(p, 5)); await p.waitForTimeout(400); await shot(p, dir, 'water-under-15-the-guess-works');
  await rest(p, await box(p, '.tube[data-i="5"]')); await shot(p, dir, 'resting-on-the-afternoon-tube'); await fitCheck(p, 'hang');
  await press(p, 'Run the day'); await p.waitForTimeout(3300); await shot(p, dir, 'the-day-runs-early-morning');
  await p.waitForTimeout(3400); await shot(p, dir, 'the-day-runs-afternoon');
  await p.waitForTimeout(2300); await shot(p, dir, 'the-day-runs-the-cold-evening');
  await waitStep(p, ['result', 'choose'], 300000); await p.waitForTimeout(1300); await shot(p, dir, 'the-result-arrives');
  await waitStep(p, 'choose'); await p.waitForTimeout(800); await shot(p, dir, 'change-or-keep'); await fitCheck(p, 'choose');
  await press(p, 'Change the plan'); await waitStep(p, 'hang'); await p.waitForTimeout(900); await shot(p, dir, 'change-the-earlier-try-is-kept');
  await drag(p, await plate(p, 'water'), await hook(p, 7)); await p.waitForTimeout(500); await shot(p, dir, 'water-moved-to-21');
  await press(p, 'Run the day'); await p.waitForTimeout(3300); await shot(p, dir, 'second-run-at-double-speed');
  await waitStep(p, 'choose', 300000); await p.waitForTimeout(800); await shot(p, dir, 'second-result-good-on-both');
  await press(p, 'Keep this plan'); await p.waitForTimeout(1500); await shot(p, dir, 'kept'); await fitCheck(p, 'end');
  console.log('HOOKS', JSON.stringify(await hooks(p))); await counts(p); await p.close(); }

async function carelessPath(dir) {
  const p = await open(1280, 720);
  await clickAt(p, await hook(p, 0)); await p.waitForTimeout(500); await shot(p, dir, 'empty-hook-clicked-with-no-plate');
  const t = await plate(p, 'trams'); await clickAt(p, t); await p.waitForTimeout(150); await clickAt(p, t); await p.waitForTimeout(400); await shot(p, dir, 'plate-clicked-twice-is-put-down');
  await drag(p, await plate(p, 'trams'), [640, 470], 20); await p.waitForTimeout(500); await shot(p, dir, 'plate-dropped-on-the-jars-goes-back');
  await drag(p, await plate(p, 'trams'), await hook(p, 7), 20); await p.waitForTimeout(500); await shot(p, dir, 'plate-dropped-on-a-full-hook-goes-back');
  await drag(p, await plate(p, 'water'), await hook(p, 0), 6); await drag(p, await plate(p, 'water'), [1275, 260], 6); await p.waitForTimeout(400); await shot(p, dir, 'quick-drags-to-the-edges');
  const xy0 = await hook(p, 0); await drag(p, await plate(p, 'water'), [xy0[0] + 50, xy0[1] + 20], 8); await p.waitForTimeout(400); await shot(p, dir, 'dropped-50-pixels-off-snaps-to-the-hook');
  const rb = await box(p, 'button:text-is("Run the day")'); await clickAt(p, rb); await p.waitForTimeout(60); await clickAt(p, rb); await p.waitForTimeout(1600);
  await clickAt(p, await plate(p, 'glasshouses')); await clickAt(p, await hook(p, 2)); await p.waitForTimeout(400); await shot(p, dir, 'plates-and-hooks-clicked-during-the-run');
  await waitStep(p, 'choose', 300000); await p.waitForTimeout(600); await shot(p, dir, 'the-plan-that-was-never-changed');
  const cb = await box(p, 'button:text-is("Change the plan")'); await clickAt(p, cb); await p.waitForTimeout(80); await clickAt(p, cb); await p.waitForTimeout(250); await shot(p, dir, 'change-pressed-twice-nothing-under-the-pointer');
  await waitStep(p, 'hang'); await p.waitForTimeout(700); await shot(p, dir, 'the-hint-after-a-short-evening');
  await press(p, 'Run the day'); await waitStep(p, 'choose', 300000); await p.waitForTimeout(500);
  const kb = await box(p, 'button:text-is("Keep this plan")'); await clickAt(p, kb); await p.waitForTimeout(80); await clickAt(p, kb); await p.waitForTimeout(250); await shot(p, dir, 'keep-pressed-twice-nothing-under-the-pointer');
  await p.waitForTimeout(1200); await shot(p, dir, 'kept-a-poor-plan-and-no-fail'); await counts(p); await p.close(); }

async function sizes(dir) { for (const [W, H] of [[1280, 680], [1024, 768]]) {
  const p = await open(W, H); await shot(p, dir, `${W}x${H}-start`); await fitCheck(p, `${W}x${H} start`);
  await clickAt(p, await plate(p, 'trams')); await p.waitForTimeout(400); await shot(p, dir, `${W}x${H}-a-plate-picked`); await clickAt(p, await hook(p, 3)); await p.waitForTimeout(300);
  await drag(p, await plate(p, 'glasshouses'), await hook(p, 4)); await drag(p, await plate(p, 'water'), await hook(p, 5)); await rest(p, await box(p, '.card2[data-i="6"]')); await shot(p, dir, `${W}x${H}-plan-and-evening-card`); await fitCheck(p, `${W}x${H} hang`);
  await press(p, 'Run the day'); await waitStep(p, 'choose', 300000); await p.waitForTimeout(700); await shot(p, dir, `${W}x${H}-result`); await fitCheck(p, `${W}x${H} result`);
  await press(p, 'Change the plan'); await waitStep(p, 'hang'); await p.waitForTimeout(600); await shot(p, dir, `${W}x${H}-change`); await fitCheck(p, `${W}x${H} change`);
  await press(p, 'Run the day'); await waitStep(p, 'choose', 300000); await press(p, 'Keep this plan'); await p.waitForTimeout(1400); await shot(p, dir, `${W}x${H}-kept`); await fitCheck(p, `${W}x${H} kept`); await p.close(); } }

async function dragTest(dir) { const p = await open(1280, 720);
  await p.evaluate(() => { window.__gaps = []; let last = performance.now(); const f = (n) => { window.__gaps.push(n - last); last = n; requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await drag(p, await plate(p, 'water'), await hook(p, 0), 120); await drag(p, await plate(p, 'water'), await hook(p, 1), 4); await drag(p, await plate(p, 'trams'), await hook(p, 2), 90);
  await drag(p, await plate(p, 'glasshouses'), [3, 230], 10); await drag(p, await plate(p, 'glasshouses'), [1277, 230], 10); await drag(p, await plate(p, 'glasshouses'), [640, 715], 10);
  const g = await p.evaluate(() => { const a = window.__gaps.slice(5).sort((x, y) => x - y); return { n: a.length, median: a[Math.floor(a.length / 2)].toFixed(1), worst: a[a.length - 1].toFixed(1), over40: a.filter((x) => x > 40).length }; });
  console.log('DRAG frames', JSON.stringify(g), 'hooks', JSON.stringify(await hooks(p))); await shot(p, dir, 'after-drags'); await p.close(); }

// rests the pointer on twenty things that are not buttons, then clicks each, and counts the sounds and any change of step that each one causes
async function toyCheck(dir) { const p = await open(1280, 720); await p.waitForTimeout(800);
  const Wh = (n, k) => p.evaluate(([a, b]) => window.pc.where(a, b), [n, k]);
  const T = [['Amara', () => Wh('amara')], ['the Forecaster', () => Wh('forecaster')], ['the first hall keeper', () => Wh('keeper', 0)], ['the second hall keeper', () => Wh('keeper', 1)],
    ['a full jar', () => Wh('jar', 0)], ['an empty jar', () => Wh('jar', 6)], ['the panel for 6:00 to 9:00', () => box(p, '.panel[data-i="2"]')], ['the panel for 21:00 to 24:00', () => box(p, '.panel[data-i="7"]')],
    ['the card for noon', () => box(p, '.card2[data-i="4"]')], ['the evening card', () => box(p, '.card2[data-i="6"]')], ['the tube for the morning', () => box(p, '.tube[data-i="3"]')], ['the pale sparks at noon', () => box(p, '.sprk[data-i="4"] i')],
    ['the pale puff at night', () => box(p, '.puf[data-i="7"] i')], ['the names of the stacks', () => box(p, '.legend')], ['the stone wall at the right', () => [1250, 330]], ['the city through the glass', () => [700, 330]],
    ['the hall floor', () => [560, 515]], ['Florence', () => box(p, '#flo')], ['Florence\'s words', () => box(p, '#say')], ['the shafts of sun in the air', () => [430, 380]]];
  const dead = []; let n = 0;
  for (const [name, at] of T) { const xy = await at(); if (!xy) { console.log(`TOY ${++n} ${name}: not found`); dead.push(name + ' (not found)'); continue; }
    const st0 = await p.evaluate(() => window.pc.step), s0 = await p.evaluate(() => window.__snd);
    await rest(p, xy); const s1 = await p.evaluate(() => window.__snd); const say1 = await p.evaluate(() => document.getElementById('say').innerText.slice(0, 60));
    await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); await p.waitForTimeout(650); const s2 = await p.evaluate(() => window.__snd), st1 = await p.evaluate(() => window.pc.step);
    const ok = s2 - s1 > 0; if (!ok) dead.push(name);
    console.log(`TOY ${++n} ${name} at ${xy.map(Math.round).join(',')}: rest ${s1 - s0} sounds, click ${s2 - s1} sounds${st1 !== st0 ? ', STEP CHANGED to ' + st1 : ''}${ok ? '' : '  <- NOTHING HEARD'} | ${say1}`);
    if (n === 4 || n === 12) await shot(p, dir, `toys-after-${n}`); }
  console.log('TOYS that made no sound when clicked:', dead.length ? dead.join('; ') : 'none'); await p.close(); }

async function sheet(dir, cols = 4) { const d = path.join(OUT_AT, dir); if (!fs.existsSync(d)) return; const files = fs.readdirSync(d).filter((f) => f.endsWith('.jpg') && f !== 'sheet.jpg').sort(); if (!files.length) return;
  const cells = files.map((f) => `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(d, f)).toString('base64')}"><figcaption>${f}</figcaption></figure>`).join('');
  const sp = await browser.newPage({ viewport: { width: cols * 490 + 20, height: 400 } }); await sp.setContent(`<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f4efe4;font:600 14px system-ui,sans-serif;color:#1d2433}main{display:grid;grid-template-columns:repeat(${cols},480px);gap:10px;padding:10px}figure{margin:0}img{width:480px;display:block}figcaption{padding:3px 2px}</style><main>${cells}</main>`);
  await sp.screenshot({ path: path.join(d, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); await sp.close(); console.log('sheet', dir, files.length, 'pictures'); }

try {
  if (has('--test')) { const p = await open(1280, 720); await shot(p, 'pictures/test', 'start'); await fitCheck(p, 'start'); await press(p, 'Run the day'); await p.waitForTimeout(6200); await shot(p, 'pictures/test', 'half-run'); await waitStep(p, 'choose', 300000); await p.waitForTimeout(600); await shot(p, 'pictures/test', 'result'); await fitCheck(p, 'result'); await p.close(); }
  // --voice: only the result sheet with its speaker button, at both sizes (--1366: only the second)
  else if (has('--voice')) { for (const [W, H] of [[1280, 720], [1366, 768]]) { if (has('--1366') && W !== 1366) continue; const p = await open(W, H, 'speed=2'); for (const [j, i] of [['trams', 3], ['glasshouses', 4], ['water', 5]]) { await clickAt(p, await plate(p, j)); await p.waitForTimeout(600); await clickAt(p, await hook(p, i)); await p.waitForTimeout(800); }
    await press(p, 'Run the day'); await waitStep(p, 'choose', 200000); await p.waitForTimeout(7000); await shot(p, 'pictures/voice', `result-${W}`); await fitCheck(p, `result ${W}`); await p.close(); } }
  else if (has('--careless')) { await carelessPath('pictures/careless'); await sheet('pictures/careless'); }
  else if (has('--sizes')) { await sizes('pictures/sizes'); await sheet('pictures/sizes'); }
  else if (has('--drag')) { await dragTest('pictures/drag'); }
  else if (has('--toys')) { await toyCheck('pictures/toys'); }
  else if (has('--sheet')) { for (const d of ['pictures/play', 'pictures/careless', 'pictures/sizes']) await sheet(d); }
  else { await samplePath('pictures/play'); await sheet('pictures/play'); }
} catch (e) { errors++; console.log('FAILED', e.message.split('\n').slice(0, 3).join(' ')); }
finally { console.log('page errors:', errors); await browser.close(); srv.close(); }
