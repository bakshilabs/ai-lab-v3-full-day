// Checks that when a child gives two other answers and Florence shows the one she meant, the evidence's movement still plays (11 Dec 2026).
// It opens Eco Town's question 2 (its ticks are hidden until the answer), presses the two other answers and saves pictures/quiz-rethink/two-others-q2.jpg.
//   node two-others-check.mjs
import { createRequire } from 'module'; import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire('/'), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1280, height: 720 } })).newPage(); p.setDefaultTimeout(240000);
const errors = []; p.on('pageerror', (e) => errors.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/concepts/game/index.html?fx=on&at=q2&record=sample`); await p.waitForFunction(() => window.game && document.querySelector('.dq-q'));
const right = await p.evaluate(async () => { const nb = await import('./notice-board.js'); const qs = nb.questions(window.game.records, window.game.LEVELS.map((l) => l.name)); return [].concat(qs[1].right); });
const others = [0, 1, 2].filter((i) => !right.includes(i)); await p.waitForTimeout(4000);
await p.locator('.dq-ans').nth(others[0]).click({ force: true }); await p.waitForTimeout(600);
await p.locator('.dq-ans').nth(others[1]).click({ force: true }); await p.waitForTimeout(3500);
console.log('Florence:', (await p.locator('.dq-q .dq-fb').innerText()).slice(0, 120));
await p.screenshot({ path: path.join(process.env.OUT || path.join(here, 'pictures/quiz-rethink'), 'two-others-q2.jpg'), type: 'jpeg', quality: 82 });
console.log('page errors:', errors.length ? errors : 'none'); await b.close(); srv.close();
