// shoot.mjs: takes one reward picture from a game's own scene, or makes a small copy of one that is already there (docs/redesign/PART-2-SHARED-PLAN.md, section 1.6).
//   NODE_PATH=$(npm root -g) node shoot.mjs "<page address>" <file> <width> <height>
//     the page is an address, or a path from docs/redesign/, for example "concepts/robot-farm/game/rewards/shoot.html?shot=postcard". It holds nothing but the canvas and sets window.shotReady = true.
//     It is opened at twice the size and the picture is made smaller to the size asked: .jpg at quality 88, .png for the badge
//   NODE_PATH=$(npm root -g) node shoot.mjs postcard.jpg postcard-s.jpg 336 216
//     a picture in place of the page: the same, cut from its middle where the shape differs
// It serves docs/redesign on a free port of this machine, which it closes at the end. It tries a picture three times.
import { createServer } from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [from, to, W, H] = [process.argv[2], process.argv[3], +process.argv[4], +process.argv[5]];
if (!from || !/\.(jpe?g|png)$/.test(to || '') || !(W > 0) || !(H > 0)) { console.log('node shoot.mjs "<page address or picture>" <file.jpg or file.png> <width> <height>'); process.exit(2); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), PNG = to.endsWith('.png'), OUT = path.resolve(to), COPY = /\.(jpe?g|png)$/.test(from);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (q, r) => { try { const p = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!p.startsWith(ROOT)) throw 0; const b = await readFile(p); r.writeHead(200, { 'content-type': T[path.extname(p)] || 'application/octet-stream' }); r.end(b); } catch (e) { r.writeHead(404); r.end(); } });
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const url = /^https?:/.test(from) ? from : `http://127.0.0.1:${server.address().port}/${from.replace(/^docs\/redesign\//, '')}`;
const b = await chromium.launch({ timeout: 180000, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let good = false;
for (let t = 1; t <= 3 && !good; t++) { const c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 }); try {
  let big, kind = 'png'; if (COPY) { big = await readFile(path.resolve(from)); if (!from.endsWith('.png')) kind = 'jpeg'; }
  else { const p = await c.newPage(), e = []; p.setDefaultTimeout(300000); p.on('pageerror', (x) => e.push(String(x))); await p.goto(url); await p.waitForFunction(() => window.shotReady === true); await p.waitForTimeout(200); if (e.length) throw new Error(e.join(' | ')); big = await p.screenshot({ type: 'png', timeout: 300000 }); }
  const q = await c.newPage(); const data = await q.evaluate(async ([src, w, h, png]) => { const i = new Image(); i.src = src; await i.decode(); const k = Math.min(i.width / w, i.height / h), sw = w * k, sh = h * k; let a = document.createElement('canvas'); a.width = Math.round(sw); a.height = Math.round(sh); a.getContext('2d').drawImage(i, (i.width - sw) / 2, (i.height - sh) / 2, sw, sh, 0, 0, a.width, a.height);
    for (;;) { const n = document.createElement('canvas'), half = a.width > w * 2; n.width = half ? Math.round(a.width / 2) : w; n.height = half ? Math.round(a.height / 2) : h; const x = n.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, n.width, n.height); a = n; if (!half) break; }
    return a.toDataURL(png ? 'image/png' : 'image/jpeg', 0.88).split(',')[1]; }, [`data:image/${kind};base64,${big.toString('base64')}`, W, H, PNG]);
  await mkdir(path.dirname(OUT), { recursive: true }); const out = Buffer.from(data, 'base64'); await writeFile(OUT, out); good = true; console.log(`made ${OUT}, ${W} by ${H}, ${Math.round(out.length / 1024)} KB`); } catch (x) { console.log(`try ${t} failed: ${x.message.split('\n')[0]}`); } await c.close(); }
await b.close(); server.close(); process.exit(good ? 0 : 1);
