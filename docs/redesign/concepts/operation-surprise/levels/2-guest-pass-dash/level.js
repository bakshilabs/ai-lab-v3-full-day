// Operation Surprise, level 2: Guest Pass Dash (BRIEF.md). The ground floor at 13:30 from above. Trolley is heading for the bookcase; the child
// gives Trolley and five visitors a paper band each (how much of the house, and for how long), opens the front door, and follows the footprints.
//   ?at= trolley told-1 told-2 told-3 told-4 length porch porch-2 porch-3 ready run tuesday tuesday-quiet result closer again before-after end
import { s, house, folk, hat, vision, said, dev, V, W, AT, NEXT_WORDS, COLOUR, PARTY_HEX, says, setTray as setTray0, btn, el, layer, trailsSvg, scr, pagePt, place, show, faceCam,
  headOf, feetOf, poseAll, DOORS, bookcase, front, setClock, clockAt, glowRooms, wearBand, close, speak, hush, holdSay, snd, SFX, toyOff, setHat, tickers, go, view, THREE, SPEED, CAM } from './core.js';
import { afternoon, VISITORS, INFO, FIT, JUNO, opens, hasFault } from './passes.js';
import { timetable, where, trailTo, pathBetween, lengthOf, along, SPOT, HUB, RUN, GREY, clockMin } from './walk.js';
import { HOURS, H } from '../../house/layout.js';
import { CARDS } from '../../house/nook.js';
import { load, save, READY } from '../../house/record.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { glass, found } from '../../../discovery/discovery.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { showTitle } from '../../../pressable/pressable.js';
import { wait } from '../../../level-kit/stage.js';
import { MARK } from '../../../level-kit/shell.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { heldBreath, bright } from '../../house/tune.js';

const PART = '2-guest-pass-dash';
const QS_DEBUG = /[?&]debug/.test(location.search) || navigator.webdriver;
const P = (opts) => ({ say: says, tray: (els) => trayWith(els), button: btn, ...opts });
const COUNTS = { moveOn: 0, pages: 0, decisions: 0, longestWait: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (COUNTS.firstAction == null) COUNTS.firstAction = Math.round(performance.now() - T0) / 1000; }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"], [data-instruct="hold"]'); if (b) COUNTS.pages++; }, true);
const decide = () => { COUNTS.decisions++; };

// ---- the words of the brief (BRIEF.md) and of the writer (WORDS-WRITTEN.md), exactly as given --------------------------------------------------
const SAY = {
  juno: 'Oh. I gave Trolley a band for the whole house, for always, so that it would stop asking me.',
  told: ['Trolley is drawing a map of every room it goes into.', 'Turn on Sensor Vision and click Trolley to see where the map is sent.', 'Trolley needs a band that fits its job. Drag a band from the tray onto Trolley.', 'You can also click a band and then click Trolley.'],
  visitors: 'Click a visitor to hear what they came for. Then give each one a band.',
  drop: 'Drop the band on a visitor.',
  run: 'Follow the footprints. They show where each band was used.',
  faster: 'This time the afternoon runs twice as fast.',
  endGood: 'The guests are in. Each band fitted the visit, and the short ones have already run out.',
  endMore: 'You can come back and change the bands at any time.',
  tuesday: 'Next Tuesday, 03:00', asleep: 'Nobody’s band still works. The house is asleep.',
  // W20, by how many visitors' bands still work next Tuesday
  w20: (ids) => (ids.length === 0 ? 'This is the hall next Tuesday at 03:00 in the morning. Nobody’s band still works.' : ids.length === 1 ? `This is the hall next Tuesday at 03:00 in the morning. Only ${INFO[ids[0]].name}’s band still works.` : `This is the hall next Tuesday at 03:00 in the morning. The bands of ${ids.length} visitors still work.`),
  startAgain: 'Start again',   // W10
};
const NEED = {
  trolley: 'I am bringing the sandwich trays to the kitchen. It takes 20 minutes.',
  dot: 'I need the kitchen for 20 minutes, to set out the sandwiches.',
  pop: 'I am leaving a net of balloons in the hall. It takes 20 minutes.',
  mabel: 'I am here for the party. I need to get to the Sun Room and stay until six o’clock.',
  cousins: 'We are here for the party! Sun Room, until six!',
  okoro: 'I have brought my ladder for the bunting. I need the garage for 20 minutes.',
};
const PLATE = { thin: 'Just the room they need', middle: 'The whole ground floor', broad: 'The whole house and garden' };
const CHIP = { short: 'A short visit (20 minutes)', party: 'Until the party (6 o’clock)', always: 'Always' };
const WIDE_WORDS = { middle: 'the whole ground floor', broad: 'the whole house and garden' };
const ROOM_WORDS = { kitchen: 'the kitchen', hall: 'the hall', garage: 'the garage', sun: 'the Sun Room', living: 'the living room', library: 'the library', pantry: 'the pantry', guest: 'the guest room', garden: 'the garden', upstairs: 'upstairs' };
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const TRY_NAMES = ['First try', 'Second try', 'Third try', 'Fourth try', 'Fifth try', 'Sixth try', 'Seventh try', 'Eighth try', 'Ninth try', 'Tenth try'];

// ---- the state of a play --------------------------------------------------------------------------------------------------------------------
const S = { part: '', gen: 0, bands: {}, given: new Set(), present: new Set(), arrived: {}, tryStart: {}, held: null, chipsFor: null, tries: [], shown: -1, asked: new Set(), lit: [], litNow: null,
  pagesOn: false, page: -1, cardOpened: false, run: null, faces: close.faces, waves: 0, label: null };
const blank = () => ({ bands: {}, first: null, kept: null, tries: 0 });
const rec = (() => { const r = load(); return r.passes && typeof r.passes === 'object' ? JSON.parse(JSON.stringify(r.passes)) : (new URLSearchParams(location.search).get('record') === 'ready' ? JSON.parse(JSON.stringify(READY.passes)) : blank()); })();
function savePasses() { if (AT) return; const r = load(); r.passes = rec; save(r); }
const summary = (day, bands) => ({ served: day.served, wandered: day.wandered, always: day.always, clues: [...day.clues], bands: JSON.parse(JSON.stringify(bands)) });
window.surprise = { get step() { return S.part; }, record: () => JSON.parse(JSON.stringify(rec)), counts: COUNTS, get bands() { return JSON.parse(JSON.stringify(S.bands)); },
  get result() { const t = S.tries[S.shown]; return t ? { served: t.day.served, wandered: t.day.wandered, always: t.day.always, clues: [...t.day.clues], mark: t.day.mark, said: t.countWords, sentences: t.sentences } : null; },
  targets: {} };

// ============================================================================================================================================
// The band tray: three paper wristbands on yellow plates, "Start again" at its left and "Open the front door" at its right
// ============================================================================================================================================
const bandSVG = (width, length = null, grey = false, big = false) => { const h = { thin: 10, middle: 18, broad: 28 }[width], c = grey ? '#a8a8a8' : PARTY_HEX, W2 = big ? 120 : 64, H2 = big ? 44 : 34, y = (H2 - h) / 2;
  return `<svg width="${W2}" height="${H2}" viewBox="0 0 ${W2} ${H2}" aria-hidden="true"><rect x="3" y="${y}" width="${W2 - 6}" height="${h}" rx="${Math.min(5, h / 2)}" fill="${c}" stroke="#fff" stroke-width="2"/><rect x="3" y="${y}" width="${W2 - 6}" height="${h}" rx="${Math.min(5, h / 2)}" fill="none" stroke="rgba(31,42,68,.35)" stroke-width="1"/>
  <circle cx="${W2 - 14}" cy="${H2 / 2}" r="${Math.max(2.5, h / 4)}" fill="#fff" opacity=".85"/>${length ? `<g transform="translate(${W2 / 2 - 9} ${H2 / 2 - 11})">${glassSVG(length, 18)}</g>` : ''}</svg>`; };
// the sand-glass of each length: small, middle and large; "Always" has the largest
const glassSVG = (length, sz = 30) => { const k = { short: 0.55, party: 0.78, always: 1 }[length]; const w = sz * k, h = sz * (0.6 + 0.4 * k), x = (sz - w) / 2, y = (sz - h) / 2;
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><rect x="${x - 1}" y="${y - 2}" width="${w + 2}" height="3" rx="1" fill="#7a5230"/><rect x="${x - 1}" y="${y + h - 1}" width="${w + 2}" height="3" rx="1" fill="#7a5230"/>
  <path d="M${x + 1} ${y + 1} L${x + w - 1} ${y + 1} L${x + w / 2 + 1} ${y + h / 2} L${x + w - 1} ${y + h - 1} L${x + 1} ${y + h - 1} L${x + w / 2 - 1} ${y + h / 2}Z" fill="#eaf6fb" stroke="#1f2a44" stroke-width="1.2"/>
  <path d="M${x + w * 0.22} ${y + h - 2} L${x + w * 0.78} ${y + h - 2} L${x + w / 2} ${y + h * 0.62}Z" fill="#e0b060"/>${length === 'always' ? `<path d="M${x + w / 2} ${y + h * 0.3} v3" stroke="#e0b060" stroke-width="2"/>` : ''}</svg>`; };
const plates = {};
const bandsGroup = el('div', 'gp-bands gp-onpic'); bandsGroup.hidden = true; view.append(bandsGroup);
// PROUD-PLAN round 2, item 4: while bands are being given, the three bands leave Florence's band and sit on the picture as three plates along the
// bottom centre, so that Florence's band keeps one row; every tray that would hold them shows them on the picture instead
function setTray(list = [], ...rest) { const on = list.includes(bandsGroup); bandsGroup.hidden = !on; return setTray0(list.filter((x) => x !== bandsGroup), ...rest); }
for (const w of ['thin', 'middle', 'broad']) { const b = el('button', 'gp-plate', `${bandSVG(w, null, false, true)}<span>${PLATE[w]}</span>`); b.type = 'button'; b.dataset.gp = `band-${w}`; b.dataset.width = w; b.dataset.instructTry = '';
  b.addEventListener('pointerdown', (e) => beginHold(w, e)); b.addEventListener('click', (e) => e.preventDefault()); plates[w] = b; bandsGroup.append(b); }
const againBtn = btn(SAY.startAgain, 'gp-small', () => startAgain()); againBtn.dataset.gp = 'start-again';
// "Start again" is small and still: it never carries the turning outline (BRIEF.md step 4)
Object.assign(againBtn.dataset, { pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' });
const openBtn = btn('Open the front door', 'sun', () => openDoor()); openBtn.dataset.gp = 'open';
// the bands join the instruction pages' tray from page 3 (the pages draw their tray before they show, so the page is read from the dots)
function trayWith(els = []) { const d = els.find((e) => e.classList && e.classList.contains('ins-dots')), k = d ? [...d.children].findIndex((x) => x.classList.contains('on')) : 3;
  setTray(k >= 2 ? [bandsGroup, ...els] : els); }
function buildingTray() { const t = []; if (S.given.size >= 2) t.push(againBtn); t.push(bandsGroup); if (allBanded()) t.push(openBtn); setTray(t); }
const bandsLive = () => (!S.pagesOn || S.page === 2) && !S.chipsFor && ['building', 'told'].includes(S.part);

// ============================================================================================================================================
// The visitors in the picture: a hit area over each one, a yellow ring at their feet, the picture of the room they need, and the band they wear
// ============================================================================================================================================
const ROOM_PIC = {
  kitchen: '<svg width="30" height="26" viewBox="0 0 30 26" aria-hidden="true"><rect x="4" y="9" width="22" height="13" rx="3" fill="#c0603a"/><rect x="1" y="9" width="4" height="3" rx="1" fill="#7a3a20"/><rect x="25" y="9" width="4" height="3" rx="1" fill="#7a3a20"/><path d="M10 6 q2 -3 0 -5 M15 6 q2 -3 0 -5 M20 6 q2 -3 0 -5" stroke="#9aa3b5" stroke-width="1.6" fill="none"/></svg>',
  hall: '<svg width="30" height="26" viewBox="0 0 30 26" aria-hidden="true"><path d="M5 4 h20 v19 h-20z" fill="#9fc7e6"/><path d="M15 4 v19" stroke="#5a7fa0" stroke-width="1.4"/><circle cx="9" cy="9" r="4" fill="#ff7a68"/><circle cx="21" cy="9" r="4" fill="#9a6cf2"/><circle cx="15" cy="13" r="4" fill="#19b3a6"/></svg>',
  garage: '<svg width="30" height="26" viewBox="0 0 30 26" aria-hidden="true"><path d="M2 11 L15 3 L28 11 V24 H2Z" fill="#9aa6b5"/><rect x="6" y="13" width="18" height="11" fill="#5f6b7d"/><path d="M6 16 h18 M6 19 h18 M6 22 h18" stroke="#8a95a6" stroke-width="1.2"/></svg>',
  sun: '<svg width="30" height="26" viewBox="0 0 30 26" aria-hidden="true"><path d="M3 24 V11 L15 3 L27 11 V24Z" fill="#e8f6fb" stroke="#7aa0b5" stroke-width="1.4"/><path d="M9 24 V14 M15 24 V10 M21 24 V14" stroke="#7aa0b5" stroke-width="1.2"/><circle cx="10" cy="16" r="3" fill="#ff7a68"/><circle cx="20" cy="15" r="3" fill="#9a6cf2"/><path d="M10 19 v5 M20 18 v6" stroke="#7a6a5a" stroke-width=".8"/></svg>',
};
const who = {};
for (const id of VISITORS) {
  const hit = el('button', 'gp-who'); hit.type = 'button'; hit.dataset.gp = `who-${id}`; hit.dataset.pressOwn = ''; hit.setAttribute('aria-label', INFO[id].name);
  const ring = el('button', 'gp-ring'); ring.type = 'button'; ring.dataset.gp = `ring-${id}`; ring.setAttribute('aria-label', INFO[id].name);
  const need = el('div', 'gp-need', ROOM_PIC[INFO[id].room]); const tag = el('div', 'gp-tag');
  for (const x of [hit, ring]) { x.addEventListener('click', () => clickVisitor(id)); x.addEventListener('pointerenter', () => { if (S.part === 'building' || S.part === 'told') close.focus(id); hover = id; }); x.addEventListener('pointerleave', () => { if (hover === id) hover = null; }); }
  layer.append(need, tag, hit, ring); who[id] = { hit, ring, need, tag };
}
let hover = null;
// A yellow ring goes down a little while it is pressed, so a press near its upper edge ends on the visitor behind it. The browser then gives the click to
// the layer that holds both, and to neither of them; it is still a click on that visitor.
let pressedWho = null; const whoOf = (e) => ((e && e.dataset && /^(?:who|ring)-(.+)$/.exec(e.dataset.gp || '')) || [])[1] || null;
layer.addEventListener('pointerdown', (e) => { pressedWho = whoOf(e.target); });
layer.addEventListener('click', (e) => { if (e.target === layer && pressedWho && whoOf(document.elementFromPoint(e.clientX, e.clientY)) === pressedWho) clickVisitor(pressedWho); });
const vring = el('button', 'gp-vring'); vring.type = 'button'; vring.dataset.gp = 'vision-trolley'; vring.dataset.instructTry = ''; vring.setAttribute('aria-label', 'Trolley, the delivery robot'); layer.append(vring);
vring.onclick = () => { vision.card('trolley'); snd('deviceTick'); S.cardOpened = true; };
let trolleyThread = null;
// places every thing over the picture where its visitor stands, every picture
function placeTargets() {
  const live = ['building', 'told'].includes(S.part);
  for (const id of VISITORS) { const w = who[id], v = V[id], on = v.shown && S.present.has(id) && live;
    const f = scr(feetOf(id)), h = scr(headOf(id)); if (!f || !h || !on) { w.hit.hidden = w.ring.hidden = w.need.hidden = w.tag.hidden = true; continue; }
    const top = Math.min(f[1], h[1]) - 22, wide = id === 'cousins' ? 84 : id === 'trolley' ? 66 : 52, hgt = Math.max(70, f[1] - top + 8);
    Object.assign(w.hit.style, { left: `${(f[0] + h[0]) / 2 - wide / 2}px`, top: `${top}px`, width: `${wide}px`, height: `${hgt}px` }); w.hit.hidden = false;
    Object.assign(w.ring.style, { left: `${f[0] - (wide + 6) / 2}px`, top: `${f[1]}px`, width: `${wide + 6}px` }); w.ring.hidden = false;
    w.geo = { x0: (f[0] + h[0]) / 2 - wide / 2 - 8, x1: (f[0] + h[0]) / 2 + wide / 2 + 8, y0: top - 8, y1: f[1] + 20, fx: f[0], fy: f[1] }; w.ring.classList.toggle('held', !!S.held);
    // above the head: the room they need while they wait for a band, then the band they wear
    const b = S.bands[id], banded = !!(b && b.length);
    w.need.hidden = !!banded; w.need.style.left = `${h[0]}px`; w.need.style.top = `${top + 6}px`;
    w.tag.hidden = !banded; if (banded) { w.tag.style.left = `${h[0]}px`; w.tag.style.top = `${top + 6}px`; const k = `${b.width}|${b.length}`; if (w.tag.dataset.k !== k) { w.tag.dataset.k = k; w.tag.innerHTML = bandSVG(b.width, b.length); } }
    window.surprise.targets[id] = [(f[0] + h[0]) / 2, (f[1] + top) / 2];
    // on a tryIt page only Trolley answers
    if (id === 'trolley') { w.hit.toggleAttribute('data-instruct-try', S.pagesOn); w.ring.toggleAttribute('data-instruct-try', S.pagesOn); } }
  const t = scr(headOf('trolley')); vring.hidden = !(vision.awake('trolley') && V.trolley.shown && t && (S.part === 'told' || S.part === 'building'));
  if (t) { vring.style.left = `${t[0]}px`; vring.style.top = `${t[1] + 18}px`; }
  if (trolleyThread) { trolleyThread.set(vision.awake('trolley') && V.trolley.shown); trolleyThread.bright = 1; }
}

// ---- clicking a visitor: hearing what they came for, or giving them the held band ------------------------------------------------------------
function clickVisitor(id) {
  if (S.held) { if (canTake(id)) give(id, S.held.width); return; }
  if (S.part !== 'building' && S.part !== 'told') return;
  if (S.pagesOn) return;
  close.focus(id); close.say(NEED[id]); snd('hum'); poseAll(id, null, 'smile');
  if (!S.asked.has(id)) { S.asked.add(id); if (S.asked.size >= 3) { const p = window.surprise.targets[id]; const r = view.getBoundingClientRect(); found(DISCOVERIES, 'pass.needs', { at: p ? [r.left + p[0], r.top + p[1]] : undefined }); } }
}
const canTake = (id) => S.present.has(id) && V[id].shown && (!S.pagesOn || (S.page === 2 && id === 'trolley'));

// ---- holding a band: drag it, or click it and then click a visitor ----------------------------------------------------------------------------
const floatEl = el('div', 'gp-float'); floatEl.hidden = true; document.body.append(floatEl);
function beginHold(width, e) {
  if (!bandsLive()) { if (S.chipsFor) snd('pat'); return; }
  if (S.held && S.held.mode === 'click' && S.held.width === width) { dropHold(null, true); return; }
  e.preventDefault(); const start = [e.clientX, e.clientY]; S.held = { width, mode: 'drag', start, moved: false }; toyOff.on = true;
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { /* the plate keeps the pointer */ }
  floatEl.innerHTML = bandSVG(width, null, false, true); floatEl.hidden = false; moveFloat(e.clientX, e.clientY); snd('page'); markHeld();
  const plate = e.currentTarget;
  const mv = (ev) => { moveFloat(ev.clientX, ev.clientY); if (Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) > 8) S.held.moved = true; hoverAt(ev.clientX, ev.clientY); };
  const up = (ev) => { plate.removeEventListener('pointermove', mv); plate.removeEventListener('pointerup', up); plate.removeEventListener('pointercancel', up);
    if (!S.held) return; if (S.held.moved) { const id = visitorAt(ev.clientX, ev.clientY); if (!id && QS_DEBUG) console.warn('drop missed', ev.clientX, ev.clientY, JSON.stringify(VISITORS.map((v) => [v, canTake(v), who[v].ring.hidden, JSON.stringify(who[v].ring.getBoundingClientRect())]))); dropHold(id); } else { S.held.mode = 'click'; } };
  plate.addEventListener('pointermove', mv); plate.addEventListener('pointerup', up); plate.addEventListener('pointercancel', up);
}
const moveFloat = (x, y) => { floatEl.style.left = `${x}px`; floatEl.style.top = `${y}px`; };
document.addEventListener('pointermove', (e) => { if (S.held && S.held.mode === 'click') { moveFloat(e.clientX, e.clientY); hoverAt(e.clientX, e.clientY); } });
// in click mode, the next press decides: a visitor takes the band, a plate is handled by its own pointerdown, anything else sends it back
document.addEventListener('pointerdown', (e) => { if (!S.held || S.held.mode !== 'click') return; if (e.target.closest('.gp-plate')) return;
  const id = visitorAt(e.clientX, e.clientY); e.stopPropagation(); e.preventDefault(); dropHold(id); }, true);
// the visitor under a point of the page, from where each visitor stands in the picture (the rings' own boxes move while they wait to be pressed);
// where two overlap, the one whose feet are nearest wins
function visitorAt(x, y) { const r = view.getBoundingClientRect(), vx = x - r.left, vy = y - r.top; let best = null, bd = 1e9;
  for (const id of VISITORS) { if (!canTake(id) || who[id].hit.hidden || !who[id].geo) continue; const g = who[id].geo; if (vx < g.x0 || vx > g.x1 || vy < g.y0 || vy > g.y1) continue;
    const d = Math.hypot(vx - (g.x0 + g.x1) / 2, (vy - (g.y0 + g.y1) / 2) * 0.6); if (d < bd) { bd = d; best = id; } } return best; }
function hoverAt(x, y) { const id = visitorAt(x, y); if (id) { close.focus(id); glowRooms(opens(S.held.width, INFO[id].room)); } else glowRooms([]); }
function dropHold(id, quiet = false) {
  const h = S.held; S.held = null; floatEl.hidden = true; glowRooms([]); toyOff.on = false; markHeld();
  if (!h) return; if (id) { give(id, h.width); return; }
  if (!quiet) { snd('flutter'); holdSay(SAY.drop); }
}
const markHeld = () => { for (const w of Object.values(plates)) w.classList.toggle('held', !!S.held && S.held.width === w.dataset.width); };

// ---- giving a band, and choosing how long it lasts ----------------------------------------------------------------------------------------------
function give(id, width) {
  decide(); snd('snap'); const before = S.bands[id]; S.bands[id] = { width, length: null }; S.given.add(id); wearBand(id, S.bands[id]); close.focus(id);
  poseAll(id, null, 'grin'); setTimeout(() => poseAll(id, null, 'smile'), 900);
  if (S.pagesOn) return;   // Trolley's length is chosen when the instruction pages have ended
  openChips(id); buildingTray();
  void before;
}
const chipsEl = el('div', 'gp-chips'); chipsEl.hidden = true; layer.append(chipsEl);
function openChips(id) {
  S.chipsFor = id; chipsEl.innerHTML = ''; chipsEl.hidden = false;
  for (const L of ['short', 'party', 'always']) { const c = el('button', 'gp-chip', `${glassSVG(L, 34)}<span>${CHIP[L]}</span>`); c.type = 'button'; c.dataset.gp = `chip-${L}`; c.onclick = () => chooseLength(id, L); chipsEl.append(c); }
  placeChips(); for (const w of Object.values(plates)) w.setAttribute('aria-disabled', 'true');
}
function placeChips() { if (!S.chipsFor) return; const h = scr(headOf(S.chipsFor)); if (!h) return; const vw = view.clientWidth, w = chipsEl.offsetWidth || 600;
  // above the visitor's head, towards the middle of the picture, and wholly inside it
  const x = Math.max(236 + w / 2, Math.min(vw - 14 - w / 2, h[0] + (vw / 2 - h[0]) * 0.35)), y = Math.max(250, h[1] - 96);
  chipsEl.style.left = `${x}px`; chipsEl.style.top = `${y}px`; }
function chooseLength(id, L) {
  if (S.chipsFor !== id) return; decide(); snd('snap'); S.bands[id].length = L; wearBand(id, S.bands[id]); S.chipsFor = null; chipsEl.hidden = true; chipsEl.innerHTML = '';
  for (const w of Object.values(plates)) w.removeAttribute('aria-disabled');
  if (id === 'trolley' && S.waves === 0) { S.tryStart.trolley = { ...S.bands.trolley }; afterTrolley(); return; }
  nextWave(); buildingTray();
}
const allBanded = () => VISITORS.every((id) => S.present.has(id) && S.bands[id] && S.bands[id].width && S.bands[id].length) && !S.chipsFor;

// ============================================================================================================================================
// Walking: a person or a machine goes along a path at a speed, with their legs swinging; on the stairs they climb
// ============================================================================================================================================
const moves = new Map();
const stairsY = (e, sv) => (e > 22.3 && e < 24.6 && sv > 11.6 && sv < 17.5 ? (sv - 11.6) / 5.8 * (H.f1 - H.f0) : 0);
function moveAlong(id, pts, speed = 5) { return new Promise((res) => { moves.set(id, { pts, len: lengthOf(pts), d: 0, speed, res, gen: S.gen }); }); }
tickers.push((t, d) => {
  for (const [id, m] of moves) { if (m.gen !== S.gen) { moves.delete(id); m.res(false); continue; } m.d = Math.min(m.len, m.d + d * m.speed); const a = along(m.pts, m.d);
    place(id, a.p[0], a.p[1], stairsY(a.p[0], a.p[1]), Math.atan2(a.dir[0], -a.dir[1])); V[id].moving = m.d < m.len;
    if (m.d >= m.len) { moves.delete(id); V[id].moving = false; m.res(true); } }
});

// ============================================================================================================================================
// Step 1: the level opens with a problem already rolling
// ============================================================================================================================================
function setFloor() {
  house.look(HOURS.passes); setClock('13:30'); glowRooms([]); for (const d of Object.values(DOORS)) d.goal = 0; bookcase.goal = 0; front.goal = 0;
  place('juno', 28.9, 10.3, 0, faceCam('juno')); show('juno'); poseAll('juno', 'clip', 'smile');
  place('teddy', 23.45, 12.3, stairsY(23.45, 12.3) + 0.05, faceCam('teddy')); show('teddy'); poseAll('teddy', 'sit', 'grin');
}
async function opening(o = {}) {
  S.gen++; const my = S.gen; S.part = 'trolley'; setFloor(); hideVisitors();
  S.bands = { trolley: { ...JUNO } }; S.given.clear(); S.present = new Set(['trolley']); S.tryStart = { trolley: { ...JUNO } };
  show('trolley'); wearBand('trolley', S.bands.trolley); place('trolley', 36.3, 12.6, 0, Math.PI); close.focus('trolley');
  if (!o.instant) says([SAY.told[0]]);
  const tPath = pathBetween('kitchen', [36.3, 12.6], 'library', [25.6, 23.4], 0), jPath = pathBetween('hall', [28.9, 10.3], 'library', [24.4, 25.7], -0.2);
  if (o.instant) { place('trolley', 25.6, 23.4, 0, Math.atan2(-1, 1)); place('juno', 24.4, 25.7, 0, Math.atan2(0.5, 1)); poseAll('juno', 'out', 'worried'); }
  else {
    snd('whirr'); const tr = moveAlong('trolley', tPath, lengthOf(tPath) / 5.6); await wait(1.0); if (my !== S.gen) return;
    speak('juno', SAY.juno); close.focus('juno'); poseAll('juno', 'run', 'o'); await wait(1.2); if (my !== S.gen) return;
    const ju = moveAlong('juno', jPath, lengthOf(jPath) / 3.6); await Promise.all([tr, ju]); if (my !== S.gen) return;
    poseAll('juno', 'out', 'worried'); V.juno.ang = Math.atan2(0.4, 1); snd('breath'); await wait(1.0); if (my !== S.gen) return;
  }
  if (!o.instant) { /* Juno's bubble stays open */ } else speak('juno', SAY.juno);
  close.focus('trolley');
  await told(o);
}

// ---- the instruction pages ---------------------------------------------------------------------------------------------------------------
let fanOn = false; tickers.push((t) => { const sn = dev.trolley.sense; if (!sn) return; if (fanOn) { sn.visible = true; sn.rotation.y = Math.sin(t * 1.6) * 0.7; } else if (!vision.on) sn.visible = false; });
async function told(o = {}) {
  const my = S.gen; S.part = 'told'; S.pagesOn = true; trayWith([]);
  const trolleyPx = () => { const f = pagePt(feetOf('trolley')), h = pagePt(headOf('trolley')); return f && h ? { x: (f[0] + h[0]) / 2, y: (f[1] + h[1]) / 2, r: 62 } : null; };
  if (!trolleyThread && house.thread) { const p = new THREE.Vector3(); V.trolley.root.getWorldPosition(p); p.y += 2.2; trolleyThread = house.thread(p); }
  let demo = null;
  const res = await pages([
    { say: [SAY.told[0]], show: () => { S.page = 0; fanOn = true; point(trolleyPx); }, hide: () => { fanOn = false; point(null); } },
    { say: [SAY.told[1]], show: () => { S.page = 1; hush(); }, hide: () => { vision.close(); vision.set(false); },
      tryIt: { ready: () => S.cardOpened, showMe: async () => { await ghost([{ at: vision.button, press: true, then: () => { if (!vision.on) vision.set(true); } }, { at: () => vring, press: true, then: () => vision.card('trolley') }]); await wait(4); vision.close(); } } },
    { say: [SAY.told[2]], show: () => { S.page = 2; hush(); }, hide: () => { if (demo) { demo.remove(); demo = null; } glowRooms([]); if (S.held) dropHold(null, true); },
      tryIt: { ready: () => S.given.has('trolley'), showMe: async () => {
        await ghost([{ at: plates.thin, press: true, then: () => { demo = el('div', 'gp-float gp-demo', bandSVG('thin', null, false, true)); document.body.append(demo); const p = plates.thin.getBoundingClientRect(); moveDemo(p.left + p.width / 2, p.top + 20); } },
          { at: () => { const q = trolleyPx(); return q ? { x: q.x, y: q.y } : plates.thin; }, ms: 1100, then: () => { const q = trolleyPx(); if (q) moveDemo(q.x, q.y); glowRooms(opens('thin', 'kitchen')); }, after: 1400 },
          { at: plates.thin, ms: 900, then: () => { glowRooms([]); if (demo) { demo.remove(); demo = null; } } }]); } } },
    { say: [SAY.told[3]], show: () => { S.page = 3; point(bandsGroup); }, hide: () => point(null) },
  ], P({ seen: 'opsurprise.passes.told', last: 'Next' }));
  function moveDemo(x, y) { if (demo) { demo.style.left = `${x}px`; demo.style.top = `${y}px`; } }
  S.pagesOn = false; S.page = -1; if (my !== S.gen || res === 'cancelled') return;
  hush(); vision.close(); S.part = 'building'; buildingTray();
  if (S.given.has('trolley')) openChips('trolley');
  else afterTrolley();   // Trolley keeps Juno's band; the chips open as soon as the child gives it one
}

// ---- after Trolley's band: Trolley rolls back to its trays, Juno goes back to the door, and the doorbell rings ---------------------------------
async function afterTrolley() {
  const my = S.gen; S.part = 'building'; S.waves = 1; buildingTray();
  if (S.given.has('trolley')) { const p = pathBetween('library', [V.trolley.e, V.trolley.s], 'kitchen', SPOT.job.trolley, 0); snd('whirr'); moveAlong('trolley', p, 5.5).then(() => { if (my === S.gen) V.trolley.ang = faceCam('trolley'); }); }
  const jp = pathBetween('library', [V.juno.e, V.juno.s], 'hall', [28.9, 10.3], 0.2); poseAll('juno', 'stand', 'smile'); moveAlong('juno', jp, 4.4).then(() => { if (my !== S.gen) return; V.juno.ang = faceCam('juno'); poseAll('juno', 'clip', 'smile'); });
  // held, and kept after the child's next press, so that Florence's box is never empty on the porch (BUILDER-RULES 4.7; handover pass)
  says([SAY.visitors]);
  await arrive(['dot', 'pop']);
}
// visitors come up the path and stand on the porch; the doorbell rings
async function arrive(ids) {
  const my = S.gen; SFX.doorbell(); snd('bell');
  await Promise.all(ids.map(async (id, i) => { const to = SPOT.porch[id]; S.present.add(id); S.arrived[id] = performance.now() + i; show(id); place(id, 27 + (i - 0.5) * 0.6, 0.5, 0, 0);
    poseAll(id, 'stand', 'smile'); await wait(i * 0.35); if (my !== S.gen) return; await moveAlong(id, [[27 + (i - 0.5) * 0.6, 0.5], [to[0], to[1] - 1.2], to], id === 'mabel' ? 3.2 : 4.2); if (my !== S.gen) return; V[id].ang = faceCam(id); }));
  if (my === S.gen && !S.faces.ready) snapFaces();
}
function nextWave() {
  const has = (ids) => ids.every((id) => S.bands[id] && S.bands[id].length);
  if (S.waves === 1 && has(['dot', 'pop'])) { S.waves = 2; arrive(['mabel', 'cousins']); }
  else if (S.waves === 2 && has(['mabel', 'cousins'])) { S.waves = 3; arrive(['okoro']); }
}
function hideVisitors() { for (const id of VISITORS) { show(id, false); wearBand(id, null); } S.present.clear(); }
// the portraits of the result are taken from the close-up camera while everyone can be seen
function snapFaces() { for (const id of VISITORS) if (V[id].shown && !S.faces[id] && !moves.has(id)) { const v = V[id], was = v.ang; place(id, v.e, v.s, null, faceCam(id)); S.faces[id] = close.snap(id); place(id, v.e, v.s, null, was); }
  if (VISITORS.every((id) => S.faces[id])) S.faces.ready = true; }

// waiting on the porch: shifting from foot to foot, looking at a watch, peering through the letterbox
tickers.push((t) => { if (S.part !== 'building') return; for (const id of VISITORS) { if (!S.present.has(id) || moves.has(id) || V[id].machine) continue; const k = Math.floor((t + VISITORS.indexOf(id) * 1.7) / 2.2) % 4;
  const want = S.bands[id] ? 'stand' : ['stand', 'hips', 'stand', 'point'][k]; const f = V[id].figs[0]; if (f.poseName !== want && !S.held) poseAll(id, want); V[id].y = k === 1 ? 0.02 : 0; } });

// ---- Start again: every band given in this try goes back to the tray -------------------------------------------------------------------------
function startAgain() {
  if (S.part !== 'building') return; decide(); dropHold(null, true); S.chipsFor = null; chipsEl.hidden = true; for (const w of Object.values(plates)) w.removeAttribute('aria-disabled');
  for (const id of VISITORS) { const b = S.tryStart[id]; if (b) S.bands[id] = { ...b }; else delete S.bands[id]; wearBand(id, S.bands[id] || null); }
  S.given.clear(); snd('flutter'); buildingTray(); says([SAY.visitors]);
}

// ============================================================================================================================================
// The test: the afternoon runs in 12 seconds while the hall clock counts from 13:30 to 18:00
// ============================================================================================================================================
const TRAIL = { dot: '#2a6f9e', mabel: '#7a4fc0', cousins: '#d0407a', okoro: '#6b3f1f', trolley: '#c0602a', pop: '#1f8f5f' };
let balloons = null;
function balloonNet(on) { if (!balloons) { balloons = new THREE.Group(); const cols = [PARTY_HEX, '#ffffff', PARTY_HEX, '#ff9cc6', PARTY_HEX];
  cols.forEach((c, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), new THREE.MeshLambertMaterial({ color: c })); b.position.set(Math.sin(i * 1.3) * 0.6, 2.4 + (i % 2) * 0.35, Math.cos(i * 1.3) * 0.5); balloons.add(b); });
  balloons.position.copy(W(29.4, 12.6, H.f0)); house.root.add(balloons); } balloons.visible = on; }
function openDoor() {
  if (S.part !== 'building' || !allBanded()) return; COUNTS.decisions++; snd('latch');
  const bands = JSON.parse(JSON.stringify(S.bands)); const day = afternoon(bands);
  const repeat = S.tries.length > 0, from = {};
  for (const id of VISITORS) from[id] = !repeat && id === 'trolley' ? { room: 'kitchen', p: [V.trolley.e, V.trolley.s] } : { room: 'porch', p: SPOT.porch[id] };
  const order = repeat ? ['trolley', 'pop', 'dot', 'mabel', 'cousins', 'okoro'] : ['trolley', 'pop', 'dot', 'mabel', 'cousins', 'okoro'];
  const tts = {}; order.forEach((id, i) => { const x = day.each.find((e) => e.id === id); tts[id] = timetable(x, from[id], id === 'trolley' && !repeat ? 0 : 0.25 + i * 0.42); });
  const entry = { bands, day, tts, n: S.tries.length };
  return runAfternoon(entry, repeat ? 2 : 1);
}
async function runAfternoon(entry, rate) {
  S.gen++; const my = S.gen; S.part = 'run'; setTray([]); hush(); heldBreath(); said.hide(); close.say(''); vision.close(); S.chipsFor = null; chipsEl.hidden = true;
  says(rate > 1 ? [SAY.faster, SAY.run] : [SAY.run]); front.goal = 1; balloonNet(false); S.run = { entry, T: 0, rate, fired: new Set(), cards: [] }; const t0 = performance.now();
  for (const id of VISITORS) { show(id); wearBand(id, entry.bands[id]); poseAll(id, 'stand', 'smile'); }
  setHat(0);
  await new Promise((res) => { S.run.done = res; });
  if (my !== S.gen) return;
  COUNTS.longestWait = Math.max(COUNTS.longestWait, Math.round((performance.now() - t0) / 100) / 10 * SPEED);
  front.goal = 0;
  return afterRun(entry);
}
tickers.push((t, d) => {
  const R = S.run; if (!R || S.part !== 'run') return; R.T = Math.min(RUN, R.T + d * R.rate); const T = R.T, E = R.entry;
  setClock(clockAt(clockMin(T)));
  for (const id of VISITORS) { const tt = E.tts[id], w = where(tt, T), x = E.day.each.find((e) => e.id === id);
    if (!w.p) { V[id].moving = false; continue; }
    const gone = w.act === 'gone'; if (gone && V[id].shown) show(id, false); if (gone) continue;
    const ang = w.dir ? Math.atan2(w.dir[0], -w.dir[1]) : null; const up = w.leg && (w.leg.to === 'upstairs' || (w.leg.walk && w.leg.walk.some((p) => p[1] > 16 && p[0] < 24.6 && p[0] > 22.3)));
    const y = stairsY(w.p[0], w.p[1]); place(id, w.p[0], w.p[1], y, ang); V[id].moving = w.moving;
    // up the stairs out of sight (the upper floor is lifted away), and down again
    if (!V[id].machine || id === 'pop') { const hide = up && w.p[1] > 15.8 && w.p[0] < 24.6; if (hide === V[id].shown) show(id, !hide); }
    // the moments of the afternoon
    const leg = w.leg; if (leg && !R.fired.has(leg)) { R.fired.add(leg); happen(id, leg, x); }
    if (x.sentAway && T >= GREY && !R.fired.has(`${id}-grey`)) { R.fired.add(`${id}-grey`); wearBand(id, E.bands[id], true); poseAll(id, null, 'o'); snd('flutter'); }
    if (w.act === 'piano' && Math.floor(T * 3) !== R.lastNote) { R.lastNote = Math.floor(T * 3); SFX.piano(R.lastNote); }
  }
  if (V.pop.shown) V.pop.y = Math.sin(t * 5) * 0.08;
  // doors open ahead of anyone whose band lets them through and shut behind them
  const near = (e, sv, r, moving = true) => VISITORS.some((id) => V[id].shown && (!moving || V[id].moving) && Math.hypot(V[id].e - e, V[id].s - sv) < r);
  for (const dd of Object.values(DOORS)) { const g = near(dd.e, dd.s, 1.9) ? 1 : 0; if (g && !dd.goal) snd('latch'); dd.goal = g; }
  bookcase.goal = near(23.2, 27, 2.2) ? 1 : 0; front.goal = T < 1.6 || near(27, 9, 2.0) ? 1 : 0;
  drawTrails(Object.fromEntries(VISITORS.map((id) => [id, { pts: trailTo(E.tts[id], T), op: V[id].moving ? 1 : 0.45 }])));
  if (T >= RUN && R.done) { const f = R.done; R.done = null; f(); }
});
function happen(id, leg, x) {
  const a = leg.act; if (leg.walk) { if (id === 'trolley') SFX.wheels(); else if (id === 'pop') SFX.buzz(); else if (id === 'mabel') SFX.stick(); else SFX.step(); return; }
  if (a === 'trays') { snd('clink'); }
  if (a === 'balloons') { balloonNet(true); snd('squeak'); }
  if (a === 'ladder') snd('pat');
  if (a === 'sandwich') { snd('clink'); poseAll(id, 'hold', 'grin'); setTimeout(() => poseAll(id, 'stand', 'smile'), 900); }
  if (a === 'bed') SFX.springs();
  if (a === 'knock') { SFX.knock(); poseAll(id, null, 'worried'); }
  if (a === 'piano') { poseAll(id, 'knit', 'smile'); }
  if (a === 'stay') { poseAll(id, 'lips', 'giggle'); V[id].ang = faceCam(id); }
  if (a === 'puzzled') { poseAll(id, 'hips', 'worried'); V[id].ang = faceCam(id); }
  if (a === 'clue' && x.clue && !S.run.cards.includes(x.clue)) { S.run.cards.push(x.clue); const c = CARDS[x.clue]; const from = pagePt(headOf(id)); snd('clueRun');
    hat.card({ from: from || undefined, device: c.device, text: c.text }).then(() => { house.setShelf(hat.n); setTimeout(() => hat.close(), 2600 / SPEED); }); }
}

// ---- the trails: shoe prints for people, two wheel lines for Trolley, a dotted line with small loops for Pop ---------------------------------------
function drawTrails(list, lit = null) {
  let out = ''; const pr = (p) => scr(W(p[0], p[1], H.f0 + 0.04));
  for (const id of VISITORS) { const it = list[id]; if (!it || it.pts.length < 2) continue; const op = lit ? (lit === id ? 1 : 0.16) : it.op, c = TRAIL[id];
    let g = '';
    if (id === 'trolley') { for (const side of [-0.32, 0.32]) { const q = sideLine(it.pts, side).map(pr).filter(Boolean); if (q.length > 1) g += `<polyline points="${q.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-opacity=".7"/><polyline points="${q.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linejoin="round"/>`; } }
    else if (id === 'pop') { const q = it.pts.map(pr).filter(Boolean); const pts = q.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
      g += `<polyline points="${pts}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="1 9" stroke-linecap="round" stroke-opacity=".8"/><polyline points="${pts}" fill="none" stroke="${c}" stroke-width="4.5" stroke-dasharray="1 9" stroke-linecap="round"/>`;
      for (const p of every(it.pts, 3.2)) { const sp = pr(p); if (sp) g += `<circle cx="${sp[0].toFixed(1)}" cy="${(sp[1] - 6).toFixed(1)}" r="6.5" fill="none" stroke="#fff" stroke-width="4" stroke-opacity=".7"/><circle cx="${sp[0].toFixed(1)}" cy="${(sp[1] - 6).toFixed(1)}" r="6.5" fill="none" stroke="${c}" stroke-width="2.2"/>`; } }
    else { const rows = id === 'cousins' ? [-0.34, 0.34] : [0], size = id === 'okoro' ? 1.3 : id === 'cousins' ? 0.78 : 1, stepL = id === 'cousins' ? 0.5 : id === 'mabel' ? 0.5 : 0.66;
      for (const row of rows) { const line = row ? sideLine(it.pts, row) : it.pts; let i = 0;
        for (const p of everyDir(line, stepL)) { const side = (i++ % 2 ? 1 : -1) * 0.14, q = pr([p.p[0] - p.dir[1] * side, p.p[1] + p.dir[0] * side]), q2 = pr([p.p[0] - p.dir[1] * side + p.dir[0] * 0.3, p.p[1] + p.dir[0] * side + p.dir[1] * 0.3]); if (!q || !q2) continue;
          const ang = Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180 / Math.PI + 90;
          g += `<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${ang.toFixed(0)}) scale(${size})"><ellipse cx="0" cy="-2" rx="3.6" ry="5.2" fill="${c}" stroke="#fff" stroke-width="1.2"/><ellipse cx="0" cy="5.4" rx="2.6" ry="2.4" fill="${c}" stroke="#fff" stroke-width="1"/></g>`;
          if (id === 'mabel' && i % 2 === 0) { const st = pr([p.p[0] + p.dir[1] * 0.42, p.p[1] - p.dir[0] * 0.42]); if (st) g += `<circle cx="${st[0].toFixed(1)}" cy="${st[1].toFixed(1)}" r="3" fill="${c}" stroke="#fff" stroke-width="1"/>`; } } } }
    out += `<g data-trail="${id}" opacity="${op}">${g}</g>`; }
  trailsSvg.innerHTML = out;
}
function every(pts, step) { const out = []; let acc = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); let d = step - acc; while (d <= L) { out.push([a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]); d += step; } acc = (acc + L) % step; } return out; }
function everyDir(pts, step) { const out = []; let acc = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) continue; const dir = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let d = step - acc; while (d <= L) { out.push({ p: [a[0] + dir[0] * d, a[1] + dir[1] * d], dir }); d += step; } acc = (acc + L) % step; } return out; }
function sideLine(pts, k) { return pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [p[0] - dy / L * k, p[1] + dx / L * k]; }); }

// ============================================================================================================================================
// After the afternoon: the record, then next Tuesday at 03:00, then the result
// ============================================================================================================================================
async function afterRun(entry) {
  const my = S.gen; S.tries.push(entry); S.shown = S.tries.length - 1;
  if (!rec.first) { rec.first = summary(entry.day, entry.bands); }
  rec.tries = S.tries.length; savePasses();
  if (my !== S.gen) return; const still = await tuesday(entry); if (!still) return;
  await result(entry, {});
}
const nightLabel = el('div', 'gp-night gp-tell'); nightLabel.hidden = true; view.append(nightLabel);
async function tuesday(entry, o = {}) {
  S.gen++; const my = S.gen; S.part = 'tuesday'; setTray([]); trailsSvg.innerHTML = ''; balloonNet(false); hush();
  house.look(18.2); setClock('03:00', true); for (const st of house.steps || []) { if (st.material && st.material.emissive) { st.userData.em = st.userData.em || st.material.emissive.clone(); st.material.emissive.set('#ffb860'); st.material.emissiveIntensity = 0.35; } }
  const ids = entry.day.tuesday; nightLabel.hidden = false; nightLabel.innerHTML = ids.length ? `<b>${SAY.tuesday}</b>` : `<b>${SAY.tuesday}</b><span>${SAY.asleep}</span>`;
  for (const id of VISITORS) { show(id, ids.includes(id)); wearBand(id, ids.includes(id) ? entry.bands[id] : null); }
  show('juno', false); show('teddy', false); SFX.owl(); SFX.ripple();
  // the small movements of the night, which loop until "Next"
  const loops = { trolley: [[27.2, 10.4], [27.6, 14.6], [21.0, 11.2], [18.6, 12.6], [21.0, 11.2], [27.6, 14.6]], pop: [[27, 13.2], [29.2, 14.6], [27.8, 16.0], [26.2, 14.6]],
    okoro: [[27, 9.6], [28.2, 12.6], [31.0, 14], [33.0, 14], [31.0, 14], [28.2, 12.6]], cousins: [[27.4, 10.4], [28.8, 15.6], [27.4, 10.4]], mabel: [[25.0, 10.6], [21.0, 11.2], [19.7, 10.6], [21.0, 11.2]], dot: [[27, 10.2], [31.0, 14], [34.4, 13.6], [31.0, 14]] };
  S.night = { ids, loops, t: 0 }; close.focus(ids[0] || 'juno'); close.el.hidden = !ids.length;   // nobody to show on a quiet night
  if (!ids.length && house.nookLamps) for (const L of house.nookLamps) if (L.root) L.root.scale.setScalar(0.92);
  await hold([SAY.w20(ids)], { say: says, tray: setTray, button: btn, next: 'Next' });
  S.night = null; close.el.hidden = false; if (my !== S.gen) return false;
  nightLabel.hidden = true; house.look(HOURS.passes); for (const st of house.steps || []) if (st.userData.em) { st.material.emissive.copy(st.userData.em); st.material.emissiveIntensity = 1; }
  if (house.nookLamps) for (const L of house.nookLamps) if (L.root) L.root.scale.setScalar(1);
  show('juno'); show('teddy'); return true;
}
tickers.push((t, d) => { const N = S.night; if (!N) return; N.t += d;
  N.ids.forEach((id, i) => { const L = N.loops[id], per = id === 'pop' ? 4 : 7, k = ((N.t + i * 1.3) % per) / per, pts = [...L, L[0]], a = along(pts, k * lengthOf(pts));
    place(id, a.p[0], a.p[1], 0, Math.atan2(a.dir[0], -a.dir[1])); V[id].moving = id !== 'mabel' || k < 0.6; if (id === 'mabel' && Math.abs(k - 0.62) < 0.01) SFX.piano(2);
    if (id === 'okoro') poseAll(id, 'tiptoe', 'shh'); if (id === 'cousins') poseAll(id, 'tiptoe', 'giggle'); });
  const tr = N.ids.includes('trolley') ? trailTo({ legs: [{ walk: [...N.loops.trolley, N.loops.trolley[0]], t0: 0, t1: 7, len: lengthOf([...N.loops.trolley, N.loops.trolley[0]]) }] }, N.t % 7) : [];
  drawTrails({ trolley: { pts: tr, op: 0.8 } });
  if (Math.random() < d * 0.08) SFX.owl(); });

// ---- the result, evidence first ----------------------------------------------------------------------------------------------------------
const rowEl = el('div', 'gp-row'); rowEl.hidden = true; layer.append(rowEl);
const markEl = el('div', 'gp-mark'); markEl.hidden = true; layer.append(markEl);
const pairEl = el('div', 'gp-pair'); pairEl.hidden = true; view.append(pairEl);
function sentenceOf(x) {
  const v = INFO[x.id], they = v.machine ? 'it' : 'they', parts = [];
  if (x.sentAway) parts.push('Was sent away at 13:50.');
  else if (x.wandered) parts.push(`Went into ${NUM[x.rooms] || x.rooms} ${x.rooms === 1 ? 'room' : 'rooms'} ${they} did not need.`);
  else if (v.guest) parts.push('Got to the Sun Room.');
  else if (x.waits) parts.push(`Got to ${ROOM_WORDS[v.room]}.`);
  else parts.push(`Got to ${ROOM_WORDS[v.room]} and went home.`);
  if (x.always) parts.push('Can still come in next week.');
  return parts.join(' ');
}
// PROUD-PLAN Part 4 item 6: counts with nought and one (the writer's words, WORDS-WRITTEN.md, Proud test, round 1, P6; "it" for a machine, P5)
function countWords(day) {
  const wm = day.each.filter((x) => x.wandered), wIt = wm.length === 1 && INFO[wm[0].id].machine ? 'it' : 'they', w = day.wandered, a = day.always, c = day.clues.length;
  if (day.served === 6 && !w && !a && !c) return 'Every visitor got what they came for. Nobody went into a room they did not need, no band still works next week, and Nook collected no clues.';
  const served = day.served === 6 ? `All ${day.served} visitors got what they came for.` : `${day.served} of 6 visitors got what they came for.`;
  const went = !w ? 'Nobody went into rooms they did not need.' : w === 1 ? `One visitor went into rooms ${wIt} did not need.` : `${w} visitors went into rooms they did not need.`;
  const still = !a ? 'No band still works next week.' : a === 1 ? 'One band still works next week.' : `${a} bands still work next week.`;
  const clues = !c ? 'Nook collected no clues.' : c === 1 ? 'Nook collected one clue.' : `Nook collected ${c} clues.`;
  return `${served} ${went} ${still} ${clues}`;
}
function closerWords(x) {
  const v = INFO[x.id], nm = v.name;
  if (v.machine && x.wandered) return `${nm}’s band opened ${WIDE_WORDS[x.band.width]}. ${nm} is a machine, so it went everywhere the band allowed.`;
  if (x.sentAway) return `${nm}’s band lasted 20 minutes. The party is at six.`;
  if (x.wandered) return `${nm} went into rooms they did not need.`;                 // W28
  if (x.always) return `${nm}’s band still works next week.`;                         // W28
  return sentenceOf(x);
}
async function result(entry, o = {}) {
  S.gen++; const my = S.gen; S.part = 'result'; S.lit = []; S.litNow = null; S.shown = S.tries.indexOf(entry); const day = entry.day; const dl = (sec) => (o.instant ? Promise.resolve() : wait(sec));
  house.look(HOURS.passes); setClock('18:00'); setTray([]); hush(); nightLabel.hidden = true; pairEl.hidden = true; balloonNet(day.each.some((x) => x.id === 'pop'));
  // everyone where the afternoon left them: the guests in the Sun Room, a machine that waits, a guest sent out to the porch; the others have gone
  for (const id of VISITORS) { const w = where(entry.tts[id], RUN); const gone = !w.p || w.act === 'gone'; show(id, !gone); wearBand(id, entry.bands[id], day.each.find((e) => e.id === id).sentAway); if (!gone) { place(id, w.p[0], w.p[1], stairsY(w.p[0], w.p[1]), faceCam(id)); V[id].moving = false; } }
  setHat(day.clues.length);
  const trails = Object.fromEntries(VISITORS.map((id) => [id, { pts: trailTo(entry.tts[id]), op: 1 }])); entry.trails = trails; drawTrails(trails);
  if (!S.faces.ready) snapFaces();
  // the six portraits, each with what they came for, the band they were given, and what happened
  rowEl.innerHTML = ''; rowEl.hidden = false; markEl.hidden = true; entry.sentences = {};
  const cards = {};
  for (const id of VISITORS) { const x = day.each.find((e) => e.id === id), b = entry.bands[id], txt = sentenceOf(x); entry.sentences[id] = txt;
    const c = el('div', 'gp-card'); const face = el('button', 'gp-face', S.faces[id] ? `<img src="${S.faces[id]}" alt="">` : ''); face.type = 'button'; face.dataset.gp = `face-${id}`; face.setAttribute('aria-label', INFO[id].name);
    if (hasFault(x) && !S.lit.includes(id)) face.classList.add('fault');
    face.onclick = () => lookCloser(entry, id); face.addEventListener('pointerenter', () => { if (!S.litNow) drawTrails(trails, id); }); face.addEventListener('pointerleave', () => drawTrails(trails, S.litNow));
    const paper = el('div', 'gp-paper', `<div class="gp-ev"><span class="gp-ev-need">${ROOM_PIC[INFO[id].room]}</span>${bandSVG(b.width, b.length, x.sentAway)}</div><p>${txt}</p>`);
    c.append(face, paper); rowEl.append(c); cards[id] = c; c.style.opacity = '0'; }
  for (const id of VISITORS) { cards[id].style.opacity = '1'; await dl(0.22); if (my !== S.gen) return; }
  entry.countWords = countWords(day); says([entry.countWords]); await dl(0.8); if (my !== S.gen) return;
  markEl.hidden = false; markEl.className = `gp-mark ${day.mark}`; markEl.textContent = MARK[day.mark]; if (day.mark === 'g') { chime(); if (!o.review) bright(); }
  // a visitor who had a fault before and has none now
  if (!o.review) { const earlier = S.tries.slice(0, S.tries.indexOf(entry)); for (const x of day.each) { if (hasFault(x)) continue;
      const before = earlier.some((t) => hasFault(t.day.each.find((e) => e.id === x.id))) || (x.id === 'trolley'); if (before) { const r = cards[x.id].querySelector('.gp-face').getBoundingClientRect(); found(DISCOVERIES, 'pass.fits', { at: [r.left + r.width / 2, r.top + r.height / 2] }); break; } } }
  resultTray(entry);
}
function resultTray(entry) {
  const t = [];
  S.tries.forEach((tr, i) => { const b = btn('', 'gp-try', () => { if (S.shown === i) return; decide(); result(tr, { instant: true, review: true }); }); b.dataset.gp = `try-${i}`; b.innerHTML = `${miniPlan(tr)}<span>${TRY_NAMES[i] || `${i + 1}`}</span>`; b.classList.toggle('on', i === S.shown); t.push(b); });
  const ch = btn('Change the bands', '', () => changeBands(entry)); ch.dataset.gp = 'change'; t.push(ch);
  const on = btn('Go on', 'sun', () => { COUNTS.moveOn++; keep(entry); }); on.dataset.gp = 'go-on'; t.push(on);
  setTray(t); markResultNext(entry);
}
function markResultNext(entry) { const faces = [...rowEl.querySelectorAll('.gp-face')]; const first = entry.day.each.find((x) => hasFault(x));
  for (const f of faces) f.classList.remove('next'); const ch = document.querySelector('[data-gp="change"]'), on = document.querySelector('[data-gp="go-on"]'); if (ch) ch.classList.remove('next'); if (on) on.classList.remove('next');
  if (!S.lit.length) { const f = rowEl.querySelector(`[data-gp="face-${first ? first.id : 'trolley'}"]`); if (f) f.classList.add('next'); if (on) on.dataset.pressOwn = ''; }
  else { if (on) delete on.dataset.pressOwn; if (entry.day.faults && ch) ch.classList.add('next'); else if (on) on.classList.add('next'); } }
// a click on a portrait lights that visitor's trail and dims the others, and Florence says one sentence about it
function lookCloser(entry, id) {
  if (S.part !== 'result') return; decide(); const x = entry.day.each.find((e) => e.id === id); S.litNow = id; drawTrails(entry.trails, id); close.focus(id); snd('page');
  const face = rowEl.querySelector(`[data-gp="face-${id}"]`); if (face) face.classList.remove('fault');
  if (!S.lit.includes(id)) S.lit.push(id);
  holdSay(closerWords(x));
  // two visitors whose bands have different widths (game/PART-2-PLAN.md, section 3): their trails can then be compared. found() awards it only once
  if (new Set(S.lit.map((v) => entry.bands[v].width)).size >= 2) { const pts = entry.trails[id].pts; const end = pts.length ? pagePt(W(pts[pts.length - 1][0], pts[pts.length - 1][1], H.f0)) : null; found(DISCOVERIES, 'pass.trails', { at: end || undefined }); }
  // after a second try, the visitor's two trails side by side in the close-up window: Before and After
  if (S.tries.length >= 2) { const i = S.tries.indexOf(entry), a = i > 0 ? S.tries[i - 1] : S.tries[0], b = i > 0 ? entry : S.tries[1];
    pairEl.innerHTML = `<figure><figcaption class="gp-tell">Before</figcaption>${miniPlan(a, id, 150)}</figure><figure><figcaption class="gp-tell">After</figcaption>${miniPlan(b, id, 150)}</figure>`; pairEl.hidden = false; }
  markResultNext(entry);
}
// a small picture of the floor with the trails of one try (or of one visitor)
function miniPlan(tr, only = null, w = 74) { const X = (e) => (e - 11) * 3.4, Y = (sv) => (sv - 4) * 3.4, R = (e0, e1, s0, s1, f) => `<rect x="${X(e0)}" y="${Y(s0)}" width="${X(e1) - X(e0)}" height="${Y(s1) - Y(s0)}" fill="${f}" stroke="#8a93a6" stroke-width="1"/>`;
  const rooms = R(12, 42, 9, 27, '#fbf6ea') + R(18, 34, 27, 35, '#eef6f2') + R(22, 32, 9, 18, '#e4eef6') + R(32, 42, 9, 18, '#e9f0e2') + R(12, 22, 9, 18, '#f4e4e4') + R(20, 28, 18, 27, '#efe2c8') + R(34, 42, 18, 27, '#e1e5ea');
  let lines = ''; for (const id of VISITORS) { if (only && id !== only) continue; const pts = (tr.trails && tr.trails[id] ? tr.trails[id].pts : trailTo(tr.tts[id])).filter((p) => p[1] > 4);
    if (pts.length > 1) lines += `<polyline points="${pts.map((p) => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="${TRAIL[id]}" stroke-width="${only ? 3 : 2}" stroke-linejoin="round" ${id === 'pop' ? 'stroke-dasharray="2 3"' : ''}/>`; }
  return `<svg width="${w}" height="${Math.round(w * 106 / 108)}" viewBox="0 0 108 106" aria-hidden="true"><rect width="108" height="106" rx="6" fill="#cfe8bf"/>${rooms}${lines}</svg>`; }

// ---- trying again: everyone comes back to the porch wearing the bands they had -------------------------------------------------------------------
async function changeBands(entry) {
  decide(); S.gen++; const my = S.gen; S.part = 'building'; rowEl.hidden = true; markEl.hidden = true; pairEl.hidden = true; trailsSvg.innerHTML = ''; balloonNet(false); hush(); setClock('13:30'); setHat(0);
  S.bands = JSON.parse(JSON.stringify(entry.bands)); S.tryStart = JSON.parse(JSON.stringify(entry.bands)); S.given.clear(); S.waves = 3;
  S.present = new Set(VISITORS); for (const id of VISITORS) { show(id); wearBand(id, S.bands[id]); const p = SPOT.porch[id]; place(id, p[0], p[1], 0, faceCam(id)); poseAll(id, 'stand', 'smile'); S.arrived[id] = performance.now() + VISITORS.indexOf(id); }
  setFloor(); says([SAY.visitors]); buildingTray(); void my;
}

// ============================================================================================================================================
// Keeping a try, and the end of the level
// ============================================================================================================================================
// PROUD-PLAN round 2, item 5: the same five labels as Juno's list on the house map (game/game.js, LIST_WORDS); the 18:00 clock picture is dropped
const LIST_LABELS = ['The cake', 'The guests', 'The decorations', 'A polite welcome', 'The last half hour'];
const LIST = (cake) => `<svg width="380" height="330" viewBox="0 0 380 330" aria-hidden="true"><rect x="10" y="10" width="360" height="310" rx="6" fill="#fffdf4" stroke="#c9bba6" stroke-width="3"/><rect x="160" y="2" width="60" height="18" rx="4" fill="#ff9cc6" opacity=".8"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="34" y1="${80 + i * 52}" x2="346" y2="${80 + i * 52}" stroke="#d8e4f2" stroke-width="2"/><rect x="34" y="${42 + i * 52}" width="30" height="30" rx="6" fill="#fff" stroke="#1f2a44" stroke-width="2.5"/>`).join('')}
${cake ? '<path d="M38 58 l8 9 l16 -20" stroke="#2f8a4a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : ''}<path d="M38 110 l8 9 l16 -20" stroke="#2f8a4a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(84 40)"><rect x="0" y="8" width="34" height="24" rx="3" fill="#fbfaf6" stroke="#1f2a44" stroke-width="2"/><rect x="6" y="16" width="22" height="10" rx="3" fill="#ffd6e4"/><circle cx="11" cy="15" r="3" fill="#ff6fae"/><circle cx="18" cy="15" r="3" fill="#ffd84a"/><circle cx="25" cy="15" r="3" fill="#9a6cf2"/></g>
<g transform="translate(84 94)"><rect x="0" y="4" width="40" height="24" rx="4" fill="#9feff4" stroke="#1f2a44" stroke-width="2"/><circle cx="12" cy="16" r="5" fill="#1f2a44"/><path d="M22 12 h12 M22 20 h9" stroke="#1f2a44" stroke-width="2.5"/></g>
<g transform="translate(84 146)"><circle cx="10" cy="16" r="9" fill="none" stroke="#1f2a44" stroke-width="3"/><circle cx="28" cy="16" r="9" fill="none" stroke="#1f2a44" stroke-width="3"/><circle cx="46" cy="16" r="9" fill="none" stroke="#1f2a44" stroke-width="3"/></g>
<g transform="translate(84 198)"><path d="M16 2 C8 14 6 18 6 22 a10 10 0 0 0 20 0 c0-4-2-8-10-20Z" fill="#4fb3ff" stroke="#1f2a44" stroke-width="2"/><path d="M34 26 h22" stroke="#1f2a44" stroke-width="3"/></g>
${LIST_LABELS.map((w, i) => `<text x="${i === 4 ? 84 : 176}" y="${66 + i * 52}" font-size="19" font-weight="700" fill="#1f2a44">${w}</text>`).join('')}</svg>`;
async function keep(entry) {
  S.gen++; const my = S.gen; S.part = 'end'; rec.kept = summary(entry.day, entry.bands); rec.bands = JSON.parse(JSON.stringify(entry.bands)); rec.tries = S.tries.length; savePasses();
  setTray([]); rowEl.hidden = true; markEl.hidden = true; pairEl.hidden = true; hush(); setHat(entry.day.clues.length, true);
  drawTrails(entry.trails || {}, null); trailsSvg.style.opacity = '0.35';
  // the guests who reached the Sun Room are there, whispering, each wearing their band; a guest who was sent away comes back in with Juno
  const away = [];
  for (const id of VISITORS) { const x = entry.day.each.find((e) => e.id === id); if (!INFO[id].guest) { show(id, false); continue; }
    show(id); if (x.sentAway) { away.push(id); place(id, SPOT.wait[id][0], SPOT.wait[id][1], 0, faceCam(id)); wearBand(id, entry.bands[id], true); poseAll(id, 'stand', 'worried'); }
    else { const p = SPOT.stay[id]; place(id, p[0], p[1], 0, faceCam(id)); wearBand(id, entry.bands[id]); poseAll(id, 'lips', 'giggle'); } }
  close.focus(away[0] || 'mabel');
  if (away.length) { poseAll('juno', 'stand', 'smile'); const jp = pathBetween('hall', [V.juno.e, V.juno.s], 'porch', [27, 8.4], 0); await moveAlong('juno', jp, 4.5); if (my !== S.gen) return;
    for (const id of away) { wearBand(id, { width: 'thin', length: 'party' }); snd('snap'); poseAll(id, 'stand', 'grin'); }
    const goIn = away.map((id) => moveAlong(id, pathBetween('porch', [V[id].e, V[id].s], 'sun', SPOT.stay[id], 0.3), 4.4)); const jIn = moveAlong('juno', pathBetween('porch', [27, 8.4], 'sun', [23.6, 30.2], -0.3), 4.4);
    bookcase.goal = 1; await Promise.all([...goIn, jIn]); if (my !== S.gen) return; bookcase.goal = 0; for (const id of away) { V[id].ang = faceCam(id); poseAll(id, 'lips', 'giggle'); } V.juno.ang = faceCam('juno'); poseAll('juno', 'clip', 'grin'); }
  close.focus('sunroom');   // PROUD-PLAN item 3c: the close-up window shows the guests in the Sun Room, wearing their bands
  const good = entry.day.faults === 0; says(good ? [SAY.endGood] : [entry.countWords || countWords(entry.day), SAY.endMore]); jingle();
  const list = el('div', 'gp-list', LIST(!!(load().cake && load().cake.kept))); layer.append(list);
  if (parent !== window) parent.postMessage({ operationSurprise: 'end', part: PART }, '*');
  const last = btn(NEXT_WORDS || 'Play again', 'sun', () => { COUNTS.moveOn++; if (parent !== window && NEXT_WORDS) parent.postMessage({ operationSurprise: 'next', part: PART }, '*'); else { const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; } });
  last.dataset.gp = 'last'; setTray([last]);
}

// ============================================================================================================================================
// The next press, every picture; and the things over the picture follow their visitors
// ============================================================================================================================================
tickers.push(() => {
  placeTargets(); placeChips();
  if (S.part !== 'building') { for (const id of VISITORS) who[id].ring.classList.remove('next'); openBtn.classList.remove('next'); return; }
  let next = null;
  if (!S.held && !S.chipsFor) { if (allBanded()) next = openBtn; else { const wait1 = VISITORS.filter((id) => S.present.has(id) && !S.bands[id] && !moves.has(id)).sort((a, b) => S.arrived[a] - S.arrived[b])[0]; if (wait1) next = who[wait1].ring; } }
  for (const id of VISITORS) who[id].ring.classList.toggle('next', who[id].ring === next); openBtn.classList.toggle('next', openBtn === next);
  // while the chips are open, none of them has the outline; "Open the front door" keeps its place at the right
  for (const c of chipsEl.children) c.dataset.pressOwn = '';
});
// Sensor Vision belongs to the time before the door opens; afterwards its button is put away
const visionBox = vision.button.closest('.os-vision') || vision.button;
tickers.push(() => { const on = ['trolley', 'told', 'building'].includes(S.part); if (visionBox.hidden === on) visionBox.hidden = !on; });
// the close-up window shows whoever the pointer is over, or the visitor a held band is over, or whoever is speaking
tickers.push(() => { if (hover && !S.held && V[hover] && V[hover].shown) close.focus(hover); });

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
glass(DISCOVERIES, { slip: 'top' });
setHat(0);   // PROUD-PLAN item 7a: the hat shows the clues the child already holds from the first picture, not 0
go();
if (!AT) showTitle(view, 'Operation Surprise', 'Guest Pass Dash', 3000);
const SAMPLE1 = { trolley: { width: 'thin', length: 'short' }, dot: { width: 'thin', length: 'short' }, pop: { width: 'broad', length: 'always' }, mabel: { width: 'thin', length: 'short' }, cousins: { width: 'thin', length: 'party' }, okoro: { width: 'middle', length: 'short' } };
const SAMPLE2 = { ...SAMPLE1, pop: { width: 'thin', length: 'short' }, mabel: { width: 'thin', length: 'party' }, okoro: { width: 'thin', length: 'short' } };
function standAll(bands, ids = VISITORS) { S.present = new Set(ids); for (const id of ids) { show(id); const p = id === 'trolley' ? SPOT.job.trolley : SPOT.porch[id]; place(id, p[0], p[1], 0, faceCam(id)); if (bands[id]) { S.bands[id] = { ...bands[id] }; S.given.add(id); wearBand(id, S.bands[id]); } S.arrived[id] = VISITORS.indexOf(id); } }
async function runInstant(bands, n) { const tries = []; for (let i = 0; i < n; i++) { const b = i ? SAMPLE2 : bands; S.bands = JSON.parse(JSON.stringify(b)); S.present = new Set(VISITORS); S.part = 'building';
    const day = afternoon(b), from = {}; for (const id of VISITORS) from[id] = !i && id === 'trolley' ? { room: 'kitchen', p: SPOT.job.trolley } : { room: 'porch', p: SPOT.porch[id] };
    const tts = {}; ['trolley', 'pop', 'dot', 'mabel', 'cousins', 'okoro'].forEach((id, k) => { tts[id] = timetable(day.each.find((e) => e.id === id), from[id], id === 'trolley' && !i ? 0 : 0.25 + k * 0.42); });
    const e = { bands: JSON.parse(JSON.stringify(b)), day, tts, n: i }; e.trails = Object.fromEntries(VISITORS.map((id) => [id, { pts: trailTo(tts[id]), op: 1 }])); S.tries.push(e); tries.push(e); } return tries; }
async function jump(at) {
  setFloor(); hideVisitors();
  if (at === 'trolley') return opening({});
  if (/^told-/.test(at)) { const n = +at.split('-')[1]; const p = opening({ instant: true }); await wait(0.5);
    for (let k = 1; k < n; k++) { if (k === 2) { vision.set(true); await wait(0.3); vring.click(); await wait(0.4); }
      if (k === 3) { give('trolley', 'thin'); await wait(0.3); } const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); await wait(0.4); }
    if (n === 2) { vision.set(false); } return p; }
  S.part = 'building'; S.waves = 1; S.bands = { trolley: { ...JUNO } }; S.tryStart = { trolley: { ...JUNO } }; place('juno', 28.9, 10.3, 0, faceCam('juno'));
  if (at === 'length') { standAll({}, ['trolley']); place('trolley', 25.6, 23.4, 0, 0.8); give('trolley', 'thin'); return; }
  const want = { porch: ['trolley', 'dot', 'pop'], 'porch-2': ['trolley', 'dot', 'pop', 'mabel', 'cousins'], 'porch-3': VISITORS, ready: VISITORS }[at];
  if (want) { const given = at === 'porch' ? { trolley: SAMPLE1.trolley } : at === 'porch-2' ? { trolley: SAMPLE1.trolley, dot: SAMPLE1.dot, pop: SAMPLE1.pop } : at === 'porch-3' ? { trolley: SAMPLE1.trolley, dot: SAMPLE1.dot, pop: SAMPLE1.pop, mabel: SAMPLE1.mabel, cousins: SAMPLE1.cousins } : SAMPLE1;
    standAll(given, want); S.waves = at === 'porch' ? 1 : at === 'porch-2' ? 2 : 3; for (const id of want) if (!given[id]) delete S.bands[id]; buildingTray(); says([SAY.visitors]); await wait(0.6); snapFaces(); return; }
  if (at === 'run') { standAll(SAMPLE1, VISITORS); await wait(0.6); snapFaces(); buildingTray(); openDoor(); return; }
  standAll(SAMPLE1, VISITORS); await wait(0.6); snapFaces();
  if (at === 'tuesday' || at === 'tuesday-quiet') { const [e] = await runInstant(at === 'tuesday' ? SAMPLE1 : FIT, 1); return tuesday(e); }
  if (at === 'before-after') { const tr = await runInstant(SAMPLE1, 2); await result(tr[1], { instant: true }); lookCloser(tr[1], 'pop'); return; }
  const [e] = await runInstant(SAMPLE1, 1); if (!rec.first) rec.first = summary(e.day, e.bands);
  await result(e, { instant: at !== 'result' });
  if (at === 'closer') lookCloser(e, 'pop');
  if (at === 'again') changeBands(e);
  if (at === 'end') keep(e);
}
if (AT) jump(AT); else opening({});
