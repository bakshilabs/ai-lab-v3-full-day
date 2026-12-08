// Checks the repair round of 7 December with the real mouse: the match card in the opening and in Weed Hunt, the headings and the purple way on in
// Training Table, the send buttons in Weed Hunt, and the signs, the mist and Florence's words on the farm map. It reads where things are on the screen
// (each level's window.farm targets and the game's window.game targets) and only moves, presses and releases the mouse there.
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node repair-check.mjs <part> [<size>]
//   part: opening | table | weeds | map        size: 1280x720 (default), 1366x768, 1920x1080, 1024x768
// Ports 8811 (opening), 8812 (Training Table), 8813 (Weed Hunt), 8817 (map). Pictures go to pictures/repairs-review/after/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PART = process.argv[2] || 'map', SIZE = process.argv[3] || '1280x720', [W, H] = SIZE.split('x').map(Number);
const PORT = { opening: 8811, table: 8812, weeds: 8813, map: 8817 }[PART];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const OUT = path.join(here, 'pictures', 'repairs-review', 'after'); fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu'] });
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), notes = [], note = (...a) => { const s = a.join(' '); notes.push(s); console.log(s); };
const shot = async (name) => { const f = path.join(OUT, `${PART}-${SIZE}-${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 80 }); console.log('picture', path.basename(f)); };
async function press(xy, why) { if (!xy) { note('NO PLACE for', why); return false; } await page.mouse.move(xy[0], xy[1], { steps: 8 }); await sleep(160); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(250); return true; }
async function until(fn, sec = 30, arg) { const t0 = Date.now(); for (;;) { try { if (await page.evaluate(fn, arg)) return true; } catch (e) { /* loading */ } if (Date.now() - t0 > sec * 1000) return false; await sleep(200); } }
// the match card: both pictures in sight, side by side, inside the card, and the card inside the picture
const CARD = () => { const c = document.querySelector('.rf-card.on'); if (!c) return 'no card'; const r = c.getBoundingClientRect(), v = document.querySelector('.view').getBoundingClientRect(), cv = [...c.querySelectorAll('canvas')].map((e) => e.getBoundingClientRect()), heads = [...c.querySelectorAll('figure b')].map((e) => e.textContent);
  const bad = []; if (r.left < v.left || r.right > v.right || r.top < v.top || r.bottom > v.bottom) bad.push('card goes past the picture');
  cv.forEach((q, i) => { if (q.width < 60) bad.push(`picture ${i} is ${q.width} wide`); if (q.left < r.left || q.right > r.right || q.top < r.top || q.bottom > r.bottom) bad.push(`picture ${i} goes past the card`); });
  if (cv.length === 2 && cv[0].right > cv[1].left) bad.push('the pictures overlap');
  for (const b of c.querySelectorAll('figure b, p')) if (parseFloat(getComputedStyle(b).fontSize) < 14) bad.push('small words');
  return `${heads.join(' | ')} | pictures ${cv.map((q) => `${Math.round(q.width)}@${Math.round(q.left)},${Math.round(q.top)}`).join(' ')} | card ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)} | ${bad.length ? bad.join('; ') : 'fits'}`; };

if (PART === 'opening') {
  await page.goto(`http://localhost:${PORT}/concepts/robot-farm/levels/0-opening/index.html?speed=4`);
  await until(() => window.farm && window.farm.ready && window.farm.targets.fly, 40); await press(await page.evaluate(() => window.farm.targets.fly), 'fly');
  await until(() => window.farm.step === 'tomato' && window.farm.targets['basket-tomato'], 60); await sleep(400);
  // the level writes its targets on the next frame after a step changes, so each wait is for the target itself as well as the step
  await press(await page.evaluate(() => window.farm.targets['basket-tomato']), 'basket tomato'); await until(() => window.farm.step === 'label' && !window.farm.busy && window.farm.targets.yes, 20);
  await press(await page.evaluate(() => window.farm.targets.yes), 'yes'); await until(() => window.farm.step === 'show' && !window.farm.busy && window.farm.targets.ball, 30); await sleep(300);
  for (const id of ['ball', 'red-apple', 'green-tomato']) { await until((k) => !window.farm.busy && window.farm.targets[k], 20, id); await press(await page.evaluate((k) => window.farm.targets[k], id), id); await sleep(300); await until(() => !window.farm.busy, 20); await sleep(500); }
  await until(() => window.farm.targets.go, 10);
  await shot('1-after-green-tomato');
  await press(await page.evaluate(() => window.farm.targets['red-apple']), 'red apple again'); await sleep(700);
  note('card for the apple:', await page.evaluate(CARD)); note('Florence:', await page.evaluate(() => window.farm.said)); note('Pip says:', await page.evaluate(() => window.farm.bubble));
  await shot('2-card-red-apple');
  await page.mouse.click(Math.round(W * 0.5), Math.round(H * 0.12)); await sleep(400);
  await press(await page.evaluate(() => window.farm.targets.ball), 'ball again'); await sleep(700); note('card for the ball:', await page.evaluate(CARD)); note('Florence:', await page.evaluate(() => window.farm.said)); await shot('3-card-ball');
  await page.mouse.click(Math.round(W * 0.5), Math.round(H * 0.12)); await sleep(400);
  await press(await page.evaluate(() => window.farm.targets.go), 'Pip needs more examples'); await sleep(1500); note('eye shown at the badges:', await page.evaluate(() => getComputedStyle(document.querySelector('.rf-eye')).display)); await shot('4-badges');
}
if (PART === 'table') {
  const URL0 = `http://localhost:${PORT}/concepts/robot-farm/levels/1-training-table/index.html?speed=4`;
  await page.goto(URL0); await sleep(7000); await shot('1-headings');
  await page.goto(`${URL0}&at=purple`); await until(() => window.farm.step === 'purple-result', 40); await sleep(2500); await shot('2-purple-result');
  const T = await page.evaluate(() => window.farm.targets()); note('the way on:', JSON.stringify(T.go), await page.evaluate(() => document.querySelector('.tt-go') && document.querySelector('.tt-go').textContent));
  const pr = T.results.find((r) => r.wrong && /^p/.test(r.id)); await press(pr && pr.xy, 'a purple tomato'); await sleep(600); note('card:', await page.evaluate(CARD)); await shot('3-purple-card');
  await page.goto(`${URL0}&at=purple`); await until(() => window.farm.step === 'purple-result', 40); await sleep(2500);
  await press((await page.evaluate(() => window.farm.targets())).go, 'Go on to the four new pages'); await sleep(1500); note('step after the button:', await page.evaluate(() => window.farm.step)); await shot('4-after-way-on');
  await page.goto(`${URL0}&at=result`); await until(() => window.farm.step === 'result', 40); await sleep(2500); await shot('5-first-result');
  const T2 = await page.evaluate(() => window.farm.targets()), w2 = T2.results.find((r) => r.wrong); await press(w2 && w2.xy, 'a wrong tomato'); await sleep(600); note('card:', await page.evaluate(CARD)); await shot('6-first-card');
}
if (PART === 'weeds') {
  const URL0 = `http://localhost:${PORT}/concepts/robot-farm/levels/2-weed-hunt/index.html?speed=4`;
  await page.goto(URL0); await until(() => window.farm && window.farm.step === 'tag' && window.farm.targets()['plant:1:6'], 40); await sleep(2500);
  // three tags of the careless kind (Weed Hunt's own mouse.mjs uses them), so that Digby makes mistakes and the match card can be checked
  for (const [k, role] of [['1:6', 'keep'], ['2:6', 'pull'], ['1:4', 'keep']]) { await press((await page.evaluate(() => window.farm.targets()))[`plant:${k}`], k); await sleep(500); const b = (await page.evaluate(() => window.farm.targets()))[role]; await press(b && b.slice(0, 2), role); await sleep(900); }
  await sleep(900); await shot('1-send-third-row'); note('eye name size:', await page.evaluate(() => { const e = document.querySelector('.rf-eye .rf-name'), r = e.getBoundingClientRect(); return `${getComputedStyle(e).fontSize} drawn ${Math.round(r.height)} high`; }));
  const s3 = (await page.evaluate(() => window.farm.targets())).send3; note('send3 at', JSON.stringify(s3));
  await press(s3 && s3.slice(0, 2), 'send3'); await until(() => window.farm.step === 'row4' && window.farm.targets().send4, 60); await sleep(1500); await shot('2-send-fourth-row');
  await press((await page.evaluate(() => window.farm.targets())).send4.slice(0, 2), 'send4'); await until(() => window.farm.step === 'result' && document.querySelectorAll('.markrow').length === 2, 60); await sleep(1500); await shot('3-result');
  await until(() => !window.farm.busy() && window.farm.targets().finish, 30); await sleep(500);
  const T = await page.evaluate(() => window.farm.targets()), whys = Object.keys(T).filter((k) => k.startsWith('why:')).sort((a, b) => T[a][0] - T[b][0]);
  note('mistakes Digby made that can be clicked:', whys.length, whys.length ? '' : '(so there is no match card to check)');
  for (const [n, k] of [[0, whys[0]], [1, whys[whys.length - 1]]]) { if (!k) continue; await press(T[k], k); await sleep(600);
    note(`card for ${k}:`, await page.evaluate(CARD)); note('covers stakes or marks:', await page.evaluate(() => { const c = document.querySelector('.rf-card.on').getBoundingClientRect(); return [...document.querySelectorAll('.stake, .markrow')].some((e) => { const q = e.getBoundingClientRect(); return q.left < c.right && q.right > c.left && q.top < c.bottom && q.bottom > c.top; }); }));
    await shot(`4-card-${n}`); await page.mouse.click(Math.round(W / 2), Math.round(H * 0.3)); await sleep(400); }
}
if (PART === 'map') {
  const spots = [], spotsAutumn = []; for (const n of [0, 1, 2, 3, 4, 5, 6]) { await page.goto(`http://localhost:${PORT}/concepts/robot-farm/game/index.html?map=${n}`);
    await until(() => window.game && window.game.mapShown > 0 && !window.game.arriving, 60); await sleep(2500);
    const g = await page.evaluate(() => ({ spots: window.game.signSpots(), clash: window.game.clash, cover: window.game.cover, say: window.game.say(), sayCut: (() => { const e = document.querySelector('.say'); return e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2; })() }));
    (n >= 5 ? spotsAutumn : spots).push(JSON.stringify(g.spots)); note(`map after ${n}:`, 'clash', JSON.stringify(g.clash), '| cover', JSON.stringify(g.cover), '| words cut', g.sayCut); note('   covers:', JSON.stringify(await page.evaluate(() => window.game.coverWhat))); await shot(`map-${n}`); }
  // Florence's longest sentence on the map: the finished farm with all three things still wrong (the same template as florence() in game.js)
  const longest = 'Robot Farm is finished. 10 crates of food went to the city, and the robots are resting in their shed. Long Field still has 3 weeds and 4 gaps where crops were pulled. Two plants by the greenhouse turned brown. 3 of 6 beds on the terraces are well. You can play any part again, and the farm will show what you change.';
  note('longest sentence cut off:', await page.evaluate((t) => { const e = document.querySelector('.say'); e.textContent = t; return e.scrollHeight > e.clientHeight + 2 || e.getBoundingClientRect().bottom > document.querySelector('.band').getBoundingClientRect().bottom - 4 ? `yes (box ${Math.round(e.getBoundingClientRect().width)} wide)` : `no (box ${Math.round(e.getBoundingClientRect().width)} wide, ${Math.round(e.getBoundingClientRect().height)} high)`; }, longest));
  await shot('map-longest-words');
  note('signs stay put on every summer visit:', new Set(spots).size === 1 ? 'yes' : `no: ${[...new Set(spots)].join(' / ')}`);
  note('signs stay put on every autumn visit:', new Set(spotsAutumn).size === 1 ? 'yes' : `no: ${[...new Set(spotsAutumn)].join(' / ')}`);
}
note('page errors:', errors.length ? errors.slice(0, 5).join(' || ') : 'none');
fs.writeFileSync(path.join(OUT, `${PART}-${SIZE}-notes.txt`), notes.join('\n'));
await browser.close(); srv.close();
