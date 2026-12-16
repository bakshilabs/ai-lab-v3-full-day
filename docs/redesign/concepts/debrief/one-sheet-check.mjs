// The check of section 5.4 of docs/redesign/BACKLOG-4-6-SHARED-PLAN.md (12 Dec 2026), shared by every game's quiz-check script.
// measureSheet(page) measures the open question sheet against the pass rules: the question is the first thing on the sheet and the answers are on the same sheet beside
// or below it; nothing on the sheet is cut off or scrolls; Florence's band holds no words (its height is given back, so that the caller can compare the four states);
// and no word is smaller than 14 pixels as drawn (words in the evidence count at the size the evidence is drawn). It gives back { bad: [...], band, scale }.
// contactSheet(browser, dir, names, file) lays the pictures dir/<name>.jpg in rows of four (the four states of a question) into one picture.
import fs from 'fs'; import path from 'path';

export const measureSheet = (page) => page.evaluate(() => {
  const bad = [], R = (e) => e.getBoundingClientRect(), W = innerWidth, H = innerHeight, vis = (e) => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const scr = [...document.querySelectorAll('.dq-q')].pop(); if (!scr) return { bad: ['no question sheet'], band: 0, scale: 1 };
  const sr = R(scr), ask = scr.querySelector('.dq-ask'), body = scr.querySelector('.dq-body'), ev = scr.querySelector('.dq-ev'), evin = scr.querySelector('.dq-evin');
  // 1. the question first, the answers on the same sheet beside or below it
  const kids = [...scr.children].filter((e) => vis(e) && !e.classList.contains('dq-place') && !e.classList.contains('dq-lead'));
  if (kids[0] !== ask) bad.push('the question is not the first thing on the sheet');
  const ar = R(ask); const answers = [...scr.querySelectorAll('.dq-ans')].filter((a) => vis(a) && !a.classList.contains('is-fold') && a.style.display !== 'none');
  for (const a of answers) { const r = R(a); if (r.top < ar.bottom - 1) bad.push(`answer "${a.textContent.trim().slice(0, 20)}" stands above the question`); if (r.left < sr.left - 1 || r.right > sr.right + 1 || r.top < sr.top - 1 || r.bottom > sr.bottom + 1) bad.push(`answer "${a.textContent.trim().slice(0, 20)}" is off the sheet`); }
  // 2. nothing cut off and nothing scrolls
  const view = scr.offsetParent ? R(scr.offsetParent) : { left: 0, top: 0, right: W, bottom: H }, band = document.querySelector('.band');
  const lim = { left: Math.max(0, view.left), top: Math.max(0, view.top), right: Math.min(W, view.right), bottom: Math.min(H, view.bottom, band ? R(band).top : H) };
  if (sr.left < lim.left - 1 || sr.right > lim.right + 1 || sr.top < lim.top - 1 || sr.bottom > lim.bottom + 1) bad.push(`the sheet is cut off (${Math.round(sr.left)},${Math.round(sr.top)},${Math.round(sr.right)},${Math.round(sr.bottom)}; room to ${Math.round(lim.bottom)})`);
  if (scr.scrollHeight > scr.clientHeight + 2 || scr.scrollWidth > scr.clientWidth + 2) bad.push('the sheet scrolls or spills');
  if (document.documentElement.scrollWidth > W + 1 || document.documentElement.scrollHeight > H + 1) bad.push('the page scrolls');
  if (ev && evin) { const er = R(ev); let cut = 0; for (const e of [evin, ...evin.querySelectorAll('*')]) { if (!vis(e)) continue; const q = R(e); if (!q.width || !q.height) continue;
      if (q.left < er.left - 2 || q.right > er.right + 2 || q.top < er.top - 2 || q.bottom > er.bottom + 2) cut++; } if (cut) bad.push(`the evidence is cut off (${cut} parts reach past its edge)`); }
  for (const e of scr.querySelectorAll('.dq-fb, .dq-fb *, .dq-ans, .dq-ask, .dq-lead')) { if (!vis(e)) continue; const r = R(e); if (r.bottom > sr.bottom + 1 || r.right > sr.right + 1) { bad.push(`"${e.textContent.trim().slice(0, 24)}" runs off the sheet`); break; } }
  // 3. the band holds no words
  const say = document.getElementById('say') || document.querySelector('.band .say'); if (say && vis(say) && say.innerText.trim()) bad.push(`the band holds words: "${say.innerText.trim().slice(0, 40)}"`);
  // 4. no word under 14 pixels as drawn
  const scale = ev ? +(ev.dataset.scale || 1) : 1, small = new Set();
  const roots = [scr, ...(band ? [band] : []), ...document.querySelectorAll('.dq-skip')];
  for (const root of roots) for (const e of [root, ...root.querySelectorAll('*')]) { if (!vis(e) || !e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    if (+getComputedStyle(e).opacity === 0 || e.closest('.is-fold')) continue; let op = 1; for (let x = e; x; x = x.parentElement) op *= +getComputedStyle(x).opacity; if (op < 0.05) continue;
    const f = parseFloat(getComputedStyle(e).fontSize) * (evin && evin.contains(e) ? scale : 1); if (f < 13.95) small.add(`${e.textContent.trim().slice(0, 22)} (${f.toFixed(1)}px)`); }
  if (small.size) bad.push(`words under 14px: ${[...small].slice(0, 6).join(' | ')}${small.size > 6 ? ` and ${small.size - 6} more` : ''}`);
  let evMin = 99; if (evin) for (const e of evin.querySelectorAll('*')) { if (vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) evMin = Math.min(evMin, parseFloat(getComputedStyle(e).fontSize)); }
  const evNat = evin ? [Math.round(evin.offsetWidth), Math.round(evin.offsetHeight)] : [0, 0];
  const pics = [...scr.querySelectorAll('.dq-picans')].filter((a) => vis(a) && !a.classList.contains('is-fold') && a.style.display !== 'none').map((a) => Math.round(R(a).width));
  return { bad, band: band ? Math.round(R(band).height) : 0, picMin: pics.length ? Math.min(...pics) : null, scale, evNat, evMin: evMin === 99 ? null : evMin, sheet: [Math.round(sr.left), Math.round(sr.top), Math.round(sr.right), Math.round(sr.bottom)] }; });

export async function contactSheet(browser, dir, names, file, title = '') {
  const p = await browser.newPage({ viewport: { width: 2000, height: 800 }, deviceScaleFactor: 1 });
  const cells = names.map((n) => { const f = path.join(dir, `${n}.jpg`); return fs.existsSync(f) ? `<figure><img src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${n}</figcaption></figure>` : `<figure><div class="miss">missing</div><figcaption>${n}</figcaption></figure>`; }).join('');
  await p.setContent(`<html><body style="margin:0;background:#20242c;width:2000px"><style>body{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px;box-sizing:border-box}h1{grid-column:1/5;margin:4px;font:700 22px sans-serif;color:#f4efe4}figure{margin:0}img{width:100%;display:block}.miss{aspect-ratio:16/9;background:#555;color:#fff;display:grid;place-items:center}figcaption{font:600 17px/1.2 sans-serif;color:#f4efe4;padding:4px 2px 6px}</style>${title ? `<h1>${title}</h1>` : ''}${cells}</body></html>`);
  await p.waitForTimeout(300); await p.screenshot({ path: file, type: 'jpeg', quality: 80, fullPage: true }); await p.close(); return file; }

// runOneSheet(browser, { out, title, open, right, other, next, ready }) takes the pictures of section 5.4 and makes out/sheet-one-sheet.jpg:
// the three questions' four states (asked, hint, another answer, the answer Florence meant) at 1280x720, and question 1's four states at 1366x768.
//   open(context, w, h)   opens the game at its first question and gives back the page
//   right(page, k)        the number of the answer Florence is looking for in question k (0, 1, 2); other(page, k) another answer (by default the first that is not right)
//   next(page, k)         goes on from question k to question k + 1 (by default: presses "Next question" and waits for the next sheet)
//   ready(page, k)        optional: waits until question k can be answered
// It writes the measurements to out/one-sheet.txt and gives back the lines.
export async function runOneSheet(b, { out, title, open, right, other, next, ready }) {
  const names = [], lines = []; let errs = 0;
  const ans = (p, i) => p.locator('.dq-q').last().locator('.dq-ans').nth(i).click({ force: true, timeout: 120000 });
  const goNext = next || (async (p) => { await p.locator('.band button, .dq-btn, .btn').filter({ hasText: /^\s*Next question\s*$/ }).last().click({ force: true, timeout: 120000 });
    await p.waitForFunction(() => document.querySelectorAll('.dq-q').length === 1 && !document.querySelector('.dq-ans:disabled'), null, { timeout: 120000 }); });
  for (const [w, h, qs] of [[1280, 720, 3], [1366, 768, 1]]) { const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const p = await open(ctx, w, h); p.setDefaultTimeout(240000); p.on('pageerror', (e) => { errs++; console.log('ERR', e.message); });
    for (let k = 0; k < qs; k++) { const bands = [];
      const step = async (st, ms) => { const n = `one-${w}x${h}-q${k + 1}-${st}`; await p.waitForTimeout(ms);
        for (let t = 1; t <= 3; t++) { try { await p.screenshot({ path: path.join(out, `${n}.jpg`), type: 'jpeg', quality: 82, timeout: 240000 }); break; } catch (e) { console.log('retry', n, e.message); } }
        const m = await measureSheet(p); bands.push(m.band); names.push(n);
        lines.push(`${n}: ${m.bad.length ? m.bad.join('; ') : 'pass'} (band ${m.band}, evidence drawn at ${m.scale} of ${m.evNat.join('x')} with smallest word ${m.evMin}px, drawn at ${m.evMin ? (m.evMin * m.scale).toFixed(1) : '-'}px, ${m.picMin ? `narrowest picture answer ${m.picMin}px, ` : ''}sheet ${m.sheet})`); console.log(lines[lines.length - 1]); };
      if (ready) await ready(p, k);
      const r = await right(p, k); let o = other ? await other(p, k) : -1; if (o < 0) { const n = await p.locator('.dq-q').last().locator('.dq-ans').count(); const rs = [].concat(r); for (let i = 0; i < n; i++) if (!rs.includes(i)) { o = i; break; } }
      await step('1-asked', k === 0 ? 6000 : 2500);
      await p.locator('.dq-hint').last().click({ force: true }); await step('2-hint', 1200); await p.locator('.dq-hint').last().click({ force: true }); await p.waitForTimeout(300);
      await ans(p, o); await step('3-other', 1200); await ans(p, [].concat(r)[0]); await step('4-meant', 3200);
      if (new Set(bands).size > 1) lines.push(`q${k + 1} at ${w}x${h}: the band's height changes ${bands.join(', ')}`);
      if (k < qs - 1) await goNext(p, k); }
    await ctx.close(); }
  fs.writeFileSync(path.join(out, 'one-sheet.txt'), `${lines.join('\n')}\npage errors: ${errs}\n`);
  console.log(await contactSheet(b, out, names, path.join(out, 'sheet-one-sheet.jpg'), title)); return lines; }
