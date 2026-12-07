// The scan for the button colour audit (7 Dec 2026). It is loaded in front of any existing play script with
//   SCAN_OUT=<file.json> NODE_OPTIONS="--require /home/user/ai-lab-v3-full-day/docs/redesign/button-colour/scan-preload.cjs" node play.mjs ...
// and changes nothing in the script or the game. It adds a small script to every page and frame that notes which elements have a click listener,
// and every two seconds, and before every picture, it looks at every visible element in every frame. It records:
//   - every element with a yellow-family fill (yellow, amber, gold, pale yellow), and whether the child can click it;
//   - every element the child can click, and whether it looks like a button (a yellow fill, or a hard shadow under an outline);
//   - every element that cannot be clicked but has a hard dark drop shadow, which makes it look like a button.
// At the end it writes the list to SCAN_OUT.
const fs = require('fs');
const pw = require('/opt/node-tools/node_modules/playwright');
const OUT = process.env.SCAN_OUT || '/tmp/scan.json';
const found = new Map(); let shots = 0;
const INIT = `(() => {
  if (window.__yscan) return;
  const ael = EventTarget.prototype.addEventListener, K = new Set(['click','pointerdown','mousedown','pointerup','mouseup','touchstart','touchend','dblclick']);
  EventTarget.prototype.addEventListener = function (t, f, o) { try { if (K.has(t) && this instanceof Element) this.__clk = (this.__clk || 0) + 1; } catch (e) {} return ael.call(this, t, f, o); };
  const rgba = (s) => { const m = s && s.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const v = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: v[0], g: v[1], b: v[2], a: v.length > 3 ? v[3] : 1 }; };
  const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
  // yellow family: a hue between 30 and 66 degrees with clear colour in it (pale cream and beige paper are not counted)
  const yellow = (c) => { if (!c || c.a < 0.45) return false; const mx = Math.max(c.r, c.g, c.b), mn = Math.min(c.r, c.g, c.b), ch = mx - mn; if (ch < 45 || mx < 120) return false; let h; if (mx === c.r) h = 60 * (((c.g - c.b) / ch) % 6); else if (mx === c.g) h = 60 * ((c.b - c.r) / ch + 2); else h = 60 * ((c.r - c.g) / ch + 4); if (h < 0) h += 360; return h >= 30 && h <= 66; };
  const colours = (s) => (s.match(/rgba?\\([^)]+\\)/g) || []).map(rgba);
  const hard = (bs) => { if (!bs || bs === 'none') return false; return bs.split(/,(?![^(]*\\))/).some((one) => { const c = rgba(one); const nums = one.replace(/rgba?\\([^)]*\\)/, '').trim().split(/\\s+/).map(parseFloat); if (one.includes('inset')) return false; const [x = 0, y = 0, blur = 0] = nums; return c && c.a >= 0.6 && blur <= 1 && (Math.abs(y) >= 3 || Math.abs(x) >= 3) && Math.max(c.r, c.g, c.b) < 110; }); };
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/).slice(0, 4).join('.') : '');
  const path = (el) => { const p = []; let e = el; for (let i = 0; i < 3 && e && e !== document.body; i++, e = e.parentElement) p.unshift(name(e)); return p.join(' > '); };
  const native = (el) => el.matches('button, a[href], input, select, textarea, summary, [role=button], [role=link], [role=tab], [role=checkbox], [role=radio], [role=option]');
  const own = (el) => !!(el.__clk || el.onclick || el.onpointerdown || el.onmousedown || el.onpointerup);
  function click(el, cs) {
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') return 'svg-part';
    if (cs.pointerEvents === 'none') return 'none';
    if (native(el)) return el.disabled ? 'disabled' : 'button';
    if (own(el)) return 'handler';
    const anc = el.parentElement && el.parentElement.closest('button, a[href], [role=button]'); if (anc) return anc.disabled ? 'disabled' : 'inside';
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) if (own(e) && getComputedStyle(e).cursor === 'pointer') return 'inside';
    if (cs.cursor === 'pointer') return 'pointer-only';
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) if (own(e)) return 'none (an ancestor ' + name(e) + ' listens)';
    return 'none';
  }
  window.__yscan = () => {
    const out = [], W = innerWidth, H = innerHeight, step = (document.getElementById('step') || {}).textContent || '';
    for (const el of document.querySelectorAll('body *')) {
      const t = el.tagName.toLowerCase(); if (t === 'canvas' || t === 'script' || t === 'style' || t === 'iframe' || t === 'br') continue;
      if (el.closest('svg') && t !== 'svg') continue;
      const r = el.getBoundingClientRect(); if (r.width < 6 || r.height < 6 || r.right < 0 || r.bottom < 0 || r.left > W || r.top > H) continue;
      if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const cs = getComputedStyle(el), bg = rgba(cs.backgroundColor), grad = colours(cs.backgroundImage);
      const y = yellow(bg) ? hex(bg) : (grad.find(yellow) ? 'gradient ' + hex(grad.find(yellow)) : '');
      const c = click(el, cs), isClick = c === 'button' || c === 'handler' || c === 'pointer-only', sh = hard(cs.boxShadow);
      const text = (el.innerText || el.getAttribute('aria-label') || '').replace(/\\s+/g, ' ').trim().slice(0, 70);
      const fs = parseFloat(cs.fontSize);
      if (y) out.push({ kind: 'yellow', el: path(el), text, fill: y, click: c, shadow: sh, cursor: cs.cursor, fs, step });
      else if (isClick && !sh && !y) out.push({ kind: 'clickable-plain', el: path(el), text, fill: bg && bg.a > 0.05 ? hex(bg) : 'none', click: c, shadow: sh, cursor: cs.cursor, fs, border: cs.borderTopWidth + ' ' + cs.borderTopStyle, kids: !!el.querySelector('button, [role=button]'), step });
      else if (!isClick && c !== 'inside' && c !== 'disabled' && sh) out.push({ kind: 'plain-with-hard-shadow', el: path(el), text, fill: bg && bg.a > 0.05 ? hex(bg) : 'none', click: c, shadow: sh, cursor: cs.cursor, fs, step });
    }
    return out;
  };
})();`;
async function sweep(page, why) {
  for (const f of page.frames()) {
    let list; try { list = await f.evaluate('window.__yscan ? window.__yscan() : []'); } catch (e) { continue; }
    const u = f.url().replace(/^https?:\/\/[^/]+/, '').split('?')[0];
    for (const x of list) { const k = [u, x.kind, x.el, x.text, x.fill, x.click].join('|'); if (!found.has(k)) found.set(k, { page: u, ...x, first: why }); }
  }
}
function save() { fs.writeFileSync(OUT, JSON.stringify([...found.values()], null, 1)); }
process.on('exit', save);
const pages = new WeakSet();
function watch(page) {
  if (pages.has(page)) return; pages.add(page);
  const shot = page.screenshot.bind(page);
  page.screenshot = async (o) => { try { await sweep(page, 'picture ' + (o && o.path ? require('path').basename(o.path) : ++shots)); } catch (e) {} return shot(o); };
  const timer = setInterval(() => { if (page.isClosed()) return clearInterval(timer); sweep(page, 'poll').catch(() => {}); save(); }, 2000); timer.unref();
}
function wrapContext(ctx) { if (ctx.__w) return ctx; ctx.__w = 1; ctx.addInitScript(INIT); ctx.pages().forEach(watch); ctx.on('page', watch); const np = ctx.newPage.bind(ctx); ctx.newPage = async (...a) => { const p = await np(...a); watch(p); return p; }; return ctx; }
function wrapBrowser(b) { const nc = b.newContext.bind(b); b.newContext = async (...a) => wrapContext(await nc(...a)); const np = b.newPage.bind(b); b.newPage = async (...a) => { const p = await np(...a); wrapContext(p.context()); await p.context().addInitScript(INIT).catch(() => {}); watch(p); return p; }; return b; }
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async (...a) => wrapBrowser(await launch(...a));
