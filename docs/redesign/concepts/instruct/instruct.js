// instruct.js: instructions that the child moves through (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 4).
// The rule (section 4.2): no sentence that a child needs is ever replaced by a timer. Words change only when the child presses something.
//
//   pages(list, opts)  a short run of instruction pages in Florence's band; resolves when the child presses the last page's button
//   hold(words, opts)  one sentence in the middle of play with one button; resolves when the button is pressed
//   point(thing)       a teal dashed ring round an element or a place in page pixels, with a slow pulse; point(null) takes it away
//   ghost(steps)       a drawn pointer for a "Show me" demonstration (optional helper)
//   cancel()           ends a run that is showing (for a level that starts again part-way); the run's promise resolves with 'cancelled'
//   forget(key)        forgets that a run was read to its end (for "Start a new game"); forget() forgets every run
//
// This file writes no sentence of its own. Its only words are the four in WORDS, which the game may replace with opts.words.
// It needs nothing but the page: the game hands it its own functions for Florence's words, the band's buttons and a button.
// It loads instruct.css by itself.

const sheet = document.createElement('link'); sheet.rel = 'stylesheet'; sheet.href = new URL('./instruct.css', import.meta.url).href; document.head.append(sheet);

// the only words of the module (section 4.4); the Sonnet writer may give others, which a game passes as opts.words
export const WORDS = { next: 'Next', back: 'Back', showMe: 'Show me', skip: 'Skip the instructions' };

const KEY = 'instruct:seen:';
const store = {
  get(k) { try { return localStorage.getItem(KEY + k) === '1'; } catch (e) { return false; } },
  set(k) { try { localStorage.setItem(KEY + k, '1'); } catch (e) { /* the device keeps nothing; the run simply has no skip next time */ } },
};
export function forget(k) { try { if (k) { localStorage.removeItem(KEY + k); return; } for (let i = localStorage.length - 1; i >= 0; i--) { const n = localStorage.key(i); if (n && n.startsWith(KEY)) localStorage.removeItem(n); } } catch (e) { /* nothing kept */ } }

// ---- the state of the body: data-instruct="on" while pages show (the picture cannot be pressed), "try" on a tryIt page ----------------------------
const body = () => document.body;
function setMode(m) { if (m) body().dataset.instruct = m; else delete body().dataset.instruct; }

// While pages show, a press in the picture (#view) does nothing. The pointer still moves over the picture, so the toys still wobble when the pointer
// passes over them; only the press is held back. The round map button (.press-corner) always works, so that the child can always leave.
// On a tryIt page the 3D picture (the canvas) and anything marked data-instruct-try take presses again; the level decides that only its practice
// thing answers. Anything marked data-instruct-free always takes presses.
const FREE = '.press-corner, [data-instruct-free]';
function blocked(t) {
  const m = body() && body().dataset.instruct; if (!m || !(t instanceof Element)) return false;
  const view = t.closest('#view'); if (!view || t.closest(FREE)) return false;
  if (m === 'on') return true;
  if (m === 'try') return !(t.closest('[data-instruct-try]') || t.tagName === 'CANVAS');
  return false;
}
for (const type of ['click', 'dblclick', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'contextmenu']) {
  window.addEventListener(type, (e) => { if (blocked(e.target)) { e.stopImmediatePropagation(); if (type !== 'pointerdown') e.preventDefault(); } }, true);
}

// ---- point(): the teal dashed ring ----------------------------------------------------------------------------------------------------------
// thing: an element; or a place in page pixels { x, y, r } (a circle) or { x, y, w, h } (an oval centred on x, y); or a function that gives either,
// asked again every frame (for a place in a 3D picture that the camera moves past); or a list of these for several rings; or null to take them away.
// opts.pad: how far the ring stands outside an element (pixels, default 10).
let rings = [], ringLoop = 0;
function layer() { let L = document.getElementById('ins-rings'); if (!L) { L = document.createElement('div'); L.id = 'ins-rings'; L.setAttribute('aria-hidden', 'true'); body().append(L); } return L; }
function boxOf(t, pad) {
  const v = typeof t === 'function' ? t() : t; if (!v) return null;
  if (v instanceof Element) { if (!v.isConnected) return null; const r = v.getBoundingClientRect(); if (r.width < 1 && r.height < 1) return null; return { x: r.left - pad, y: r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 }; }
  if (Number.isFinite(v.x) && Number.isFinite(v.y)) { const w = Number.isFinite(v.w) ? v.w : (v.r || 40) * 2, h = Number.isFinite(v.h) ? v.h : (v.r || 40) * 2; return { x: v.x - w / 2, y: v.y - h / 2, w, h }; }
  return null;
}
function placeRings() {
  for (const g of rings) { const b = boxOf(g.t, g.pad); if (!b) { g.el.style.display = 'none'; continue; }
    g.el.style.display = ''; g.el.style.left = `${b.x}px`; g.el.style.top = `${b.y}px`; g.el.style.width = `${b.w}px`; g.el.style.height = `${b.h}px`; }
  ringLoop = rings.length ? requestAnimationFrame(placeRings) : 0;
}
export function point(thing, { pad = 10 } = {}) {
  for (const g of rings) g.el.remove(); rings = []; cancelAnimationFrame(ringLoop); ringLoop = 0;
  if (thing == null) return;
  const list = Array.isArray(thing) ? thing : [thing], L = layer();
  for (const t of list) { if (t == null) continue; const el = document.createElement('div'); el.className = 'ins-ring'; L.append(el); rings.push({ t, pad, el }); }
  placeRings();
}

// ---- ghost(): a drawn pointer for a demonstration ----------------------------------------------------------------------------------------------
// steps: a list of { at, press, hold, then, ms }. at is an element or a place { x, y } in page pixels (or a function giving one); the pointer glides
// there in ms milliseconds (default 700). press: true shows a press there; hold: a number of milliseconds to keep the button down (a ring fills
// round the pointer while it is held). then(): called at the moment of the press, so that the level can make the thing answer as it would to the
// child. The pointer goes when the steps are done. Resolves when it has gone.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const where = (a) => { const v = typeof a === 'function' ? a() : a; if (!v) return null; if (v instanceof Element) { const r = v.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; } return { x: v.x, y: v.y }; };
const ARROW = '<svg viewBox="0 0 32 40" width="34" height="42" aria-hidden="true"><path d="M3 2 L3 31 L10.5 24.5 L15.5 36 L21 33.6 L16 22.4 L26 22 Z" fill="#fff" stroke="#1f2a44" stroke-width="2.6" stroke-linejoin="round"/></svg>';
export async function ghost(steps = []) {
  const g = document.createElement('div'); g.className = 'ins-ghost'; g.innerHTML = `${ARROW}<i class="ins-fill"></i>`; layer().append(g);
  const first = steps.length ? where(steps[0].at) : null; const start = first ? { x: first.x + 120, y: first.y + 90 } : { x: innerWidth / 2, y: innerHeight / 2 };
  g.style.transform = `translate(${start.x}px, ${start.y}px)`; await wait(40); g.classList.add('in');
  for (const s of steps) {
    const p = where(s.at); if (!p) continue; const ms = s.ms ?? 700;
    g.style.transition = `transform ${ms}ms cubic-bezier(0.65, 0, 0.35, 1), opacity .25s`; g.style.transform = `translate(${p.x}px, ${p.y}px)`; await wait(ms + 60);
    if (s.press || s.hold) {
      g.classList.add('down'); const tap = document.createElement('i'); tap.className = 'ins-tap'; tap.style.left = `${p.x}px`; tap.style.top = `${p.y}px`; layer().append(tap); setTimeout(() => tap.remove(), 800);
      if (s.hold) { g.style.setProperty('--hold', `${s.hold}ms`); g.classList.add('holding'); await wait(s.hold); }
      if (s.then) { try { await s.then(); } catch (e) { /* the demonstration goes on */ } }
      await wait(s.hold ? 120 : 220); g.classList.remove('down', 'holding');
    } else if (s.then) { try { await s.then(); } catch (e) { /* the demonstration goes on */ } }
    await wait(s.after ?? 250);
  }
  g.classList.remove('in'); await wait(300); g.remove();
}

// ---- pages() ------------------------------------------------------------------------------------------------------------------------------
// list: up to five pages, each { say: [one or two sentences], show(), hide(), tryIt: { ready(), showMe() } }.
// opts:
//   say(paragraphs)            the game's own function that puts Florence's words in the band (it is given one array)
//   tray(elements)             the game's own function that puts these elements in the band's tray, in place of what was there
//   button(label, cls, onPress) the game's own function that makes a button (level-kit's btn)
//   last                       the words on the last page's button (the level's own starting words); without it the last button says "Next"
//   seen                       a name for this run; when given, the device remembers that the run was read to its end, and a later play offers the skip
//   nextClass                  the classes that make the game's main yellow button (default 'sun')
//   words                      { next, back, showMe, skip } to replace the module's words
// Resolves with 'done' (the last button), 'skipped' (the skip) or 'cancelled' (cancel(), or a new run started over this one).
let current = null;
export function cancel() { if (current) current.end('cancelled'); }

export function pages(list, opts = {}) {
  if (current) current.end('cancelled');
  const { say, tray, button, last = null, seen = null, nextClass = 'sun' } = opts, W = { ...WORDS, ...(opts.words || {}) };
  if (typeof say !== 'function' || typeof tray !== 'function' || typeof button !== 'function') throw new Error('instruct.pages needs say, tray and button');
  const P = (list || []).filter(Boolean), n = P.length;
  if (!n) return Promise.resolve('done');
  if (n > 5) console.warn(`instruct.pages: ${n} pages; the plan allows at most five (section 4.3)`);
  const seenBefore = seen ? store.get(seen) : false;
  let i = -1, over = false, poll = 0, busy = false; const opened = new Array(n).fill(false), playing = new Array(n).fill(false);
  let resolve; const done = new Promise((r) => { resolve = r; });

  const safe = (f) => { if (typeof f !== 'function') return undefined; try { return f(); } catch (e) { console.error(e); return undefined; } };
  const small = (label, kind, fn) => { const b = button(label, `ins-small ins-${kind}`, fn); b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.instruct = kind; return b; };
  const dots = () => { const d = document.createElement('span'); d.className = 'ins-dots'; d.setAttribute('aria-hidden', 'true'); for (let k = 0; k < n; k++) { const e = document.createElement('i'); if (k === i) e.className = 'on'; d.append(e); } return d; };

  function drawTray() {
    if (over) return; const p = P[i], els = [];
    if (i === 0 && seenBefore) els.push(small(W.skip, 'skip', () => end('skipped')));
    if (i > 0) els.push(small(W.back, 'back', () => go(i - 1)));
    if (n > 1) els.push(dots());
    if (p.tryIt && !opened[i] && safe(p.tryIt.ready)) opened[i] = true;
    if (p.tryIt && !opened[i]) {
      const b = button(W.showMe, 'ins-showme', async () => {
        if (busy || playing[i] || over) return; const me = i; playing[me] = true; b.classList.add('ins-playing');
        try { await safe(p.tryIt.showMe); } finally { playing[me] = false; if (!over && i === me) { opened[me] = true; drawTray(); } }
      });
      // on a tryIt page the most likely next press is the practice thing in the picture, so "Show me" is still: the main button's size and yellow,
      // with no turning outline and no shine (main session, 12 Dec 2026). It is not 'sun', so no game's code chooses it as the next press
      b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no';
      b.dataset.instruct = 'showme'; if (playing[i]) b.classList.add('ins-playing'); els.push(b);
    } else {
      const isLast = i === n - 1, b = button(isLast && last ? last : W.next, `${nextClass} ins-next`, () => { if (isLast) end('done'); else go(i + 1); });
      b.dataset.instruct = isLast ? 'last' : 'next'; els.push(b);
    }
    tray(els);
  }

  function go(k) {
    if (over || busy || k < 0 || k >= n || k === i) return; busy = true;
    if (i >= 0) safe(P[i].hide);
    i = k; const p = P[i];
    setMode(p.tryIt ? 'try' : 'on');
    say([].concat(p.say || []));
    drawTray();
    safe(p.show);
    busy = false;
  }

  function end(how) {
    if (over) return; over = true; clearInterval(poll);
    if (i >= 0) safe(P[i].hide);
    point(null); setMode(null);
    if (how !== 'cancelled') { tray([]); if (seen) store.set(seen); }
    if (current === run) current = null;
    resolve(how);
  }

  // a tryIt page waits for ready(); the moment it is true, "Next" takes the place of "Show me" (nothing else on the page changes)
  poll = setInterval(() => { if (over || i < 0) return; const p = P[i]; if (p.tryIt && !opened[i] && !playing[i] && safe(p.tryIt.ready)) { opened[i] = true; drawTray(); } }, 150);

  const run = { end }; current = run;
  go(0);
  return done;
}

// ---- hold() -------------------------------------------------------------------------------------------------------------------------------
// One or two sentences in the middle of play, and one button; resolves when the button is pressed. It replaces every place where words were shown,
// a fixed wait followed and the words were then replaced. opts: say, tray, button as for pages(); next: the words on the button (default "Next");
// cls: the button's classes (default 'sun'). The picture is not held back: hold() only waits for the press.
export function hold(words, opts = {}) {
  const { say, tray, button, cls = 'sun' } = opts, label = opts.next || (opts.words && opts.words.next) || WORDS.next;
  if (typeof say !== 'function' || typeof tray !== 'function' || typeof button !== 'function') throw new Error('instruct.hold needs say, tray and button');
  return new Promise((resolve) => {
    let gone = false;
    say([].concat(words || []));
    const b = button(label, `${cls} ins-next`, () => { if (gone) return; gone = true; tray([]); resolve(); });
    b.dataset.instruct = 'hold'; tray([b]);
  });
}
