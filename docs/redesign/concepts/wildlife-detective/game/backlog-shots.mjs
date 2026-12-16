// Single pictures for the backlog build (BACKLOG-PLAN.md), one browser at a time, at 1280 by 720 unless a job says otherwise.
//   node backlog-shots.mjs <jobs.mjs> [only]           jobs.mjs exports default [{ name, url, size: [w, h], seed: { key: value }, act: async (page, shot) => {} }]
//   node backlog-shots.mjs --sheet <level> <file> ...   a contact sheet pictures/backlog-build/sheet-<level>.jpg of the named pictures, in order
// It serves docs/redesign itself (PORT, default 8841). url is relative to docs/redesign/concepts/. shot(name) takes a picture pictures/backlog-build/<name>.jpg.
// Every page error is printed. Uses the pre-installed Playwright with chromium.launch() and no options.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire(import.meta.url); let pw; try { pw = require('playwright'); } catch (e) { pw = createRequire('/usr/lib/node_modules/')('playwright'); }
const { chromium } = pw;
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../..'), OUT = path.join(here, 'pictures', 'backlog-build'); fs.mkdirSync(OUT, { recursive: true });
const PORT = +(process.env.PORT || 8841), args = process.argv.slice(2);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(PORT);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch();
try {
  if (args[0] === '--sheet') { const level = args[1], files = args.slice(2).map((f) => path.join(OUT, f.endsWith('.jpg') ? f : `${f}.jpg`)).filter((f) => fs.existsSync(f));
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 } }), cols = 3, w = 520, h = Math.round(w * 9 / 16) + 22;
    const html = `<body style="margin:0;background:#222;font:14px sans-serif;color:#eee"><div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:6px;padding:6px">${files.map((f) => `<figure style="margin:0"><img style="width:${w}px;display:block" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${path.basename(f, '.jpg')}</figcaption></figure>`).join('')}</div></body>`;
    await page.setContent(html); await page.waitForTimeout(300); const out = path.join(OUT, `sheet-${level}.jpg`); await page.locator('div').first().screenshot({ path: out, type: 'jpeg', quality: 80 }); console.log('sheet', out, files.length, 'pictures'); }
  else { const jobs = (await import(pathToFileURL(path.resolve(args[0])).href)).default, only = args[1];
    for (const job of jobs) { if (only && !job.name.includes(only)) continue; const [W, H] = job.size || [1280, 720], errs = [];
      const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }), page = await ctx.newPage();
      if (job.seed) await page.addInitScript((s) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); for (const [k, v] of Object.entries(s)) { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } }, job.seed);
      page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !/favicon|404|GPU|WebGL|GL_/.test(m.text())) errs.push(`${m.type()}: ${m.text().slice(0, 240)}`); });
      const shot = async (name) => { const f = path.join(OUT, `${name}.jpg`); await page.screenshot({ path: f, type: 'jpeg', quality: 82 }); console.log('  picture', name); return f; };
      const t0 = Date.now(); console.log('job', job.name);
      try { await page.goto(`http://localhost:${PORT}/concepts/${job.url}`); await job.act(page, shot); } catch (e) { errs.push(`script: ${e.message.split('\n')[0]}`); try { await shot(`${job.name}-fail`); } catch (e2) { /* none */ } }
      console.log(`  ${job.name}: ${((Date.now() - t0) / 1000).toFixed(0)} s, errors ${errs.length ? `\n    ${[...new Set(errs)].join('\n    ')}` : 'none'}`);
      await ctx.close(); } }
} finally { await browser.close(); srv.close(); }
