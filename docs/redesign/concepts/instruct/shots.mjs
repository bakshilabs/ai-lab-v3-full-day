// shots.mjs: the pictures of section 4.5 for the shared instruction module, taken from demo.html at 1280 by 720, and the 30-second check.
// Run from anywhere: node docs/redesign/concepts/instruct/shots.mjs   (needs the pre-installed Playwright). It serves docs/redesign itself.
// Pictures go to pictures/ beside this file; then sheet.jpg is made from them.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '../..'), out = path.join(here, 'pictures');
fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml' };
const server = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!p.startsWith(root) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(s); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/concepts/instruct/demo.html`;
const only = process.argv[2] || 'all';
const log = (...a) => console.log(...a);
const errors = [];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const page = await ctx.newPage(); page.setDefaultTimeout(120000);
page.on('pageerror', (e) => errors.push(String(e)));
const shot = async (name) => { await page.waitForTimeout(700); await page.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 82 }); log('picture', name); };
const band = () => page.evaluate(() => ({ say: document.getElementById('say').innerText, tray: [...document.querySelectorAll('#tray > *')].map((e) => e.innerText || e.className) }));
const press = async (sel) => { await page.waitForSelector(sel, { state: 'visible' }); await page.locator(sel).first().click({ force: true }); };
const ready = async () => { await page.waitForFunction(() => document.getElementById('say') && document.getElementById('say').innerText.length > 0); await page.waitForTimeout(600); };

try {
  if (only === 'all' || only === 'run') {
    await page.goto(`${base}?fresh`); await ready();
    let b = await band(); log('page 1', JSON.stringify(b));
    await shot('1-page1-first-visit.jpg');
    await press('#tray .ins-next'); await page.waitForTimeout(300); b = await band(); log('page 2', JSON.stringify(b));
    await shot('2-page2-teal-ring.jpg');
    // Back goes to page 1 and Next comes back to page 2 (checked, not pictured)
    await press('#tray .ins-back'); await page.waitForTimeout(300); log('after Back', JSON.stringify(await band()));
    // a click in the picture while pages show does nothing
    await page.mouse.click(1011, 355); await page.waitForTimeout(300);
    const litWhileOn = await page.evaluate(() => document.getElementById('lamp').classList.contains('lit'));
    log('a click on the handle while page 1 shows lit the lamp:', litWhileOn); if (litWhileOn) errors.push('the picture took a press while pages showed');
    await press('#tray .ins-next'); await page.waitForTimeout(300);
    await press('#tray .ins-next'); await page.waitForTimeout(300); b = await band(); log('page 3', JSON.stringify(b));
    await shot('3-page3-tryit-show-me.jpg');
    // the child does the action: "Next" takes the place of "Show me"
    await press('#handle'); await page.waitForSelector('#tray .ins-next', { state: 'visible', timeout: 5000 }); log('after the action', JSON.stringify(await band()));
    await shot('5-page3-after-action-next.jpg');
    // a fresh run to page 3 again, where the child presses "Show me" instead
    await page.goto(`${base}?fresh`); await ready(); await press('#tray .ins-next'); await page.waitForTimeout(300); await press('#tray .ins-next'); await page.waitForTimeout(300);
    await press('#tray .ins-showme'); await page.waitForTimeout(1100);
    await shot('4-page3-show-me-playing.jpg');
    await page.waitForSelector('#tray .ins-next', { state: 'visible', timeout: 20000 }); log('after Show me (handle not clicked)', JSON.stringify(await band()), 'lamp lit:', await page.evaluate(() => document.getElementById('lamp').classList.contains('lit')));
    await press('#tray .ins-next'); await page.waitForFunction(() => window.demoStage === 'hold'); log('run ended with', await page.evaluate(() => window.demoHow));
    await shot('6-hold.jpg');
    await press('#tray .ins-next'); await page.waitForFunction(() => window.demoStage === 'end');
    // second visit: the run was read to its end, so page 1 has "Skip the instructions"
    await page.goto(base); await ready(); log('second visit', JSON.stringify(await band()));
    await shot('7-page1-second-visit-skip.jpg');
    await press('#tray .ins-skip'); await page.waitForFunction(() => window.demoStage === 'hold'); log('skip ended with', await page.evaluate(() => window.demoHow));
  }
  if (only === 'all' || only === 'wait') {
    // the proof: each page left alone for 30 seconds keeps its words (pages 1 and 2; page 3 also keeps "Show me")
    await page.goto(`${base}?fresh`); await ready();
    for (const [k, name] of [[1, '8-page1-after-30-seconds.jpg'], [2, '9-page2-after-30-seconds.jpg'], [3, '10-page3-after-30-seconds.jpg']]) {
      if (k > 1) { await press('#tray .ins-next'); await page.waitForTimeout(400); }
      const a = await band(); await page.waitForTimeout(30000); const z = await band();
      const same = JSON.stringify(a) === JSON.stringify(z); log(`page ${k} after 30 seconds: ${same ? 'UNCHANGED' : 'CHANGED'}`, JSON.stringify(z));
      if (!same) errors.push(`page ${k} changed in 30 seconds`);
      await page.evaluate((t) => { const d = document.createElement('div'); d.id = 'stamp'; d.textContent = t; Object.assign(d.style, { position: 'fixed', right: '10px', top: '10px', zIndex: 2147483600, font: '700 15px system-ui', background: '#1f2a44', color: '#fff', padding: '5px 9px', borderRadius: '6px' }); document.body.append(d); }, `check picture: page ${k}, 30 s untouched, band ${same ? 'unchanged' : 'CHANGED'}`);
      await shot(name); await page.evaluate(() => document.getElementById('stamp').remove());
    }
  }
} finally {
  log('page errors:', errors.length ? errors.join(' | ') : 'none');
  await browser.close(); server.close();
}
