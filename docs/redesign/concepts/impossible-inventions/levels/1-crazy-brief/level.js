// Crazy Brief, level 1 of Impossible Inventions (levels/1-crazy-brief/BRIEF.md), built on the shared yard (../../yard/) and the level kit.
// The child looks at the people in Tower Court, turns two reels and clips rule tickets on the Brief Board, and pulls Popper's lever to see how each
// rule changes what Popper makes. Every sentence comes from the brief or ../../WORDS-WRITTEN.md; sentences still missing are in ../../game/NEW-WORDS.md.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view } from '../../../level-kit/stage.js';
import { heldBreath, bright } from '../../yard/tune.js';   // BUILD-PLAN section 2.19: the music dips before a test and brightens after the best result
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import * as record from '../../yard/record.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience } from '../../yard/yard-sound.js';
import { sample as popperSample } from '../../yard/popper.js';
import { facts } from '../../yard/judge.js';
import { briefCard, RULE_WORDS } from '../../yard/brief-card.js';
import { makeWorld, toView } from './scene.js';

const PART = '1-crazy-brief', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 8, town: 'Impossible Inventions', level: 'Crazy Brief', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md item 3 (the "try it" page) and item 41 (the map button) ------------------------------
const W = {
  open1nan: 'He used to run up these.', open1: ['This is Nan Dot, and this is Pickle. Something is the matter.'],
  open2: ['Click anything with a ring to look, and then tell Popper who needs help.'],
  open3: ['This is the Brief Board. Click an arrow to turn a reel.'],
  needWho: 'The brief needs to say who it is for.', needNeed: 'The brief needs to say what Pickle needs.', needPull: 'Now pull Popper’s lever and see what your brief makes.',
  lookPickle: 'Pickle cannot climb the first step.', nanLook: 'He is too heavy for me now. And I live at the very top.',
  vetWords: 'A long back. No bumps and no jumping.', lookVet: 'The vet says Pickle’s long back must not be bumped.',
  soupNan: 'Any bang, and under he goes.', lookSoup: 'A loud noise frightens Pickle.',
  baoSays: 'Morning!', lookBao: 'Mr Bao uses the stairs. So does Nan Dot.',
  junoLook: 'Make it as fast as a rocket! Everything is better fast.', lookJuno: 'That is what Juno would like.',
  fizzLook: 'Whatever it is, darling, make it sparkle!', lookFizz: 'That is what Ms Fizz would like.',
  nobody: 'The brief does not say who it is for and what they need. Popper made an idea for nobody.',
  everybody: 'An idea for everybody fits nobody in particular. Who in this yard has the problem?',
  nan3: 'Nobody asked for that. Look at what Pickle is trying to do.',
  nan4: 'Me? I can climb my own stairs, thank you. It is Pickle who cannot.', juno4: 'I can run up. It is Pickle who is stuck.',
  pocket: 'Pickle is much longer than a pocket. Nothing that fits in a pocket can carry him. This rule cannot be met.',
  clash1: 'Popper’s ticket says it is fast and gentle. A rocket start is a hard bump, pillow or no pillow.',
  clash2: 'I have looked at every part Popper has, and not one is both as fast as a rocket and gentle. One of these two rules has to go.',
  made: (name) => `Popper read your brief and made ${name}.`,
  changed: (was, now) => `Look at the tags. Before it was ${was}, and now it is ${now}.`,
  broke: 'Your brief says quiet, and this idea has a bell. Popper does not always keep the rules. We will have to judge its ideas ourselves.',
  rocketNan: 'Not in a month of Sundays.',
  rules1: ['Popper made an idea for Pickle. But Popper knows only two things about him.'],
  rules2: ['Add rules to the brief: click a ticket to clip it on, and pull the lever again to see what changes.'],
  full: 'The brief holds three rules. Take one off to make room.',
  ready: 'This brief can be met. You can take it to the tent, or keep changing it.',
  readyWishes: 'This brief can be met. Its rules are other people’s wishes. Nobody has yet asked what Pickle needs.',
  take: 'Take the brief to Popper’s tent',
  endNan: 'That is my Pickle, all right.', endNanWishes: 'Well. As long as he gets upstairs.',
  end: 'This card is your brief. It goes with you all day, and you can change it whenever you learn something new.',
  map: 'Go to the yard map', yardMap: 'Yard map',
  board: { for: 'For:', needs: 'Needs to:', but: 'But:' }, before: 'Before', now: 'Now',
  tags: { loud: 'Loud', quiet: 'Quiet', bumpy: 'Bumpy', gentle: 'Gentle', on: 'On the stairs', off: 'Off the stairs' },
  extra: 'Now with sparkle!',
};
const WHO = ['?', 'Pickle the dog', 'Nan Dot', 'Juno', 'everybody'], WHO_ID = ['?', 'pickle', 'nanDot', 'juno', 'everybody'];
const NEED = ['?', 'get up to the loft', 'run faster', 'have more fun'], NEED_ID = ['?', 'loft', 'faster', 'fun'];
const TICKETS = ['quiet', 'gentle', 'stairs', 'sparkly', 'fast', 'pocket'];
const REAL = ['quiet', 'gentle', 'stairs'], SHOWS = { quiet: 'soup', gentle: 'vetCard', stairs: 'bao' };
const LOOKS = ['pickle', 'nanDot', 'vetCard', 'soup', 'bao', 'juno', 'fizz'];

// ---- the state of the level --------------------------------------------------------------------------------------------------------------
const ST = { step: 'open', who: 0, need: 0, rules: [], seen: new Set(), looked: {}, pulls: 0, nobodyN: 0, lastKey: null, plated: false, pulling: false, childTurned: false,
  samples: [], first: null, last: null, shelf: { before: null, now: null }, done: false, holding: false, clash: false };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, longestWait: 0, firstAction: null, t0: performance.now() };
const key = () => `${ST.who}|${ST.need}|${[...ST.rules].sort().join(',')}`;
const brief = () => ({ who: WHO_ID[ST.who], need: NEED_ID[ST.need], rules: [...ST.rules] });
const truePair = () => ST.who === 1 && ST.need === 1;
const has = (r) => ST.rules.includes(r);
const canMeet = () => truePair() && ST.rules.length > 0 && !has('pocket') && !(has('fast') && has('gentle'));
const readyNow = () => (ST.step === 'rules') && canMeet() && ST.lastKey === key() && !ST.pulling && !ST.holding;
window.fair = { get step() { return ST.step; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART };

// ---- the world -------------------------------------------------------------------------------------------------------------------------------
const mark = record.get('mark');
const Wd = makeWorld({ paint: mark.paint, stamp: mark.stamp });
setScene(Wd.s); start();
const life = alive(Wd.yard, { busy: () => ST.pulling });
window.fair.boxes = () => Wd.measure();
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

// the round map button in the corner; inside the joined game the game page holds it
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });

// Florence's discovery glass in her band; the slip rises at the top left beside the map button (the brief)
glass(DISCOVERIES, { slip: 'top' });

// ---- Florence's words, speech bubbles and remarks -----------------------------------------------------------------------------------------
let floNow = [];
const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
let bub = null, bubAnchor = null, bubAt = 0, bubKeep = false;
function bubble(anchor, text, o = {}) { closeBubble(); bub = el('div', `ii-bub${o.wide ? ' wide' : ''}`); bub.textContent = text; layer.append(bub); bubAnchor = anchor; bubAt = performance.now(); bubKeep = !!o.keep; placeBubble(); return bub; }
function closeBubble() { if (bub) bub.remove(); bub = null; bubAnchor = null; }
function placeBubble() { if (!bub || !bubAnchor) return; const v = bubAnchor(); if (!v) return; const [x, y] = toView(v), w = bub.offsetWidth, h = bub.offsetHeight, vw = view.clientWidth;
  // PROUD-PLAN item 6: a speech bubble opens to the right of the rule tickets on their hooks, so that it never covers one
  let minL = 8; const vr = view.getBoundingClientRect(); for (const r of TICKETS) { const e = tickets[r] && tickets[r].el; if (!e || e.hidden || ST.rules.includes(r)) continue; const q = e.getBoundingClientRect(); if (q.width && q.top - vr.top < y) minL = Math.max(minL, q.right - vr.left + 8); }
  const left = Math.max(minL, Math.min(vw - w - 8, x - w / 2)); const top = Math.max(6, y - h - 14); bub.style.left = `${left}px`; bub.style.top = `${top}px`; bub.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); }
let vet = null;
const closeVet = () => { if (vet) vet.remove(); vet = null; };
// a remark, a look's sentence and a vet's card stay until the child's next press on anything
document.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (C.firstAction === null) { C.firstAction = (performance.now() - C.t0) / 1000; ambience('morning'); }
  if (performance.now() - bubAt > 150 && !bubKeep) closeBubble(); closeVet(); }, true);
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-instruct]')) C.pagePresses++; }, true);

// the standing sentence when nothing else is being said
function standing() {
  if (ST.step === 'look') return ST.who === 0 ? W.needWho : ST.need === 0 ? W.needNeed : W.needPull;
  if (ST.step === 'rules') { if (readyNow()) return ST.rules.some((r) => REAL.includes(r)) ? W.ready : W.readyWishes; return W.rules2[0]; }
  return floNow[0] || '';
}
const restFlo = () => { if (!ST.holding && !document.body.dataset.instruct) flo(standing()); };

// ---- the Brief Board: two reels and three clips, laid over the board's chalk face; six tickets on hooks down its side -------------------------
const ARROW = (up) => `<svg viewBox="0 0 22 16" aria-hidden="true"><path d="${up ? 'M11 2 L20 14 L2 14 Z' : 'M11 14 L20 2 L2 2 Z'}" fill="#26355e"/></svg>`;
const board = el('div', 'ii-board'); layer.append(board);
const reelEls = {};
for (const [k, label] of [['who', W.board.for], ['need', W.board.needs]]) {
  const head = el('div', 'lab', ''); head.textContent = label; const reel = el('div', 'ii-reel'); reel.dataset.reel = k;
  const up = el('button', 'ii-arrow up', ARROW(true)), win = el('div', 'ii-win q', '<span>?</span>'), down = el('button', 'ii-arrow down', ARROW(false));
  up.setAttribute('aria-label', `${label} up`); down.setAttribute('aria-label', `${label} down`); up.dataset.instructTry = ''; down.dataset.instructTry = '';
  up.onclick = () => turn(k, -1); down.onclick = () => turn(k, +1); reel.append(up, win, down); board.append(head, reel); reelEls[k] = { reel, up, win, down };
}
const butLab = el('div', 'lab'); butLab.textContent = W.board.but; const clipsEl = el('div', 'ii-clips'); const clipEls = [0, 1, 2].map(() => { const c = el('div', 'ii-clip empty'); clipsEl.append(c); return c; });
board.append(butLab, clipsEl);
const sweep = el('div', 'ii-sweep'); layer.append(sweep);
// the tickets' little drawings come from the yard's brief card (brief-card.js draws one ticket for each rule)
const drawings = (() => { const tmp = document.createElement('div'); tmp.style.display = 'none'; document.body.append(tmp); const c = briefCard(tmp, { who: 'pickle', need: 'loft', rules: TICKETS }); const out = {};
  for (const t of c.el.querySelectorAll('.ticket')) out[t.dataset.rule] = t.querySelector('svg').outerHTML; tmp.remove(); return out; })();
const tickets = {}, hooks = {};
TICKETS.forEach((r) => { const b = el('button', 'ii-tk', `<span class="paper">${drawings[r] || ''}<span>${RULE_WORDS[r]}</span></span>`); b.dataset.rule = r; b.tabIndex = -1; b.onclick = () => clickTicket(r); layer.append(b);
  const h = el('i', 'ii-hook'); layer.append(h); hooks[r] = h; tickets[r] = { el: b, x: null, y: null }; });

function turn(k, dir, o = {}) {
  if (ST.done || ST.holding) return; if (document.body.dataset.instruct === 'on') return;
  const n = k === 'who' ? WHO.length : NEED.length; ST[k] = (ST[k] + dir + n) % n; drawReel(k, true); sound('tick', { gain: 0.9 });
  if (!o.demo) { ST.childTurned = true; C.decisions++; ST.clash = false; }
  if (!o.demo) { checkNeed(); restFlo(); refreshReady(); }
}
function drawReel(k, anim) { const r = reelEls[k], words = k === 'who' ? WHO : NEED, v = ST[k]; r.win.classList.toggle('q', v === 0); r.win.innerHTML = `<span>${words[v]}</span>`;
  if (anim) { r.win.classList.remove('turn'); void r.win.offsetWidth; r.win.classList.add('turn'); } }
function clickTicket(r) {
  if (!ST.plated || ST.done || ST.pulling || ST.holding) return;
  if (has(r)) { ST.rules = ST.rules.filter((x) => x !== r); sound('tick', { gain: 0.7 }); C.decisions++; }
  else { if (ST.rules.length >= 3) { tickets[r].el.classList.remove('rattle'); void tickets[r].el.offsetWidth; tickets[r].el.classList.add('rattle'); for (const x of ST.rules) { const t = tickets[x].el; t.classList.remove('rattle'); void t.offsetWidth; t.classList.add('rattle'); }
      sound('clank', { gain: 0.5 }); flo(W.full); return; }
    ST.rules.push(r); sound('pop', { gain: 0.8 }); C.decisions++; }
  ST.clash = false; restFlo(); refreshReady();
}
function setPlated(on) { ST.plated = on; for (const r of TICKETS) tickets[r].el.classList.toggle('plated', on); }

// ---- the rings round the things that can be looked at, and the lever's ring ----------------------------------------------------------------
const rings = {};
// PROUD-PLAN item 6: a ring on a person or on Pickle lies flat on the ground round their feet, never over a face or a body; rings on things stay on the thing
const FEET = new Set(['pickle', 'nanDot', 'juno', 'fizz']);
for (const id of [...LOOKS, 'lever']) { const b = el('button', `ii-ring${id === 'lever' ? ' small' : ''}${FEET.has(id) ? ' feet' : ''}`); b.setAttribute('aria-label', id); b.dataset.thing = id; b.onclick = () => (id === 'lever' ? pull() : look(id)); layer.append(b); rings[id] = b; }

// ---- the samples on the shelf: a label, the ticket and the three fact tags of each ----------------------------------------------------------
const TAGPIC = { loud: '<path d="M3 7h4l5-4v12l-5-4H3z" fill="#26355e"/><path d="M14 5c2 2 2 6 0 8M16 3c3 3 3 9 0 12" stroke="#26355e" stroke-width="1.6" fill="none"/>',
  quiet: '<path d="M3 7h4l5-4v12l-5-4H3z" fill="#26355e"/><path d="M14 6l4 6M18 6l-4 6" stroke="#26355e" stroke-width="1.6"/>',
  bumpy: '<path d="M1 13l3-6 3 6 3-6 3 6 3-6 3 6" stroke="#26355e" stroke-width="1.8" fill="none"/>', gentle: '<path d="M1 11c4-3 6-3 8 0s4 3 8 0" stroke="#26355e" stroke-width="1.8" fill="none"/>',
  on: '<path d="M2 16h4v-4h4V8h4V4h3" stroke="#26355e" stroke-width="1.8" fill="none"/><circle cx="8" cy="9" r="2" fill="#26355e"/>',
  off: '<path d="M2 16h4v-4h4V8h4V4h3" stroke="#26355e" stroke-width="1.8" fill="none"/><path d="M15 16V9" stroke="#26355e" stroke-width="1.6"/><path d="M12 11l3-3 3 3" stroke="#26355e" stroke-width="1.6" fill="none"/>' };
const tagsOf = (parts) => { if (!parts) return null; const f = facts(parts); return [f.quiet ? 'quiet' : 'loud', f.gentle ? 'gentle' : 'bumpy', f.stairsFree ? 'off' : 'on']; };
const shelfUi = { before: { lab: el('div', 'ii-told ii-lab'), card: el('div', 'ii-samp') }, now: { lab: el('div', 'ii-told ii-lab'), card: el('div', 'ii-samp') } };
shelfUi.before.lab.textContent = W.before; shelfUi.now.lab.textContent = W.now;
for (const k of ['before', 'now']) { layer.append(shelfUi[k].lab, shelfUi[k].card); shelfUi[k].lab.hidden = true; shelfUi[k].card.hidden = true; }
function drawSample(where, changedFrom) { const ui = shelfUi[where], it = ST.shelf[where]; if (!it) { ui.lab.hidden = ui.card.hidden = true; return; } ui.lab.hidden = ui.card.hidden = false;
  const s = it.smp, tags = tagsOf(s.parts);
  ui.card.innerHTML = `<div class="ii-sticket"><b>${s.name}</b>${s.ticket ? `<span>${s.ticket}</span>` : ''}${s.extraLine ? `<i>${s.extraLine}</i>` : ''}</div>` +
    (tags && s.row === 5 ? `<div class="ii-tags">${tags.map((t, i) => `<span class="ii-tag${changedFrom && changedFrom[i] !== t ? ' changed' : ''}"><svg viewBox="0 0 20 18" aria-hidden="true">${TAGPIC[t]}</svg>${W.tags[t]}</span>`).join('')}</div>` : ''); }

// ---- placing everything over the picture, every frame ---------------------------------------------------------------------------------------
const lerp = (a, b, k) => a + (b - a) * k;
let lastT = performance.now();
function place() {
  const now = performance.now(), dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  // the board's chalk face
  const cs = Wd.boardCorners().map(toView); const xs = cs.map((p) => p[0]), ys = cs.map((p) => p[1]);
  const bx = Math.min(...xs), by = Math.min(...ys), bw = Math.max(...xs) - bx, bh = Math.max(...ys) - by;
  Object.assign(board.style, { left: `${bx}px`, top: `${by}px`, width: `${bw}px`, height: `${bh}px` });
  // the tickets: on their hooks down the right side of the board, or in the clips
  const vr = view.getBoundingClientRect();
  // the hooks stand one below another by the real heights of the tickets, so that a ticket of three lines never lies over the next (handover pass)
  let hookY = Math.max(84, by - 24);   // below the discovery slip, which rises at the top left
  // PROUD-PLAN round 2 item 8: the column of loose tickets starts higher where needed, so that its lowest ticket ends at least 8 pixels above the band
  { const st0 = Math.min(64, Math.max(54, bh / 6.4)), hs = TICKETS.map((r) => tickets[r].el.offsetHeight || 0); let colH = 0; hs.forEach((h, i) => { colH += i < hs.length - 1 ? Math.max(st0, h + 3) : h; });
    hookY = Math.max(8, Math.min(hookY, view.clientHeight - 8 - colH)); }
  // PROUD-PLAN item 6: the tickets and their hooks are not shown until the step in which they can be clipped on
  const tkOff = ST.step === 'open' || ST.step === 'look'; for (const r of TICKETS) { tickets[r].el.hidden = tkOff; hooks[r].hidden = tkOff; }
  TICKETS.forEach((r, i) => { const t = tickets[r], ci = ST.rules.indexOf(r); let tx, ty;
    const step = Math.max(Math.min(64, Math.max(54, bh / 6.4)), (t.el.offsetHeight || 0) + 3), hx = bx + bw + 10, hy = hookY; hookY += step; hooks[r].style.left = `${hx + 60}px`; hooks[r].style.top = `${hy - 4}px`;
    if (ci >= 0) { const cr = clipEls[ci].getBoundingClientRect(); tx = cr.left - vr.left + 24; ty = cr.top - vr.top + (cr.height - t.el.offsetHeight) / 2; t.el.style.width = `${Math.max(120, cr.width - 28)}px`; }
    else { tx = hx; ty = hy; t.el.style.width = '122px'; }
    if (t.x === null) { t.x = tx; t.y = ty; } const k = Math.min(1, dt * 12); t.x = lerp(t.x, tx, k); t.y = lerp(t.y, ty, k);
    t.el.style.left = `${t.x}px`; t.el.style.top = `${t.y}px`; });
  clipEls.forEach((c, i) => c.classList.toggle('empty', !ST.rules[i]));
  // the rings
  // two rings never lie over one another: where two would touch, each is pushed half the overlap away from the other, so a click always reaches the thing meant
  const rp = Object.entries(rings).map(([id, b]) => { const v = id === 'lever' ? Wd.anchors.lever() : Wd.anchors[id](); if (FEET.has(id)) v.y = 0.04; const [x, y] = toView(v); return { b, x, y, r: (b.offsetWidth || 74) / 2 }; });
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i < rp.length; i++) for (let j = i + 1; j < rp.length; j++) { const a = rp[i], c = rp[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1, gap = a.r + c.r + 8;
    if (d < gap) { const push = (gap - d) / 2, ux = dx / d, uy = dy / d; a.x -= ux * push; a.y -= uy * push; c.x += ux * push; c.y += uy * push; } }
  for (const p of rp) { p.b.style.left = `${p.x}px`; p.b.style.top = `${p.y}px`; }
  // the samples: the label over each model, the ticket and tags under the shelf
  for (const k of ['before', 'now']) { const ui = shelfUi[k]; if (ui.card.hidden) continue; const m = Wd.anchors.model(k); const [x, y] = toView(m), top = toView(m.clone().setY(m.y + 1.25));
    ui.lab.style.left = `${Math.max(12, x - ui.lab.offsetWidth / 2)}px`; ui.lab.style.top = `${top[1] - 4}px`; ui.card.style.left = `${Math.max(12, x - 62)}px`;   /* PROUD-PLAN item 6: 12 px inside the left edge */ ui.card.style.top = `${y + 10}px`; }
  // PROUD-PLAN round 2 item 8: the "Before" card and its chips sit wholly to the left of the "Now" card with 8 pixels between them; where the two do not fit
  // side by side, the "Before" card shows its name and its three chips without its claim
  { const B = shelfUi.before.card, N = shelfUi.now.card; if (!B.hidden && !N.hidden) { const nl = parseFloat(N.style.left), bw = B.offsetWidth; let bl = parseFloat(B.style.left);
      if (bl + bw + 8 > nl) { bl = nl - 8 - bw; } const short = bl < 12; B.classList.toggle('short', short); B.style.left = `${Math.max(12, bl)}px`;
      if (short && Math.max(12, bl) + bw + 8 > nl) B.style.left = `${Math.max(12, nl - 8 - bw)}px`; } }
  placeBubble();
  // the places of the targets, for the play scripts only
  const T = window.fair.targets; const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
  for (const [id, b] of Object.entries(rings)) T[`ring:${id}`] = mid(b);
  for (const k of ['who', 'need']) { T[`${k}:up`] = mid(reelEls[k].up); T[`${k}:down`] = mid(reelEls[k].down); }
  for (const r of TICKETS) T[`ticket:${r}`] = mid(tickets[r].el);
  requestAnimationFrame(place);
}
requestAnimationFrame(place);

// ---- the one next press: marked with .ii-next for ../../yard/click.js ------------------------------------------------------------------------
function nextThing() {
  const mode = document.body.dataset.instruct; if (mode === 'on' || ST.holding || ST.pulling || ST.done) return null;
  if (mode === 'try') return reelEls.who.down;
  if (ST.step === 'look') { if (!ST.seen.has('pickle')) return rings.pickle; if (ST.who === 0) return reelEls.who.down; if (ST.need === 0) return reelEls.need.down; if (ST.lastKey !== key()) return rings.lever; return null; }
  if (ST.step === 'rules') { if (readyNow()) return null; if (ST.lastKey !== key()) return rings.lever; return null; }
  return null;
}
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  // things that cannot be pressed now
  const off = ST.done || ST.holding; rings.lever.classList.toggle('off', ST.pulling || off); for (const id of LOOKS) rings[id].classList.toggle('off', off);
  for (const k of ['who', 'need']) for (const a of [reelEls[k].up, reelEls[k].down]) a.style.visibility = off ? 'hidden' : '';
}, 120);
clickLevel({ press: '.ii-ring, .ii-arrow, .ii-tk.plated', next: '.ii-next', off: (e) => e.classList.contains('off') || e.style.visibility === 'hidden' });

// ---- the band's button "Take the brief to Popper's tent" ----------------------------------------------------------------------------------
let takeBtn = null;
function refreshReady() { const want = readyNow(); if (want && !takeBtn) { takeBtn = btn(W.take, 'sun', take); setTray([takeBtn]); restFlo(); } else if (!want && takeBtn) { takeBtn = null; setTray([]); } }

// ---- looking at things ------------------------------------------------------------------------------------------------------------------------
async function look(id) {
  if (ST.done || ST.holding) return; const again = !!ST.looked[id]; ST.looked[id] = (ST.looked[id] || 0) + 1; ST.seen.add(id); const k = again ? 2 : 1, t0 = performance.now();
  const A = Wd.anchors;
  if (id === 'pickle') { flo(W.lookPickle); Wd.pickleClimb(k); }
  if (id === 'nanDot') { bubble(A.nanHead, W.nanLook); Wd.nanBend(k); restFlo(); }
  if (id === 'vetCard') { Wd.vetSwing(k); closeVet(); vet = el('div', 'ii-vet', `<svg viewBox="0 0 190 76" aria-hidden="true"><rect x="30" y="30" width="120" height="22" rx="10" fill="#8a4a26"/><rect x="140" y="18" width="34" height="24" rx="8" fill="#8a4a26"/><rect x="166" y="26" width="12" height="8" rx="3" fill="#2a1a12"/><rect x="148" y="16" width="10" height="20" rx="4" fill="#5a2f18"/><rect x="40" y="50" width="10" height="20" fill="#6e3a1e"/><rect x="62" y="50" width="10" height="20" fill="#6e3a1e"/><rect x="112" y="50" width="10" height="20" fill="#6e3a1e"/><rect x="132" y="50" width="10" height="20" fill="#6e3a1e"/><path d="M30 36 Q14 30 10 20" stroke="#6e3a1e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M36 26 Q90 8 144 22" stroke="#1f8f8a" stroke-width="3" fill="none" stroke-dasharray="6 5"/></svg>`);
    const words = el('div'); words.textContent = W.vetWords; vet.append(words); layer.append(vet); const [x, y] = toView(A.vetCard()); vet.style.left = `${Math.min(view.clientWidth - 246, Math.max(8, x - 115))}px`; vet.style.top = `${Math.max(10, y - 300)}px`; bubAt = performance.now(); flo(W.lookVet); }
  if (id === 'soup') { flo(W.lookSoup); bubble(A.nanHead, W.soupNan); Wd.soupPop(k); Wd.pickleHide(k); }
  if (id === 'bao') { flo(W.lookBao); Wd.baoWalk(k, { say: () => { if (!bub) { bubble(A.baoHead, W.baoSays); } } }); }
  if (id === 'juno') { flo(W.lookJuno); bubble(A.junoHead, W.junoLook); Wd.F.juno.pose('fling'); setTimeout(() => Wd.F.juno.pose('hips'), 1600); }
  if (id === 'fizz') { flo(W.lookFizz); bubble(A.fizzHead, W.fizzLook); Wd.F.fizz.pose('wide'); setTimeout(() => Wd.F.fizz.pose('hold'), 1600); }
  sound('hm', { gain: 0.4, toy: true }); checkNeed(); waitStat(performance.now() - t0);
}
Wd.F.mango && life.add(Wd.F.mango.root, { click: () => Wd.mangoTrot(1), sound: 'meow' });
const waitStat = (ms) => { C.longestWait = Math.max(C.longestWait, ms / 1000); };
// the discovery of noticing: the child has looked at Pickle and set the reels to the true pair, in either order
function checkNeed() { if (ST.seen.has('pickle') && truePair()) found(DISCOVERIES, 'brief.need', { at: rings.pickle }); }

// ---- Popper's lever ----------------------------------------------------------------------------------------------------------------------------
async function pull(o = {}) {
  if (ST.pulling || ST.done || ST.holding) return; if (document.body.dataset.instruct === 'on') return;
  ST.pulling = true; refreshReady(); closeBubble(); const t0 = performance.now(), fast = !!o.fast;
  const b = brief(), smp = popperSample(b, ST.nobodyN); if (smp.row === 1) ST.nobodyN++; ST.pulls++;
  const rulesNow = [...ST.rules];
  if (!fast) heldBreath();
  if (!fast) { // Popper reads the board: a line of light runs along it, it rattles, and pops one capsule
    const r = board.getBoundingClientRect(), vr = view.getBoundingClientRect(); Object.assign(sweep.style, { left: `${r.left - vr.left}px`, width: `${r.width}px` });
    const lever = Wd.pullLever(); await tw(1.1, (q) => { sweep.style.top = `${r.top - vr.top + q * r.height}px`; sweep.style.opacity = String(Math.sin(q * Math.PI)); }); sweep.style.opacity = '0'; await lever; await wait(0.35); }
  // the shelf: the old "Before" drops into Popper's globe, "Now" moves to "Before", and the new sample stands at "Now"
  const old = ST.shelf.before, prev = ST.shelf.now;
  const gone = (mm) => mm.root.traverse((o) => { o.visible = false; });
  if (old) { if (fast) { old.m.root.parent && old.m.root.parent.remove(old.m.root); gone(old.m); } else Wd.intoGlobe(old.m).then(() => gone(old.m)); }
  if (prev) { ST.shelf.before = prev; if (fast) { const a = Wd.anchors.model('before'); prev.m.root.position.set(a.x, a.y, a.z); } else await Wd.slideAcross(prev.m, 'before'); drawSample('before'); } else ST.shelf.before = null;
  if (!fast) await Wd.capsuleTo('now');
  const m = Wd.sampleModel(smp, 'now'); Wd.ticks.push(m.tick); life.add(m.root, { click: () => m.move(), sound: 'tick' });
  ST.shelf.now = { m, smp, rules: rulesNow };
  const prevTags = prev && prev.smp.row === 5 ? tagsOf(prev.smp.parts) : null; drawSample('now', prevTags); sound('bell', { gain: 0.6 }); Wd.yard.popper.ring();
  ST.lastKey = key();
  // the sample's one move, and what the yard makes of it
  const tags = tagsOf(smp.parts);
  if (smp.row === 5 && smp.parts && smp.parts.wayUp === 'rockets' && !fast) { Wd.pickleHide(1, 1.4); }
  const moving = fast ? Promise.resolve() : m.move();
  // the record of every pull by row 5
  if (smp.row === 5) { const entry = { rules: rulesNow, sample: smp.id }; ST.samples.push(entry); if (ST.samples.length > 8) ST.samples.shift(); ST.last = entry; if (!ST.first) ST.first = entry;
    const cur = record.get('brief'); if (!cur.first) record.put('brief', { ...cur, first: entry }); }
  // Florence and the people
  let words = [];
  if (smp.row === 1) words = [W.nobody];
  else if (smp.row === 2) words = [W.everybody];
  else if (smp.row === 3) { words = [W.made(smp.name)]; bubble(Wd.anchors.nanHead, W.nan3); }
  else if (smp.row === 4) { words = [W.made(smp.name)]; if (b.who === 'nanDot') bubble(Wd.anchors.nanHead, W.nan4); else { if (!fast) Wd.junoRun(1); bubble(Wd.anchors.junoHead, W.juno4); } }
  else if (smp.id === 'pocketLift') words = [W.pocket];
  else if (smp.id !== 'rocketPillow') { words = [W.made(smp.name.replace(/^The /, 'the '))];
    if (prevTags && tags) { const i = tags.findIndex((t, j) => t !== prevTags[j]); if (i >= 0) words.push(W.changed(W.tags[prevTags[i]].toLowerCase(), W.tags[tags[i]].toLowerCase())); }
    if (rulesNow.includes('quiet') && tags && tags[0] === 'loud' && smp.parts.extras.includes('bell')) words = [words.join(' '), W.broke]; }
  await moving;
  // the discovery of testing: "Before" and "Now" both by row 5, from two different sets of rules
  const bf = ST.shelf.before; if (bf && bf.smp.row === 5 && smp.row === 5 && [...bf.rules].sort().join() !== [...rulesNow].sort().join()) { const vr = view.getBoundingClientRect(), [sx, sy] = toView(Wd.anchors.shelf()); found(DISCOVERIES, 'brief.compare', { at: [sx + vr.left, sy + vr.top] }); }
  ST.pulling = false; waitStat(performance.now() - t0); if (!fast && smp.row === 5 && readyNow()) bright();
  if (smp.id === 'rocketPillow') { ST.clash = true; ST.holding = true; await hold([W.clash1], { say: says, tray: setTray, button: btn }); ST.holding = false; flo(W.clash2); refreshReady(); return; }
  // the first pull with the true pair (step 3): the rocket, Nan Dot's remark, and two pages before the rules
  if (smp.row === 5 && ST.step === 'look') { ST.step = 'rocket'; bubble(Wd.anchors.nanHead, W.rocketNan); if (words.length) flo(words); await rulesPages(); return; }
  if (words.length) flo(words); else restFlo();
  refreshReady(); if (readyNow()) flo([...words, standing()]);
}

async function rulesPages(from = 0) {
  const list = [
    { say: W.rules1, show: () => point([reelEls.who.reel, reelEls.need.reel], { pad: 8 }), hide: () => point(null) },
    { say: W.rules2, show: () => point([...TICKETS.map((r) => tickets[r].el), rings.lever], { pad: 6 }), hide: () => point(null) },
  ].slice(from);
  await pages(list, { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.brief.rules.told' });
  ST.step = 'rules'; setPlated(true); restFlo(); refreshReady();
}

// ---- step 6: the card, and step 7: the end ---------------------------------------------------------------------------------------------------
async function take() {
  if (!readyNow()) return; C.moveOn++; ST.done = true; takeBtn = null; setTray([]); setPlated(false); ST.step = 'card'; sound('clank', { gain: 0.6 });
  const rules = ST.rules.filter((r) => r !== 'pocket'), seen = [...ST.seen];
  const real = rules.filter((r) => REAL.includes(r) && ST.seen.has(SHOWS[r]));
  if (real.length >= 2) found(DISCOVERIES, 'brief.solvable', { at: board });
  const cur = record.get('brief'); const first = cur.first || ST.first;
  record.put('brief', { who: 'pickle', need: 'loft', rules, seen, pulls: ST.pulls, first, last: ST.last, samples: ST.samples.slice(-8) });
  await showCard(rules);
}
async function showCard(rules) {
  ST.step = 'card';
  const c = briefCard(layer, { who: 'pickle', need: 'loft', rules }, { paint: mark.paint, width: 230 }); c.el.classList.add('ii-card'); const r = board.getBoundingClientRect(), vr = view.getBoundingClientRect();
  Object.assign(c.el.style, { left: `${r.left - vr.left + 10}px`, top: `${r.top - vr.top + 40}px`, transform: 'scale(.9)' });
  const [nx, ny] = toView(Wd.anchors.nanHead()); requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(c.el.style, { left: `${nx - 300}px`, top: `${Math.max(16, ny + 30)}px`, transform: 'rotate(-3deg)' })));
  await wait(1.0);
  const phrase = (r) => ({ quiet: 'it must be quiet', gentle: 'it must be gentle', stairs: 'it must leave the stairs free', sparkly: 'it must sparkle', fast: 'it must be as fast as a rocket' }[r]);
  const ps = rules.map(phrase); const list = ps.length === 1 ? ps[0] : `${ps.slice(0, -1).join(', ')}, and ${ps[ps.length - 1]}`;
  const read = `For Pickle the dog. Needs to get up to the loft. But ${list}.`;
  bubble(Wd.anchors.nanHead, read, { wide: true, keep: true });
  // Florence's band keeps the sentence of a brief that can be met while Nan Dot reads (not a sentence left over from the board, such as "The brief holds three rules")
  ST.holding = true; await hold([rules.some((r) => REAL.includes(r)) ? W.ready : W.readyWishes], { say: (p) => flo(p), tray: setTray, button: btn }); ST.holding = false; closeBubble(); bubKeep = false;
  await theEnd(rules, c);
}
async function theEnd(rules, card) {
  ST.step = 'end'; const real = rules.some((r) => REAL.includes(r)); bubble(Wd.anchors.nanHead, real ? W.endNan : W.endNanWishes); flo(W.end);
  try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  setTray([btn(NEXT || W.map, 'sun', () => { C.moveOn++; try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'next', part: PART }, '*'); else location.href = '../../game/index.html'; } catch (e) { /* nothing */ } })]);
  // Juno wheels Popper away towards the tent
  wheelAway();
}
async function wheelAway() { const P0 = Wd.yard.popper, J = Wd.F.juno, p0 = P0.root.position.clone(), j0 = J.root.position.clone(); const items = [P0.root, ...['before', 'now'].map((k) => ST.shelf[k] && ST.shelf[k].m.root).filter(Boolean)];
  for (const k of ['before', 'now']) { shelfUi[k].lab.hidden = true; shelfUi[k].card.hidden = true; }
  const behind = [p0.x + 1.4, 0, p0.z - 1.2]; J.root.rotation.y = Math.atan2(behind[0] - j0.x, behind[2] - j0.z);
  await tw(2.2, (q) => { J.at(lerp(j0.x, behind[0], q), 0, lerp(j0.z, behind[2], q)); J.L.rotation.x = Math.sin(q * 30) * 0.5; J.R.rotation.x = -Math.sin(q * 30) * 0.5; });
  const starts = items.map((o) => o.position.clone()), jb = J.root.position.clone(); J.root.rotation.y = -Math.PI / 2 - 0.3; J.pose('hold');
  await tw(3.0, (q) => { const dx = -5 * q, dz = -2.2 * q; items.forEach((o, i) => o.position.set(starts[i].x + dx, starts[i].y, starts[i].z + dz)); J.at(jb.x + dx, 0, jb.z + dz); J.L.rotation.x = Math.sin(q * 34) * 0.5; J.R.rotation.x = -Math.sin(q * 34) * 0.5; P0.rattle(0.1); });
  rings.lever.classList.add('off'); }

// ---- the opening pages (step 1) ------------------------------------------------------------------------------------------------------------
function openPages(from = 0) {
  const A = Wd.anchors, ringAt = (fn, r) => () => { const vr = view.getBoundingClientRect(), [x, y] = toView(fn()); return { x: x + vr.left, y: y + vr.top, r }; };
  const list = [
    { say: W.open1, show: () => { bubble(A.nanHead, W.open1nan, { keep: true }); point([ringAt(A.nanDot, 95), ringAt(A.pickle, 80)]); }, hide: () => { point(null); bubKeep = false; closeBubble(); } },
    { say: W.open2, show: () => point([rings.pickle, rings.vetCard, board], { pad: 8 }), hide: () => point(null) },
    { say: W.open3, tryIt: { ready: () => ST.childTurned, showMe: () => ghost([{ at: reelEls.who.down, ms: 700, press: true, then: () => turn('who', +1, { demo: true }) }, { at: reelEls.who.up, ms: 500, press: true, then: () => turn('who', -1, { demo: true }), after: 500 }]) } },
  ].slice(from);
  return pages(list, { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.brief.told' });
}

// ---- starting the level, or opening it at one step (?at=) --------------------------------------------------------------------------------
drawReel('who'); drawReel('need');
async function begin() {
  const at = AT || 'open';
  if (at === 'open' || at.startsWith('open.')) { const from = at === 'open' ? 0 : Math.max(0, +at.split('.')[1] - 1); ST.step = 'open'; await openPages(from); ST.step = 'look'; restFlo(); return; }
  // every later step starts from the state the straight play would have reached
  ST.step = 'look'; restFlo(); if (at === 'look') return;
  if (at === 'nobody') { await pull({ fast: true }); return; }
  ST.seen.add('pickle'); ST.who = 1; ST.need = 1; drawReel('who'); drawReel('need');
  ST.step = 'rocket';
  if (at === 'rocket' || at === 'rules.1' || at === 'rules.2') { const smp = await fastPull(); bubble(Wd.anchors.nanHead, W.rocketNan); flo(W.made(smp)); await rulesPages(at === 'rules.2' ? 1 : 0); return; }
  await fastPull(); ST.step = 'rules'; setPlated(true);
  const set = { rules: [], clash: ['fast', 'gentle'], pocket: ['pocket'], three: ['quiet', 'gentle', 'stairs'], ready: ['quiet', 'gentle'], card: record.READY.brief.rules, end: record.READY.brief.rules }[at] || [];
  if (at === 'three' || at === 'ready') { ST.rules = ['quiet']; await pull({ fast: true }); }
  ST.rules = [...set]; for (const id of ['soup', 'vetCard', 'bao']) if (at === 'card' || at === 'end') ST.seen.add(id);
  if (set.length) await pull({ fast: true }); else { restFlo(); refreshReady(); }
  if (at === 'card') { await take(); }
  if (at === 'end') { ST.done = true; setTray([]); await theEnd(set, null); }
}
async function fastPull() { await pull({ fast: true }); return ST.shelf.now.smp.name; }
// nothing starts behind the page: the level begins once the page has drawn
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
