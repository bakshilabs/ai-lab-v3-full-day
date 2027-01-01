// Agent Jobs, level 1 of Smart Port (levels/1-agent-jobs/BRIEF.md), built on the shared port (../../port/) and the level kit.
// The child moves nine wooden job tags from Atlas's arms to the hooks of the agent, or the person, that each job fits, runs a trial hour seen from
// a crane cab, and looks at what became of Sea Otter's six boxes. Every sentence comes from the brief or ../../WORDS-WRITTEN.md; the sentences that
// are still missing are listed in ../../game/NEW-WORDS.md, and their places use the nearest written sentence. What happens to every box comes from
// port/sim.js jobs().
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view, glide, hitBox, SPEED } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';   // an agent's card can be read aloud
import { DISCOVERIES, INSTRUCT_WORDS } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import { spyglass } from '../../port/tube.js';
import { heldBreath, follow, bright } from '../../port/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { jobs, JOBS } from '../../port/sim.js';
import { makeWorld, ROW, ROW_CAM, CAB_CAM, OWNERS } from './scene.js';
import { TAGPIC, planPic, rowPic } from './pics.js';

const PART = '1-agent-jobs', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 10, town: 'Smart Port', level: 'Agent Jobs', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 8 and 81 --------------------------------------------------------------------
const W = {
  tags: { 1: 'Guide each ship to its berth.', 2: 'Tell the port what each ship carries.', 3: 'Lift the boxes off the ship.', 4: 'Share the three cranes between the ships.',
    5: 'Carry each box to the right row.', 6: 'Keep the cold boxes plugged in.', 7: 'Call each lorry at the right time.', 8: 'Load the right box on each lorry.', 9: 'Decide about a box whose slip cannot be read.' },
  board: 'Keep the Port Board for everyone.',
  card: { atlas: 'I can do any job. I can only do one at a time.', beacon: 'I can see the sea, the tide and the berths. I have no arms.', lofty: 'I can see the ship and the quay under my cranes. I can lift.',
    tally: 'I can see the yard and the three pads. I can carry and plug in.', rumble: 'I can see the gate and the road. I can call lorries and load them.', marla: 'I am one person. I can open a box and look inside.' },
  cannot: { beacon: 'I cannot do that job. I have no arms, and I can only see the sea.', lofty: 'I cannot do that job. I can only see the ship and the quay.', tally: 'I cannot do that job. I can only see the yard.',
    rumble: 'I cannot do that job. I can only see the gate and the road.', marla: 'I am one person. I cannot do that all day long.' },
  told1: 'Atlas is holding all nine jobs. Give each job to the one it fits.', told2: 'Click an agent to find out what it can see and do.', told3: 'Drag a tag to a hook, or click the tag and then click the hook.',
  marlaFull: 'Marla has one hook. A person can take only a few decisions.', notHook: 'That is not a hook. Drop the tag on an agent’s hook.',
  ready: 'When you are ready, run a trial hour and see what the team does.', posts: 'To your posts.', changed: 'What changed?',
  run: 'Run a trial hour', back: 'Put everything back', change: 'Change the jobs', keep: 'Keep this team', again: 'Play again', map: 'Go to the map of the port',
  nobody: 'Nobody yet', got: 'The boxes got through',
  reached: (n) => `${n} of 6 boxes reached the right lorry`, warm: 'The cold box arrived warm', wrongRow: 'Box 05 went to the wrong row',
  sayGuess: (n) => `${n} of 6 boxes reached the right lorry. Atlas guessed where box 05 should go, because Atlas could not read its slip. A machine cannot open a box and look.`,
  sayBeacon: 'No box reached a lorry. The boxes are still on the ship, because Beacon was given the lifting and Beacon has no arms.',
  sayAll: 'All 6 boxes reached the right lorry, the ice lollies stayed cold, and Marla opened box 05 and wrote it a new slip.',
  end1: (n) => `Your team has its jobs. ${n} of 6 boxes got through. Now every agent knows what is its own.`,
  end2: (n) => `Your team has its jobs. ${n} of 6 boxes got through. Some jobs are still with Atlas, or with nobody. You can come back and change them.`,
  names: { atlas: 'Atlas', beacon: 'Beacon', lofty: 'Lofty', tally: 'Tally', rumble: 'Rumble', marla: 'Marla', nobody: 'Nobody yet' },
  // the hand-off card's titles follow DIRECTION.md section 3 ("What Tally was told", "What Tally did", "What Tally told Rumble")
  told: (a) => `What ${a} was told`, did: (a) => `What ${a} did`, toldNext: (a, b) => `What ${a} told ${b}`,
};
const NEXT_OF = { beacon: 'Lofty', lofty: 'Tally', tally: 'Rumble', rumble: 'Priya', atlas: 'Rumble', marla: 'Tally' };
const NAME = W.names, AGENTS = ['atlas', 'beacon', 'lofty', 'tally', 'rumble'], NEW4 = ['beacon', 'lofty', 'tally', 'rumble'], TOLD5 = [...NEW4, 'marla'];   // the discovery jobs.inspect needs the cards of all five (game/PART-2-PLAN.md section 3)

// ---- the state -------------------------------------------------------------------------------------------------------------------------------
const START = () => Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => [t, 'atlas']));
const ST = { step: 'open', owners: START(), hooks: {}, held: null, chosen: null, cards: new Set(), handoffs: 0, tries: [], showing: -1, triedHang: false, running: false, demo: null, kept: false };
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, leftPages: null, t0: performance.now() };
const firstAct = () => { if (C.firstAction === null && C.leftPages !== null) C.firstAction = Math.round((performance.now() - C.leftPages) / 100) / 10; };
// the hooks: each owner has its own row of hooks; a hook holds one tag number or null
function hooksFrom(owners) { const h = {}; for (const o of OWNERS) h[o] = Array(ROW[o].hooks).fill(null); for (let t = 1; t <= 9; t++) { const o = owners[t]; const k = o === 'atlas' ? t - 1 : h[o].indexOf(null); h[o][k >= 0 ? k : h[o].indexOf(null)] = t; } return h; }
ST.hooks = hooksFrom(ST.owners);
const hookOf = (t) => { for (const o of OWNERS) { const k = ST.hooks[o].indexOf(t); if (k >= 0) return [o, k]; } return null; };
const offAtlas = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((t) => ST.owners[t] !== 'atlas').length;
const countOn = (o) => ST.hooks[o].filter(Boolean).length;

// ---- the world -------------------------------------------------------------------------------------------------------------------------------
const flagRec = record.get('flag');
// ?cab=ex,ey,ez,ax,ay,az,fov tries another cab view, for checking only
if (QS.get('cab')) { const v = QS.get('cab').split(',').map(Number); CAB_CAM.eye.splice(0, 3, ...v.slice(0, 3)); CAB_CAM.at.splice(0, 3, ...v.slice(3, 6)); CAB_CAM.fov = v[6] || CAB_CAM.fov; }
const Wd = makeWorld({ flag: flagRec.flag });
setScene(Wd.s); start(); ambience(7.5);
const life = alive(Wd.s, { port: Wd.port, things: Wd.cast, holding: () => !!ST.held });
Wd.extra.push((t) => life.tick(t));
const layer = document.createElement('div'); layer.id = 'aj'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.map, label: W.map, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickSetup({ level: 'jobs', press: '.aj-tag, .aj-hook, .aj-plate, .aj-try', next: '.aj-next', title: 'Agent Jobs', small: 'Smart Port' });
let floNow = []; const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
life.label($('say'));
window.port = { world: Wd, get step() { return ST.step; }, record: () => record.get('jobs'), counts: C, state: ST, part: PART, targets: {} };

// ---- the tags on the screen ------------------------------------------------------------------------------------------------------------------
// A tag is a wooden label on a yellow plate with its words and a small picture. It hangs under its owner's face; the owner's hooks are a short
// grid of slots that begins just under the face (scene.js ROW). TW and TH are the size of a slot at 1280 by 720 (BRIEF: 150 by 64; see QUESTIONS.md)
const TW = 116, TH = 84, GX = 4, GY = 5, GAP = 10;
const tagEls = {};
for (let t = 1; t <= 9; t++) { const e = el('div', 'aj-tag', `<span class="aj-pic">${TAGPIC[t]}</span><span class="aj-words">${esc(W.tags[t])}</span>`); e.dataset.tag = t; e.setAttribute('role', 'button'); e.setAttribute('aria-label', W.tags[t]); e.setAttribute('data-instruct-try', ''); layer.append(e); tagEls[t] = e; }
const hookEls = {}; for (const o of OWNERS) hookEls[o] = ST.hooks[o].map((_, k) => { const h = el('button', 'aj-hook'); h.type = 'button'; h.setAttribute('aria-label', `${NAME[o]}`); h.dataset.o = o; h.dataset.k = k; h.setAttribute('data-instruct-try', ''); h.hidden = true; layer.append(h); return h; });
const line = el('div', 'aj-line'); line.innerHTML = '<svg><line x1="0" y1="0" x2="0" y2="0"/></svg>'; layer.append(line);
// The tags of an owner hang packed, in the order of its hooks; while a tag is held the free hooks show after them (one at a time on Atlas and the
// rack, which have nine). The owners' columns stand under their faces, pushed apart just enough that no two overlap and none leaves the picture.
const isHolding = () => !!ST.held || ST.chosen !== null || !!(ST.demo && ST.demo.plates);
const BIG = (o) => o === 'nobody' || o === 'atlas';
function shownFree(o, holding) { if (!holding) return []; const f = ST.hooks[o].map((v, k) => (v === null ? k : -1)).filter((k) => k >= 0); return BIG(o) ? f.slice(0, 1) : f; }
const dispOf = (o, holding) => [...ST.hooks[o].map((v, k) => (v !== null ? k : -1)).filter((k) => k >= 0), ...shownFree(o, holding)];
const colsOf = (o, holding) => (BIG(o) ? Math.min(3, Math.max(1, Math.ceil(dispOf(o, holding).length / 3))) : 1);
function columns(holding) { const vw = view.clientWidth, vh = view.clientHeight, L = {}, list = OWNERS.map((o) => { const [ax, ay] = Wd.anchorOf(o), c = colsOf(o, holding), w = c * TW + (c - 1) * GX; return { o, c, w, x: ax - w / 2, ay }; });
  for (let i = 0; i < list.length; i++) list[i].x = Math.max(list[i].x, i ? list[i - 1].x + list[i - 1].w + GAP : 12);
  for (let i = list.length - 1; i >= 0; i--) list[i].x = Math.min(list[i].x, i < list.length - 1 ? list[i + 1].x - GAP - list[i].w : vw - 12 - list[i].w);
  for (let i = 0; i < list.length; i++) list[i].x = Math.max(list[i].x, i ? list[i - 1].x + list[i - 1].w + GAP : 12);
  for (const it of list) { const rows = Math.max(1, Math.ceil(dispOf(it.o, holding).length / it.c)); L[it.o] = { x: it.x, y: Math.max(56, Math.min(it.ay + 6, vh - rows * (TH + GY) - 6)), cols: it.c, w: it.w }; }
  return L; }
const slotXY = (o, k, holding = isHolding()) => { const L = columns(holding)[o], d = dispOf(o, holding); let pos = d.indexOf(k); if (pos < 0) pos = d.length; return [L.x + (pos % L.cols) * (TW + GX), L.y + Math.floor(pos / L.cols) * (TH + GY)]; };
const rackName = el('div', 'aj-rackname', esc(W.nobody)); layer.append(rackName);
const inRow = () => ['open', 'row', 'card'].includes(ST.step);
// every picture: the tags follow their hooks, the free hooks become plates while a tag is held, the line shows where it will land
let drag = null;
function layout() { requestAnimationFrame(layout); const show = inRow() || ST.step === 'board' || ST.step === 'end'; layer.classList.toggle('row', show);
  for (let t = 1; t <= 9; t++) { const e = tagEls[t]; if (!show) { e.hidden = true; continue; } e.hidden = false; if (drag && drag.t === t && drag.moved) continue;
    let pos = hookOf(t); if (ST.demo && ST.demo.t === t && ST.demo.at) pos = ST.demo.at; if (!pos) continue; const [x, y] = slotXY(pos[0], pos[1]); e.style.transform = `translate(${x}px, ${y}px)${ST.chosen === t ? ' translateY(-8px) rotate(-2deg)' : ''}`; }
  const holding = !!ST.held || ST.chosen !== null || (ST.demo && ST.demo.plates);
  for (const o of OWNERS) hookEls[o].forEach((h, k) => { h.hidden = !(show && holding && shownFree(o, true).includes(k)); if (!h.hidden) { const [x, y] = slotXY(o, k); h.style.transform = `translate(${x + TW / 2 - 28}px, ${y + 4}px)`; } });
  // the dashed line from the held tag to the hook it would land on
  const tgt = drag && drag.moved ? drag.target : null; line.hidden = !tgt; if (tgt) { const [x, y] = slotXY(tgt[0], tgt[1]); const L = line.querySelector('line'); L.setAttribute('x1', drag.x); L.setAttribute('y1', drag.y); L.setAttribute('x2', x + TW / 2); L.setAttribute('y2', y + 18); }
  rackName.hidden = !show; if (show) { const L = columns(holding).nobody; rackName.style.transform = `translate(${L.x}px, ${L.y - 30}px)`; }
  placeCard(); placeBubbles(); placeResultBits(); }
requestAnimationFrame(layout);

// ---- holding, dropping and hanging a tag ---------------------------------------------------------------------------------------------------
const canHang = () => (ST.step === 'row' || ST.step === 'card' || (ST.step === 'open' && document.body.dataset.instruct === 'try')) && !ST.running;
// the free hook a drop at (x, y) lands on: a free hook's slot, or the body of an owner (its first free hook)
function hookAt(x, y) { let best = null, bd = Infinity;
  for (const o of OWNERS) ST.hooks[o].forEach((v, k) => { if (v !== null || !shownFree(o, true).includes(k)) return; const [sx, sy] = slotXY(o, k, true); if (x >= sx - 6 && x <= sx + TW + 6 && y >= sy - 10 && y <= sy + TH + 6) { const d = Math.hypot(x - sx - TW / 2, y - sy - TH / 2); if (d < bd) { bd = d; best = [o, k]; } } });
  if (best) return best;
  const first = (o) => { const k = ST.hooks[o].indexOf(null); return k >= 0 ? [o, k] : [o, -1]; };
  { const L = columns(true); for (const o of OWNERS) { const n = Math.max(1, Math.ceil(dispOf(o, true).length / L[o].cols)); if (x >= L[o].x && x <= L[o].x + L[o].w && y >= L[o].y - 10 && y <= L[o].y + n * (TH + GY)) return first(o); } }
  { let hit = null, hd = Infinity; for (const o of OWNERS) { const r = Wd.rectOf(o); if (x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1) { const d = Math.abs(x - (r.x0 + r.x1) / 2); if (d < hd) { hd = d; hit = o; } } } if (hit) return first(hit); }

  return null; }
function hang(t, o, k) { const from = hookOf(t); if (!from) return false;
  if (k < 0) { // a full owner: Marla's one hook, or every hook taken
    if (o === 'marla') { flo([W.marlaFull]); sound('hm', { gain: 0.5 }); } else flo([W.notHook]);
    swingBack(t); return false; }
  if (from[0] === o && from[1] === k) return false;
  ST.hooks[from[0]][from[1]] = null; ST.hooks[o][k] = t; const was = ST.owners[t]; ST.owners[t] = o;
  if (was !== o) { C.decisions++; firstAct(); if (document.body.dataset.instruct === 'try') ST.triedHang = true; }
  // a wooden knock, a little higher for each further tag on that owner; the owner's own notes (the same whether the tag fits or not)
  beep(330 + 60 * countOn(o), 0.06, 'triangle', 0.09); if (o !== 'nobody' && o !== 'marla') sound(o, { gain: 0.45 }); if (o === 'marla') sound('hm', { gain: 0.45 });
  if (from[0] === 'atlas' && o !== 'atlas') sound('atlas', { gain: 0.35 });
  Wd.armLoad(countOn('atlas')); afterHang(); return true; }
function swingBack(t) { const e = tagEls[t]; e.classList.remove('swing'); void e.offsetWidth; e.classList.add('swing'); sound('bonk', { gain: 0.35 }); }
function afterHang() { ST.chosen = null; if (ST.step === 'open') return; if (offAtlas() >= 3) flo([W.ready]); refreshTray(); }
// the pointer on a tag: a short press without moving chooses it (click-then-click); moving drags it
for (let t = 1; t <= 9; t++) { const e = tagEls[t];
  e.addEventListener('pointerdown', (ev) => { if (!canHang() || ev.button !== 0) return; ev.preventDefault(); e.setPointerCapture(ev.pointerId); drag = { t, x0: ev.clientX, y0: ev.clientY, moved: false, x: 0, y: 0, target: null }; closeCard(); });
  e.addEventListener('pointermove', (ev) => { if (!drag || drag.t !== t) return; const r = view.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
    if (!drag.moved && Math.hypot(ev.clientX - drag.x0, ev.clientY - drag.y0) > 6) { drag.moved = true; ST.held = t; ST.chosen = null; e.classList.add('held'); }
    if (drag.moved) { drag.x = x; drag.y = y; e.style.transform = `translate(${x - TW / 2}px, ${y - 20}px) rotate(-3deg)`; const h = hookAt(x, y); drag.target = h && h[1] >= 0 ? h : null; } });
  e.addEventListener('pointerup', (ev) => { if (!drag || drag.t !== t) return; const d = drag; drag = null; e.classList.remove('held'); ST.held = null;
    if (!d.moved) { ST.chosen = ST.chosen === t ? null : t; beep(520, 0.05); return; }
    const h = hookAt(d.x, d.y); if (h) hang(t, h[0], h[1]); else { flo([W.notHook]); swingBack(t); } });
  e.addEventListener('pointercancel', () => { drag = null; ST.held = null; e.classList.remove('held'); }); }
// a click on a free hook's plate while a tag is chosen hangs it there
for (const o of OWNERS) hookEls[o].forEach((h, k) => h.addEventListener('click', (ev) => { ev.stopPropagation(); if (ST.chosen === null || !canHang()) return; hang(ST.chosen, o, k); }));
// a click on the picture while a tag is chosen: on an owner's body it hangs on its first free hook; anywhere else the tag goes back
view.addEventListener('click', (ev) => { if (ST.chosen === null || !canHang()) return; if (ev.target.closest('.aj-tag, .aj-hook, .band, .press-corner, .aj-card')) return; const r = view.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
  const h = hookAt(x, y); const t = ST.chosen; if (h) { hang(t, h[0], h[1]); ev.stopPropagation(); return; } ST.chosen = null; flo([W.notHook]); swingBack(t); }, true);

// ---- the agents' cards --------------------------------------------------------------------------------------------------------------------------
// A click on an agent, away from its hooks, opens its card beside it. It stays open until the child clicks anywhere else or opens another card
let card = null, cardWho = null;
function openCard(who) { closeCard(); cardWho = who; card = el('div', 'aj-card', `<div class="aj-plan">${planPic(who)}</div><div><b>${esc(NAME[who])}</b><p>${esc(W.card[who])}</p></div>`); layer.append(card); placeCard(); speakable(card); sound(who === 'marla' ? 'hm' : who, { gain: 0.5 });
  if (ST.step === 'row') ST.step = 'card'; firstAct();
  if (TOLD5.includes(who)) { ST.cards.add(who); if (TOLD5.every((a) => ST.cards.has(a))) found(DISCOVERIES, 'jobs.inspect', { at: card }); } }
function closeCard() { if (card) card.remove(); card = null; cardWho = null; if (ST.step === 'card') ST.step = 'row'; }
function placeCard() { if (!card) return; const [hx, hy] = Wd.headOf(cardWho), w = card.offsetWidth, h = card.offsetHeight, vw = view.clientWidth;
  card.style.transform = `translate(${Math.max(70, Math.min(vw - w - 8, hx - w / 2))}px, ${Math.max(8, hy - h - 14)}px)`; }
document.addEventListener('pointerdown', (ev) => { if (card && !ev.target.closest('.aj-card')) { const keep = ev.target === Wd && false; if (!keep) closeCard(); } }, true);
// the agents (and Marla) can be clicked for their cards in the roll-call view; their own lure is a yellow ring at their feet
const cardOk = () => (ST.step === 'row' || ST.step === 'card') && !ST.running && ST.chosen === null && document.body.dataset.instruct !== 'on' && document.body.dataset.instruct !== 'try';
for (const who of [...AGENTS, 'marla']) { const o = who === 'marla' ? Wd.marla : Wd.A[who]; const big = who === 'atlas' ? [1.9, 2.6, 1.1] : who === 'rumble' ? [1.5, 1.5, 1.1] : who === 'marla' ? [0.7, 1.8, 0.6] : [0.9, 2.4, 0.8];
  hitBox(Wd.s, o, 0, 0, 0, big[0], big[1], big[2], cardOk, () => { if (ST.chosen !== null) return; openCard(who); }, { lure: false }); }

// ---- bubbles: what an agent or Marla says in the picture --------------------------------------------------------------------------------------
const bubbles = [];
function bubble(who, text, sec = 0) { const b = el('div', 'aj-bub', esc(text)); layer.append(b); const it = { b, who }; bubbles.push(it); placeBubbles(); if (sec) setTimeout(() => dropBubble(it), sec * 1000); return it; }
function dropBubble(it) { const i = bubbles.indexOf(it); if (i >= 0) bubbles.splice(i, 1); it.b.remove(); }
const clearBubbles = () => { while (bubbles.length) dropBubble(bubbles[0]); };
function placeBubbles() { const vw = view.clientWidth; bubbles.forEach((it, i) => { const [hx, hy] = Wd.headOf(it.who), w = it.b.offsetWidth, h = it.b.offsetHeight; const left = Math.max(70, Math.min(vw - w - 8, hx - w / 2));
  it.b.style.transform = `translate(${left}px, ${Math.max(8, hy - h - 16)}px)`; it.b.style.setProperty('--tail', `${Math.max(14, Math.min(w - 14, hx - left))}px`); }); }

// ---- the band: the buttons of the roll-call view ---------------------------------------------------------------------------------------------
function refreshTray() { if (!(ST.step === 'row' || ST.step === 'card')) return;
  const run = btn(W.run, 'aj-run', () => runTrial()); if (offAtlas() >= 3) run.classList.add('aj-next');
  const back = btn(W.back, 'small aj-small', () => { ST.owners = START(); ST.hooks = hooksFrom(ST.owners); ST.chosen = null; Wd.armLoad(9); sound('atlas', { gain: 0.4 }); refreshTray(); flo([W.told3]); });
  setTray([run, back]); }

// ---- the trial hour -------------------------------------------------------------------------------------------------------------------------------
const spy = spyglass({ size: 220, right: 16, top: 16 }); spy.el.classList.add('aj-spy');
Wd.extra.push(() => spy.render());
follow(() => (ST.step === 'trial' ? 'full' : ['row', 'card'].includes(ST.step) ? 'low' : null));   // the music is low while the jobs are given out and full while the port runs
async function runTrial(o = {}) { if (ST.running) return; ST.running = true; heldBreath(); closeCard(); ST.chosen = null; clearResult(); clearBubbles(); firstAct();
  const owners = { ...ST.owners }, res = jobs(owners), fast = ST.tries.length > 0, me0 = ++runN, me = () => me0 !== runN;
  ST.step = 'trial'; setTray([]); flo([W.ready]); const T0 = performance.now();
  bubble('marla', W.posts, fast ? 1.2 : 2);
  // the spyglass holds on the one most telling thing for the last part of the hour
  const tell = res.stoppedAt ? { ship: [-4, 2.5, 21.5], crane: [-4, 2.5, 21.5], pads: [-3, 1.2, 9], gate: [-5, 1.2, -16] }[res.stoppedAt] : res.box05 === 'right' ? [-3, 1.2, 9.4] : res.box05 === 'wrongRow' ? [5, 1.2, -1] : res.warm ? [-3, 1.2, 9] : [7, 1.5, -26];
  const spyFrom = (p) => ({ eye: [p[0] + 1.5, p[1] + 8, p[2] + 6.5], at: p, fov: 36 });
  window.port.tlog = []; const ok = await Wd.trial(res, owners, { fast, me, ev: (name, d) => { window.port.tlog.push(`${name}${d && d.leg ? ':' + d.i + d.leg : ''} ${Math.round(performance.now() - T0)}`);
    if (name === 'flag' && d.who !== 'marla') bubble(d.who, W.cannot[d.who], fast ? 1.6 : 2.6);
    if (name === 'flag' && d.who === 'marla') bubble('marla', W.cannot.marla, fast ? 1.6 : 2.6);
    if (name === 'posts') setTimeout(() => { if (!me()) spy.show(Wd.s.scene, spyFrom(tell)); }, (fast ? 1.6 : 3.2) * 1000 / SPEED);
    if (name === 'marla05') spy.show(Wd.s.scene, { eye: [-3 + 3.5, 4.2, 9 + 4.5], at: [-3, 1.1, 9], fov: 34 });
    if (name === 'atlas05') spy.show(Wd.s.scene, spyFrom([5, 1.2, -1])); } });
  C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - T0) / 100) / 10);
  ST.running = false; if (!ok || me()) return;
  spy.hide();
  ST.tries.push({ owners, res }); ST.showing = ST.tries.length - 1;
  // the first result is written to the record once, at the end of the first trial hour ever run in this level
  record.first('jobs', { reached: res.reached, warm: res.warm, box05: res.box05 });
  if (res.box05 === 'right') found(DISCOVERIES, 'jobs.boundary', { at: Wd.toView([Wd.marla.position.x, 1.6, Wd.marla.position.z]) });
  showResult(); }
let runN = 0;

// ---- the result: evidence first, then the count, then the mark -------------------------------------------------------------------------------
let resBits = null;
const PLACE3D = { ship: [-4, 3.6, 21.5], crane: [-4, 3.6, 21.5], pads: [-3, 2.8, 9], gate: [-5, 2.6, -16], longStay: [6, 2.8, -1.5], pad: [-3, 2.8, 9] };
const POST_OF = { ship: 'beacon', crane: 'lofty', pads: 'tally', gate: 'rumble', longStay: 'atlas', pad: 'tally' };
function clearResult() { point(null); if (resBits) { for (const e of resBits.els) e.remove(); } resBits = null; closeHandoff(); }
function sentence(res, owners) { if (res.reached === 6 && !res.warm && res.box05 === 'right') return [W.sayAll];
  if (res.stoppedAt === 'crane' && owners[3] === 'beacon') return [W.sayBeacon];
  if (res.box05 === 'wrongRow') return [W.sayGuess(res.reached)];
  const out = [`${W.reached(res.reached)}.`]; if (res.warm) out.push(`${W.warm}.`); return [out.join(' ')]; }
const markOf = (n) => (n >= 6 ? 'g' : n >= 4 ? 'f' : 'p');
function showResult(i = ST.tries.length - 1) { clearResult(); ST.showing = i; const { owners, res } = ST.tries[i]; ST.step = ST.tries.length > 1 && i === ST.tries.length - 1 ? 'compare' : 'result';
  Wd.placeBoxes(res); const els = [];
  // the places where work stopped wear the teal dashed ring: where the boxes stopped, the warm cold box, box 05 when it is not right
  const rings = []; if (res.stoppedAt) rings.push(res.stoppedAt === 'crane' ? 'ship' : res.stoppedAt); if (res.box05 === 'wrongRow') rings.push('longStay'); if (res.box05 === 'waiting') rings.push('pad');
  if (res.warm && !rings.includes('pad') && !rings.includes('pads')) rings.push('warm');
  const ringAt = (k) => (k === 'warm' ? Wd.boxPos(2) : PLACE3D[k]);
  point(rings.map((k) => () => { const [x, y] = Wd.toView(ringAt(k)); const r = view.getBoundingClientRect(); return { x: r.left + x, y: r.top + y, r: 62 }; }));
  // every agent and every pile of boxes is on a yellow plate; a click opens that agent's hand-off card for this hour
  const plates = [];
  for (const a of AGENTS) plates.push({ who: a, at: () => { const o = Wd.A[a]; return [o.position.x, (o.userData.who === 'rumble' ? 1.6 : 2.6) + 0.3, o.position.z]; }, icon: 'agent' });
  rings.forEach((k, j) => { const pw =  k === 'warm' ? (owners[6] !== 'nobody' && owners[6] !== 'atlas' && owners[6] !== 'marla' ? owners[6] : 'tally') : k === 'pad' ? (['beacon', 'lofty', 'tally', 'rumble'].includes(owners[9]) ? owners[9] : 'tally') : POST_OF[k]; plates.push({ who: pw, at: () => { const p = ringAt(k); return [p[0], p[1] + 1.6, p[2]]; }, icon: 'pile', ring: j === 0 }); });
  for (const p of plates) { const b = el('button', 'aj-plate', p.icon === 'pile' ? '<svg viewBox="0 0 40 40"><rect x="6" y="16" width="28" height="16" rx="2"/><rect x="10" y="6" width="20" height="10" rx="2"/></svg>' : '<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="16" rx="4"/><circle cx="16" cy="14" r="2.6"/><circle cx="24" cy="14" r="2.6"/><rect x="12" y="24" width="16" height="12" rx="3"/></svg>');
    b.type = 'button'; b.setAttribute('aria-label', NAME[p.who]); b.dataset.who = p.who; if (p.icon !== 'pile') b.append(el('span', 'aj-platename', esc(NAME[p.who]))); b.onclick = () => { openHandoff(p.who, owners, res); }; p.el = b; layer.append(b); els.push(b); }
  // the count stands at the gate as plain white words, then the mark for "The boxes got through"
  const words = el('div', 'aj-count', `<p>${esc(W.reached(res.reached))}</p>${res.warm ? `<p>${esc(W.warm)}</p>` : res.box05 === 'wrongRow' ? `<p>${esc(W.wrongRow)}</p>` : ''}`); layer.append(words); els.push(words); life.label(words);
  const m = markOf(res.reached), mark = el('div', `aj-mark ${m}`, `<i class="mk ${m}">${{ g: '✓', f: '–', p: '✕' }[m]}</i><span>${esc(W.got)}</span>`); mark.hidden = true; layer.append(mark); els.push(mark);
  setTimeout(() => { if (resBits && resBits.mark === mark) { mark.hidden = false; (m === 'g' ? () => { chime(); bright(); } : () => sound('bonk', { gain: 0.4 }))(); } }, 1200 / SPEED);
  // the child's row of owners stays in view in small; a second try shows the first try's row above it
  const mini = el('div', 'aj-mini'); const rowHtml = (tr, small) => `<div class="aj-minirow${small ? ' first' : ''}">${rowPic(tr.owners, NAME)}<p>${esc(W.reached(tr.res.reached))}</p></div>`;
  mini.innerHTML = (i > 0 ? rowHtml(ST.tries[i - 1], true) : '') + rowHtml(ST.tries[i], false); layer.append(mini); els.push(mini);
  const good = res.reached === 6 && !res.warm && res.box05 === 'right';
  resBits = { els, plates, words, mark, good, ringed: plates.find((p) => p.ring) };
  // Florence's sentence is made from the same result as the count
  const say = sentence(res, owners); if (ST.step === 'compare') say.push(W.changed); flo(say);
  if (ST.step === 'compare' && JSON.stringify(ST.tries[i - 1].owners) !== JSON.stringify(owners)) found(DISCOVERIES, 'jobs.compare', { at: mini });
  resultTray(); }
function placeResultBits() { if (!resBits) return; const vw = view.clientWidth, vh = view.clientHeight, P = resBits.plates.map((p) => { const [x, y] = Wd.toView(p.at()); return [x, y]; });
  // plates that would cover each other are pushed apart, so that every one can be clicked (with room for its name underneath)
  for (let it = 0; it < 12; it++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { let dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], d = Math.hypot(dx, dy); if (d >= 84) continue; if (d < 0.5) { dx = 1; dy = 0; d = 1; } const k = (84 - d) / 2 / d; P[i][0] -= dx * k; P[i][1] -= dy * k; P[j][0] += dx * k; P[j][1] += dy * k; }
  resBits.plates.forEach((p, i) => { p.el.style.transform = `translate(${Math.max(70, Math.min(vw - 66, P[i][0] - 28))}px, ${Math.max(70, Math.min(vh - 140, P[i][1] - 28))}px)`; });
  // (final-check repair, 17 Dec 2026) while the discovery slip is up at the top left, the count and the mark stand just under it, so the slip never covers them
  const sl = document.querySelector('.disc-slip'), v0 = view.getBoundingClientRect(), slipFoot = sl ? sl.getBoundingClientRect().bottom - v0.top + 8 : 0;
  resBits.words.style.transform = `translate(80px, ${Math.max(14, Math.round(slipFoot))}px)`;
  const r = resBits.words.getBoundingClientRect(), v = view.getBoundingClientRect(); resBits.mark.style.transform = `translate(${r.left - v.left}px, ${r.bottom - v.top + 4}px)`; }
function resultTray() { const { res } = ST.tries[ST.showing]; const good = res.reached === 6 && !res.warm && res.box05 === 'right';
  const change = btn(W.change, 'aj-change', () => changeJobs()); const keep = btn(W.keep, 'aj-keep', () => keepTeam());
  const tries = ST.tries.length > 1 ? ST.tries.map((tr, j) => { const b = el('button', `btn aj-try${j === ST.showing ? ' on' : ''}`, `${rowPic(tr.owners, NAME, true)}<span>${esc(W.reached(tr.res.reached))}</span>`); b.type = 'button';
    b.onclick = () => { showResult(ST.showing === j && j !== ST.tries.length - 1 ? ST.tries.length - 1 : j); }; return b; }) : [];
  const box = el('div', 'aj-tries'); box.append(...tries);
  setTray([change, box, keep].filter(Boolean));
  // the one next press: the first ringed place, then "Change the jobs" once a hand-off card has been opened; "Keep this team" when all went well
  for (const e of document.querySelectorAll('.aj-next')) e.classList.remove('aj-next');
  if (good) keep.classList.add('aj-next'); else if (ST.handoffs === 0 && resBits && resBits.ringed) resBits.ringed.el.classList.add('aj-next'); else change.classList.add('aj-next'); }

// ---- the hand-off card of an agent for this hour ------------------------------------------------------------------------------------------
let ho = null;
function openHandoff(who, owners, res) { closeHandoff(); ST.handoffs++; firstAct(); const mine = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((t) => owners[t] === who);
  const flagUp = res.flagsUp.includes(who), passed = res.boxes.filter((b) => b.at === 'lorry' || b.at === 'longStay').map((b) => b.box);
  const toldHtml = mine.length ? mine.map((t) => `<div class="aj-tagmini"><span class="aj-pic">${TAGPIC[t]}</span><span>${esc(W.tags[t])}</span></div>`).join('') : '<div class="aj-empty"><svg viewBox="0 0 60 40"><path d="M30 4v10" /><path d="M24 14h12v4a6 6 0 0 1-12 0z"/></svg></div>';
  const didHtml = `<div class="aj-did">${mine.map((t) => `<div class="aj-didrow"><span class="aj-pic">${TAGPIC[t]}</span><span class="aj-arrow">→</span>${t === 9 && who === 'atlas' && res.box05 === 'wrongRow' ? `<span class="aj-pic">${TAGPIC.guess}</span>` : res.done[t] ? `<span class="aj-pic">${TAGPIC.done}</span>` : `<span class="aj-pic">${TAGPIC.flag}</span>`}</div>`).join('') || '<div class="aj-empty"></div>'}</div>`;
  const nextHtml = `<div class="aj-can">${TAGPIC.canister}<span>${(['beacon', 'lofty', 'tally', 'rumble'].includes(who) && !flagUp ? passed : who === 'marla' && res.box05 === 'right' ? ['05'] : who === 'atlas' && res.box05 === 'wrongRow' ? ['05'] : []).join(' ')}</span></div>`;
  const nm = NAME[who];
  ho = el('div', 'aj-handoff', `<section><h3>${esc(W.told(nm))}</h3><div class="pane">${toldHtml}</div></section><div class="arrow">→</div><section><h3>${esc(W.did(nm))}</h3><div class="pane">${didHtml}</div></section><div class="arrow">→</div><section><h3>${esc(W.toldNext(nm, NEXT_OF[who]))}</h3><div class="pane">${nextHtml}</div></section>`);
  layer.append(ho); sound('tubeIn', { gain: 0.6 }); if (ST.step === 'result' || ST.step === 'compare') resultTray(); }
function closeHandoff() { if (ho) ho.remove(); ho = null; }
document.addEventListener('pointerdown', (ev) => { if (ho && !ev.target.closest('.aj-handoff, .aj-plate')) closeHandoff(); }, true);

// ---- change the jobs, keep this team ------------------------------------------------------------------------------------------------------
async function fade(fn) { const f = $('ajfade'); f.classList.add('on'); await wait(0.5); fn(); await wait(0.05); f.classList.remove('on'); }
async function changeJobs() { clearResult(); spy.hide(); await fade(() => { Wd.home(); Wd.boxesHome(); Wd.s.eye = [...ROW_CAM.eye]; Wd.s.at = [...ROW_CAM.at]; Wd.s.fov = ROW_CAM.fov; Wd.port.setClock(7, 30); Wd.armLoad(countOn('atlas')); });
  ST.step = 'row'; flo([offAtlas() >= 3 ? W.ready : W.told3]); refreshTray(); }
async function keepTeam() { C.moveOn++; const { owners, res } = ST.tries[ST.tries.length - 1]; clearResult(); spy.hide();
  ST.owners = { ...owners }; ST.hooks = hooksFrom(ST.owners);
  record.put('jobs', { owners: { ...owners }, first: record.get('jobs').first, last: { reached: res.reached, warm: res.warm, box05: res.box05 }, tries: ST.tries.length });
  await boardStep(res); }
async function boardStep(res) { ST.step = 'board'; setTray([]);
  await fade(() => { Wd.home(); Wd.boxesHome(); Wd.s.eye = [...ROW_CAM.eye]; Wd.s.at = [...ROW_CAM.at]; Wd.s.fov = ROW_CAM.fov; Wd.armLoad(countOn('atlas')); Wd.port.setClock(8, 30); });
  // Marla hangs one new tag on Atlas, which is not one of the nine; the Port Board behind the row clatters into life
  bubble('marla', W.board, 3); boardTag.hidden = false; await wait(1.0); Wd.boardOn(); const a = Wd.A.atlas, r0 = a.rotation.y; await tw(1.0, (k) => { a.rotation.y = r0 + Math.PI * 0.9 * k; });
  const stillAtlas = Object.values(ST.owners).some((o) => o === 'atlas' || o === 'nobody');
  flo([stillAtlas ? W.end2(res.reached) : W.end1(res.reached)]); jingle(); endStep(); }
const boardTag = el('div', 'aj-tag aj-boardtag', `<span class="aj-pic">${TAGPIC.board}</span><span class="aj-words">${esc(W.board)}</span>`); boardTag.hidden = true; layer.append(boardTag);
Wd.extra.push(() => { if (boardTag.hidden) return; const [hx, hy] = Wd.headOf('atlas'); boardTag.style.transform = `translate(${hx - TW / 2}px, ${hy - TH - 8}px)`; });
function endStep() { ST.step = 'end';
  try { if (FRAMED && NEXT) window.parent.postMessage({ smartPort: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = btn(NEXT || W.again, 'aj-next', () => { C.moveOn++; if (NEXT) { try { window.parent.postMessage({ smartPort: 'next', part: PART }, '*'); } catch (e) { /* nothing */ } } else location.href = location.pathname; });
  setTray([last]); }

// ---- the instruction pages ------------------------------------------------------------------------------------------------------------------
const tagsRect = (o) => () => { const ks = ST.hooks[o].map((v, k) => k).filter((k) => ST.hooks[o][k] !== null); if (!ks.length) return null; const r = view.getBoundingClientRect(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const k of ks) { const [x, y] = slotXY(o, k); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + TW); y1 = Math.max(y1, y + TH); } return { x: r.left + (x0 + x1) / 2, y: r.top + (y0 + y1) / 2, w: x1 - x0 + 24, h: y1 - y0 + 24 }; };
const agentRing = (a) => () => { const rr = Wd.rectOf(a), r = view.getBoundingClientRect(); const [hx, hy] = Wd.headOf(a); return { x: r.left + hx, y: r.top + hy + 70, r: 78 }; };
const pageList = [
  { say: [W.told1], show: () => point(tagsRect('atlas')), hide: () => point(null) },
  { say: [W.told2], show: () => point(NEW4.map(agentRing)), hide: () => point(null) },
  { say: [W.told3], tryIt: { ready: () => ST.triedHang, showMe: () => showMe() } },
];
// "Show me": the drawn pointer carries the first tag from Atlas to the "Nobody yet" rack and back to Atlas, and gives nothing away
function showMe() { const r = view.getBoundingClientRect(), t = 1, home = hookOf(t), at = (o, k) => () => { const [x, y] = slotXY(o, k); return { x: r.left + x + TW / 2, y: r.top + y + 20 }; };
  const free = ST.hooks.nobody.indexOf(null);
  return ghost([{ at: at(home[0], home[1]), ms: 700, press: true, then: () => { ST.demo = { t, at: null, plates: true }; } },
    { at: at('nobody', free), ms: 1100, press: true, then: () => { ST.demo = { t, at: ['nobody', free], plates: false }; beep(400, 0.06); }, after: 700 },
    { at: at('nobody', free), ms: 200, press: true, then: () => { ST.demo = { t, at: ['nobody', free], plates: true }; } },
    { at: at(home[0], home[1]), ms: 1100, press: true, then: () => { ST.demo = null; beep(400, 0.06); }, after: 400 }]); }
async function runPages(from = 0) { ST.step = 'open'; const r = await pages(pageList.slice(from), { say: (ps) => flo(ps), tray: setTray, button: (l, c, f) => { const b = btn(l, c, f); b.addEventListener('click', () => { C.pages++; }); return b; }, seen: 'smartport.jobs.told', words: INSTRUCT_WORDS, last: INSTRUCT_WORDS.next });
  ST.demo = null; if (r === 'cancelled') return; C.leftPages = performance.now(); ST.step = 'row'; flo([offAtlas() >= 3 ? W.ready : W.told3]); refreshTray(); }

// ---- addresses for single pictures (?at=) and the start -----------------------------------------------------------------------------------
const FIT = { ...JOBS.fits };
const setTeam = (owners) => { ST.owners = { ...owners }; ST.hooks = hooksFrom(ST.owners); Wd.armLoad(countOn('atlas')); };
async function go() { await wait(0.3);
  if (!AT) return runPages(0);
  if (AT === 'told1' || AT === 'told2' || AT === 'told3') return runPages({ told1: 0, told2: 1, told3: 2 }[AT]);
  C.leftPages = performance.now();
  if (AT === 'row') { setTeam({ ...FIT, 9: 'atlas', 6: 'nobody' }); ST.step = 'row'; flo([W.ready]); refreshTray(); return; }
  if (AT === 'card') { ST.step = 'row'; flo([W.told3]); refreshTray(); await wait(0.6); openCard('beacon'); return; }
  if (AT === 'trial') { setTeam({ ...FIT, 9: 'atlas' }); ST.step = 'row'; refreshTray(); runTrial(); return; }
  if (AT === 'result') { setTeam({ ...FIT, 9: 'atlas' }); await quick(); return; }
  if (AT === 'compare') { setTeam(START()); ST.tries.push({ owners: START(), res: jobs(START()) }); setTeam(FIT); await quick(); return; }
  if (AT === 'board' || AT === 'end') { setTeam(FIT); await quick(); if (AT === 'end' || AT === 'board') keepTeam(); return; }
  runPages(0); }
// a result at once, without playing the hour (for single pictures)
async function quick() { const owners = { ...ST.owners }, res = jobs(owners); Wd.s.eye = [...CAB_CAM.eye]; Wd.s.at = [...CAB_CAM.at]; Wd.s.fov = CAB_CAM.fov;
  for (const [n, p] of Object.entries(Wd.POSTS)) { const o = n === 'marla' ? Wd.marla : n === 'finn' ? Wd.finn : Wd.A[n]; o.position.set(...p); } Wd.faceTo(Wd.A.beacon, -4, 21); Wd.port.setClock(8, 30);
  for (const a of res.flagsUp) { const o = a === 'marla' ? null : Wd.A[a]; if (o) { o.ask(true); o.face('wonder'); } }
  ST.tries.push({ owners, res }); showResult(); }
window.port.end = () => { if (ST.tries.length) keepTeam(); };
window.port.tagXY = (t) => { const p = hookOf(t); if (!p) return null; const [x, y] = slotXY(p[0], p[1]); const r = view.getBoundingClientRect(); return [r.left + x + TW / 2, r.top + y + TH / 2]; };
window.port.hookXY = (o, k) => { if (k === undefined) k = ST.hooks[o].indexOf(null); if (k < 0) return null; const [x, y] = slotXY(o, k, true); const r = view.getBoundingClientRect(); return [r.left + x + TW / 2, r.top + y + TH / 2]; };
window.port.agentXY = (a) => { const o = Wd.ownerObj(a), [x, y] = Wd.toView([o.position.x, ROW[a].anchor + 0.25, o.position.z]); const r = view.getBoundingClientRect(); return [r.left + x, r.top + y]; };
window.port.result = () => (ST.tries.length ? { ...ST.tries[ST.showing].res, say: floNow.join(' '), words: resBits ? resBits.words.textContent : '' } : null);
window.port.layoutCheck = () => { const out = []; const rects = []; for (const o of OWNERS) for (const k of dispOf(o, true)) { const [x, y] = slotXY(o, k, true); rects.push({ o, k, x, y, w: TW, h: TH }); }
  for (const a of rects) { if (a.x < 0 || a.y < 0 || a.x + a.w > view.clientWidth || a.y + a.h > view.clientHeight) out.push(`${a.o}${a.k} off the picture`); for (const b of rects) if (a !== b && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) out.push(`${a.o}${a.k} overlaps ${b.o}${b.k}`); }
  return [...new Set(out)]; };
const fd = el('div', '', ''); fd.id = 'ajfade'; view.append(fd);
go();
