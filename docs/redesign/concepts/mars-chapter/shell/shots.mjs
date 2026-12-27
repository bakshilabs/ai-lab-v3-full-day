// shots.mjs: the shell's sample pictures at both laptop sizes, one after another, and one contact sheet for each size.
//   NODE_PATH=$(npm root -g) node shots.mjs [only=03] [out=pictures]
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { serve, browser, HERE, errorsOf } from './serve.mjs';
const A = Object.fromEntries(process.argv.slice(2).map((a) => a.split('='))), OUT = path.join(HERE, A.out || 'pictures'); await mkdir(OUT, { recursive: true });
const next = (p) => p.click('#tray .btn.sun');
const LIST = [
  ['01-figures', 'view=figures'], ['02-paused', 'view=figures&run=45&paused'],
  ['03-postcard-no-stamp', 'view=reveal&stamped=0'], ['04-postcard-before-stamp', 'view=reveal&stamped=1'],
  ['05-stamp-beside-yellow-button', 'view=reveal&stamped=1', async (p) => { await next(p); await p.waitForFunction(() => window.demo.r.stage === 2 && window.demo.r.over); await p.waitForTimeout(800); await p.evaluate(() => window.demo.r.turn()); await p.waitForTimeout(900);
    await p.evaluate(() => { const s = document.querySelector('.ms-front .ms-stamp').getBoundingClientRect(), v = document.querySelector('.ms-cover'), b = document.createElement('button'); b.className = 'btn sun'; b.textContent = 'Next'; b.style.cssText = `position:absolute;z-index:99;left:${s.right + 14}px;top:${s.top + 26}px`; v.append(b); }); }],
  ['06-fact-side', 'view=reveal&stamped=1', async (p) => { await next(p); await p.waitForFunction(() => window.demo.r.over); await p.waitForTimeout(900); }],
  ['07-reduced-motion', 'view=reveal&stamped=1', async (p) => { await next(p); await p.waitForTimeout(400); }, { reducedMotion: 'reduce' }],
  ['08-three-choices', 'view=choices'], ['09-replay-question', 'view=choices', (p) => p.click('text=Replay Mission')],
  ['10-my-discoveries', 'view=choices', async (p) => { await p.evaluate(() => localStorage.setItem('marssignal.rewards.v1', JSON.stringify({ attempt: 1, complete: true, badge: 'x', postcard: true, stamp: true }))); await p.click('text=My Discoveries'); }],
  ['11-creative-frame', 'view=creative', async (p) => { for (const i of [1, 3, 3, 6]) await p.click(`.demo-block >> nth=${i}`); }], ['12-creative-reset', 'view=creative', async (p) => { await p.click('.demo-block >> nth=2'); await p.click('text=Start again'); }],
  ['13-crest', 'view=crest'],
];
const S = await serve(9530), b = await browser(); let bad = 0;
for (const [w, h] of [[1280, 720], [1366, 768]]) { const made = [];
  for (const [name, q, go, o] of LIST) { if (A.only && !name.startsWith(A.only)) continue; const file = path.join(OUT, `${name}-${w}x${h}.jpg`);
    for (let t = 1; t <= 3; t++) { const c = await b.newContext({ viewport: { width: w, height: h }, ...o }), p = await c.newPage(), e = errorsOf(p); try {
      await p.goto(`${S.url}?${q}`, { timeout: 120000 }); await p.waitForFunction(() => window.demo && window.demo.ready, null, { timeout: 120000 }); await p.waitForTimeout(700); if (go) await go(p); await p.waitForTimeout(350); await p.mouse.move(5, h - 5); await p.screenshot({ path: file, type: 'jpeg', quality: 88, timeout: 120000 });
      const cut = await p.evaluate(() => [...document.querySelectorAll('.ms-sheet, .ms-slip, .ms-back .paper')].filter((s) => s.scrollHeight > s.clientHeight + 1 || s.scrollWidth > s.clientWidth + 1).map((s) => s.className).concat([...document.querySelectorAll('.ms-reveal')].flatMap((s) => { const r = s.getBoundingClientRect(); return [...s.querySelectorAll('.ms-right > *, .ms-title, .ms-under > *')].filter((k) => { const q = k.getBoundingClientRect(); return q.height && (q.bottom > r.bottom - 4 || q.top < r.top + 4); }).map((k) => k.className || k.tagName); }))); if (cut.length) { bad++; console.log(`WORDS OR PARTS DO NOT FIT in ${name} ${w}: ${cut}`); }
      if (e.length) { bad++; console.log(`errors in ${name} ${w}: ${e.join(' | ')}`); } console.log('made', path.basename(file), Math.round((await stat(file)).size / 1024), 'KB'); made.push([name, file]); await c.close(); break; } catch (x) { console.log(`try ${t} of ${name} failed: ${x.message.split('\n')[0]}`); await c.close(); if (t === 3) bad++; } } }
  if (!A.only) { const p = await b.newPage({ viewport: { width: 1500, height: 900 } }); const im = await Promise.all(made.map(async ([n, f]) => `<figure><img src="data:image/jpeg;base64,${(await readFile(f)).toString('base64')}"><figcaption>${n}</figcaption></figure>`)); await p.setContent(`<style>body{margin:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font:14px sans-serif}figure{margin:0}img{width:100%;display:block}</style>${im.join('')}`); await p.screenshot({ path: path.join(OUT, `contact-${w}x${h}.jpg`), type: 'jpeg', quality: 85, fullPage: true }); await p.close(); } }
await b.close(); S.close(); console.log(bad ? `${bad} fault(s)` : 'no faults'); process.exit(bad ? 1 : 0);
