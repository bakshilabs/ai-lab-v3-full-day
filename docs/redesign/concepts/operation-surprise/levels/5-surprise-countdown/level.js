// Operation Surprise, level 5: Surprise Countdown, the final challenge (BRIEF.md). The whole house at 17:30 at blue dusk, opened like a doll's house,
// seen from the front garden; the camera stays there for the half hour, and only the ending (round 3) cuts through the dark into the Sun Room. Part one: the child gets five things ready. Part two: the half hour runs live for 72 seconds and
// each machine that was not set asks as it offers to help. Part three: four pictures of the child's own half hour, the counts, the marks.
//   ?at= twelve-1 twelve-2 told-1 told-2 told-3 told-4 ready ready-set nothing-set music music-ask door guest early early-ask lights-ask teddy paused
//        main-off question question-tells hide ending-surprise ending-knew ending-quiet result closer again end
//   ?start=<n> starts Nook's hat at n clues (for checking); ?record=ready|none as in every level.
import { THREE, view, cam, QS, SPEED, says, setTray, btn, wait, tw, ease, faceSVG, AT, NEXT_WORDS, PARTY_HEX, W, el, esc, s, house, folk, hat, said, dev,
  place, walk, stopWalk, clockRate, heightPx, CAST, scr, pageOf, setClock, clockOf, close, DAD_PIC, layer, over, vision, snd, SFX, speak, hush, houseLamps, tickers, go, toyOff } from './core.js';
import { countdownRun, COUNT_PEEP, CARDS, shelf } from '../../house/nook.js';
import { CAMERAS } from '../../house/layout.js';
import { load, save, withReady } from '../../house/record.js';
import { DISCOVERIES } from '../../house/discoveries.js';
import { glass, found } from '../../../discovery/discovery.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { showTitle } from '../../../pressable/pressable.js';
import { MARK } from '../../../level-kit/shell.js';
import { jingle } from '../../../level-kit/sound.js';
import { reduced, unitFor } from '../../../engage/base.js';
import { sfx } from '../../../engage/sound.js';
import { hold as handHold } from '../../../engage/hand.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave } from '../../../engage/wave.js';
import { heldBreath, bright, music } from '../../house/tune.js';

const PART = '5-surprise-countdown';
const COUNTS = { moveOn: 0, pages: 0, decisions: 0, longestWait: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (COUNTS.firstAction == null) COUNTS.firstAction = Math.round(performance.now() - T0) / 1000; }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct="next"], [data-instruct="last"], [data-instruct="hold"]'); if (b && b.textContent.trim() === 'Next') COUNTS.pages++; }, true);
const decide = () => { COUNTS.decisions++; };
let waitFrom = 0; const waitStart = () => { waitFrom = performance.now(); }; const waitEnd = () => { if (!waitFrom) return; COUNTS.longestWait = Math.max(COUNTS.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10 * SPEED); waitFrom = 0; };

// ---- the words of the brief and of WORDS-WRITTEN.md, exactly as given (game/NEW-WORDS.md lists what is missing) ------------------------------------
const SAY = {
  twelve1: 'Nook already holds 12 clues or more. If Dad asks, Nook will tell him.', twelve2: 'You can still run the half hour, or go back to the house map and do an earlier job another way.',
  juno0: 'Half an hour. Music, balloons, one more guest, lights. Then Dad.',
  told1: 'Before the clock starts, get the house ready.', told2: 'Turn on Sensor Vision and click the things with rings to choose how each one will help.',
  told3: 'Anything you leave, the house will ask you about as it happens. The house waits a little while you choose.',
  w22: 'You can press “Pause” at any time in the half hour. It stops the clock so that you can read. Nothing can be changed while it is paused.',
  w23: 'The half hour is running. Answer a helper by clicking its choice. Anything with a ring can still be changed.',
  nothingSet: 'Nothing is set yet. The house will ask you about everything as it happens. Start when you are ready.',
  offSay: 'With Nook off, nothing is collected. The house cannot help either. You can switch it back on.',
  faster: 'This time the quiet minutes go by faster.',
  start: 'Start the half hour', again: 'Start again', pause: 'Pause', carry: 'Carry on', next: 'Next',
  early: 'Dad\'s bicycle is ten minutes away. He is early!', askDad: 'Shall I tell Dad who is at home?',
  keeps: 'Because of what you set on the welcome box, Nook keeps that to itself.',
  dadQ: 'Anything I should know, Nook?', fine: 'The milk has come. The rain has stopped. See you soon!', party: 'It looks as if there is a party at home!',
  odd: 'Nook? That is odd. I had better hurry',
  hide: 'Lights down. Everyone hide!', where: 'Hello? Where is everybody?', surprise: 'SURPRISE!',
  knew1: 'Oh! My! What a surprise!', knew2: 'Nook told me. I have been practising my surprised face all the way home.',
  change: 'Change the house and run it again', goOn: 'Go on to the party', begun: 'The party has begun.', play: 'Play again',
  flSurprise: 'The house helped with every job, and Nook never held enough to guess.', flKnew: 'Nook held enough to guess, so Nook told Dad. Nook was only being helpful.',
  // W25, the form for "Dad was surprised although something was missing", is the nearest written sentence for the quiet surprise (game/NEW-WORDS.md)
  flQuiet: (n) => `Dad was surprised even though something was missing, because Nook held only ${n} clues when he asked, and Nook tells Dad at 12.`,
  list: (n) => `Juno's list: ${n} of 4 jobs done.`, held: (n) => `Nook held ${n} ${n === 1 ? 'clue' : 'clues'} when Dad asked. Nook tells Dad at 12.`,
  lever: 'Nook\'s main switch',
  boxes: { music: 'Music', balloons: 'Balloons', guest: 'Last guest', hidden: 'Everyone hidden' },
  times: [[3, '17:33', 'Music'], [8, '17:38', 'Balloons arrive'], [11, '17:41', 'Last guest'], [15, '17:45', 'Lights on'], [30, '18:00', 'Dad comes home']],
  dadHome: ['17:54', 'Dad comes home'],
};
const TRY_NAMES = ['First try', 'Second try', 'Third try', 'Fourth try', 'Fifth try', 'Sixth try', 'Seventh try', 'Eighth try', 'Ninth try', 'Tenth try'];
// the five things that can be set beforehand, their choices (the brief's words, and Nook's Clue Chain's for the hall speaker) and what each collects
const THINGS = {
  music: { dev: 'musicCupboard', chips: [['speakers', 'Nook\'s speakers in every room', 2], ['player', 'The Sun Room\'s old record player', 0], ['none', 'No music', 0]] },
  peep: { dev: 'peep', chips: [['record', 'Record who comes', 1, 'Collects: who came to the door.'], ['chime', 'Ring the chime only', 0], ['off', 'Switched off', 0]] },
  blinds: { dev: 'blinds', cord: true },
  meter: { dev: 'powerMeter', chips: [['rooms', 'Measure every room', 1], ['house', 'Measure the whole house only', 0]] },
  speaker: { dev: 'hallSpeaker', chips: [['open', 'Collect everything', 1], ['funnel', 'Collect only what the job needs', 0], ['cork', 'Switched off', 0]] },
};
const ORDER = ['music', 'peep', 'blinds', 'meter', 'speaker'];
const BANDS = [['sun', 'The Sun Room, until the party'], ['ground', 'The whole ground floor, until the party'], ['whole', 'The whole house and garden, always']];
const DAD_CHIPS = [['who', 'Yes, tell him who is here', 2], ['somebody', 'Just tell him somebody is in', 0]];
const MOMENT_OF = { 'music-everywhere': 'music', 'music-title': 'music', 'door-drone': 'balloons', 'guest-seen': 'guest', 'told-who': 'early', 'joined-nine-birthday': 'early',
  'glow-seen': 'lights', 'power-room': 'lights', 'heard-surprise': 'teddy' };
const CARD_FROM = { music: 'hallSpeaker', balloons: 'peep', guest: 'blink', early: 'hub', lights: 'squint', teddy: 'hallSpeaker' };

// ---- what the child brings: the hat's count, Peep and the hall speaker from Nook's Clue Chain, the welcome dial from Secret Spill ------------------
const R0 = withReady();
const FIT = (R0.chain && R0.chain.fittings) || { peep: 'funnel', speaker: 'funnel' };
const DIALS = { now: (R0.spill && R0.spill.dial) || 'hello' };
const startFromRecord = (() => { const r = { ...R0 }; delete r.countdown; try { return shelf(r).length; } catch (e) { return 4; } })();
const BASE = { music: null, peep: COUNT_PEEP[FIT.peep] || 'chime', blinds: null, meter: null, speaker: FIT.speaker || 'funnel' };

// ---- the state of a play --------------------------------------------------------------------------------------------------------------------
const S = { part: '', gen: 0, start: QS.has('start') ? Math.max(0, +QS.get('start') | 0) : startFromRecord, set: { ...BASE }, childSet: new Set(), told: false, pagesOn: false, page: -1,
  off: false, offSaid: false, paused: false, hold: false, repeat: false, nothingSaid: false, chipsOpened: false, cardsSeen: new Set(), run: null, asks: [], tries: [], shown: -1,
  opened: new Set(), entry: null, preset: null, ff: 0, sayNow: [] };
const live = (my) => my === S.gen;
const rec = (() => { const r = load(); return r.countdown && typeof r.countdown === 'object' && r.countdown.set ? JSON.parse(JSON.stringify(r.countdown)) : { set: null, first: null, kept: null, tries: 0 }; })();
function saveCount() { if (AT) return; const r = load(); r.countdown = rec; save(r); }
const V = (a) => new THREE.Vector3(...a);
const anchorOf = (id) => (dev[id] ? dev[id].anchor : W(27, 12, 2));
window.surprise = { get step() { return S.part; }, record: () => JSON.parse(JSON.stringify(rec)), counts: COUNTS, targets: {},
  get state() { const r = S.run; return { sec: r ? Math.round(r.sec * 10) / 10 : 0, clock: r ? clockOf(r.sec / 3) : '17:30', asks: S.asks.map((a) => a.kind), paused: S.paused, off: S.off, set: { ...S.set }, childSet: [...S.childSet], start: S.start, hat: hatN, flown: r ? [...r.flown] : [] }; },
  get result() { const e = S.tries[S.shown]; if (!e) return null; return { ...e.result, said: e.said, florence: e.florence, hat: e.hat, boxesShown: e.boxesShown, n: S.shown }; },
  heights: () => ({ juno: heightPx('juno'), teddy: heightPx('teddy'), okoro: heightPx('okoro'), granny: heightPx('granny') }) };

// ============================================================================================================================================
// Things over the picture: Juno's list, the timetable, the rings, the flags, the lever, the band's buttons
// ============================================================================================================================================
const TICK = (c = PARTY_HEX) => `<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M4 11 l5 5 l9 -11" stroke="${c}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BOX_PICS = {
  music: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M8 16 V5 l9 -2 v11" stroke="#1f2a44" stroke-width="2" fill="none"/><circle cx="6" cy="16" r="3" fill="#9a6cf2"/><circle cx="15" cy="14" r="3" fill="#9a6cf2"/></svg>',
  balloons: `<svg viewBox="0 0 22 22" aria-hidden="true"><ellipse cx="8" cy="8" rx="5" ry="6" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="1.4"/><ellipse cx="15" cy="9" rx="4.5" ry="5.5" fill="#ff6fae" stroke="#1f2a44" stroke-width="1.4"/><path d="M8 14 l1 7 M15 15 l-2 6" stroke="#1f2a44" stroke-width="1.2"/></svg>`,
  guest: '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="7" r="4.5" fill="#8a5a3a"/><path d="M3 21 q8 -12 16 0 z" fill="#2f4f8a"/><path d="M9 13 l2 3 l2 -3" fill="#c43a3a"/></svg>',
  hidden: '<svg viewBox="0 0 22 22" aria-hidden="true"><rect x="2" y="12" width="18" height="8" rx="2" fill="#a0703e"/><circle cx="7" cy="11" r="3.2" fill="#f3c2a8"/><circle cx="14" cy="10" r="3.2" fill="#d8a07a"/></svg>',
  empty: '',
};
const listEl = el('div', 'sc-list'); view.append(listEl);
function drawList(boxes = {}) { listEl.innerHTML = Object.keys(SAY.boxes).map((k) => `<p data-sc-box="${k}"><i>${boxes[k] ? BOX_PICS[k] : ''}</i><span>${esc(SAY.boxes[k])}</span></p>`).join(''); }
drawList();
// the timetable: the five entries, spaced evenly; the marker moves between their places by the clock
const timesEl = el('div', 'sc-times'); view.append(timesEl);
const marker = el('div', 'sc-marker');
let TIMES = SAY.times.map((t) => [...t]); const doneTimes = new Map();
function drawTimes() { timesEl.innerHTML = TIMES.map((t, i) => `<span class="${doneTimes.has(i) ? 'done' : ''}">${doneTimes.get(i) || ''}<b>${esc(t[1])}</b>${esc(t[2])}</span>`).join(''); timesEl.append(marker); placeMarker(0); }
function placeMarker(min) { const sp = [...timesEl.querySelectorAll('span')]; if (!sp.length) return; const r0 = timesEl.getBoundingClientRect(); const pts = [[0, 14]];
  sp.forEach((x, i) => { const r = x.getBoundingClientRect(); pts.push([TIMES[i][0], r.left - r0.left + 10]); });
  let x = pts[pts.length - 1][1]; for (let i = 1; i < pts.length; i++) if (min <= pts[i][0]) { const a = pts[i - 1], b = pts[i]; x = a[1] + (b[1] - a[1]) * ((min - a[0]) / Math.max(0.001, b[0] - a[0])); break; }
  marker.style.left = `${Math.round(x)}px`; }
const markTime = (i, ok) => { doneTimes.set(i, ok ? TICK('#1f7a44') : '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5 11 h12" stroke="#7a6a1f" stroke-width="3.6" stroke-linecap="round"/></svg>'); drawTimes(); };
drawTimes();
// the five yellow rings, and the flags of what has been set
const rings = {}, flags = {};
const FLAG = `<svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><path d="M3 2 v27" stroke="#6a5a48" stroke-width="2.4"/><path d="M4 3 h19 l-4 6 l4 6 h-19 z" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="1.6"/><path d="M8 9 l3 3 l6 -7" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
for (const id of ORDER) {
  const b = el('button', 'sc-ring'); b.type = 'button'; b.dataset.sc = `ring-${id}`; b.dataset.instructTry = ''; b.setAttribute('aria-label', dev[THINGS[id].dev] ? id : id);
  over(b, () => anchorOf(THINGS[id].dev), { when: () => ringsShown() }); b.addEventListener('click', (e) => { e.stopPropagation(); clickRing(id); }); rings[id] = b;
  b.addEventListener('pointerenter', () => { if (!S.asks.length && ['ready', 'run'].includes(S.part)) showClose(id); });
  const f = el('div', 'sc-flag', FLAG); over(f, () => anchorOf(THINGS[id].dev), { when: () => ringsShown() && S.childSet.has(id) }); flags[id] = f;
}
const ringsShown = () => ['ready', 'run'].includes(S.part) && !S.hold;
// the lever of Nook's main switch, beside the hub, with its name in white words
const LEVER = '<svg viewBox="0 0 58 86" aria-hidden="true"><rect x="17" y="54" width="24" height="18" rx="4" fill="#8a6a32" stroke="#1f2a44" stroke-width="2"/><g class="arm"><rect x="26" y="14" width="6" height="48" rx="3" fill="#c9a24a" stroke="#1f2a44" stroke-width="2"/><circle cx="29" cy="14" r="8" fill="#e0503a" stroke="#1f2a44" stroke-width="2"/></g><circle cx="29" cy="62" r="5" fill="#5a4a2a"/></svg>';
const lever = el('button', 'sc-lever', LEVER); lever.type = 'button'; lever.dataset.sc = 'lever'; lever.setAttribute('aria-label', SAY.lever);
const leverWords = el('div', 'sc-tell sc-lever-words', esc(SAY.lever));
const leverAt = () => { const p = anchorOf('hub').clone(); p.y -= 1.9; return p; };
// to the left of the hub and a little higher than the hub's foot, so that the lever covers neither Peep's ring nor the hall clock (whole play, 16 Dec 2026)
over(lever, leverAt, { dx: -190, dy: -40, when: () => ['ready', 'run'].includes(S.part) }); over(leverWords, leverAt, { dx: -190, dy: -40, when: () => ['ready', 'run'].includes(S.part) });
lever.addEventListener('click', (e) => { e.stopPropagation(); pullLever(); });
// a small still yellow button of the band (Start again, Pause): yellow because it can be pressed, never the turning outline
const still = (b) => { Object.assign(b.dataset, { still: '1', pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); return b; };
const gap = () => el('span', 'sc-gap');
const gapStyle = document.createElement('style'); gapStyle.textContent = '.sc-gap{flex:1 1 auto}'; document.head.append(gapStyle);
const nope = () => snd('pat');

// ---- the close-up window: who or what is speaking, asking or being pointed at -------------------------------------------------------------------
const CLOSE_OF = { music: { at: () => anchorOf('musicCupboard'), dist: 3.2 }, peep: { at: () => anchorOf('peep'), dist: 2.6 }, blinds: { sun: true }, meter: { at: () => anchorOf('powerMeter'), dist: 2.6 },
  speaker: { at: () => anchorOf('hallSpeaker'), dist: 2.8 }, hub: { at: () => anchorOf('hub'), dist: 3.0 }, door: { at: () => W(27, 8.8, 1.6), dist: 5.5 } };
// PROUD-PLAN item 2f: while the child sets the house (after the instruction pages), the close-up window keeps Juno in it until the half hour starts
function showClose(id) { const c = CLOSE_OF[id]; if (!c) return; if (S.part === 'ready' && !S.pagesOn) { if (close.what.who !== 'juno') close.show({ who: 'juno' }); return; } if (c.sun) close.show({ sun: true }); else close.show({ at: c.at(), dist: c.dist, fov: 34 }); }
const closeSpot = () => [360, 200];   // a bubble for whoever is in the close-up window stands just to its right

// ============================================================================================================================================
// Chips: a thing's choices as yellow chips beside it, placed where they cover nothing that matters
// ============================================================================================================================================
const CARDS_PIC = (n) => `<span aria-hidden="true" style="display:inline-flex;gap:3px">${Array.from({ length: n }, () => '<svg width="16" height="20" viewBox="0 0 16 20"><rect x="1" y="1" width="14" height="18" rx="2" fill="#ff9cc6" stroke="#8a2f60" stroke-width="1.5"/><path d="M4 7 h8 M4 11 h6" stroke="#8a2f60" stroke-width="1.4"/></svg>').join('')}</span>`;
const lineOf = (n, line) => (line ? `<small>${esc(line)}</small>` : n === 0 ? '<small>Collects: nothing.</small>' : `<small>${CARDS_PIC(n)}</small>`);
function reserved(except) {
  const vr = view.getBoundingClientRect(), out = [];
  const add = (n) => { if (!n || n === except || n.hidden) return; const r = n.getBoundingClientRect(); if (r.width) out.push({ x: r.left - vr.left - 6, y: r.top - vr.top - 6, w: r.width + 12, h: r.height + 12 }); };
  for (const sel of ['.sc-close', '.os-devcard', '.os-card', '.sc-list', '.sc-times', '.sc-chips', '.sc-bands', '.os-said']) for (const n of view.querySelectorAll(sel)) add(n);
  add(vision.el); out.push({ x: vr.width - 330, y: 0, w: 330, h: 140 });   // the hat and its count
  return out;
}
function placeBox(box, at) {
  const vw = view.clientWidth, vh = view.clientHeight, w = box.offsetWidth, h = box.offsetHeight, p = at() || [vw / 2, vh / 2], R = reserved(box);
  const hit = (x, y) => R.some((r) => x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + h > r.y);
  const fit = (x, y) => [Math.max(8, Math.min(vw - w - 8, x)), Math.max(8, Math.min(vh - h - 60, y))];
  const tries = [[p[0] + 44, p[1] - h / 2], [p[0] - 44 - w, p[1] - h / 2], [p[0] - w / 2, p[1] - h - 44], [p[0] - w / 2, p[1] + 44], [p[0] + 44, p[1] - h + 20], [p[0] + 44, p[1] - 20]];
  let best = fit(...tries[0]); for (const t of tries) { const q = fit(...t); if (!hit(...q)) { best = q; break; } }
  box.style.left = `${Math.round(best[0])}px`; box.style.top = `${Math.round(best[1])}px`;
}
function chipBox(key, list, pick, at, chosen) {
  const box = el('div', 'sc-chips'); box.style.flexDirection = 'column'; box.dataset.sc = `chips-${key}`;
  for (const [v, words, n, line] of list) { const b = el('button', 'sc-chip'); b.type = 'button'; b.dataset.sc = `chip-${key}-${v}`; b.dataset.instructTry = '';
    b.innerHTML = `<span>${esc(words)}</span>${lineOf(n, line)}`; b.classList.toggle('on', chosen === v);
    b.addEventListener('click', (e) => { e.stopPropagation(); if (S.paused) return nope(); pick(v); }); box.append(b); }
  layer.append(box); placeBox(box, at); requestAnimationFrame(() => placeBox(box, at)); return box;
}
let openChips = null;   // the chips opened by a click on a ring (one at a time)
function closeChips() { if (openChips) { openChips.box.remove(); openChips = null; } vision.close(); }

// ---- a click on a ring: the thing's choices, and its device card with Sensor Vision on ---------------------------------------------------------------
function clickRing(id) {
  if (S.paused) return nope();
  if (!['ready', 'run'].includes(S.part)) return;
  if (S.pagesOn && S.page !== 1) return;
  const ask = S.asks.find((a) => a.things && a.things.includes(id));
  snd('page'); showClose(id);
  if (THINGS[id].cord) { setThing('blinds', (S.set.blinds || 'open') === 'open' ? 'closed' : 'open'); S.chipsOpened = true; if (vision.on) openCard(id); if (ask) ask.touched = true; return; }
  if (openChips && openChips.id === id) { closeChips(); return; }
  closeChips(); S.chipsOpened = true;
  if (vision.on) openCard(id);
  if (ask && ask.box) return;   // its chips are already open beside it
  const at = () => scr(anchorOf(THINGS[id].dev), 80);
  openChips = { id, box: chipBox(id, THINGS[id].chips, (v) => { setThing(id, v); closeChips(); }, at, S.set[id]) };
}
function openCard(id) { if (S.part === 'ready') hush(); const c = vision.card(THINGS[id] ? THINGS[id].dev : id); if (!c) return; if (S.part === 'ready') { S.cardsSeen.add(id);
  if (S.cardsSeen.size >= 3 && !S.cardsAwarded) { S.cardsAwarded = true; const p = scr(anchorOf(THINGS[id].dev)); found(DISCOVERIES, 'count.cards', { at: p ? pageOf(p) : undefined }); } } }
function setThing(id, v) {
  if (S.paused) return nope();
  decide(); S.set[id] = v; S.childSet.add(id); SFX.spoon();
  if (id === 'blinds') tw(0.8, (k) => house.blinds(v === 'closed' ? k : 1 - k));
  if (S.part === 'ready') readyTray();
  const ask = S.asks.find((a) => a.things && a.things.includes(id)); if (ask) ask.touched = true;
  if (ask && ask.kind === 'music' && id === 'music') resolveAsk(ask, v);
  if (ask && ask.kind === 'lights') { const T = ask.things.filter((t) => t !== id && !S.childSet.has(t)); if (!T.length) resolveAsk(ask); }
}

// ============================================================================================================================================
// The people of the house at 17:30, and the small things that move while the clock runs
// ============================================================================================================================================
const doorBase = house.frontDoor ? house.frontDoor.rotation.y : 0;
const door = { k: 0, goal: 0 };
const setDoor = (k) => { door.goal = k; };
tickers.push((t, dt) => { door.k += Math.max(-dt * 2.5, Math.min(dt * 2.5, door.goal - door.k)) * (clockRate.k ? 1 : 0); if (house.frontDoor) house.frontDoor.rotation.y = doorBase * door.k; });
function people() {
  if (SUNEND) sunView(false);
  stopWalk(); for (const id of Object.keys(folk)) { const p = folk[id]; if (p && p.show && p.root && id !== 'turbo' && p.id !== 'turbo') { try { p.show(false); } catch (e) { /* not a person */ } } }
  const P = (id, e, sv, o) => (folk[id] ? place(id, e, sv, 0, o) : null);
  P('juno', 26.2, 13.4, { pose: 'clip', expr: 'smile' }); P('teddy', 24.2, 12.2, { pose: 'stand', expr: 'grin' });
  P('granny', 18.6, 14.8, { pose: 'hold', expr: 'smile' }); P('ravi', 15.2, 12.4, { pose: 'hold', expr: 'smile' });
  P('mabel', 16.8, 16.4, { pose: 'lips', expr: 'shh' }); P('pia', 35.2, 15.2, { pose: 'stand', expr: 'giggle' }); P('leo', 37.8, 15.6, { pose: 'stand', expr: 'shh' });
  door.goal = door.k = 0; if (house.frontDoor) house.frontDoor.rotation.y = 0;
  drone.visible = false; if (net.parent !== drone) drone.add(net); net.position.set(0, 0, 0); net.visible = false; houseLamps(1); house.blinds(S.set.blinds === 'closed' ? 1 : 0); house.dress({ bunting: true, balloons: true, plates: true, lanterns: false, cake: 10, candles: false });
  if (house.slideBookcase) house.slideBookcase(0, 0);
  if (folk.dad && folk.dad.hat) folk.dad.hat(false); dim.style.opacity = '0'; blaze.style.opacity = '0'; setClock('17:30', { force: true });
}
// Uncle Ravi carries chairs from one side of the sitting room to the other while the clock runs; the guests whisper; nobody walks through anybody
let ambient = 0;
tickers.push((t, dt) => { if (S.part !== 'run' || S.paused || S.hold) return; ambient += dt * SPEED; if (ambient < 5) return; ambient = 0;
  const r = folk.ravi; if (r && !S.run.raviBusy) { S.run.raviBusy = true; const to = r.plan && r.plan[0] < 16 ? [[15.2, 12.4], [19.6, 12.0]] : [[19.6, 12.0], [15.2, 12.4]]; walk('ravi', to, 2.4).then(() => { if (S.run) S.run.raviBusy = false; }); }
  const w = ['mabel', 'pia', 'leo'][Math.floor(Math.random() * 3)]; if (folk[w]) { folk[w].expr(Math.random() < 0.5 ? 'shh' : 'giggle'); if (Math.random() < 0.3) snd('shh'); } });
// Pop the drone and its great net of balloons
const drone = new THREE.Group(), net = new THREE.Group();
{ const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55 }); const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.26, 0.9), mat('#3a4f7a')); drone.add(body);
  for (const [x, z] of [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 18), mat('#dfe6f2')); r.position.set(x, 0.18, z); drone.add(r); }
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), new THREE.MeshBasicMaterial({ color: '#9ff0ff' })); eye.position.set(0, 0, 0.46); drone.add(eye);
  const cols = [PARTY_HEX, '#ff6fae', '#ffd34d', '#7fd4ff', '#9a6cf2', '#7fe08a'];
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 10), mat(cols[i % cols.length])); b.scale.y = 1.18; b.position.set((Math.random() - 0.5) * 1.3, -0.9 - Math.random() * 0.9, (Math.random() - 0.5) * 1.3); net.add(b); }
  drone.add(net); drone.visible = false; s.scene.add(drone); }
// the dimming for the hiding and the blaze of the surprise, over the picture
const dim = el('div', 'sc-dim'); view.append(dim);
const blaze = el('div', 'sc-blaze'); blaze.style.background = `radial-gradient(ellipse at 50% 55%, ${PARTY_HEX}cc, ${PARTY_HEX}33 60%, transparent 80%)`; view.append(blaze);

// ============================================================================================================================================
// Part one: get the house ready
// ============================================================================================================================================
let startBtn = null, againBtn = null, pauseBtn = null;
function readyTray() {
  if (S.pagesOn) return;
  const t = [];
  if (S.childSet.size) { againBtn = still(btn(SAY.again, 'sun', () => startAgain())); againBtn.dataset.sc = 'start-again'; t.push(againBtn); }
  startBtn = btn(SAY.start, 'sun', () => pressStart()); startBtn.dataset.sc = 'start';
  t.push(gap(), startBtn, gap()); setTray(t);
}
function startAgain() { decide(); S.set = { ...BASE }; S.childSet.clear(); closeChips(); house.blinds(0); snd('flutter'); readyTray(); }
function ready(o = {}) {
  S.gen++; S.part = 'ready'; S.pagesOn = false; S.page = -1; hat.set(S.start); drawList(); TIMES = SAY.times.map((t) => [...t]); doneTimes.clear(); drawTimes();
  close.show({ who: 'juno' }); if (!o.quiet) says(S.sayNow.length ? S.sayNow : [SAY.told2]); S.sayNow = []; readyTray();
}
function pressStart() {
  if (S.part !== 'ready') return;
  if (!S.childSet.size && !S.nothingSaid && !S.repeat) { S.nothingSaid = true; says([SAY.nothingSet]); return; }
  closeChips(); hush(); runStart();
}
async function opening() {
  const my = ++S.gen; S.part = 'open'; people(); hat.set(S.start); close.show({ who: 'juno' }); setTray([]); says([]);
  folk.juno.pose('mouth').expr('shh'); snd('shh');
  speak('juno', SAY.juno0, closeSpot);
  await wait(0.6); if (!live(my)) return;
  if (S.start >= 12) { const a = await hold([SAY.twelve1], P({ next: SAY.next })); if (!live(my) || a === 'cancelled') return; const b = await hold([SAY.twelve2], P({ next: SAY.next })); if (!live(my) || b === 'cancelled') return; }
  return told();
}
const trayFn = (els) => setTray(els);
const P = (opts) => ({ say: says, tray: trayFn, button: btn, ...opts });
async function told() {
  const my = ++S.gen; S.part = 'ready'; S.pagesOn = true; S.page = 0; readyTrayOff();
  const ringOf = (n) => () => { const r = n.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, r: Math.max(r.width, r.height) / 2 + 10 } : null; };
  const res = await pages([
    { say: [SAY.told1], show: () => { S.page = 0; speak('juno', SAY.juno0, closeSpot); point([() => { const p = scr(W(27, 8.55, 3.95)); return p ? { x: pageOf(p)[0], y: pageOf(p)[1], w: 150, h: 70 } : null; }, () => { const r = close.el.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2, r: Math.min(130, Math.max(r.width, r.height) / 2 + 8) } : null; }]); }, hide: () => point(null) },
    { say: [SAY.told2], show: () => { S.page = 1; }, hide: () => { closeChips(); },
      tryIt: { ready: () => S.chipsOpened, showMe: async () => {
        await ghost([{ at: vision.button, press: true, then: () => { if (!vision.on) vision.set(true); } }, { at: rings.music, press: true, ms: 900, then: () => { showClose('music'); vision.card('musicCupboard');
          openChips = { id: 'music', box: chipBox('music', THINGS.music.chips, () => {}, () => scr(anchorOf('musicCupboard'), 80), null) }; }, after: 4000 }]);
        closeChips(); } } },
    { say: [SAY.told3], show: () => { S.page = 2; }, hide: () => {} },
    { say: [SAY.w22], show: () => { S.page = 3; point(() => { const r = document.getElementById('tray'); if (!r) return null; const q = r.getBoundingClientRect(); return { x: q.left + 70, y: q.top + q.height / 2, r: 46 }; }); }, hide: () => point(null) },
  ], P({ seen: 'opsurprise.countdown.told', last: SAY.next }));
  S.pagesOn = false; S.page = -1; S.told = true; if (!live(my) || res === 'cancelled') return;
  ready();
}
function readyTrayOff() { setTray([]); }

// ---- Nook's main switch -----------------------------------------------------------------------------------------------------------------------
function pullLever() {
  if (S.paused) return nope();
  if (!['ready', 'run'].includes(S.part) || S.pagesOn) return;
  decide(); S.off = !S.off; lever.classList.toggle('off', S.off); SFX.clunk(); showClose('hub');
  if (S.off) { SFX.windDown(); tw(1.0, (k) => houseLamps(1 - 0.88 * k)); if (S.run && S.run.musicFrom === 'speakers') SFX.music(false); }
  else { SFX.windUp(); tw(0.8, (k) => houseLamps(0.12 + 0.88 * k)); if (S.run && S.run.musicFrom === 'speakers' && S.run.musicOn) SFX.music(true, 'speakers'); }
  if (S.off && !S.offSaid) { S.offSaid = true; const back = S.part === 'run' ? [SAY.w23] : null; says([SAY.offSay]);
    setTimeout(() => document.addEventListener('pointerdown', () => { if (back && S.part === 'run') says(back); else if (S.part === 'ready') says([SAY.told2]); }, { once: true, capture: true }), 0); }
}

// ============================================================================================================================================
// Part two: the half hour, live. The clock is the run's seconds (72 of them, 3 for each minute); events fire at their seconds.
// ============================================================================================================================================
const EVENTS = [[9, 'music'], [24, 'balloons'], [33, 'guest'], [39, 'early'], [45, 'lights'], [51, 'teddy'], [60, 'question'], [66, 'hide'], [72, 'key']];
const R_EMPTY = () => ({ off: {} });
function runStart() {
  const my = ++S.gen; S.part = 'run'; S.paused = false; S.hold = false; clockRate.k = 1; people(); lever.classList.toggle('off', S.off); if (S.off) houseLamps(0.12);
  TIMES = SAY.times.map((t) => [...t]); doneTimes.clear(); drawTimes(); drawList();
  hat.set(S.start); hatN = S.start;
  heldBreath(); S.run = { my, sec: 0, i: 0, R: R_EMPTY(), flown: new Set(), keyAt: 72, lastMin: 0, shots: {}, asked: {}, musicOn: false, musicFrom: null, boxes: {}, waiting: [] };
  says([SAY.w23]); runTray(); close.show({ who: 'juno' }); waitEnd();
}
function runTray() {
  pauseBtn = still(btn(S.paused ? SAY.carry : SAY.pause, 'sun', () => togglePause())); pauseBtn.dataset.sc = 'pause';
  setTray([pauseBtn, gap()]);
}
function togglePause() { if (S.part !== 'run') return; S.paused = !S.paused; clockRate.k = S.paused ? 0 : 1; snd(S.paused ? 'latch' : 'tock'); runTray(); }
let hatN = 0;
// waits that stand still while the half hour is paused
const simWaits = [];
function simWait(sec) { return new Promise((res) => simWaits.push({ left: sec, res })); }
tickers.push((t, dt) => {
  const real = Math.min(dt, 0.1) * SPEED;
  if (!S.paused) for (const w of [...simWaits]) { w.left -= real * (S.ff ? 40 : 1); if (w.left <= 0) { simWaits.splice(simWaits.indexOf(w), 1); w.res(); } }
  const r = S.run; if (!r || S.part !== 'run') return;
  // the asks keep their own seconds, in real time, and Pause stops them
  if (!S.paused) for (const a of [...S.asks]) { a.left -= real; if (a.left <= 0) resolveAsk(a, undefined, true); }
  if (S.paused || S.hold) return;
  const rate = (S.asks.length ? 0.5 : 1) * (S.repeat && !S.asks.length ? 1.8 : 1) * (S.ff && r.sec < S.ff ? 40 : 1);
  let to = r.sec + real * rate; const nx = EVENTS[r.i];
  if (S.ff && r.sec < S.ff) to = Math.min(to, S.ff);
  if (nx && to >= nx[0] && S.asks.length >= 2) to = nx[0] - 0.001;   // at most two asks at once: the next thing waits
  r.sec = to; const min = Math.min(r.sec / 3, 24 + 6);
  const m = Math.floor(min); if (m !== r.lastMin) { r.lastMin = m; SFX.tick(m >= 19); }
  setClock(clockOf(Math.min(min, r.keyAt / 3)), { dark: !!r.dimmed }); placeMarker(min);
  while (EVENTS[r.i] && r.sec >= EVENTS[r.i][0] && S.part === 'run') { const [sec, name] = EVENTS[r.i]; r.i++; if (name === 'key' || sec <= r.keyAt) fire(name); if (S.hold) break; }
  if (r.sec >= r.keyAt && S.part === 'run' && !r.keyed) fire('key');
});
function fire(name) { const r = S.run; if (!r) return; if (name === 'hide' && r.keyAt <= 66) return; if (name === 'key') { if (r.keyed) return; r.keyed = true; } (HANDLERS[name] || (() => {}))(r); }

// ---- asks ---------------------------------------------------------------------------------------------------------------------------------
function openAsk(kind, o) {
  const a = { kind, left: 8, ...o }; S.asks.push(a); SFX.askOpen(); snd('nook');
  if (S.preset && kind in S.preset.answers) { const v = S.preset.answers[kind]; setTimeout(() => resolveAsk(a, v === undefined ? undefined : v, v === undefined), 50); }
  else if (S.ff && S.run && S.run.sec < S.ff - 0.5) setTimeout(() => resolveAsk(a, undefined, true), 30);
  return a;
}
function resolveAsk(a, v, timedOut = false) {
  const i = S.asks.indexOf(a); if (i < 0) return; S.asks.splice(i, 1);
  if (a.box) a.box.remove(); if (a.extra) a.extra.remove();
  if (timedOut) SFX.askClose(); else { decide(); SFX.spoon(); }
  a.done(v, timedOut);
}
function forceAsks() { for (const a of [...S.asks]) resolveAsk(a, undefined, true); }

// ---- the cards that fly to the hat --------------------------------------------------------------------------------------------------------
function resolvedRun() { const r = S.run; return countdownRun({ ...r.R, off: r.R.off, start: S.start }); }
async function fly(moment) {
  const r = S.run; if (!r) return; const res = resolvedRun();
  for (const id of res.clues) { if (MOMENT_OF[id] !== moment || r.flown.has(id)) continue; r.flown.add(id); hatN++;
    const p = scr(anchorOf(CARD_FROM[moment])); snd('clueRun');
    await hat.card({ from: p ? pageOf(p) : undefined, device: CARDS[id].device, text: CARDS[id].text, title: CARDS[id].title, instant: !!S.ff });
    setTimeout(() => hat.close(), 1800 / SPEED); }
}
function box(name, on) { S.run.boxes[name] = on; drawList(S.run.boxes); if (on) snd('snap'); }

// ---- the six things, Dad's question, the hiding and the key ----------------------------------------------------------------------------------
const HANDLERS = {
  // 17:33, the music
  music(r) {
    const go = (v, asked) => { r.R.music = v; r.R.off.music = S.off; r.asked.music = asked; const plays = v === 'player' || (v === 'speakers' && !S.off);
      if (v === 'player') { r.musicFrom = 'player'; close.show({ sun: true }); if (folk.granny) { folk.granny.pose('hold'); walk('granny', [[18.6, 14.8], [23.2, 17.2], [24.4, 18.6]], 1.6).then(() => { if (folk.granny && S.part === 'run') folk.granny.show(false); }); } }
      if (v === 'speakers') { r.musicFrom = 'speakers'; showClose('speaker'); }
      if (plays) { r.musicOn = true; SFX.music(true, v); } markTime(0, plays); box('music', plays); if (plays) jobSay('music'); fly('music');
      simWait(1.2).then(() => { r.shots.music = shot('music'); }); };
    if (S.childSet.has('music')) return go(S.set.music, false);
    showClose('music');
    const a = openAsk('music', { things: ['music'], done: (v, timedOut) => go(v || 'speakers', timedOut) });
    a.box = chipBox('music', THINGS.music.chips, (v) => { S.set.music = v; S.childSet.add('music'); resolveAsk(a, v); }, () => scr(anchorOf('musicCupboard'), 80), null);
    a.focus = rings.music;
  },
  // 17:38, the balloons: Pop the drone at the front door; Peep's setting decides
  async balloons(r) {
    const peep = S.set.peep; r.R.peep = peep; r.R.off.balloons = S.off; const inside = peep !== 'off' && !S.off;
    showClose('peep'); drone.visible = true; net.visible = true; SFX.buzz();
    const from = W(31, -3, 7), to = W(27, 7.2, 2.6); drone.position.copy(from);
    await tweenSim(2.4, (k) => drone.position.lerpVectors(from, to, ease(k))); if (!S.run) return;
    if (peep !== 'off' && !S.off) { SFX.doorbell(); }
    fly('balloons'); markTime(1, inside); box('balloons', inside); if (inside) jobSay('balloons');
    if (inside) { setDoor(1); if (folk.teddy) { folk.teddy.pose('up').expr('laugh'); } await simWait(1.2); net.visible = false; setDoor(0); if (folk.teddy) folk.teddy.pose('stand').expr('grin'); }
    else { net.position.set(0, 0, 0); drone.remove(net); s.scene.add(net); net.position.copy(W(27, 8.2, 1.0)); net.visible = true; }
    const back = drone.position.clone(); await tweenSim(1.6, (k) => drone.position.lerpVectors(back, W(22, -4, 8), k)); drone.visible = false;
    r.shots.balloons = shot('door');
  },
  // 17:41, the last guest: Mr Okoro comes back in his best jacket; three paper bands on yellow plates beside the front door
  async guest(r) {
    r.R.off.guest = S.off; const ok = folk.okoro; if (!ok) return finishGuest(r, null, true);
    place('okoro', 27, 2.4, 0, { pose: 'stand', expr: 'smile' }); showClose('door');
    if (S.ff) place('okoro', 27, 8.2, 0, { pose: 'stand' }); else await walk('okoro', [[27, 2.4], [27, 8.2]], 2.0); if (!S.run) return; ok.pose('wave'); SFX.doorbell();
    close.show({ who: 'okoro' });
    const a = openAsk('guest', { things: [], done: (v, timedOut) => finishGuest(r, v || null, timedOut) });
    a.box = bandsBox(a); a.focus = okoroRing;
  },
  // 17:43, Dad is early
  async early(r) {
    r.R.off.early = S.off; r.R.dial = DIALS.now; TIMES[4] = [24, ...SAY.dadHome]; drawTimes();
    for (const id of ['juno', 'teddy', 'granny', 'ravi', 'mabel', 'pia', 'leo']) if (folk[id] && folk[id].root.visible) folk[id].pose('up').expr('o');
    snd('whoosh'); simWait(0.9).then(() => { for (const id of ['juno', 'teddy', 'ravi', 'mabel', 'pia', 'leo']) if (folk[id] && folk[id].root.visible) folk[id].pose(id === 'juno' ? 'clip' : 'stand').expr('smile'); });
    if (S.off) { r.R.dad = null; return; }
    showClose('hub'); snd('nook'); speak('nook', SAY.early, () => scr(anchorOf('hub'), 60));
    if (DIALS.now !== 'anything') { r.R.dad = null; r.asked.early = false; await simWait(3.0); hush(); return; }
    await simWait(2.4); if (!S.run) return; speak('nook', SAY.askDad, () => scr(anchorOf('hub'), 60));
    const a = openAsk('early', { things: [], done: (v, timedOut) => { r.R.dad = v || 'who'; r.asked.early = timedOut; hush(); fly('early'); } });
    a.box = chipBox('dad', DAD_CHIPS, (v) => resolveAsk(a, v), () => scr(anchorOf('hub'), 80), null); a.focus = hubRing;
  },
  // 17:45, the lights in the Sun Room come on by themselves
  lights(r) {
    r.R.off.lights = S.off; house.dress({ bunting: true, balloons: true, plates: true, lanterns: true, cake: 10, candles: false }); close.show({ sun: true }); snd('snap');
    const finish = () => { r.R.blinds = S.set.blinds || 'open'; r.R.meter = S.set.meter || 'rooms'; markTime(3, true); jobSay('lights'); fly('lights');
      if (r.R.blinds === 'open' && !S.off) { const sq = dev.squint; if (sq && sq.root) { /* Squint's eye glints at the glow */ } } };
    const left = ['blinds', 'meter'].filter((k) => !S.childSet.has(k)); if (!left.length) return finish();
    const a = openAsk('lights', { things: left, done: () => finish() });
    if (left.includes('meter')) a.box = chipBox('meter', THINGS.meter.chips, (v) => { setThing('meter', v); }, () => scr(anchorOf('powerMeter'), 80), null);
    a.focus = left.includes('blinds') ? rings.blinds : rings.meter;
  },
  // 17:47, Teddy cannot hold it in any longer
  async teddy(r) {
    r.R.speaker = S.set.speaker; r.R.off.teddy = S.off; const t = folk.teddy; if (!t) return;
    close.show({ who: 'teddy' }); t.pose('up').expr('o'); SFX.breath();
    const a = openAsk('teddy', { things: [], left: 3, done: async (v) => { r.R.teddy = !!v;
      if (v) { if (folk.juno) { folk.juno.pose('mouth').expr('shh'); } t.pose('mouth').expr('blush'); snd('shh'); close.show({ who: 'juno' }); }
      else { SFX.shout(); speak('teddy', SAY.surprise); await simWait(1.6); hush(); }
      fly('teddy'); t.pose('stand').expr('grin'); if (folk.juno) folk.juno.pose('clip').expr('smile'); } });
    a.focus = teddyRing;
  },
  // 17:50, Dad's question; the whole house holds still for it
  async question(r) {
    forceAsks(); r.R.off.question = S.off; S.hold = true; SFX.music(false); SFX.bicycle(); close.show({ img: DAD_PIC });
    const res = resolvedRun(); r.question = { total: res.total, answered: !S.off, told: res.told };
    const lines = [{ who: 'dad', text: SAY.dadQ }];
    speak('dad', SAY.dadQ, closeSpot); await simWait(2.6);
    if (S.off) { lines.push({ who: 'dad', text: SAY.odd }); speak('dad', SAY.odd, closeSpot); r.keyAt = 66; }
    else { const ans = res.told ? SAY.party : SAY.fine; lines.push({ who: 'nook', text: ans }); snd('nook'); speak('nook', ans, closeSpot); }
    await simWait(3.0); hush(); r.questionLines = lines; said.show(lines, { beside: true });
    r.shots.question = questionPic(lines);
    S.hold = false; if (r.musicOn && !(S.off && r.musicFrom === 'speakers')) SFX.music(true, r.musicFrom);
  },
  // 17:52, a yellow button on Juno: "Lights down. Everyone hide!"
  hide(r) {
    const b = btn(SAY.hide, 'sun sc-on', () => { if (S.paused) return nope(); decide(); r.R.hide = true; hideBtn.remove(); hideBtn = null; hideAll(r); });
    b.dataset.sc = 'hide'; hideBtn = b; layer.append(b); Object.assign(b.style, { position: 'absolute', left: 'auto', right: '16px', top: '150px', transform: 'none' });   // PROUD-PLAN item 2g: in the right-hand column, off Nook's main switch (round 4 item 1: position set here, because the shared .btn style's position: relative would otherwise win) close.show({ who: 'juno' });
  },
  // 17:54 (or 17:52 with Nook off), the key turns
  key(r) { if (hideBtn) { hideBtn.remove(); hideBtn = null; } forceAsks(); ending(r); },
};
let hideBtn = null;
// PROUD-PLAN item 2c (Florence's part only): one sentence as each job is done, in place of the one sentence for the whole half hour
// (the writer's words, WORDS-WRITTEN.md, Proud test, round 1, P4). The main picture's view of the Sun Room waits for the owner's answer on item 2a.
const JOB_SAY = { music: 'The record player is turning, and the Sun Room is filling with music.', balloons: 'The balloons have come, and the Sun Room looks like a party.',
  guest: 'The last guest is in the Sun Room, and now everybody is here.', lights: 'The lanterns are glowing. The Sun Room is the brightest room in the house.',
  hidden: 'Everybody is crouching behind the table, and the lanterns are dim. Now we wait for Dad.' };
function jobSay(k) { if (S.part === 'run') says([JOB_SAY[k]]); }
function hideAll(r) {
  r.dimmed = true; dim.style.opacity = '1'; houseLamps(0.25); snd('shh'); box('hidden', true); jobSay('hidden');
  if (SUNEND) return hideSun(r);
  for (const id of ['juno', 'teddy', 'ravi', 'mabel', 'pia', 'leo']) if (folk[id] && folk[id].root.visible) folk[id].pose('sit').expr('shh');
}
// a tween that stands still while paused
function tweenSim(sec, fn) { return new Promise((res) => { let t = 0; const f = (tt, dt) => { if (S.paused) return; t += Math.min(dt, 0.1) * SPEED * (S.ff ? 40 : 1); const k = Math.min(1, t / sec); fn(k); if (k >= 1) { tickers.splice(tickers.indexOf(f), 1); res(); } }; tickers.push(f); }); }

// ---- the bands for Mr Okoro: drag one onto him, or click a band and then him ---------------------------------------------------------------------
const BAND_SVG = (words, w = 190) => `<svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true"><rect x="1" y="6" width="32" height="14" rx="7" fill="${PARTY_HEX}" stroke="#1f2a44" stroke-width="2"/><circle cx="9" cy="13" r="3" fill="#fbf6ea" stroke="#1f2a44" stroke-width="1.4"/></svg><span style="max-width:${w - 50}px">${esc(words)}</span>`;
const okoroRing = el('button', 'sc-ring sc-small'); okoroRing.type = 'button'; okoroRing.dataset.sc = 'okoro'; okoroRing.setAttribute('aria-label', 'Mr Okoro');
over(okoroRing, () => { const v = folk.okoro.headTop(); v.y -= 0.4; return v; }, { when: () => S.asks.some((a) => a.kind === 'guest') });
const hubRing = el('button', 'sc-ring sc-small'); hubRing.type = 'button'; hubRing.dataset.sc = 'hub'; hubRing.setAttribute('aria-label', 'Nook');
over(hubRing, () => anchorOf('hub'), { when: () => S.asks.some((a) => a.kind === 'early') }); hubRing.addEventListener('click', (e) => { e.stopPropagation(); showClose('hub'); });
const teddyRing = el('button', 'sc-ring'); teddyRing.type = 'button'; teddyRing.dataset.sc = 'teddy'; teddyRing.setAttribute('aria-label', 'Teddy');
over(teddyRing, () => { const v = folk.teddy.headTop(); v.y -= 0.5; return v; }, { when: () => S.asks.some((a) => a.kind === 'teddy') });
teddyRing.addEventListener('click', (e) => { e.stopPropagation(); if (S.paused) return nope(); const a = S.asks.find((x) => x.kind === 'teddy'); if (a) resolveAsk(a, true); });
let held = null; const floatEl = el('div', 'sc-float'); floatEl.hidden = true; document.body.append(floatEl);
function bandsBox(a) {
  const box = el('div', 'sc-bands'); box.dataset.sc = 'bands';
  for (const [v, words] of BANDS) { const b = el('button', 'sc-plate', BAND_SVG(words, 214)); b.type = 'button'; b.dataset.sc = `band-${v}`; b.setAttribute('aria-label', words);
    b.addEventListener('pointerdown', (e) => beginBand(a, v, b, e)); b.addEventListener('click', (e) => e.preventDefault()); box.append(b); }
  // PROUD-PLAN item 2g: the choices stand in a column at the right of the picture, between the hat and the timetable, clear of the rings and the clock
  layer.append(box); Object.assign(box.style, { left: 'auto', right: '16px', top: '150px' }); return box;
}
const onOkoro = (x, y) => { const r = okoroRing.getBoundingClientRect(); if (!r.width) return false; return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2 + 30)) < 70; };
function beginBand(a, v, plate, e) {
  if (S.paused) return nope(); e.preventDefault();
  if (held) { const same = held.v === v; dropBand(); if (same) return; }
  held = { a, v, plate, mode: 'press', x0: e.clientX, y0: e.clientY }; plate.classList.add('held'); snd('page');
  floatEl.innerHTML = `<div class="sc-plate">${BAND_SVG(BANDS.find((b) => b[0] === v)[1], 214)}</div>`; floatEl.hidden = false; floatEl.style.left = `${e.clientX}px`; floatEl.style.top = `${e.clientY}px`;
  const mv = (ev) => { if (!held) return; floatEl.style.left = `${ev.clientX}px`; floatEl.style.top = `${ev.clientY}px`; if (held.mode === 'press' && Math.hypot(ev.clientX - held.x0, ev.clientY - held.y0) > 7) held.mode = 'drag'; };
  const up = (ev) => { window.removeEventListener('pointerup', up, true); if (!held) return;
    if (held.mode === 'drag') { window.removeEventListener('pointermove', mv, true); if (onOkoro(ev.clientX, ev.clientY)) giveBand(); else dropBand(); }
    else { held.mode = 'click'; setTimeout(() => window.addEventListener('pointerdown', second, true), 0); } };
  const second = (ev) => { window.removeEventListener('pointerdown', second, true); if (!held || held.mode !== 'click') return; window.removeEventListener('pointermove', mv, true);
    if (ev.target.closest && ev.target.closest('.sc-plate')) return;   // another band's own press takes over
    if (onOkoro(ev.clientX, ev.clientY) || ev.target === okoroRing) { ev.preventDefault(); ev.stopPropagation(); giveBand(); } else dropBand(); };
  held.cleanup = () => { window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerdown', second, true); window.removeEventListener('pointerup', up, true); };
  window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true);
}
function dropBand() { if (!held) return; if (held.cleanup) held.cleanup(); held.plate.classList.remove('held'); held = null; floatEl.hidden = true; }
function giveBand() { const h = held; dropBand(); if (!h || S.paused) return; snd('snap'); resolveAsk(h.a, h.v); }
okoroRing.addEventListener('click', (e) => { e.stopPropagation(); if (!held) { showClose('door'); close.show({ who: 'okoro' }); } });
async function finishGuest(r, band, timedOut) {
  r.R.band = band; r.asked.guest = timedOut; const ok = folk.okoro; const inside = !!band && !S.off;
  if (ok) {
    if (!inside) { ok.pose('stand').expr(S.off ? 'worried' : 'smile'); }
    else { setDoor(1); ok.pose('stand').expr('grin');
      if (S.ff) { ok.show(band !== 'sun'); if (band !== 'sun') place('okoro', 37.4, 13.4, 0, { expr: 'o' }); }
      else if (band === 'sun') { await walk('okoro', [[27, 8.2], [27, 12.2], [24.6, 17.4], [24.4, 18.6]], 2.4); ok.show(false); }
      else { await walk('okoro', [[27, 8.2], [27, 12.2], [32.6, 13.0], [37.4, 13.4]], 2.6); ok.face(Math.PI / 2); ok.expr('o'); }
      setDoor(0); }
  }
  markTime(2, inside); box('guest', inside); if (inside) jobSay('guest'); if (!S.run) return; fly('guest');
  r.shots.door = shot('door');
}

// ---- the pictures of the child's own half hour --------------------------------------------------------------------------------------------------
function shot(kind) {
  if (kind === 'music') { if (S.run && S.run.musicFrom === 'player') { const C = CAMERAS.party; return close.still(V(C.eye), V(C.at), 46); } return close.still(W(29.5, 3.0, 4.6), W(29.8, 15.0, 1.4), 34); }
  if (kind === 'door') return close.still(W(27, 1.0, 3.4), W(27, 10.5, 1.4), 34);
  return '';
}
function questionPic(lines) {
  const ans = lines[1] ? lines[1].text : ''; const who = lines[1] ? lines[1].who : 'nook';
  const wrap = (t, n) => { const out = []; let cur = ''; for (const w of t.split(' ')) { if ((cur + ' ' + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += ` ${w}`; } if (cur.trim()) out.push(cur.trim()); return out; };
  const L = wrap(ans, 19).slice(0, 5);   // the widest line that stays inside the bubble
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="216" viewBox="0 0 330 216"><image href="${DAD_PIC}" x="0" y="0" width="216" height="216"/>
  <rect x="150" y="20" width="172" height="${30 + L.length * 22}" rx="12" fill="${who === 'nook' ? '#e8fbff' : '#fffaf0'}" stroke="#1f2a44" stroke-width="2"/>
  ${L.map((t, i) => `<text x="236" y="${46 + i * 22}" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="15" fill="#1f2a44">${esc(t)}</text>`).join('')}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// ============================================================================================================================================
// The three endings, 10 seconds each, with the close-up window on Dad's face
// ============================================================================================================================================
// ending(): see the Sun Room block below (ROUND 3); the old ending in the hall was removed when it became the level's own.
const summary = (res) => ({ boxes: res.filled, clues: [...res.clues], total: res.total, ending: res.ending });
const setsOf = (r) => ({ music: r.R.music || null, peep: r.R.peep || null, blinds: r.R.blinds || null, meter: r.R.meter || null, speaker: r.R.speaker || null, band: r.R.band || null,
  dad: r.R.dad || null, teddy: !!r.R.teddy, hide: !!r.R.hide, mainOff: !!S.off });
function makeEntry(r) {
  const res = r.result || resolvedRun();
  const florence = res.ending === 'surprise' ? SAY.flSurprise : res.ending === 'knew' ? SAY.flKnew : SAY.flQuiet(res.total);
  return { result: res, R: JSON.parse(JSON.stringify(r.R)), asked: { ...r.asked }, shots: { ...r.shots }, lines: r.questionLines || [], florence, said: [SAY.list(res.filled), SAY.held(res.total)], hat: hatN, boxesShown: Object.values(r.boxes).filter(Boolean).length };
}

// ============================================================================================================================================
// Part three: the result, evidence first
// ============================================================================================================================================
let resultEls = [];
function clearResult() { for (const n of resultEls) n.remove(); resultEls = []; }
const lc = (t) => (/^(Nook|The Sun)/.test(t) ? t.replace(/^The /, 'the ') : t.charAt(0).toLowerCase() + t.slice(1));
const nClues = (n) => (n === 0 ? 'none' : `${n} ${n === 1 ? 'clue' : 'clues'}`);
// the two lines under a picture when it is opened larger (the example's pattern; game/NEW-WORDS.md)
function closerLines(entry, k) {
  const R = entry.R, ev = entry.result.each, out = [];
  const pair = (list, chosen, other) => { const c = list.find((x) => x[0] === chosen), o = list.find((x) => x[0] === other); if (!c || !o) return;
    out.push(`You chose ${lc(c[1])}. Nook collected ${nClues(c[2])}.`); out.push(`${o[1].replace(/^The Sun Room's old/, 'The old')} would have collected ${nClues(o[2])}.`); };
  if (k === 0) pair(THINGS.music.chips, R.music || 'speakers', (R.music || 'speakers') === 'speakers' ? 'player' : 'speakers');
  if (k === 1) { pair(THINGS.peep.chips, R.peep || 'chime', R.peep === 'record' ? 'chime' : 'record'); const b = R.band; if (b) { const c = BANDS.find((x) => x[0] === b); out.push(`You chose ${lc(c[1])}. Nook collected ${nClues(b === 'sun' ? 0 : 1)}.`); } }
  if (k === 2) { if (ev.early.asks) pair(DAD_CHIPS, R.dad || 'who', (R.dad || 'who') === 'who' ? 'somebody' : 'who'); else out.push(SAY.keeps);
    pair(THINGS.meter.chips, R.meter || 'rooms', (R.meter || 'rooms') === 'rooms' ? 'house' : 'rooms'); }
  if (k === 3) { pair(THINGS.speaker.chips, R.speaker || 'funnel', (R.speaker || 'funnel') === 'open' ? 'funnel' : 'open'); out.push(entry.florence); }
  return out.slice(0, 3);
}
const gaveClue = (entry, k) => { const m = [['music'], ['balloons', 'guest'], ['early', 'lights'], ['teddy']][k]; return entry.result.clues.some((id) => m.includes(MOMENT_OF[id])); };
async function result(entry, o = {}) {
  if (SUNEND && sunOn) { sunView(false); people(); close.show({ who: 'juno' }); }
  const my = ++S.gen; S.part = 'result'; S.shown = S.tries.indexOf(entry); S.entry = entry; S.opened = new Set(); closeChips(); hush(); said.hide(); clearResult(); hat.close();
  const dl = (sec) => (o.instant || S.ff ? Promise.resolve() : wait(sec));
  hat.set(entry.result.total); drawList(entry.result.boxes);
  const row = el('div', 'sc-row'); resultEls.push(row); view.append(row);
  const pics = [entry.shots.music, entry.shots.door || entry.shots.balloons, entry.shots.question || DAD_PIC, entry.shots.end];
  const names = ['17:33', '17:38 · 17:41', '17:50', '17:54'];
  for (let k = 0; k < 4; k++) {
    const b = el('button', 'sc-pic'); b.type = 'button'; b.dataset.sc = `pic-${k}`; b.innerHTML = `${pics[k] ? `<img alt="" src="${pics[k]}">` : '<img alt="">'}<span>${esc(names[k])}</span>`;
    if (gaveClue(entry, k)) b.classList.add('dashed');
    b.addEventListener('click', () => openPic(entry, k, b)); row.append(b); snd('page'); await dl(0.35); if (!live(my)) return;
  }
  await dl(0.4); if (!live(my)) return;
  const res = entry.result, listMark = res.filled === 4 ? 'g' : res.filled >= 2 ? 'f' : 'p', clueMark = res.total <= 11 ? 'g' : 'p';
  const counts = el('div', 'sc-counts'); counts.innerHTML = `<p class="sc-tell">${esc(entry.said[0])}</p><p class="sc-tell">${esc(entry.said[1])}</p>`; view.append(counts); resultEls.push(counts);
  await dl(0.7); if (!live(my)) return;
  const ps = counts.querySelectorAll('p'); ps[0].insertAdjacentHTML('beforeend', `<span class="sc-mark ${listMark}">${MARK[listMark]}</span>`); ps[1].insertAdjacentHTML('beforeend', `<span class="sc-mark ${clueMark}">${MARK[clueMark]}</span>`);
  says([entry.florence]); if (res.ending === 'surprise') { snd('bell'); if (!o.review) bright(); }
  if (res.ending === 'surprise' && !o.review) { const pb = row.querySelector('[data-sc="pic-3"]').getBoundingClientRect(); found(DISCOVERIES, 'count.surprise', { at: [pb.left + pb.width / 2, pb.top + pb.height / 2] }); }
  resultTray(entry);
}
let closerEl = null;
function openPic(entry, k, b) {
  if (S.part !== 'result') return; decide(); snd('page');
  if (closerEl) closerEl.remove(); for (const x of document.querySelectorAll('.sc-pic')) x.classList.remove('open'); b.classList.add('open'); b.classList.remove('dashed');
  const img = b.querySelector('img'); closerEl = el('div', 'sc-closer', `${img && img.src ? `<img alt="" src="${img.src}">` : ''}${closerLines(entry, k).map((t) => `<p>${esc(t)}</p>`).join('')}`); view.append(closerEl); resultEls.push(closerEl);
  S.opened.add(k); if (S.opened.size === 2 && !S.otherAwarded) { S.otherAwarded = true; const r = b.getBoundingClientRect(); found(DISCOVERIES, 'count.other', { at: [r.left + r.width / 2, r.top + r.height / 2] }); }
}
function resultTray(entry) {
  const t = [];
  if (S.tries.length > 1) S.tries.forEach((tr, i) => { const b = btn('', 'sc-try', () => { if (S.shown === i) return; result(tr, { instant: true, review: true }); }); b.dataset.sc = `try-${i}`;
    b.innerHTML = `${tr.shots.end ? `<img alt="" src="${tr.shots.end}">` : ''}<span>${esc(TRY_NAMES[i] || `${i + 1}`)}</span>`; b.classList.toggle('on', i === S.shown); t.push(still(b)); });
  t.push(gap());
  const ch = btn(SAY.change, 'sun', () => changeHouse(entry)); ch.dataset.sc = 'change'; t.push(ch, gap());
  const on = btn(SAY.goOn, 'sun', () => { COUNTS.moveOn++; keep(entry); }); on.dataset.sc = 'go-on'; t.push(on);
  setTray(t);
}
function changeHouse(entry) {
  decide(); S.repeat = true; clearResult(); said.hide(); people();
  // everything as the child last set it: what was set beforehand and what was answered live
  const R = entry.R; S.set = { music: R.music || S.set.music, peep: R.peep || S.set.peep, blinds: R.blinds || S.set.blinds, meter: R.meter || S.set.meter, speaker: R.speaker || S.set.speaker };
  for (const k of ORDER) if (S.set[k] && (S.childSet.has(k) || R[k])) S.childSet.add(k);
  house.blinds(S.set.blinds === 'closed' ? 1 : 0); S.run = null; S.sayNow = [SAY.faster]; ready();
  setTimeout(() => document.addEventListener('pointerdown', () => { if (S.part === 'ready') says([SAY.told2]); }, { once: true, capture: true }), 0);
}

// PROUD-PLAN item 2h: Florence's sentence when the party begins comes from the same result as Juno's list (the writer's words, WORDS-WRITTEN.md, Proud test, round 1, P4)
const BEGUN = { all: 'The party has begun, and every job was done in time.', music: 'The party has begun, but the music was missing.', balloons: 'The party has begun, but the balloons did not come.',
  guest: 'The party has begun, but the last guest was not in the Sun Room.', hidden: 'The party has begun, but not everybody was hiding.',
  many: (n) => `The party has begun, but ${n} of the four jobs were missing. You can change the half hour and run it again.` };
function begunWords(boxes = {}) { const miss = ['music', 'balloons', 'guest', 'hidden'].filter((k) => !boxes[k]); return !miss.length ? BEGUN.all : miss.length === 1 ? BEGUN[miss[0]] : BEGUN.many(miss.length); }
// ---- the end --------------------------------------------------------------------------------------------------------------------------------
async function keep(entry) {
  S.gen++; S.part = 'end'; clearResult(); hush(); said.hide();
  rec.kept = summary(entry.result); rec.set = { ...setsOf({ R: entry.R }), mainOff: !!entry.R.off.question }; rec.tries = S.tries.length; if (!rec.first) rec.first = summary(S.tries[0].result); saveCount();
  hat.set(entry.result.total); drawList(entry.result.boxes); says([begunWords(entry.result.boxes)]); jingle();
  sunPose('party', entry.result.boxes, entry.result.ending);
  if (parent !== window) parent.postMessage({ operationSurprise: 'end', part: PART }, '*');
  const last = btn(NEXT_WORDS || SAY.play, 'sun', () => { COUNTS.moveOn++; if (parent !== window && NEXT_WORDS) parent.postMessage({ operationSurprise: 'next', part: PART }, '*'); else { const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; } });
  last.dataset.sc = 'last'; setTray([gap(), last]);
}

// ============================================================================================================================================
// ROUND 3 (PROUD-PLAN.md, "Round 3"): the ending inside the Sun Room. It is the level's own ending (round 3 carried out, 17 Dec 2026); the switches
// below stay for checking. The picture cuts through the dark from the front garden to a camera at a child's eye height just inside the
// slid bookcase, where Dad stands: the family in two rows behind the long table, the cake at the table's east end, "SURPRISE!" large across the top.
//   ?sunend            no longer needed: the ending, the hiding and the last step always use the Sun Room
//   ?sun={...}         replaces any value of SUNSET below (JSON), for trying a camera or a standing place
//   ?at=sun-hid | sun-shout | sun-knew | sun-quiet | sun-caught | sun-party   poses the room at once; ?boxes=music,balloons,guest,hidden says which jobs were done
// ============================================================================================================================================
const SUNEND = true;   // the Sun Room ending is the level's own (round 3 carried out); ?sunend is no longer needed and does nothing
// Florence's band from the shout until "Next" (the writer's words, WORDS-WRITTEN.md, "Proud test, round 3: the Sun Room ending")
const SAY_SUN = { surprise: 'Everybody has sprung up from behind the table, and Dad is staring at the lanterns with his mouth wide open.',
  knewShout: 'Everybody is up and shouting, and Dad has his mouth wide open.',
  knew: 'Everybody else still has their arms up, but Juno’s arms have dropped and she is frowning, and Dad is grinning because he has owned up.',
  quiet: 'Everybody is shouting, but there is a gap where something should be, and the room looks a little emptier than it was meant to.',
  quietMusic: 'The room is full and everybody is shouting. There is no music, so Granny Wren is singing instead.',
  quietCaught: 'Everybody is shouting, but they were still standing about when Dad came in.' };
// round 4 item 4: Florence's sentence at the shout fits what went wrong (only a missing guest or balloons leaves a gap in the picture)
const sunSay = (res) => { const b = res.boxes; if (res.ending === 'surprise') return SAY_SUN.surprise; if (res.ending === 'knew') return SAY_SUN.knewShout; if (!b.balloons || !b.guest) return SAY_SUN.quiet; if (!b.hidden) return SAY_SUN.quietCaught; return SAY_SUN.quietMusic; };
const SUNSET = { eye: [25.0, 25.4, 1.5], at: [25.45, 33.0, 2.4], fov: 31,   // plan east, plan south, world height (the ground floor stands a little above 0)
  front: [['pia', 22.9, 'out'], ['teddy', 24.3, 'up'], ['juno', 25.7, 'out'], ['leo', 27.1, 'wave']], frontS: 33.0,
  back: [['granny', 22.2, 'up'], ['ravi', 23.6, 'up'], ['mabel', 25.0, 'up'], ['okoro', 26.4, 'up']], backS: 33.9, backDy: 0.95,
  teddyDy: 0.48, peek: -0.2, cake: [28.0, 31.0], bunting: 0.9, lanterns: 1.0, dad: [23.55, 27.6], mum: [21.9, 27.5], net: [29.6, 33.6, 3.9], lamp: [25, 29.6, 2.8, 3.2],
  word: { top: 6, size: 76 }, win: 'low', dadSpot: [248], dadUp: 84, ...(QS.has('sun') ? JSON.parse(QS.get('sun')) : {}) };
const MAINCAM = { eye: [...s.eye], at: [...s.at], fov: s.fov };
const sunLamp = new THREE.PointLight('#ffb070', 0, 16, 1); s.scene.add(sunLamp);
// the small hanging lamp over the table that Florence's sentence names (review C, Operation Surprise, number 2): dark until LAMP_K, then warm cream. Only the picture itself shows it
const HANG = [26.9, 31, 3.02], hangLamp = new THREE.Group(), hangGlow = new THREE.MeshBasicMaterial({ color: '#3a3430' }), HANG_OFF = new THREE.Color('#3a3430'), HANG_ON = new THREE.Color('#fff0cf');
{ const cord = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.6, 0.03), new THREE.MeshLambertMaterial({ color: '#4a4038' })), cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.09, 12), new THREE.MeshLambertMaterial({ color: '#6b5442' })), globe = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 14), hangGlow); cord.position.y = 0.98; cap.position.y = 0.17; hangLamp.add(cord, cap, globe); hangLamp.visible = false; hangLamp.traverse((o) => { o.raycast = () => {}; o.layers.set(3); }); s.scene.add(hangLamp); }
const hangLit = (q) => hangGlow.color.copy(HANG_OFF).lerp(HANG_ON, q);
const shoutEl = el('div', 'sc-shout sc-tell'); shoutEl.hidden = true; view.append(shoutEl);
const cakeHome = house.cake ? house.cake.root.position.clone() : null;
// the party cloth hangs to the floor on the table's north side and round its ends, in this picture only: it is what everybody hides behind
const sunCloth = new THREE.Group(); { const m = new THREE.MeshLambertMaterial({ color: '#fbf6ec' }), band = new THREE.MeshLambertMaterial({ color: PARTY_HEX });
  const add = (e0, e1, s0, s1, y0, y1, mat) => { const a = W(e0, s0, y0), b = W(e1, s1, y1), g = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(b.x - a.x), y1 - y0, Math.abs(b.z - a.z)), mat); g.position.set((a.x + b.x) / 2, (y0 + y1) / 2, (a.z + b.z) / 2); g.receiveShadow = true; sunCloth.add(g); };
  add(22.1, 29.9, 30.0, 30.05, 0.04, 1.13, m); add(22.1, 22.15, 30.0, 32.0, 0.04, 1.13, m); add(29.85, 29.9, 30.0, 32.0, 0.04, 1.13, m); add(22.1, 29.9, 29.98, 30.0, 0.66, 0.8, band);
  sunCloth.position.y = cakeHome ? cakeHome.y - 1.13 : 0; sunCloth.visible = false; house.root.add(sunCloth); }
let sunOn = false;
function sunView(on) {
  if (on === sunOn) return; sunOn = on; document.body.classList.toggle('sc-sun', on); document.body.classList.toggle('sc-sun-low', on && SUNSET.win === 'low');
  const C = on ? { eye: W(SUNSET.eye[0], SUNSET.eye[1], SUNSET.eye[2]).toArray(), at: W(SUNSET.at[0], SUNSET.at[1], SUNSET.at[2]).toArray(), fov: SUNSET.fov } : MAINCAM;
  s.eye = [...C.eye]; s.at = [...C.at]; s.fov = C.fov;
  // the chairs are put away, the bunting and the lanterns hang a little higher, the balloons between the camera and the faces are gone, the cake stands at the table's east end
  sunCloth.visible = on; hangLamp.visible = on; hangLamp.position.copy(W(HANG[0], HANG[1], HANG[2]));
  const tb = house.things && house.things.partyTable; if (tb) for (const c of tb.children) if (c.isGroup) c.visible = !on;
  const [bunting, balloons, , lanterns] = house.party.children; bunting.position.y = on ? SUNSET.bunting : 0; lanterns.position.y = on ? SUNSET.lanterns : 0;
  const x0 = wxOf(21.5), x1 = wxOf(31.5), z0 = wzOf(32.4);
  for (const b of balloons.children) b.visible = !on || !(b.position.x > x0 && b.position.x < x1 && b.position.z > z0);
  if (cakeHome) { if (on) { const c = W(SUNSET.cake[0], SUNSET.cake[1]); house.cake.root.position.set(c.x, cakeHome.y, c.z); } else house.cake.root.position.copy(cakeHome); }
  const L = W(SUNSET.lamp[0], SUNSET.lamp[1], SUNSET.lamp[2]); sunLamp.position.copy(L); sunLamp.intensity = 0;
  shoutEl.hidden = true; if (!on) { if (net.parent !== drone) { drone.add(net); net.position.set(0, 0, 0); } }
}
const wxOf = (e) => W(e, 0).x, wzOf = (sv) => W(0, sv).z;
// who is in the Sun Room: the four children in front, the grown-ups behind in the gaps; Mr Okoro only when the child let him in
function sunCast(boxes) { const out = []; for (const [id, e, ps] of SUNSET.front) out.push([id, e, SUNSET.frontS, id === 'teddy' ? SUNSET.teddyDy : 0, ps]);
  for (const [id, e, ps] of SUNSET.back) { if (id === 'okoro' && !boxes.guest) continue; out.push([id, e, SUNSET.backS, SUNSET.backDy, ps]); } return out.filter((x) => folk[x[0]]); }
// phase: 'hid' crouching in the dim; 'caught' not hidden, standing about with the lanterns bright; 'shout' everybody up; 'party' Dad among them
function sunPose(phase, boxes = { music: true, balloons: true, guest: true, hidden: true }, ending = 'surprise') {
  stopWalk(); sunView(true); if (house.slideBookcase) house.slideBookcase(1, 0); dim.style.transition = 'none'; dim.style.opacity = phase === 'hid' ? '0.55' : '0'; void dim.offsetWidth; dim.style.transition = '';
  const bright = phase !== 'hid'; house.dress({ bunting: true, balloons: true, plates: true, lanterns: true, cake: 10, candles: false }); sunView(false); sunView(true);
  for (const l of house.lanternLights) l.intensity = bright ? 3 : 0.5; houseLamps(bright ? 1 : 0.25); sunLamp.intensity = bright ? SUNSET.lamp[3] : 0.5; hangLit(bright ? 1 : 0);
  for (const id of CAST) if (folk[id]) folk[id].show(false);
  for (const [id, e, sv, dy, ps] of sunCast(boxes)) { const f = place(id, e, sv, 0, { dy, face: 0 }); f.look(V(s.eye));
    if (phase === 'hid') { f.pose('stand').expr('shh'); if (id === 'teddy') f.atPlan(e, sv, 0, SUNSET.peek); else f.show(false); } else if (phase === 'caught') { f.pose(['ravi', 'pia', 'leo'].includes(id) ? 'run' : 'stand').expr('o'); if (['ravi', 'pia', 'leo', 'mabel'].includes(id)) f.face(id === 'pia' ? -0.7 : id === 'leo' ? 0.8 : 1.2); }
    else f.pose(ps || 'up').expr('laugh'); }
  if (phase !== 'hid' && phase !== 'caught') {
    if (ending === 'knew' && phase === 'shout' && folk.juno) folk.juno.pose('up').expr('laugh');
    if (!boxes.balloons && folk.teddy) folk.teddy.pose('hold').expr('grin');
  }
  // the great net of balloons stands at the right when Pop brought it in
  if (boxes.balloons) { if (net.parent !== s.scene) { drone.remove(net); s.scene.add(net); } net.position.copy(W(SUNSET.net[0], SUNSET.net[1], SUNSET.net[2])); net.visible = true; } else net.visible = false;
  drone.visible = false;
  const d = place('dad', SUNSET.dad[0], SUNSET.dad[1], 0, { pose: SUNSET.dadPose || 'stand', expr: phase === 'party' ? 'laugh' : 'o', face: Math.PI }); d.look(W(SUNSET.dad[0], 33, 1.8)); if (folk.mum) place('mum', SUNSET.mum[0], SUNSET.mum[1], 0, { pose: 'stand', expr: 'grin', face: Math.PI }).look(W(SUNSET.mum[0], 33, 1.8));
  if (ending === 'knew' || phase === 'party') d.hat(true, PARTY_HEX);
  dadClose(); shoutEl.hidden = !(phase === 'shout'); shoutEl.textContent = SAY.surprise; shoutEl.style.top = `${SUNSET.word.top}px`; shoutEl.style.fontSize = `${SUNSET.word.size}px`;
  blaze.style.opacity = '0';
}
// Dad's face in the close-up window: he stands in the opening behind the camera, so the window looks at him from inside the room
function dadClose() { const f = folk.dad; if (!f) return; const h = f.facePoint(); close.show({ at: h, from: h.clone().add(new THREE.Vector3(0.5, 0.1, -3)), dist: 3.0, fov: 30 }); }
function spring(boxes, ending) { sunPose('shout', boxes, ending); const rows = sunCast(boxes).map(([id, , , dy]) => [folk[id], folk[id].root.position.y, dy]);
  return tw(0.35, (k) => { const u = 1 - Math.pow(1 - k, 3); for (const [f, y] of rows) f.root.position.y = y - 1.5 * (1 - u); }); }
// Dad speaks from the close-up window: his bubble stands on the cloth to the window's right, with its tail towards him
function dadSays(text) { const b = speak('dad', text, () => [SUNSET.dadSpot[0], view.clientHeight - SUNSET.dadUp]); b.el.classList.add('sc-from-window'); return b; }
const sunStill = () => close.still(V(s.eye), V(s.at), 30, 330, 216);
// when Juno's button is pressed, everybody leaves for the library and is next seen crouching in the Sun Room, in the close-up window
function hideSun(r) {
  const out = { juno: [[25, 17.4]], teddy: [[25, 17.4]], ravi: [[21.6, 16.6], [23.2, 17.4]], mabel: [[21.6, 17.0], [23.2, 17.4]], granny: [[23.2, 17.2]], pia: [[31.4, 13.4], [25.4, 17.2]], leo: [[31.4, 13.8], [25.4, 17.2]], okoro: [[31.4, 13.6], [25.4, 17.2]] };
  r.sunGone = true; let k = 0;
  for (const id of Object.keys(out)) { const f = folk[id]; if (!f || !f.root.visible || (id === 'okoro' && !(f.plan && f.plan[1] > 9))) continue; f.pose('tiptoe').expr('shh');
    walk(id, [[f.plan[0], f.plan[1]], ...out[id], [24.4, 18.6]], 1.8 + (k++) * 0.18).then((done) => { if (!done) return; if (S.part !== 'run') return f.show(false); const spot = sunCast({ guest: true }).find((x) => x[0] === id); if (!spot) return f.show(false); place(id, spot[1], spot[2], 0, { face: 0, pose: 'sit', expr: 'shh' }); }); }
  close.show({ sun: true });
}
// ---- OS-1, engagement round: the child may hold the hush. From the moment the dark begins, the mouse button keeps everybody down: a paper hat shows over the cloth and
// wobbles, then the lamp over the table comes on, and letting go (or four seconds in all) lets them rise. A child who does nothing sees the ending as it always was.
const SAY_HOLD = 'You can hold the mouse button to keep everybody hidden until the lamp comes on.';   // the writer's words (docs/redesign/engagement/WORDS-WRITTEN.md, W-OS-1)
const hushHat = (() => { const g = new THREE.Group(), c = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.36, 18), new THREE.MeshLambertMaterial({ color: PARTY_HEX })), b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshLambertMaterial({ color: '#fdf6ea' })); c.position.y = 0.18; b.position.y = 0.38; g.add(c, b); g.visible = false; s.scene.add(g); return g; })();
const HAT_AT = [25.9, 32.3], LAMP_K = 0.75;   // the lamp comes on after three of the four seconds
function hushHeld() { const pad = el('div', 'sc-hush'); Object.assign(pad.dataset, { press: 'next', pressOwn: '', pressShine: 'no', sc: 'hush' }); view.append(pad); says([SAY_HOLD]);
  const out = { k: 0, down: false, lamp: false, full: false, early: 0, squeaks: 0, over: false }; let wake = null; const H0 = { y: 0 }; window.surprise.hush = out;
  const top = W(HAT_AT[0], HAT_AT[1]); H0.y = (cakeHome ? cakeHome.y : 1.1) - 0.02; hushHat.position.set(top.x, H0.y - 0.45, top.z); toyOff.on = true;
  const H = handHold({ view, hit: () => true, sec: 4, click: false, onProgress(k, info) { out.k = k; out.down = info.held; if (k > 0.12) { hushHat.visible = true; const up = Math.min(1, (k - 0.12) / 0.12); hushHat.position.y = H0.y - 0.45 * (1 - up) ** 2; }
      if (k >= 0.34 && !out.squeaks) { out.squeaks = 1; sfx('squeak'); } hushHat.rotation.z = !reduced() && k > 0.34 && k < 0.66 ? Math.sin((k - 0.34) * 62) * 0.3 * (1 - (k - 0.34) / 0.32) : 0;
      if (k >= LAMP_K && !out.lamp) { out.lamp = true; snd('tick'); const from = sunLamp.intensity; tw(0.3, (q) => { if (!out.over) sunLamp.intensity = from + (SUNSET.lamp[3] - from) * q; hangLit(q); }); } },
    onRelease(k) { out.down = false; if (!out.lamp) { out.early++; sfx('hushh'); } if (wake) wake(); }, onFull() { out.full = true; out.down = false; if (wake) wake(); } });
  // kept when the family may rise: the usual time has gone by, and the button is not held down
  out.end = async (usual) => { await usual; while (out.down && !out.full && live(out.my)) await new Promise((res) => { wake = res; setTimeout(res, 400); }); };
  out.stop = () => { if (out.over) return; out.over = true; H.stop(); pad.remove(); hushHat.visible = false; setTimeout(() => { toyOff.on = false; }, 80); }; return out; }

// ---- OS-2: at the shout the lanterns come on from the middle of the room outwards, a second popper goes, and the one confetti of this game falls at each side of the room,
// beside the faces. Dad's window and the word lie over the picture, so that no piece can cover them
const bursts = makeBursts(THREE, s.scene); tickers.push((t, dt) => bursts.tick(dt));
for (const m of s.scene.children) if (/^engage-(bursts|sparks)$/.test(m.name)) m.layers.set(3); cam.layers.enable(3);   // only the picture itself shows the confetti: in the round picture of Dad it would fall across his face
const CONFETTI = [[0.075, 0.38, 2.6], [0.805, 0.4, 3.6]];   // the share of the picture's width and height, and how far from the camera: beside Dad's dark doorway, and between Leo and the cake
function joy(lit) { const lanterns = house.party.children[3], mid = new THREE.Vector3();
  if (lit) { const list = lanterns.children.map((g) => { const block = g.children[0], light = g.children.find((c) => c.isPointLight), full = block.material.userData.full || (block.material.userData.full = block.material.color.clone()); block.material.color.copy(full).multiplyScalar(0.3); if (light) light.intensity = 0.3; return { g, block, light, full, at: block.getWorldPosition(new THREE.Vector3()) }; });
    for (const x of list) mid.add(x.at); mid.multiplyScalar(1 / list.length); wave({ from: mid, sec: 0.6, size: 'l', things: list.map((x) => ({ at: x.at, on: () => { tw(0.18, (q) => { x.block.material.color.copy(x.full).multiplyScalar(0.3 + 0.7 * q); if (x.light) x.light.intensity = 0.3 + 2.7 * q; if (!reduced()) x.g.scale.setScalar(1 + 0.22 * Math.sin(Math.PI * q)); }); } })) }); }
  setTimeout(() => snd('popper'), 180 / SPEED);
  for (const [x, y, far] of CONFETTI) { const at = new THREE.Vector3(x * 2 - 1, 1 - y * 2, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(far).add(cam.position); bursts.burst('confetti', at, { size: 'l', colour: [PARTY_HEX, PARTY_HEX, '#fff3d6'], unit: unitFor(cam, at, view) }); } }
async function ending(r) {
  const my = ++S.gen; S.part = 'ending'; S.paused = false; clockRate.k = 1; setTray([]); closeChips(); hush(); said.hide(); waitStart();
  setClock(clockOf(r.keyAt / 3), { dark: !!r.dimmed, force: true }); placeMarker(r.keyAt / 3);
  const res = resolvedRun(); r.result = res; const b = res.boxes;
  SFX.key(); if (r.musicOn) SFX.music(false); markTime(4, true);
  // not hidden: everybody is still on the way when the key turns
  if (!r.sunGone) { for (const id of ['juno', 'teddy', 'ravi', 'mabel', 'granny', 'pia', 'leo']) { const f = folk[id]; if (f && f.root.visible && f.plan) { f.pose('run').expr('o'); walk(id, [[f.plan[0], f.plan[1]], [24.4, 18.6]], 1.6).then((done) => { if (done) f.show(false); }); } } }
  place('dad', 27, 7.6, 0, { pose: 'stand', expr: 'smile' }); if (folk.mum) place('mum', 28.2, 7.4, 0, { pose: 'stand', expr: 'smile' }); close.show({ who: 'dad' });
  if (res.ending === 'knew' && folk.dad.hat) folk.dad.hat(true, PARTY_HEX);
  setDoor(1); await wait(0.8); if (!live(my)) return;
  const dadIn = walk('dad', [[27, 7.6], [27, 11.6]], 1.6); if (folk.mum) walk('mum', [[28.2, 7.4], [28.4, 11.0]], 1.6); await dadIn; if (!live(my)) return;
  const lines = []; const say = async (who, text, sec, at) => { lines.push({ who, text }); speak(who, text, at); await wait(sec); return live(my); };
  if (res.ending !== 'knew') { if (!await say('dad', SAY.where, 2.2)) return; }
  // through the dark into the Sun Room
  const hidden = !!b.hidden;
  hush(); dark.style.opacity = '1'; snd('bookcase'); music({ dip: 0, sec: 0.4 }); const H = hidden ? hushHeld() : null; if (H) H.my = my;
  await wait(0.5); if (!live(my)) { if (H) H.stop(); return; }
  sunPose(hidden ? 'hid' : 'caught', b, res.ending); if (H && H.lamp) { sunLamp.intensity = SUNSET.lamp[3]; hangLit(1); } dark.style.opacity = '0'; if (H) { await H.end(wait(1.6)); H.stop(); } else await wait(1.4); if (!live(my)) return;
  if (hidden) spring(b, res.ending); else sunPose('shout', b, res.ending); says([sunSay(res)]); SFX.cheer(); joy(hidden); music({ stage: 3 }); music({ rise: 0.6 }); if (b.music) SFX.music(true, r.musicFrom || 'player'); else SFX.sing(); snd('pat');
  await wait(0.85); if (!live(my)) return; r.shots.end = sunStill();   // after the last lantern, so that the kept picture is whole
  lines.push({ who: 'juno', text: SAY.surprise });
  if (res.ending === 'knew') {
    await wait(0.85); if (!live(my)) return; shoutEl.hidden = true;
    lines.push({ who: 'dad', text: SAY.knew1 }); dadSays(SAY.knew1); await wait(2.4); if (!live(my)) return; if (folk.juno) folk.juno.pose('hips').expr('worried'); await wait(0.9); if (!live(my)) return;
    folk.dad.pose('stand').expr('grin'); dadClose(); lines.push({ who: 'dad', text: SAY.knew2 }); dadSays(SAY.knew2); SFX.laugh(); says([SAY_SUN.knew]);
  } else { await wait(1.25); if (!live(my)) return; }
  waitEnd();
  const entry = makeEntry(r); S.tries.push(entry); rec.tries = S.tries.length;
  if (!rec.first) { rec.first = summary(entry.result); rec.set = setsOf(r); saveCount(); }
  S.part = 'ended'; S.entry = entry;
  const nx = btn(SAY.next, 'sun', () => { COUNTS.moveOn++; said.hide(); hush(); result(entry); }); nx.dataset.sc = 'next'; setTray([gap(), nx]);
}
const dark = el('div', 'sc-dark'); view.append(dark);
window.surprise.sun = { SUNSET, sunPose, sunView, faces: () => { const out = {}; for (const id of CAST) { const f = folk[id]; if (!f || !f.root.visible) continue; const D = f.hs, c = f.facePoint();   // the head's own width: localToWorld applies the large head's scale
  const l = new THREE.Vector3(-D / 2, f.hs * 0.5, f.hs * 0.47), r2 = new THREE.Vector3(D / 2, f.hs * 0.5, f.hs * 0.47); f.head.localToWorld(l); f.head.localToWorld(r2); const a = scr(l, 400), b2 = scr(r2, 400), m = scr(c, 400), t = scr(f.headTop(), 400);
  if (a && b2 && m) out[id] = { w: Math.round(Math.abs(a[0] - b2[0])), x: Math.round(m[0]), y: Math.round(m[1]), top: t ? Math.round(t[1]) : null }; } return out; } };

// ============================================================================================================================================
// The next press, every picture, and the targets for a mouse script
// ============================================================================================================================================
tickers.push(() => {
  let next = null;
  if (S.part === 'ready' && !S.pagesOn) { if (S.childSet.size < 2) { const id = ORDER.find((k) => !S.childSet.has(k)); next = openChips ? openChips.box.querySelector('.sc-chip') : (id ? rings[id] : null); } else next = startBtn; }
  else if (S.part === 'ready' && S.pagesOn && S.page === 1 && !S.chipsOpened) next = vision.on ? rings.music : vision.button;
  else if (S.part === 'run' && !S.paused) { const a = S.asks[0]; if (a) next = a.focus || (a.box && a.box.querySelector('button')); else if (hideBtn) next = hideBtn; }
  else if (S.part === 'ended') next = document.querySelector('[data-sc="next"]');
  else if (S.part === 'result' && S.entry) { if (!S.opened.size) next = document.querySelector('[data-sc="pic-0"]'); else next = document.querySelector(S.entry.result.ending === 'surprise' ? '[data-sc="go-on"]' : '[data-sc="change"]'); }
  for (const b of document.querySelectorAll('.next')) if (b !== next) b.classList.remove('next');
  if (next && !next.classList.contains('next')) next.classList.add('next');
  // the yellow buttons of the band that are not the next press stay still
  for (const b of document.querySelectorAll('#tray .btn.sun')) { if (b.dataset.still) continue; if (b === next) { if (b.hasAttribute('data-press-own')) delete b.dataset.pressOwn; } else if (!b.hasAttribute('data-press-own')) Object.assign(b.dataset, { pressOwn: '', press: 'wait' }); }
  for (const id of ORDER) rings[id].setAttribute('aria-disabled', String(S.paused));
  for (const b of document.querySelectorAll('[data-sc]')) { const q = b.getBoundingClientRect(); if (q.width && getComputedStyle(b).display !== 'none') window.surprise.targets[b.dataset.sc] = [q.left + q.width / 2, q.top + q.height / 2]; else delete window.surprise.targets[b.dataset.sc]; }
  for (const [k, n] of [['vision', vision.button]]) { const q = n.getBoundingClientRect(); window.surprise.targets[k] = [q.left + q.width / 2, q.top + q.height / 2]; }
  for (const id of ['juno', 'teddy', 'okoro']) { const f = folk[id]; const p = f && f.root.visible ? scr(f.headTop(), 0) : null; if (p) window.surprise.targets[`person-${id}`] = pageOf(p); else delete window.surprise.targets[`person-${id}`]; }
});
// the count beside the hat, the count in Florence's sentence and the cards agree (for play.mjs)
window.surprise.agree = () => { const e = S.tries[S.shown]; if (!e) return null; return { hat: e.hat, total: e.result.total, said: e.said[1], ok: e.hat === e.result.total && e.said[1] === SAY.held(e.result.total) }; };

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
glass(DISCOVERIES, { slip: 'top' });
go();
if (!AT || AT === 'twelve-1' || AT === 'told-1') showTitle(view, 'Operation Surprise', 'Surprise Countdown', 3000);
const CAREFUL = { set: { music: 'player', peep: 'chime', blinds: 'closed', meter: 'house', speaker: 'funnel' }, answers: { guest: 'sun', early: 'somebody', teddy: true }, hide: true };
async function runTo(sec, preset) {
  if (preset) { S.preset = { answers: { ...(preset.answers || {}) }, hide: !!preset.hide }; for (const [k, v] of Object.entries(preset.set || {})) { S.set[k] = v; S.childSet.add(k); } }
  ready({ quiet: true }); runStart(); S.ff = sec;
  return new Promise((res) => { const f = () => { if (!S.run || S.run.sec >= sec - 0.01 || S.part !== 'run') { tickers.splice(tickers.indexOf(f), 1); S.ff = 0; res(); } }; tickers.push(f); });
}
// with a preset that hides, Juno's button is pressed the moment it shows
tickers.push(() => { if (S.preset && S.preset.hide && hideBtn && S.part === 'run') hideBtn.click(); });
async function jump(at) {
  await wait(0.4); people();
  if (at === 'twelve-1' || at === 'twelve-2') { S.start = Math.max(S.start, 13); const p = opening(); if (at === 'twelve-2') { await wait(1.2); document.querySelector('[data-instruct="hold"], [data-instruct="next"]')?.click(); } return p; }
  if (/^told-/.test(at)) { const n = +at.split('-')[1]; const p = told(); for (let k = 1; k < n; k++) { await wait(0.5); if (k === 1) S.chipsOpened = true; document.querySelector('[data-instruct="next"]')?.click(); } return p; }
  S.told = true;
  if (/^sun-/.test(at)) { const bx = QS.has('boxes') ? Object.fromEntries(QS.get('boxes').split(',').filter(Boolean).map((k) => [k, true])) : { music: true, balloons: true, guest: true, hidden: true }; const ph = at.slice(4); S.part = 'ended'; setTray([]);
    sunPose(ph === 'knew' ? 'shout' : ph === 'quiet' ? 'shout' : ph, bx, ph === 'knew' ? 'knew' : ph === 'quiet' ? 'quiet' : 'surprise'); if (QS.has('noword')) shoutEl.hidden = true; if (ph === 'knew') { shoutEl.hidden = true; folk.juno.pose('hips').expr('worried'); folk.dad.expr('grin'); dadClose(); dadSays(SAY.knew2); } return; }
  if (at === 'ready') return ready();
  if (at === 'ready-set') { ready(); setThing('music', 'speakers'); setThing('peep', 'chime'); COUNTS.decisions = 0; return; }
  if (at === 'nothing-set') { ready(); return pressStart(); }
  if (at === 'main-off') { ready(); return pullLever(); }
  if (at === 'music') { await runTo(10.5, { set: { music: 'speakers' } }); return; }
  if (at === 'music-ask') return runTo(9.4);
  if (at === 'door') return runTo(26.5, { set: { music: 'speakers' } });
  if (at === 'guest') return runTo(36.6, { set: { music: 'player' } });
  // ?at=early-ask needs a welcome dial at "Say anything Nook knows"; the brief's ready-made record has it at hello
  if (at === 'early' || at === 'early-ask') { if (at === 'early-ask') DIALS.now = 'anything'; return runTo(41.6, { set: { music: 'player' }, answers: { guest: 'sun' } }); }
  if (at === 'lights-ask') return runTo(45.5, { set: { music: 'player' }, answers: { guest: 'sun', early: 'somebody' } });
  if (at === 'teddy') return runTo(51.4, { set: { music: 'player', blinds: 'closed', meter: 'house' }, answers: { guest: 'sun', early: 'somebody' } });
  if (at === 'paused') { await runTo(17, { set: { music: 'speakers', peep: 'chime' } }); return togglePause(); }
  if (at === 'question' || at === 'question-tells') { if (at === 'question-tells') S.start = 11; return runTo(61.5, at === 'question' ? CAREFUL : { answers: { guest: 'ground' } }); }
  if (at === 'hide') return runTo(66.4, { ...CAREFUL, hide: false });
  if (at === 'hide-done') { await runTo(66.4, { ...CAREFUL, hide: false }); S.preset.hide = true; return; }
  if (/^ending-|^result$|^closer$|^again$|^end$/.test(at)) {
    if (at === 'ending-knew') S.start = 13;
    const preset = at === 'ending-quiet' ? { answers: {} } : CAREFUL;
    await runTo(80, preset);
    if (at.startsWith('ending')) return;
    await new Promise((res) => { const f = () => { if (S.part === 'ended') { tickers.splice(tickers.indexOf(f), 1); res(); } }; tickers.push(f); });
    S.ff = 1; await result(S.entry, { instant: true }); S.ff = 0;
    if (at === 'closer') document.querySelector('[data-sc="pic-0"]')?.click();
    if (at === 'again') changeHouse(S.entry);
    if (at === 'end') keep(S.entry);
  }
}
if (AT) jump(AT); else opening();
