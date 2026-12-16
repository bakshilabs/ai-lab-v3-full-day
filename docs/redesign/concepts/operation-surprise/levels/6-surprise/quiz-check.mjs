// Checks Florence's three questions of Operation Surprise with the shared check (../../../debrief/one-sheet-check.mjs), in the pre-installed Chromium:
//   node quiz-check.mjs --one-sheet
// The ready-made record; three questions by four states (as asked, after "Give me a hint", after another answer, after the answer Florence was looking for)
// at 1280x720 and question 1 at 1366x768. It measures that nothing of the question screen is cut off, runs under Florence's band or overlaps another thing,
// and that no words are smaller than 14 pixels. Pictures, one-sheet.txt and sheet-one-sheet.jpg go to a new folder under pictures/.
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../../../../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.json': 'application/json', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..*/, '').replace('T', '-');
const out = path.join(here, 'pictures', `run-${stamp}-quiz`); fs.mkdirSync(out, { recursive: true });
const base = `http://localhost:${srv.address().port}/${path.relative(root, here).split(path.sep).join('/')}/index.html`;
const b = await chromium.launch({ args: ['--ignore-gpu-blocklist'] });
if (!process.argv.includes('--one-sheet')) { console.log('use: node quiz-check.mjs --one-sheet'); await b.close(); srv.close(); process.exit(1); }
const { runOneSheet } = await import('../../../debrief/one-sheet-check.mjs');
const lines = await runOneSheet(b, { out, title: 'Operation Surprise, the closing: the question sheet. Rows 1 to 3: questions 1 to 3 at 1280x720. Row 4: question 1 at 1366x768.',
  open: async (ctx) => { const p = await ctx.newPage(); await p.goto(`${base}?at=debrief&record=ready`, { timeout: 240000 }); await p.waitForFunction(() => window.ready, null, { timeout: 240000 });
    await p.locator('[data-os6="questions"]').click({ timeout: 240000 }); await p.waitForFunction(() => document.querySelector('.dq-q .dq-ans'), null, { timeout: 240000 }); return p; },
  right: (p) => p.evaluate(() => window.surprise.right) });
await b.close(); srv.close();
const bad = lines.filter((l) => !/: pass \(/.test(l)); console.log(bad.length ? `${bad.length} lines with findings` : 'every state passes'); process.exit(0);
