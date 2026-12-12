// Takes the pictures of section 1.8 of docs/redesign/BACKLOG-4-6-SHARED-PLAN.md from demo.html, runs the checks of that section, and makes one contact sheet.
// Run from anywhere: node docs/redesign/concepts/discovery/shots.mjs [only]   (only: a picture number, to take one picture as a test)
// It serves docs/redesign on a local port, uses the pre-installed Playwright Chromium, and takes one picture at a time, because rendering here is slow.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..'), OUT = path.join(HERE, 'pictures');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = createServer(async (q, r) => { try { const p = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!p.startsWith(ROOT)) throw 0;
  const b = await readFile(p); r.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' }); r.end(b); } catch (e) { r.writeHead(404); r.end(); } });
await new Promise((res) => server.listen(0, '127.0.0.1', res));
const BASE = `http://127.0.0.1:${server.address().port}/concepts/discovery/demo.html`;
await mkdir(OUT, { recursive: true });

const SEVEN = ['a.notice', 'a.test', 'a.improve', 'b.notice', 'c.test', 'd.notice', 'e.improve'];   // seven found, eight not found (picture 6)
const SHOTS = [
  { n: 1, name: 'empty-glass', q: '?disc=none' },
  { n: 2, name: 'award', q: '?disc=none', go: 'award', freeze: 330 },
  { n: 3, name: 'three-quarters', q: '?disc=75' },
  { n: 4, name: 'full-glass', q: '?disc=all' },
  { n: 5, name: 'slip-right', q: '?disc=none&slip=right', go: 'award', freeze: 900 },
  { n: 6, name: 'book-seven-found', q: '', store: SEVEN, go: 'book' },
  { n: 7, name: 'book-card-unlocked', q: '?disc=all&finished=1', go: 'book' },
  { n: 8, name: 'fact-card', q: '?disc=all&finished=1', go: 'card', settle: 2200 },
];
const SIZES = [[1280, 720], [1366, 768]];
const only = process.argv[2] ? +process.argv[2] : 0;

// the checks of section 1.8, run in the page on what the module drew
const CHECK = () => {
  const out = [], disc = [...document.querySelectorAll('.disc-glass, .disc-slip, .disc-book, .disc-fact, .disc-open')];
  const yellow = (c) => { const m = c.match(/\d+(\.\d+)?/g); if (!m) return false; const [r, g, b, a = 1] = m.map(Number); return a > 0.3 && r > 220 && g > 180 && b < 140; };
  for (const root of disc) for (const e of [root, ...root.querySelectorAll('*')]) { if (!e.getClientRects().length) continue; const cs = getComputedStyle(e);
    const own = [...e.childNodes].some((t) => t.nodeType === 3 && t.textContent.trim());
    if (own && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.fontSize) < 14) out.push(`small words (${cs.fontSize}): ${e.textContent.trim().slice(0, 40)}`);
    if (own && /\d/.test([...e.childNodes].filter((t) => t.nodeType === 3).map((t) => t.textContent).join(''))) out.push(`a number: ${e.textContent.trim().slice(0, 40)}`);
    const press = e.closest('button'); if (!press && (yellow(cs.backgroundColor) || yellow(cs.borderTopColor) && parseFloat(cs.borderTopWidth) > 0)) out.push(`yellow on a thing that cannot be pressed: ${e.className}`); }
  const g = document.querySelector('.disc-glass'); if (g && g.getClientRects().length) { const cs = getComputedStyle(g);
    if (cs.borderTopStyle !== 'none' && parseFloat(cs.borderTopWidth) > 0 || cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== 'none') out.push('a box round the glass');
    const gr = g.getBoundingClientRect(), say = document.getElementById('say'); if (say && say.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(say);
      for (const r of rg.getClientRects()) if (r.left < gr.right && r.right > gr.left && r.top < gr.bottom && r.bottom > gr.top) out.push('the glass touches Florence\'s words'); } }
  const s = document.querySelector('.disc-slip'); if (s) { const sr = s.getBoundingClientRect(); for (const b of document.querySelectorAll('button')) { if (!b.getClientRects().length || getComputedStyle(b).visibility === 'hidden') continue; const r = b.getBoundingClientRect();
    if (r.left < sr.right && r.right > sr.left && r.top < sr.bottom && r.bottom > sr.top) out.push(`the slip covers the button "${b.textContent.trim()}"`); } }
  const flo = document.getElementById('flo'); const info = g ? { glass: g.getBoundingClientRect().toJSON(), flo: flo && flo.getBoundingClientRect().toJSON() } : null;
  return { faults: out, info };
};

let browser = await chromium.launch();
// a stalled attempt is abandoned after four minutes; the browser is started again and the picture is tried again (up to three times)
const guard = (pr, ms = 240000) => Promise.race([pr, new Promise((_, no) => setTimeout(() => no(new Error('stalled')), ms))]);
const results = [], files = [];
for (const [w, h] of SIZES) for (const s of SHOTS) {
  if (w === 1366 && s.n > 5) continue; if (only && s.n !== only) continue;
  const file = `${String(s.n).padStart(2, '0')}-${s.name}-${w}x${h}.jpg`;
  for (let tries = 1; tries <= 3; tries++) {
    let ctx = null;
    try { await guard((async () => {
    ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); const page = await ctx.newPage(), errors = [];
    page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') errors.push(m.text()); });
      if (s.store) { await page.goto(BASE, { waitUntil: 'load', timeout: 120000 }); await page.evaluate((ids) => localStorage.setItem('demo.discovery.v1', JSON.stringify({ v: 1, got: Object.fromEntries(ids.map((i) => [i, 1])), card: 0, told: 0 })), s.store); }
      else await page.goto(BASE, { waitUntil: 'load', timeout: 120000 });
      if (s.store || s.q) await page.goto(BASE + s.q, { waitUntil: 'load', timeout: 120000 });
      await page.waitForFunction(() => window.demo && document.querySelector('.disc-glass'), null, { timeout: 120000 });
      await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(800);
      if (s.go === 'award') { await page.evaluate(() => window.demo.award()); await page.waitForTimeout(30);
        await page.evaluate((t) => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = Math.min(t, (a.effect.getComputedTiming().endTime || t)); } }, s.freeze); }
      if (s.go === 'book') { await page.evaluate(() => window.demo.disc.book()); await page.waitForTimeout(500); }
      if (s.go === 'card') { await page.evaluate(() => { window.demo.card(); }); await page.waitForTimeout(s.settle); }
      const c = await page.evaluate(CHECK);
      await page.screenshot({ path: path.join(OUT, file), type: 'jpeg', quality: 86, timeout: 120000 });
      results.push({ file, faults: [...c.faults, ...errors], info: c.info }); files.push(file); console.log(`taken ${file}`); })()); await guard(ctx.close(), 30000).catch(() => {}); break;
    } catch (e) { console.log(`attempt ${tries} of ${file} failed: ${e.message}`); await guard(ctx ? ctx.close() : Promise.resolve(), 20000).catch(() => {});
      if (e.message === 'stalled') { await guard(browser.close(), 20000).catch(() => {}); browser = await chromium.launch(); }
      if (tries === 3) results.push({ file, faults: [`render failed: ${e.message}`] }); }
  }
}

// a run that calls found() twice for one id shows one award
if (!only) { const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 }), page = await ctx.newPage();
  await page.goto(BASE + '?disc=none', { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.demo, null, { timeout: 120000 });
  const r = await page.evaluate(async () => { const a = window.demo.found('b.test', document.querySelector('.t2')), b = window.demo.found('b.test', document.querySelector('.t2'));
    await new Promise((res) => setTimeout(res, 300)); return { first: a, second: b, slips: document.querySelectorAll('.disc-slip').length, rings: document.querySelectorAll('.disc-ring').length, got: window.discovery.got(), share: window.discovery.share() }; });
  results.push({ file: 'twice-for-one-id', faults: r.first === true && r.second === false && r.slips === 1 && r.rings <= 1 ? [] : ['two awards for one id'], info: r }); await ctx.close(); }

// the contact sheet, in order
if (!only && files.length) { const ctx = await browser.newContext({ viewport: { width: 1640, height: 400 }, deviceScaleFactor: 1 }), page = await ctx.newPage();
  const cells = await Promise.all(files.map(async (f) => `<figure><img src="data:image/jpeg;base64,${(await readFile(path.join(OUT, f))).toString('base64')}"><figcaption>${f}</figcaption></figure>`));
  await page.setContent(`<style>body{margin:0;padding:10px;background:#222;font:13px system-ui;color:#eee;display:grid;grid-template-columns:repeat(4,400px);gap:10px}figure{margin:0}img{width:400px;display:block}figcaption{padding:3px 0}</style>${cells.join('')}`);
  await page.waitForTimeout(500); await page.screenshot({ path: path.join(OUT, 'sheet.jpg'), type: 'jpeg', quality: 82, fullPage: true, timeout: 120000 }); await ctx.close(); }

await browser.close(); server.close();
for (const r of results) console.log(`${r.file}: ${r.faults.length ? r.faults.join(' | ') : 'pass'}${r.info ? ' ' + JSON.stringify(r.info) : ''}`);
