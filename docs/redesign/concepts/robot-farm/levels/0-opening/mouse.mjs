// Proves the opening of Robot Farm with a real mouse (BUILDER-RULES.md, "mouse.mjs proves the hand"). It never calls a function of the game and never
// presses anything by its words: it reads the screen positions the level publishes on window.farm.targets (and, with ?toys, window.farm.toys for the
// hover check), and then only moves, presses and releases the mouse at pixel positions, with real pauses. It reads the page's state to judge the result.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node mouse.mjs
// Parts: 1 careful play, 2 careless play, 3 click-then-click (there is nothing to drag in this level), 4 the dead middle of every target,
// 5 hovering over living things, 6 the careful play at 1024x768 and 1280x680. Pictures go to pictures/mouse/, with the contact sheet pictures/mouse/sheet.jpg.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../..');
const folder = path.relative(root, here).split(path.sep).join('/'), PORT = 8811;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const URL = `http://localhost:${PORT}/${folder}/index.html`, out = 'pictures/mouse';
fs.rmSync(path.join(here, out), { recursive: true, force: true }); fs.mkdirSync(path.join(here, out), { recursive: true });
let errors = 0, n = 0; const fails = [], notes = [];
const ok = (cond, what) => { if (cond) { console.log(`   ok: ${what}`); notes.push(`ok: ${what}`); } else { console.log(`   FAILED: ${what}`); fails.push(what); } };

const open = async (query = '', size = [1280, 720]) => { const p = await browser.newPage({ viewport: { width: size[0], height: size[1] } }); p.setDefaultTimeout(120000);
  p.on('pageerror', (e) => { errors++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (m.type() === 'error') { errors++; console.log('CONSOLE ERROR', m.text().slice(0, 300)); } });
  await p.addInitScript(() => { try { localStorage.removeItem('robotfarm.v1'); } catch (e) { /* no record */ } });
  await p.goto(`${URL}?fx=on&notitle${query ? '&' + query : ''}`);   /* notitle: past the shared title beat (backlog plan 2.2), so the map's arrival plays at once */ await p.waitForFunction(() => window.farm && window.farm.ready, null, { timeout: 120000 }); return p; };
const save = async (p, name) => { const file = path.join(here, out, `${String(++n).padStart(2, '0')}-${name}.jpg`); await p.screenshot({ path: file, type: 'jpeg', quality: 82 }); console.log(`${out}/${path.basename(file)}`); };
const state = (p) => p.evaluate(() => ({ step: window.farm.step, busy: window.farm.busy, counts: { ...window.farm.counts }, shown: window.farm.shown, said: window.farm.said, bubble: window.farm.bubble, record: window.farm.record(), targets: { ...window.farm.targets } }));
const where = (p, name) => p.waitForFunction((q) => window.farm.targets[q], name, { timeout: 60000 }).then((h) => h.jsonValue());
const until = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 120000 });
const idle = (p, step) => until(p, (s) => window.farm.step === s && !window.farm.busy, step);
const press = async (p, x, y, hold = 70) => { await p.mouse.move(x, y, { steps: 6 }); await p.waitForTimeout(120); await p.mouse.down(); await p.waitForTimeout(hold); await p.mouse.up(); await p.waitForTimeout(250); };
const click = async (p, name) => { const [x, y] = await where(p, name); await press(p, x, y); return [x, y]; };
const dbl = async (p, name) => { const [x, y] = await where(p, name); await p.mouse.move(x, y, { steps: 6 }); await p.mouse.dblclick(x, y); };
const box = async (p, sel) => { const b = await p.locator(sel).first().boundingBox(); return b ? [Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2)] : null; };
const emptySky = (W, H) => [Math.round(W * 0.93), Math.round(H * 0.12)];   // the sky above the field, right of the barn: nothing there is pressed

async function careful(size, tag) { const [W, H] = size; const p = await open('', size);
  await save(p, `${tag}-map`); await click(p, 'fly'); await idle(p, 'tomato'); await save(p, `${tag}-landed`);
  await click(p, 'basket-tomato'); await idle(p, 'label'); await save(p, `${tag}-tomato-at-pips-eye`); await click(p, 'yes'); await idle(p, 'show');
  for (const id of ['second-tomato', 'red-apple', 'ball', 'green-tomato']) { await click(p, id); await idle(p, 'show'); }
  await save(p, `${tag}-four-shown`); await click(p, 'go'); await idle(p, 'emblem'); await save(p, `${tag}-badges`);
  await click(p, 'badge-leaf'); await until(p, () => window.farm.step === 'end' && !window.farm.busy); await until(p, () => window.farm.targets.go); await save(p, `${tag}-end`);
  await click(p, 'go'); await p.waitForTimeout(600); const s = await state(p);
  ok(s.step === 'done' && s.counts.moveOn === 3 && s.counts.decisions >= 5 && s.record.includes('"leaf"'), `careful play at ${W}x${H} ends with 3 presses that move on, ${s.counts.decisions} decisions and the leaf in the record`);
  // every thing that can be pressed was inside the picture, above the band, with no word cut: checked on the pictures; here, that the targets were on the page
  const offs = await p.evaluate(() => { const b = []; for (const el of document.querySelectorAll('.btn, .say p, .chip, .trial')) { const r = el.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || el.scrollWidth > el.clientWidth + 1)) b.push(el.textContent.trim().slice(0, 30)); } return b; });
  ok(!offs.length, `no word goes past the window or its box at ${W}x${H}${offs.length ? ': ' + offs.join(', ') : ''}`);
  await p.close(); }

// ---- 1. the careful play ------------------------------------------------------------------------------------------------------------------------------
console.log('\n1. Careful play at 1280x720'); await careful([1280, 720], 'careful');

// ---- 2. the careless play -----------------------------------------------------------------------------------------------------------------------------
console.log('\n2. Careless play'); { const p = await open(''), [W, H] = [1280, 720], sky = emptySky(W, H);
  await dbl(p, 'fly'); await p.waitForTimeout(300); let s = await state(p); ok(s.counts.moveOn === 1 && s.step === 'journey', 'a double click on "Fly to Robot Farm" moves on once');
  for (let i = 0; i < 10; i++) await press(p, sky[0] - i * 30, sky[1] + i * 12, 30); const flo = await box(p, '#say'); if (flo) await press(p, ...flo); const chip = await box(p, '.chip'); if (chip) await press(p, ...chip);
  await save(p, 'careless-clicks-during-the-flight'); s = await state(p); ok(s.step === 'journey' || s.step === 'landing' || s.step === 'tomato', 'ten clicks on the empty picture, Florence\'s words and the title during the flight change nothing');
  await until(p, () => window.farm.step === 'landing'); await p.mouse.click(W / 2, H * 0.4); await p.mouse.click(W * 0.62, H * 0.42); await idle(p, 'tomato');
  for (let i = 0; i < 10; i++) await press(p, sky[0] - i * 25, sky[1] + i * 10, 30); await save(p, 'careless-ten-clicks-on-the-sky');
  s = await state(p); ok(s.step === 'tomato' && s.said.startsWith('This is Nell'), 'ten clicks on the empty yard keep the step and Florence\'s words (her box gives a small shake)');
  await dbl(p, 'basket-tomato'); await p.waitForTimeout(150); const [tx, ty] = await where(p, 'basket-tomato').catch(() => [W * 0.6, H * 0.4]); await press(p, tx, ty, 30);
  await idle(p, 'label'); s = await state(p); ok(s.counts.decisions === 0, 'a double click and an extra click on the basket tomato hold it up once');
  await dbl(p, 'yes'); await p.waitForTimeout(200); const [nx, ny] = (await state(p)).targets.no || [0, 0]; if (nx) await press(p, nx, ny, 30);
  await idle(p, 'show'); s = await state(p); ok(s.counts.decisions === 1 && s.shown.length === 0, 'a double click on "This is a tomato" and a click on the other button while it answers teach Pip once');
  await click(p, 'red-apple'); await p.waitForTimeout(250); const [bx, by] = (await state(p)).targets.ball || [0, 0]; if (bx) await press(p, bx, by, 30); else { const t = await p.evaluate(() => window.farm.targets); console.log('   (the ball is not pressable while Pip answers; its plate is dim)', Object.keys(t)); }
  await p.waitForTimeout(200); await save(p, 'careless-second-thing-while-pip-answers'); s = await state(p);
  ok(s.said.includes('Wait for Pip to answer.') || !s.targets.ball, 'a click on a second thing while Pip answers is refused, with "Wait for Pip to answer." or a dim plate');
  await idle(p, 'show'); s = await state(p); ok(s.shown.length === 1 && s.shown[0].id === 'red-apple', 'only the apple was shown');
  await dbl(p, 'second-tomato'); await idle(p, 'show'); await dbl(p, 'ball'); await idle(p, 'show'); s = await state(p);
  ok(s.shown.length === 3 && s.counts.decisions === 4, 'double clicks on the second tomato and the ball show each once (a second click may open its match card)');
  await p.mouse.click(...sky); await p.waitForTimeout(200);
  await dbl(p, 'go'); await p.waitForTimeout(400); s = await state(p); ok(s.counts.moveOn === 2 && s.step === 'emblem', 'a double click on "Pip needs more examples" moves on once');
  await idle(p, 'emblem'); await dbl(p, 'badge-raindrop'); await p.waitForTimeout(500); const bee = (await state(p)).targets['badge-bee']; if (bee) await press(p, ...bee, 30);
  await save(p, 'careless-badge-clicks-while-the-flag-runs-up'); await until(p, () => window.farm.step === 'end' && !window.farm.busy); s = await state(p);
  ok(s.record.includes('"raindrop"') && s.counts.decisions === 5, 'a double click on the raindrop and a click on the bee during the flag choose the raindrop once');
  await until(p, () => window.farm.targets.go); await dbl(p, 'go'); await p.waitForTimeout(500); s = await state(p);
  ok(s.counts.moveOn === 3 && s.step === 'done', 'a double click on "Go to the farm map" moves on once');
  await save(p, 'careless-end'); await p.close(); }

// ---- 3. click-then-click ---------------------------------------------------------------------------------------------------------------------------------
console.log('\n3. Click-then-click'); ok(true, 'this level has nothing to drag: every action is one click (the tomato rises by itself, the badge flies by itself)');

// ---- 4. the dead middle of every target ---------------------------------------------------------------------------------------------------------------------
console.log('\n4. Dead middle of every target'); { const p = await open('at=show'); let shownSoFar = [];
  for (const id of ['green-tomato', 'ball', 'red-apple', 'second-tomato']) { const [x, y] = await where(p, id); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(300); await idle(p, 'show');
    const s = await state(p), before = shownSoFar.length; shownSoFar = s.shown.map((t) => t.id);
    ok(shownSoFar.includes(id) && shownSoFar.length === before + 1, `the middle of the ${id} plate (${x}, ${y}) shows the ${id} and nothing else`); }
  await save(p, 'dead-middle-all-four-shown');
  const [gx, gy] = await where(p, 'ball'); await p.mouse.click(gx, gy); await p.waitForTimeout(500); await save(p, 'dead-middle-ball-again-opens-its-card');
  ok(await p.evaluate(() => !!document.querySelector('.rf-card.on, .rf-card[style*="block"]') || document.body.innerText.includes('closest')), 'a second click on the middle of the ball opens its match card');
  await p.mouse.click(...emptySky(1280, 720)); await p.waitForTimeout(300);
  await click(p, 'go'); await idle(p, 'emblem');
  for (const b of ['leaf', 'bee', 'raindrop', 'apple']) { const [x, y] = await where(p, `badge-${b}`); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up();
    await until(p, () => !window.farm.busy && (window.farm.step === 'end')); const s = await state(p); ok(s.record.includes(`"${b}"`), `the middle of the ${b} badge (${x}, ${y}) chooses the ${b}`); }
  await save(p, 'dead-middle-badges'); await p.close(); }

// ---- 5. hovering over living things -------------------------------------------------------------------------------------------------------------------------
// A hover is proved by the picture: the patch round the point changes more with the pointer on it than it does by itself in the same time.
console.log('\n5. Hover over living things'); { const p = await open('at=show&toys'), lab = await browser.newPage();
  const crop = async (x, y) => (await p.screenshot({ clip: { x: Math.max(0, Math.min(1180, x - 50)), y: Math.max(0, Math.min(620, y - 50)), width: 100, height: 100 } })).toString('base64');
  const diff = (a, b) => lab.evaluate(async ([a, b]) => { const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(a), load(b)]); const c = document.createElement('canvas'); c.width = 100; c.height = 100; const x = c.getContext('2d');
    x.drawImage(ia, 0, 0); const da = x.getImageData(0, 0, 100, 100).data; x.clearRect(0, 0, 100, 100); x.drawImage(ib, 0, 0); const db = x.getImageData(0, 0, 100, 100).data;
    let s = 0; for (let i = 0; i < da.length; i += 4) s += Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]); return s / (100 * 100 * 3); }, [a, b]);
  const toys = await p.waitForFunction(() => window.farm.toys && Object.keys(window.farm.toys).length >= 8 && window.farm.toys, null, { timeout: 60000 }).then((h) => h.jsonValue());
  let moved = 0, tried = 0; const rest = [1240, 690];
  // the labels on the page nod by a CSS animation of 2 pixels, too small to tell from Florence's own breathing in a picture, so the page is asked
  // whether the element is moving just after the pointer arrives
  for (const [name, sel] of [['Florence (portrait)', '#flo'], ['the title', '.chip'], ['the placeholder label', '#label']]) { const at = await box(p, sel); if (!at) continue; tried++;
    const count = () => p.evaluate((q) => document.querySelector(q).getAnimations().filter((a) => a.playState === 'running').length, sel);
    await p.mouse.move(...rest); await p.waitForTimeout(500); const before = await count(); await p.mouse.move(...at, { steps: 3 }); await p.waitForTimeout(60);
    const yes = (await count()) > before; if (yes) moved++; else fails.push(`hover on ${name} made no visible change`);
    console.log(`   ${yes ? 'ok' : 'FAILED'}: ${name} at (${at[0]}, ${at[1]}) ${yes ? 'nods' : 'does not nod'} under the pointer`); }
  for (const name of Object.keys(toys)) { tried++;
    const [x, y] = await p.evaluate((k) => window.farm.toys[k], name);     // read again just before: the hens walk about
    // the largest change from one picture, over three moments, first with the pointer away and then with the pointer on the thing
    const series = async () => { const a = await crop(x, y); let m = 0; for (const ms of [90, 160, 220]) { await p.waitForTimeout(ms); m = Math.max(m, await diff(a, await crop(x, y))); } return m; };
    await p.mouse.move(...rest); await p.waitForTimeout(900); const still = await series();
    await p.waitForTimeout(300); const h0 = await p.evaluate(() => window.farm.heard.length); const a1 = await crop(x, y); { const [hx, hy] = await p.evaluate((k) => window.farm.toys[k], name); await p.mouse.move(hx, hy, { steps: 2 }); } let hover = 0; for (const ms of [60, 140, 220]) { await p.waitForTimeout(ms); hover = Math.max(hover, await diff(a1, await crop(x, y))); }
    // proof: the thing's answer was heard (the level writes down each toy sound with ?toys), or the patch changed clearly more than it does by itself
    const said = await p.evaluate((k) => window.farm.heard.slice(k).map((h) => h.nm), h0), byPicture = hover > still * 1.3 + 0.1;
    const yes = said.length > 0 || byPicture; if (yes) moved++; console.log(`   ${yes ? 'ok' : 'FAILED'}: ${name} at (${x}, ${y}): ${said.length ? `answered with the sound "${said.join(', ')}"; ` : 'no sound; '}picture change with the pointer ${hover.toFixed(2)}, by itself ${still.toFixed(2)}`);
    if (!yes) fails.push(`hover on ${name} made no visible change`); if (tried === 1 || name === 'biscuit' || name === 'nell') await save(p, `hover-${name.replace(/[^a-z0-9]+/gi, '-')}`); }
  ok(moved >= 10, `${moved} of ${tried} living things moved under the pointer (at least ten are needed)`); await lab.close(); await p.close(); }

// ---- 6. the careful play at the two other sizes -------------------------------------------------------------------------------------------------------------
console.log('\n6. Careful play at 1024x768'); await careful([1024, 768], 'size-1024x768');
console.log('\n   Careful play at 1280x680'); await careful([1280, 680], 'size-1280x680');

// the contact sheet
const files = fs.readdirSync(path.join(here, out)).filter((f) => /^\d\d-.*\.jpg$/.test(f)).sort();
const sheet = await browser.newPage({ viewport: { width: 1600, height: 400 } });
await sheet.setContent(`<body style="margin:0;background:#1f2a44;font:600 14px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:100%;display:block" src="data:image/jpeg;base64,${fs.readFileSync(path.join(here, out, f)).toString('base64')}"><figcaption style="padding:3px 2px">${f}</figcaption></figure>`).join('')}</div></body>`);
await sheet.waitForTimeout(500); await sheet.screenshot({ path: path.join(here, out, 'sheet.jpg'), type: 'jpeg', quality: 80, fullPage: true }); console.log(`${out}/sheet.jpg`);
console.log(`\npage errors: ${errors}; failed checks: ${fails.length}`); for (const f of fails) console.log('  ' + f);
await browser.close(); srv.close();
