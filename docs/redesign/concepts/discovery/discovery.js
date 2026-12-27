// Discoveries: Florence's discovery glass, the award of a discovery, the discovery book and the fact card.
// Built from section 1 of docs/redesign/BACKLOG-4-6-SHARED-PLAN.md (12 December 2026). The interface is section 1.1 of that plan; README.md in this folder
// repeats it word for word. This file depends on nothing else. Without a game's own sounds it plays the level kit's sounds (../level-kit/sound.js), which it
// loads only when a sound is first wanted, so the module still works where the kit is missing (then it is silent).
// The child never sees the word "points", a number, a fraction, a bar with a scale or a total (section 1.2). Nothing that cannot be pressed is yellow.
// Every word in WORDS is a placeholder or a working name until the Sonnet writer's words are in (NEW-WORDS.md lists each one).

export const WORDS = {
  glassSays: 'Your discoveries',                                         // under the pointer, above the glass (1.2; working name)
  myDiscoveries: 'My discoveries',                                       // the button on the game's map (1.5; working name)
  bookTitle: '[placeholder: the title of the discovery book]',           // 1.5
  closeBook: '[placeholder: close the book]',                            // the one yellow button that closes the book (1.5)
  cardNotFinished: '[placeholder: the card turns over once the last part of the game has been played]',                     // 1.6, form 1
  cardNeedsMore: '[placeholder: look closely and play parts again from the map to find more discoveries and turn the card over]', // 1.6, form 2
  cardNeedsBoth: '[placeholder: finish the game and find more discoveries to turn the card over]',                           // 1.6, form 3
  keepCard: 'Keep the card',                                             // 1.6 (working name)
  closedCard: '[placeholder: Florence says, once, that a card is still face down in My discoveries, and that playing parts again from the map and looking closely can turn it over]', // 1.6
};
const words = (D) => ({ ...WORDS, ...((D && D.words) || {}) });

const TEAL = '#16a3a3', INK = '#1f2a44';
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
// overlays (the ring, the dot, the slip, the book and the card) go inside the kit's page element (.ui) when there is one, because the kit's button look applies only inside it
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
let SOUND = null;   // the sounds the game passed last: { found, improve, card }
const takeSound = (o) => { if (o && o.sound) SOUND = { ...(SOUND || {}), ...o.sound }; };
const safe = (fn) => { try { fn(); } catch (e) { /* no sound */ } };
const sound = {
  found() { if (SOUND && SOUND.found) return safe(SOUND.found); kit().then((k) => { if (!k.beep) return; safe(() => k.beep(784, 0.12)); setTimeout(() => safe(() => k.beep(1047, 0.14)), 90); }); },
  improve() { if (SOUND && SOUND.improve) return safe(SOUND.improve); kit().then((k) => { if (!k.beep) return; safe(() => k.beep(784, 0.12)); setTimeout(() => safe(() => k.beep(1047, 0.14)), 90); setTimeout(() => safe(() => k.chime && k.chime()), 270); }); },
  card() { if (SOUND && SOUND.card) return safe(SOUND.card); kit().then((k) => safe(() => k.jingle && k.jingle())); },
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
    if (!e.why || !e.clue) console.warn(`discovery: the event ${e.id} in ${D.game} needs both a why and a clue`); }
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

// ---- the fact card (1.6) ----
const unlocked = (D, st, finished) => shareOf(D, st) >= 0.75 && !!finished;
const fallbackButton = (label, kind, onClick) => { const b = el('button', `disc-btn${kind === 'sun' ? ' disc-sun' : ''}`); b.type = 'button'; b.textContent = label; b.onclick = onClick; return b; };
// makes a button with the game's own look: factCard's button is (label, onClick); discoveries' button is (label, kind, onClick)
const mk2 = (fn) => (label, onClick) => (fn ? fn(label, onClick) : fallbackButton(label, 'sun', onClick));
const mk3 = (fn) => (label, kind, onClick) => (fn ? fn(label, kind, onClick) : fallbackButton(label, kind, onClick));

function cardBox(D, makeBtn, onKeep) {
  const c = D.card || {}, box = el('div', 'disc-fact');
  box.innerHTML = `<div class="disc-fact-pic">${c.pic || ''}</div><h2 class="disc-fact-title">${esc(c.title)}</h2><p class="disc-fact-text">${esc(c.text)}</p><div class="disc-fact-row"></div><div class="disc-fact-back" aria-hidden="true"></div>`;
  // "Keep the card" is the next press (1.6); the level kit gives the class next the turning outline
  const b = makeBtn(words(D).keepCard, onKeep); b.classList.add('disc-keep', 'next'); box.querySelector('.disc-fact-row').append(b); return box; }
// (21 Dec 2026) the card and its shade stand in the picture above Florence's band and never cover the band: the room is the space from the top of the
// window to the top of the kit's band (each game's band has its own height, so it is measured); a band that is hidden or not at the bottom gives the
// whole window. If the card is taller than that room, its picture is lowered (discovery.css) and then the whole card is made smaller in step, never
// below 0.8, so that its words stay at 14 pixels or more; anything still too tall scrolls inside the shade rather than being cut off
function roomAbove() { const b = document.querySelector('.band'), H = innerHeight; if (!b) return H; const r = b.getBoundingClientRect();
  return r.height > 0 && r.top > H * 0.4 && r.top < H ? Math.floor(r.top) : H; }
function fitCard(shade, box) { const room = roomAbove(); shade.style.bottom = `${innerHeight - room}px`; shade.style.setProperty('--disc-room', `${room}px`);
  box.style.zoom = ''; const need = box.offsetHeight + 32, k = Math.max(0.8, Math.min(1, room / need)); if (k < 1) box.style.zoom = k.toFixed(3);
  shade.style.overflow = need * k > room + 1 ? 'auto' : ''; }
// shows the card large. fromGlass: it lifts from the glass and turns face up (the closing, or the map after a replay); otherwise it simply opens (from the book)
function showCard(D, makeBtn, fromGlass) { return new Promise((res) => {
  const shade = el('div', 'disc-shade disc-shade-card'), g = glassIn(), from = fromGlass && shown(g) ? lensOf(g) : null; let closing = false, watch = null;
  const refit = () => fitCard(shade, box), stopFit = () => { removeEventListener('resize', refit); if (watch) watch.disconnect(); };
  const close = async () => { if (closing) return; closing = true; stopFit();
    if (from && !reduced()) { const r = box.getBoundingClientRect(); await box.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${from.x - (r.left + r.width / 2)}px, ${from.y - (r.top + r.height / 2)}px) scale(.06)`, opacity: 0.2 }], { duration: 500, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {}); if (g) pop(g, D, null); }
    shade.remove(); res(); };
  const box = cardBox(D, makeBtn, close); shade.append(box); host().append(shade);
  refit(); addEventListener('resize', refit); const band = document.querySelector('.band'); if (band && typeof ResizeObserver !== 'undefined') { watch = new ResizeObserver(refit); watch.observe(band); }
  shade.addEventListener('click', (e) => { if (e.target === shade && !from) close(); });
  if (!from || reduced()) { box.querySelector('.disc-fact-back').remove(); if (fromGlass) sound.card(); return; }
  if (g) g.classList.add('dg-give');
  const r = box.getBoundingClientRect(), dx = from.x - (r.left + r.width / 2), dy = from.y - (r.top + r.height / 2);
  box.animate([{ transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,.8,.3,1)' }).finished.then(async () => {
    await box.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg)' }], { duration: 220, easing: 'ease-in' }).finished;
    box.querySelector('.disc-fact-back').remove(); sound.card();
    await box.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0)' }], { duration: 240, easing: 'ease-out' }).finished;
    if (g) g.classList.remove('dg-give'); }).catch(() => {});
}); }

export async function factCard(D, o = {}) {
  check(D); expose(D); takeSound(o);
  const st = read(D);
  if (shareOf(D, st) < 0.75) { if (o.finished && !st.told) { st.told = 1; write(D, st); return 'closed'; } return 'none'; }
  if (!unlocked(D, st, o.finished) || st.card || typeof document === 'undefined') return 'none';
  st.card = 1; write(D, st);
  await showCard(D, mk2(o.button), true);
  return 'shown';
}

// ---- the discovery book (1.5) ----
function openBook(D, O) {
  const old = document.querySelector('.disc-shade-book'); if (old) return;
  const W = words(D), st = read(D), finished = !!(O.finished && O.finished()), btn3 = mk3(O.button), names = O.names || [];
  const shade = el('div', 'disc-shade disc-shade-book'), book = el('div', 'disc-book'), head = el('div', 'disc-book-head');
  const close = () => { shade.remove(); document.removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') close(); };
  head.append(el('h2', 'disc-book-title', esc(W.bookTitle)));
  const shut = btn3(W.closeBook, 'sun', close); shut.classList.add('disc-shut'); head.append(shut);
  const levels = [...new Set(D.events.map((e) => e.level))].sort((a, b) => a - b), left = el('div', 'disc-col'), right = el('div', 'disc-col');
  levels.forEach((lv, k) => { const sec = el('section', 'disc-level'); sec.append(el('h3', '', esc(names[lv] || '')));
    const ul = el('ul'); for (const e of D.events.filter((x) => x.level === lv)) { const got = !!st.got[e.id];
      ul.append(el('li', got ? 'is-found' : 'is-open', `<span class="disc-mark">${got ? kindPic(e.kind) : ''}</span><span class="disc-line">${esc(got ? e.why : e.clue)}</span>`)); }
    sec.append(ul); (k < Math.ceil(levels.length / 2) ? left : right).append(sec); });
  const place = el('div', 'disc-cardplace');
  if (unlocked(D, st, finished)) { const b = el('button', 'disc-cardbtn', `<span class="disc-cardpic">${(D.card && D.card.pic) || ''}</span>`); b.type = 'button';
    b.setAttribute('aria-label', (D.card && D.card.title) || ''); b.onclick = () => { shade.style.visibility = 'hidden'; showCard(D, (l, f) => btn3(l, 'sun', f), false).then(() => { shade.style.visibility = ''; }); }; place.append(b); }
  else { const enough = shareOf(D, st) >= 0.75; place.append(el('div', 'disc-facedown'), el('p', 'disc-cardsays', esc(!finished && enough ? W.cardNotFinished : finished ? W.cardNeedsMore : W.cardNeedsBoth))); }
  right.append(place);
  const body = el('div', 'disc-book-body'); body.append(left, right); book.append(head, body); shade.append(book); host().append(shade);
  shade.addEventListener('click', (e) => { if (e.target === shade) close(); }); document.addEventListener('keydown', key);
}

// ---- the game page (1.1): the "My discoveries" button, the glass on the map, the card after a replay, and the reset ----
export function discoveries(D, O = {}) {
  check(D); expose(D); takeSound(O);
  const api = {
    book() { if (typeof document !== 'undefined') openBook(D, O); },
    has: (id) => !!read(D).got[id],
    share: () => shareOf(D, read(D)),
    reset() { forget(D); LAST = null; drawGlass(typeof document !== 'undefined' ? glassIn() : null, D); },
    refresh() { if (typeof document === 'undefined') return Promise.resolve('none'); glass(D, { band: O.band }); const st = read(D);
      if (!unlocked(D, st, O.finished && O.finished()) || st.card || document.querySelector('.disc-shade-card')) return Promise.resolve('none');
      st.card = 1; write(D, st); return showCard(D, (l, f) => mk3(O.button)(l, 'sun', f), true).then(() => 'shown'); },
  };
  if (O.map && typeof document !== 'undefined') { const b = mk3(O.button)(words(D).myDiscoveries, 'small', () => api.book()); b.classList.add('disc-open'); O.map.prepend(b); }
  return api;
}
