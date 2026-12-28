// Discoveries: Florence's discovery glass, the award of a discovery and the discovery book. The fact is on the postcard now (../explorer/reveal.js), so there is no fact card here.
// Built from section 1 of docs/redesign/BACKLOG-4-6-SHARED-PLAN.md (12 December 2026). The interface is section 1.1 of that plan; README.md in this folder
// repeats it word for word. This file depends on nothing else. Without a game's own sounds it plays the level kit's sounds (../level-kit/sound.js), which it
// loads only when a sound is first wanted, so the module still works where the kit is missing (then it is silent).
// The child never sees the word "points", a number, a fraction, a bar with a scale or a total (section 1.2). Nothing that cannot be pressed is yellow.
// Every word in WORDS is a placeholder or a working name until the Sonnet writer's words are in (NEW-WORDS.md lists each one).

export const WORDS = {
  glassSays: 'Your discoveries',                                         // under the pointer, above the glass (1.2; working name)
  myDiscoveries: 'My discoveries',                                       // the button on the game's map (1.5; working name)
  bookTitle: 'Your discovery book',                                      // 1.5; the writer's words, as the games' ledgers have them
  closeBook: 'Close the book',                                           // the one yellow button that closes the book (1.5)
};
const words = (D) => ({ ...WORDS, ...((D && D.words) || {}) });

const TEAL = '#16a3a3', INK = '#1f2a44';
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
// overlays (the ring, the dot, the slip and the book) go inside the kit's page element (.ui) when there is one, because the kit's button look applies only inside it
const host = () => document.querySelector('.ui') || document.body;

// ---- the small pictures of the three kinds (1.3): an eye for notice, two things side by side for test, an arrow that bends upward for improve ----
const KIND = {
  notice: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12c3-5 7-7.5 10-7.5S19 7 22 12c-3 5-7 7.5-10 7.5S5 17 2 12z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.6" fill="currentColor"/></svg>',
  test: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="8" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="13.5" y="6" width="8" height="12" rx="2" fill="currentColor"/></svg>',
  improve: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19c6 0 11-3 13.5-11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M11.5 8.5 17 4.5l2.5 6.3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const kindPic = (k) => KIND[k] || KIND.notice;

// ---- sounds (1.3): the game's own, or the level kit's ----
let KIT = null;
const kit = () => KIT || (KIT = import(new URL('../level-kit/sound.js', import.meta.url).href).catch(() => ({})));
let SOUND = null;   // the sounds the game passed last: { found, improve }
const takeSound = (o) => { if (o && o.sound) SOUND = { ...(SOUND || {}), ...o.sound }; };
const safe = (fn) => { try { fn(); } catch (e) { /* no sound */ } };
const sound = {
  found() { if (SOUND && SOUND.found) return safe(SOUND.found); kit().then((k) => { if (!k.beep) return; safe(() => k.beep(784, 0.12)); setTimeout(() => safe(() => k.beep(1047, 0.14)), 90); }); },
  improve() { if (SOUND && SOUND.improve) return safe(SOUND.improve); kit().then((k) => { if (!k.beep) return; safe(() => k.beep(784, 0.12)); setTimeout(() => safe(() => k.beep(1047, 0.14)), 90); setTimeout(() => safe(() => k.chime && k.chime()), 270); }); },
  soft() { kit().then((k) => safe(() => k.beep && k.beep(560, 0.09))); },   // the soft note of a toy, as the debrief's toys use it
};

// ---- the record on the device (1.7) ----
// One entry under the ledger's key: { v: 1, got: { id: 1 }, card: 0 or 1, told: 0 or 1 }. Every read and write is inside try and catch; if the device's memory
// is off, the same thing is kept in memory for the page's life. ?disc=none, ?disc=75 and ?disc=all behave as if nothing, the first 75 worth or everything
// had been found, and never write to the device.
const MEM = {};
let STORE_OK = true;
const OVR = (() => { try { const v = new URLSearchParams(location.search).get('disc'); return ['none', '75', 'all'].includes(v) ? v : null; } catch (e) { return null; } })();
const blank = () => ({ v: 1, got: {}, card: 0, told: 0 });
function seeded(D, how) { const st = blank(); if (how === 'none') return st; let sum = 0;
  for (const e of D.events) { if (how === '75' && sum >= 75) break; st.got[e.id] = 1; sum += e.points; } return st; }
function clean(o) { const st = blank(); if (o && typeof o === 'object') { if (o.got && typeof o.got === 'object') for (const k of Object.keys(o.got)) if (o.got[k]) st.got[k] = 1; st.card = o.card ? 1 : 0; st.told = o.told ? 1 : 0; } return st; }
function read(D) {
  if (OVR) return MEM[D.key] || (MEM[D.key] = seeded(D, OVR));
  if (STORE_OK) { try { const s = localStorage.getItem(D.key); const st = s ? clean(JSON.parse(s)) : blank(); MEM[D.key] = st; return st; } catch (e) { STORE_OK = false; } }
  return MEM[D.key] || (MEM[D.key] = blank());
}
function write(D, st) { MEM[D.key] = st; if (OVR || !STORE_OK) return; try { localStorage.setItem(D.key, JSON.stringify(st)); } catch (e) { STORE_OK = false; } }
function forget(D) { MEM[D.key] = blank(); if (OVR || !STORE_OK) return; try { localStorage.removeItem(D.key); } catch (e) { STORE_OK = false; } }

const shareOf = (D, st) => Math.min(1, D.events.reduce((s, e) => s + (st.got[e.id] ? e.points : 0), 0) / 100);

// ---- the ledger's rules (1.1): the first three are checked, and a warning goes to the console when one is broken ----
const CHECKED = new WeakSet();
function check(D) {
  if (!D || CHECKED.has(D)) return; CHECKED.add(D);
  const ev = D.events || [], sum = ev.reduce((s, e) => s + (+e.points || 0), 0), seen = new Set();
  if (sum !== 100) console.warn(`discovery: the ledger of ${D.game} adds up to ${sum}, not 100`);
  for (const e of ev) { if (seen.has(e.id)) console.warn(`discovery: the id ${e.id} is used more than once in ${D.game}`); seen.add(e.id);
    if (!e.why) console.warn(`discovery: the event ${e.id} in ${D.game} needs a why`); }
}

// ---- for the play scripts only: window.discovery gives got(), share() and last ----
let LAST = null, CUR = null;
function expose(D) { CUR = D; if (typeof window === 'undefined') return;
  window.discovery = { get last() { return LAST; }, got: () => (CUR ? Object.keys(read(CUR).got) : []), share: () => (CUR ? shareOf(CUR, read(CUR)) : 0) }; }

// ---- the discovery glass (1.2) ----
// Lens centre (24, 22), radius 13 in a box of 52; the rim fills clockwise from the top; the small card stands just outside the rim at three quarters of the way round
const GLASS_SVG = `<svg viewBox="0 0 52 52" aria-hidden="true">
  <rect class="dg-mini" x="1.4" y="17.6" width="6.4" height="8.8" rx="1.2" transform="rotate(-8 4.6 22)"/>
  <path d="M33.6 31.6 45.5 43.5" stroke="${INK}" stroke-width="5.2" stroke-linecap="round"/>
  <circle cx="24" cy="22" r="13" fill="#eaf6f7"/>
  <circle cx="24" cy="22" r="13" fill="none" stroke="#c9d4d8" stroke-width="4"/>
  <circle class="dg-rim" cx="24" cy="22" r="13" fill="none" stroke="${TEAL}" stroke-width="4" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 24 22)"/>
  <path class="dg-spark" d="M24 14.5l1.9 5.6 5.6 1.9-5.6 1.9-1.9 5.6-1.9-5.6-5.6-1.9 5.6-1.9z" fill="${TEAL}"/>
</svg>`;
let SLIP_SIDE = 'left';
const glassIn = (root = document) => root.querySelector('.disc-glass');

function makeGlass(D) {
  const g = el('div', 'disc-glass', GLASS_SVG + `<span class="disc-says">${esc(words(D).glassSays)}</span>`);
  g.dataset.toy = ''; g.setAttribute('role', 'img');
  const play = (cls) => { g.classList.remove('dg-wobble', 'dg-hop'); void g.offsetWidth; g.classList.add(cls); };
  g.addEventListener('pointerenter', () => { g.classList.add('dg-tell'); play('dg-wobble'); sound.soft(); });
  g.addEventListener('pointerleave', () => g.classList.remove('dg-tell'));
  g.addEventListener('click', () => { play('dg-hop'); sound.soft(); });
  g.addEventListener('animationend', () => g.classList.remove('dg-wobble', 'dg-hop'));
  return g;
}
// draws the glass from the device: the rim by the share found, the small card teal from three quarters, the spark when full
function drawGlass(g, D, st = read(D)) { if (!g) return; const s = shareOf(D, st);
  g.querySelector('.dg-rim').setAttribute('stroke-dasharray', s >= 1 ? '100 0' : `${(s * 100).toFixed(2)} 100`);
  g.classList.toggle('dg-three', s >= 0.75); g.classList.toggle('dg-full', s >= 1);
  g.setAttribute('aria-label', words(D).glassSays); }

export function glass(D, o = {}) {
  check(D); expose(D); takeSound(o); if (o.slip) SLIP_SIDE = o.slip === 'right' ? 'right' : o.slip === 'top' ? 'top' : 'left';
  if (typeof document === 'undefined') return null;
  const band = o.band || document.querySelector('.band'); if (!band) return null;
  let g = band.querySelector(':scope > .disc-glass');
  if (!g) { g = makeGlass(D); band.append(g); }
  if ('show' in o) g.hidden = !o.show;
  drawGlass(g, D); return g;
}

// ---- an award (1.3) ----
const pointOf = (at) => { if (!at) return null; if (Array.isArray(at)) return { x: at[0], y: at[1] };
  if (at.getBoundingClientRect) { const r = at.getBoundingClientRect(); if (r.width || r.height) return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; } return null; };
const lensOf = (g) => { const r = g.getBoundingClientRect(); return { x: r.left + r.width * 24 / 52, y: r.top + r.height * 22 / 52 }; };
const shown = (g) => g && !g.hidden && g.getClientRects().length > 0;

function ring(p) { const r = el('div', 'disc-ring'); r.style.left = `${p.x}px`; r.style.top = `${p.y}px`; host().append(r);
  const a = r.animate([{ width: '48px', height: '48px', opacity: 1 }, { width: '82px', height: '82px', opacity: 0.8, offset: 0.55 }, { width: '96px', height: '96px', opacity: 0 }], { duration: 500, easing: 'linear', fill: 'forwards' });
  a.onfinish = () => r.remove(); }
function fly(p, q) { return new Promise((res) => { const d = el('div', 'disc-dot'); host().append(d);
  const lift = Math.min(160, 60 + Math.hypot(q.x - p.x, q.y - p.y) * 0.25), cx = (p.x + q.x) / 2, cy = Math.min(p.y, q.y) - lift, frames = [];
  for (let i = 0; i <= 16; i++) { const t = i / 16, u = 1 - t; frames.push({ transform: `translate(${u * u * p.x + 2 * u * t * cx + t * t * q.x - 6}px, ${u * u * p.y + 2 * u * t * cy + t * t * q.y - 6}px)`, offset: t }); }
  const a = d.animate(frames, { duration: 600, easing: 'cubic-bezier(.45,.05,.45,1)', fill: 'forwards' });
  a.onfinish = () => { d.remove(); res(); }; }); }
function pop(g, D, ev) { if (ev) (ev.kind === 'improve' ? sound.improve : sound.found)();
  if (!shown(g)) return; if (!reduced()) g.querySelector('svg').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)', offset: 0.4 }, { transform: 'scale(1)' }], { duration: 460, easing: 'ease-out' });
  drawGlass(g, D); }

// the slip of paper (1.3, 4 and 5): one at a time; a second waits while the first leaves after one and a half more seconds
let SLIP = null; const QUEUE = []; let PTR = { x: -1, y: -1 };
if (typeof document !== 'undefined') document.addEventListener('pointermove', (e) => { PTR = { x: e.clientX, y: e.clientY }; }, { passive: true, capture: true });
const under = (node) => { const r = node.getBoundingClientRect(); return PTR.x >= r.left && PTR.x <= r.right && PTR.y >= r.top && PTR.y <= r.bottom; };
function placeSlip(s) { const band = document.querySelector('.band'), view = document.getElementById('view') || (band && band.previousElementSibling),
    vr = view ? view.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, width: innerWidth }, top = band ? band.getBoundingClientRect().top : innerHeight;
  // (14 Dec 2026) slip: 'top' puts the slip at the top left of the picture, just to the right of the round map button in the corner (48 pixels, 14 from
  // the edges, pressable/pressable.css) and level with its middle; the default ('left') and 'right' stand at the foot of the picture as before
  if (s.dataset.side === 'top') { s.style.top = `${vr.top + 38}px`; s.style.translate = '0 -50%'; s.style.bottom = 'auto'; s.style.left = `${vr.left + 14 + 48 + 12}px`; s.style.right = 'auto'; s.style.maxWidth = `${Math.min(440, vr.width - 88)}px`; return; }
  s.style.bottom = `${Math.max(14, innerHeight - top + 14)}px`; s.style.maxWidth = `${Math.min(440, vr.width - 28)}px`;
  if (s.dataset.side === 'right') { s.style.right = `${innerWidth - vr.right + 14}px`; s.style.left = 'auto'; } else { s.style.left = `${vr.left + 14}px`; s.style.right = 'auto'; } }
function showSlip(s) { SLIP = s; host().append(s); placeSlip(s);
  if (!reduced()) s.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
  const stay = () => { if (SLIP !== s) return; if (!QUEUE.length && under(s)) { s.t = setTimeout(stay, 300); return; } leave(s); };
  s.t = setTimeout(stay, 6000); }
function leave(s) { if (s.gone) return; s.gone = true; clearTimeout(s.t);
  const done = () => { s.remove(); if (SLIP === s) SLIP = null; const n = QUEUE.shift(); if (n) showSlip(n); };
  if (reduced()) return done(); const a = s.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(26px)', opacity: 0 }], { duration: 320, easing: 'ease-in', fill: 'forwards' }); a.onfinish = done; }
function slip(ev) { const s = el('div', `disc-slip disc-${ev.kind || 'notice'}`, `<span class="disc-kind">${kindPic(ev.kind)}</span><p>${esc(ev.why)}</p>`);
  s.dataset.side = SLIP_SIDE; s.setAttribute('role', 'status');
  if (!SLIP) return showSlip(s);
  QUEUE.push(s); if (!SLIP.hurry) { SLIP.hurry = true; clearTimeout(SLIP.t); const first = SLIP; SLIP.t = setTimeout(() => leave(first), 1500); } }

export function found(D, id, o = {}) {
  try {
    check(D); expose(D); takeSound(o);
    if (typeof document !== 'undefined' && document.body && document.body.dataset.creating !== undefined) return false;   // the creative play earns nothing (../explorer/creative.js sets this)
    const ev = D.events.find((e) => e.id === id); if (!ev) { console.warn(`discovery: ${id} is not in the ledger of ${D.game}`); return false; }
    const st = read(D); if (st.got[id]) return false;
    st.got[id] = 1; write(D, st); LAST = { id, at: Date.now() };
    if (typeof document === 'undefined') return true;
    const g = glassIn(), p = pointOf(o.at), still = reduced();
    if (p && !still) ring(p);
    slip(ev);
    if (p && !still && shown(g)) fly(p, lensOf(g)).then(() => pop(g, D, ev)); else pop(g, D, ev);
    return true;
  } catch (e) { console.warn('discovery: found() failed quietly', e); return false; }
}

// ---- the fact card is retired (docs/redesign/PART-2-SHARED-PLAN.md, section 1.7): the fact is on the back of the postcard. A closing that still calls this goes straight on ----
export const factCard = async () => 'retired';
const fallbackButton = (label, kind, onClick) => { const b = el('button', `disc-btn${kind === 'sun' ? ' disc-sun' : ''}`); b.type = 'button'; b.textContent = label; b.onclick = onClick; return b; };
// makes a button with the game's own look: (label, kind, onClick)
const mk3 = (fn) => (label, kind, onClick) => (fn ? fn(label, kind, onClick) : fallbackButton(label, kind, onClick));

// ---- the discovery book (1.5): only what was found. Nothing in it says what is still open, or that anything is ----
function openBook(D, O) {
  const old = document.querySelector('.disc-shade-book'); if (old) return;
  const W = words(D), st = read(D), btn3 = mk3(O.button), names = O.names || [];
  const shade = el('div', 'disc-shade disc-shade-book'), book = el('div', 'disc-book'), head = el('div', 'disc-book-head');
  const close = () => { shade.remove(); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  head.append(el('h2', 'disc-book-title', esc(W.bookTitle)));
  const shut = btn3(W.closeBook, 'sun', close); shut.classList.add('disc-shut'); head.append(shut);
  const mine = D.events.filter((e) => st.got[e.id]), levels = [...new Set(mine.map((e) => e.level))].sort((a, b) => a - b), left = el('div', 'disc-col'), right = el('div', 'disc-col');
  levels.forEach((lv, k) => { const sec = el('section', 'disc-level'); if (names[lv]) sec.append(el('h3', '', esc(names[lv])));
    const ul = el('ul'); for (const e of mine.filter((x) => x.level === lv)) ul.append(el('li', 'is-found', `<span class="disc-mark">${kindPic(e.kind)}</span><span class="disc-line">${esc(e.why)}</span>`));
    sec.append(ul); (k < Math.ceil(levels.length / 2) ? left : right).append(sec); });
  const body = el('div', 'disc-book-body'); body.append(left, right); book.append(head, body); shade.append(book); host().append(shade);
  shade.addEventListener('click', (e) => { if (e.target === shade) close(); }); document.addEventListener('keydown', key);
}

// ---- the game page (1.1): the "My discoveries" button, the glass on the map and the reset ----
export function discoveries(D, O = {}) {
  check(D); expose(D); takeSound(O);
  let openBtn = null; const see = () => { if (openBtn) openBtn.style.display = shareOf(D, read(D)) > 0 || (O.finished && O.finished()) ? '' : 'none'; };   // before the mission is finished the button is there only once something was found
  const api = {
    book() { if (typeof document !== 'undefined') openBook(D, O); },
    has: (id) => !!read(D).got[id],
    share: () => shareOf(D, read(D)),
    reset() { forget(D); LAST = null; drawGlass(typeof document !== 'undefined' ? glassIn() : null, D); see(); },
    refresh() { if (typeof document !== 'undefined') glass(D, { band: O.band }); see(); return Promise.resolve('none'); },
  };
  if (O.map && typeof document !== 'undefined') { const b = mk3(O.button)(words(D).myDiscoveries, 'small', () => api.book()); b.classList.add('disc-open'); O.map.prepend(b); openBtn = b; see(); }
  return api;
}
