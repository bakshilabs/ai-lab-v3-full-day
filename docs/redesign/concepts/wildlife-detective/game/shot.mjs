// Takes still pictures of the joined game at given addresses, for checking the map's camera and marks. Port 8829 (or PORT from the environment).
//   NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shot.mjs <name> "<query>" [<name> "<query>" ...] [--size 1280x720] [--wait 6000]
//       [--hover <plate number>] [--then <ms>[,<ms>...]] [--mean]
// Each picture is saved in pictures/try/<name>.jpg (or pictures/<PICS_SUB>/<name>.jpg); page errors, the plates' clashes, Florence's words and the marks are printed.
// (round 2, map) --hover moves the mouse onto that plate before the picture; --then takes more pictures <name>-<ms>.jpg that many milliseconds after the
// first; --mean prints the mean brightness of the picture above Florence's band (the top 530 rows at 720 high), and its share of pure white.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..');
const PORT = +(process.env.PORT || 8829), args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const SIZE = opt('--size', '1280x720').split('x').map(Number), WAIT = +opt('--wait', 6000), HOVER = opt('--hover', null), THEN = (opt('--then', '') || '').split(',').filter(Boolean).map(Number), MEAN = args.includes('--mean');
const pairs = []; for (let i = 0; i < args.length; i++) { if (args[i] === '--mean') continue; if (args[i].startsWith('--')) { i++; continue; } pairs.push([args[i], args[i + 1] || '']); i++; }
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu', '--autoplay-policy=no-user-gesture-required'] });
const OUT = path.join(here, 'pictures', process.env.PICS_SUB || 'try'); fs.mkdirSync(OUT, { recursive: true });
async function measure(page, file) { const data = `data:image/jpeg;base64,${fs.readFileSync(file).toString('base64')}`, rows = Math.round(530 * SIZE[1] / 720);
  return page.evaluate(async ([src, rows]) => { const im = new Image(); im.src = src; await im.decode(); const h = Math.min(rows, im.naturalHeight), c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = h;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, h).data; let n = 0, sum = 0; for (let i = 0; i < d.length; i += 4) { const l = (d[i] + d[i + 1] + d[i + 2]) / 3; sum += l; if (d[i] >= 250 && d[i + 1] >= 250 && d[i + 2] >= 250) n++; }
    const px = c.width * h; return `mean ${(sum / px).toFixed(1)} of 255, pure white ${(n / px * 100).toFixed(2)} per cent (top ${h} rows)`; }, [data, rows]); }
for (const [name, query] of pairs) {
  const ctx = await browser.newContext({ viewport: { width: SIZE[0], height: SIZE[1] } }), page = await ctx.newPage(), errs = [];
  // (round 2, map) --state <a play's state.json> --done N: the device memory of a real play, cut back to "levels 0 to N finished", so that the map of a
  // real play can be pictured again (use with a query that has no ?map=)
  if (opt('--state', null)) { const st = JSON.parse(fs.readFileSync(path.resolve(opt('--state')), 'utf8')).storage || {}, n = +opt('--done', 7), rec = JSON.parse(st['wildlife.v1'] || '{}');
    const parts = [['colour', 'quiet'], ['cameras'], ['ripple'], ['water'], ['picture'], ['board'], ['rescue'], ['dawn']]; for (let i = n + 1; i < 8; i++) for (const k of parts[i]) delete rec[k];
    st['wildlife.v1'] = JSON.stringify(rec); st['wildlife.game.v1'] = JSON.stringify({ done: Array.from({ length: n + 1 }, (_, k) => k) });
    await page.addInitScript((s) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, st); }
  page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errs.push(m.text().slice(0, 200)); });
  await page.goto(`http://localhost:${PORT}/concepts/wildlife-detective/game/index.html?fx=on&${query}`);
  await page.waitForFunction(() => window.game, null, { timeout: 60000 }).catch(() => errs.push('no window.game'));
  await page.waitForTimeout(WAIT);
  if (HOVER != null) { const t = await page.evaluate(() => window.game.targets()).catch(() => ({})), posts = await page.evaluate(() => window.game.tagPosts()).catch(() => []), xy = /^tag\d+$/.test(HOVER) ? posts[+HOVER.slice(3)] : t[`plate${HOVER}`];
    if (xy) { await page.mouse.move(xy[0] - 120, xy[1] - 60); await page.mouse.move(xy[0], xy[1], { steps: 12 }); await page.waitForTimeout(500); } else errs.push(`no plate${HOVER} to point at`); }
  const T0 = Date.now(), file = path.join(OUT, `${name}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
  const look = () => page.evaluate(() => window.game ? { say: window.game.say(), clash: window.game.clash, plates: window.game.plateState(), marks: window.game.marks(),
    life: window.game.life ? window.game.life() : null, tags: window.game.tagsShown ? window.game.tagsShown() : null, barHeld: window.game.barHeld ? window.game.barHeld() : null } : null).catch((e) => String(e));
  console.log(name, JSON.stringify(await look())); if (MEAN) console.log(' ', name, await measure(page, file));
  for (const ms of THEN) { const left = ms - (Date.now() - T0); if (left > 0) await page.waitForTimeout(left); const f2 = path.join(OUT, `${name}-${ms}.jpg`); await page.screenshot({ path: f2, type: 'jpeg', quality: 82 });
    console.log(' ', `${name}-${ms}`, JSON.stringify(await look()), MEAN ? await measure(page, f2) : ''); }
  for (const e of errs) console.log('  ERROR', e);
  await ctx.close(); }
await browser.close(); srv.close();
