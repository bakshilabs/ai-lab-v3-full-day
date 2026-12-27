// Idea Storm, level 2 of Impossible Inventions (levels/2-idea-storm/BRIEF.md), built on the shared yard (../../yard/) and the level kit.
// The child posts the brief into Popper, watches six ideas pop out in six seconds, and then judges them on a turntable: lifts the flap of small print
// on each ticket, picks parts, takes the useful ones for the rail of eight hooks or points at the rule a part breaks, and throws ideas out through the
// trapdoor. Every sentence comes from the brief or ../../WORDS-WRITTEN.md; sentences still missing are in ../../game/NEW-WORDS.md.
import { btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view } from '../../../level-kit/stage.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import * as record from '../../yard/record.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience } from '../../yard/yard-sound.js';
import { IDEAS, IDEA } from '../../yard/popper.js';
import { PARTS, partBreaks, ideaMisses, loudParts } from '../../yard/judge.js';
import { briefCard } from '../../yard/brief-card.js';
import { makeWorld, toView, pxBox } from './scene.js';

const PART = '2-idea-storm', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 8, town: 'Impossible Inventions', level: 'Idea Storm', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 4, 5, 21 and 41 ----------------------------------------------------------------
const RN = { quiet: 'quiet', gentle: 'gentle', stairs: 'stairs free', sparkly: 'sparkle', fast: 'fast' };
const W = {
  open: 'Popper is ready. Click your brief to post it into Popper’s slot.',
  post: 'Popper has read your brief. Pull the lever.',
  storming: 'Six ideas in six seconds.',
  storm1: ['Six ideas in six seconds. Popper has made six ideas and has not tested one of them.'],
  storm2: ['Popper’s favourite is in front. Look at each idea, keep the parts that could help Pickle, and throw out the ideas that break your brief.'],
  storm3: ['Click a part of the idea in front to pick it. Then your choices for that part show here, at the bottom of the screen.'],   // WORDS-WRITTEN.md, Proud test round 1, Part 3 item B
  looked: (n) => `You have looked at ${n} of the 6 ideas. Click another to bring it to the front.`,
  lookedNot: (n) => `You have looked at ${n} of the 6 ideas. Lift the flap, or pick a part of the idea in front.`,
  counter: (n) => `Ideas looked at: ${n} of 6`,
  small: (g) => `Popper’s small print says: ${g} Is that true of Pickle?`,
  take: 'Take this part', breaks: 'This part breaks a rule', misses: 'This idea misses a rule',
  full: 'The rail holds eight parts. Send one back to make room.',
  whichRule: 'Which rule on your brief does it break? Click the rule.',
  pointPart: 'Point to the part that breaks that rule.',
  besideStairs: 'This idea goes up beside the stairs, so it leaves them free.',
  says: (r) => `Your brief says ${RN[r]}.`,
  stampBreaks: (r) => `Breaks your rule: ${RN[r]}`, stampMisses: (r) => `Misses your rule: ${RN[r]}`,
  noWay: 'You have no way up yet. Without one, nothing gets Pickle up the tower.', noSeat: 'You have no seat yet. Pickle needs something to ride in.',
  workshop: 'Take my parts to the workshop',
  end: (p, i, o) => `You kept ${p} ${p === 1 ? 'part' : 'parts'} from ${i} different ${i === 1 ? 'idea' : 'ideas'} and threw out ${o} ${o === 1 ? 'idea' : 'ideas'}. Popper made the ideas. You did the judging.`,
  map: 'Go to the yard map', yardMap: 'Yard map', thrown: 'Thrown out', smallPrint: 'Small print',
  junoRocket: 'But that is the best one! It has rockets!', junoHoist: 'That old thing? It is just a rope.', junoMix: 'Wait. You can do that? Mix them up?',
};
const PLURAL = new Set(['rockets']);
const nm = (id) => PARTS[id].name, low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
// what a part does that breaks a rule, as "The rocket boosters are loud" (the forms of WORDS-WRITTEN.md item 22)
function doesPhrase(id, r) { const n = nm(id), pl = PLURAL.has(id), p = PARTS[id];
  if (r === 'quiet') return `${n} ${pl ? 'are' : 'is'} loud`;
  if (r === 'gentle') return (p.bump ?? 0) >= 2 ? `${n} ${pl ? 'give' : 'gives'} a bump` : `${n} ${pl ? 'are' : 'is'} hard`;
  return `${n} ${pl ? 'sit' : 'sits'} on the stairs`; }
// what Florence says when a pointing is not true (the brief's two examples; the other forms are listed in game/NEW-WORDS.md)
function notTrue(id, r, idea) { const n = nm(id), pl = PLURAL.has(id); const parts = [idea.parts.wayUp, idea.parts.seat, ...idea.parts.extras].filter(Boolean);
  if (r === 'quiet') return `${n} ${pl ? 'make' : 'makes'} no noise.${loudParts(idea.parts).length ? ' Which part of this idea would be loud?' : ''}`;
  if (r === 'gentle') return `Nothing about ${low(n)} is hard.${id === 'pod' ? ' It is padded.' : ''}`;
  if (r === 'stairs') return parts.some((q) => partBreaks(q, 'stairs')) ? W.pointPart : W.besideStairs;
  return W.whichRule; }

// ---- the state of the level --------------------------------------------------------------------------------------------------------------
const ST = { step: 'open', front: 0, looked: new Set(), flaps: new Set(), stamps: {}, rail: [], out: [], picked: null, ruleMode: null, busy: false, done: false,
  juno: new Set(), tryPicked: false, trying: false, hoverRing: false, brief: record.get('brief') };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, longestWait: 0, firstAction: null, t0: performance.now() };
const ruleIds = () => (ST.brief.rules || []).filter((r) => RN[r]);
window.fair = { get step() { return ST.step; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART };

// ---- the world -------------------------------------------------------------------------------------------------------------------------------
const mark = record.get('mark');
const Wd = makeWorld({ paint: mark.paint, stamp: mark.stamp });
setScene(Wd.s); start();
const slots = Wd.slots, slotOf = (id) => slots.find((s) => s.id === id);
for (const sl of slots) { sl.shown = false; sl.m.root.visible = false; }
const life = alive(Wd.yard, { busy: () => ST.busy });
window.fair.boxes = () => Wd.measure();
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
// Florence's discovery glass in her band; the slip rises in its usual place at the lower left, where only Mango and Juno are
glass(DISCOVERIES);

// ---- Florence's words and Juno's speech bubble ---------------------------------------------------------------------------------------------
let floNow = [];
const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
let bub = null, bubAt = 0;
function junoSays(text) { closeBubble(); bub = el('div', 'ii-bub'); bub.textContent = text; layer.append(bub); bubAt = performance.now(); placeBubble(); }
function closeBubble() { if (bub) bub.remove(); bub = null; }
function placeBubble() { if (!bub) return; const [x, y] = toView(Wd.anchors.junoHead()), w = bub.offsetWidth, h = bub.offsetHeight; const left = Math.max(8, Math.min(view.clientWidth - w - 8, x - 30));
  bub.style.left = `${left}px`; bub.style.top = `${Math.max(6, y - h - 12)}px`; bub.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); }
// a remark stays until the child's next press on anything
document.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (C.firstAction === null) { C.firstAction = (performance.now() - C.t0) / 1000; ambience('tent'); }
  if (performance.now() - bubAt > 150) closeBubble(); }, true);
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-instruct]')) C.pagePresses++; }, true);
const remark = (key, text) => { if (ST.juno.has(key)) return; ST.juno.add(key); junoSays(text); };

// ---- the standing sentence -------------------------------------------------------------------------------------------------------------------
const frontSl = () => { const sl = slots[ST.front]; return sl && sl.shown ? sl : null; };
const railHas = (kind) => ST.rail.some((p) => PARTS[p].kind === kind);
const canGo = () => railHas('way') && railHas('seat');
const allLooked = () => ST.looked.size >= 6;
function standing() {
  if (ST.step === 'open') return [W.open]; if (ST.step === 'post') return [W.post]; if (ST.step === 'storm') return [W.storming];
  if (ST.step !== 'judge') return floNow;
  const f = frontSl(), n = ST.looked.size; const out = [f && !ST.looked.has(f.id) ? W.lookedNot(n) : W.looked(n)];
  if (!canGo() && (ST.rail.length || allLooked())) out.push(!railHas('way') ? W.noWay : W.noSeat);
  return out; }
const restFlo = () => { if (!document.body.dataset.instruct) flo(standing()); };

// ---- the brief card: first on the rim of the table on a yellow plate, then hanging at the top left below the round map button ---------------
const cardPlate = el('button', 'ii-cardplate'); cardPlate.setAttribute('aria-label', 'brief'); layer.append(cardPlate);
const card0 = briefCard(cardPlate, ST.brief, { paint: mark.paint, width: 200 }); card0.el.style.position = 'relative';
cardPlate.onclick = () => postCard();
let card = null;
function hangCard() { if (card) return; card = briefCard(layer, ST.brief, { paint: mark.paint, width: 214 }); card.el.classList.add('ii-hung'); wireRules(); }
// the rule tickets on the hanging card gain yellow plates while Florence asks which rule
function wireRules() { for (const t of card.el.querySelectorAll('.ticket')) { t.classList.add('ii-rt'); t.onclick = () => clickRule(t.dataset.rule); } }
function setRulePlates(on) { if (!card) return; for (const t of card.el.querySelectorAll('.ticket')) t.classList.toggle('ii-rp', on); }

// ---- the tickets of the six ideas: one stands on its copper clip behind the idea in front ------------------------------------------------
const tickets = {};
for (const idea of IDEAS) { const t = el('div', `ii-ticket${idea.look ? ' ' + idea.look : ''}`);
  t.innerHTML = `<i class="clip"></i><div class="paper"><b class="name"></b><p class="claim"></p>${idea.rosette ? '<div class="rosette"><span></span></div>' : ''}<div class="stamps"></div>` +
    `<div class="fold"><p class="guess"></p><div class="flap"><span class="flapwords"></span><button class="ii-tab" aria-label="Small print"></button></div></div></div>`;
  t.querySelector('.name').textContent = idea.name; t.querySelector('.claim').textContent = idea.ticket; t.querySelector('.guess').textContent = idea.small;
  t.querySelector('.flapwords').textContent = W.smallPrint; if (idea.rosette) t.querySelector('.rosette span').textContent = idea.rosette;
  t.querySelector('.ii-tab').onclick = () => liftFlap(idea.id); t.hidden = true; layer.append(t); tickets[idea.id] = t; }
function drawStamps(id) { const box = tickets[id].querySelector('.stamps'); box.innerHTML = ''; for (const s of ST.stamps[id] || []) box.append(stampEl(s)); }
const CROSS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
function stampEl(s) { const e = el('span', 'ii-stamp', `${CROSS}<span></span>`); e.querySelector('span').textContent = s.kind === 'miss' ? W.stampMisses(s.rule) : W.stampBreaks(s.rule); return e; }

// ---- the rings round the parts of the idea in front, its stand, the plates of the other ideas, and the two levers ----------------------------
const rings = {}; // part id -> button
const ringFor = (id) => { if (rings[id]) return rings[id]; const b = el('button', 'ii-ring'); b.setAttribute('aria-label', nm(id)); b.dataset.part = id; b.onclick = () => pickPart(id); layer.append(b); rings[id] = b; return b; };
for (const idea of IDEAS) for (const id of [idea.parts.wayUp, idea.parts.seat, ...idea.parts.extras].filter(Boolean)) ringFor(id);
const standRing = el('button', 'ii-ring stand'); standRing.setAttribute('aria-label', 'the whole idea'); standRing.onclick = () => pickIdea(); layer.append(standRing);
const plates = {}; for (const idea of IDEAS) { const p = el('button', 'ii-plate'); p.setAttribute('aria-label', idea.name); p.onclick = () => bringFront(idea.id); layer.append(p); plates[idea.id] = p; }
const popRing = el('button', 'ii-ring small'); popRing.setAttribute('aria-label', 'Popper’s lever'); popRing.onclick = () => pullPopper(); layer.append(popRing);
const trapRing = el('button', 'ii-ring small'); trapRing.setAttribute('aria-label', 'trapdoor lever'); trapRing.onclick = () => throwOut(); layer.append(trapRing);
const nameLab = el('div', 'ii-told ii-name'); layer.append(nameLab); nameLab.hidden = true;
for (const r of Object.values(rings)) r.addEventListener('pointerenter', () => { ST.hoverRing = true; }), r.addEventListener('pointerleave', () => { ST.hoverRing = false; });
standRing.addEventListener('pointerenter', () => { ST.hoverRing = true; }); standRing.addEventListener('pointerleave', () => { ST.hoverRing = false; });
// the rail's rings: one for each part hung on a hook, which sends it back to its idea
const railRings = []; for (let i = 0; i < 8; i++) { const b = el('button', 'ii-ring rail'); b.onclick = () => sendBack(i); layer.append(b); railRings.push(b); }
// the "Thrown out" string at the top right, its six pegs, and the counter beside it
const strLab = el('div', 'ii-told ii-strlab'); strLab.textContent = W.thrown; layer.append(strLab);
const strLine = el('div', 'ii-string'); layer.append(strLine);
const counter = el('div', 'ii-told ii-counter'); layer.append(counter);
const strTickets = {}; for (const idea of IDEAS) { const b = el('button', 'ii-strtk'); b.innerHTML = '<i class="peg"></i><span class="paper"><b></b><span class="marks"></span></span>'; b.querySelector('b').textContent = idea.name;
  b.setAttribute('aria-label', idea.name); b.onclick = () => bringBack(idea.id); b.hidden = true; layer.append(b); strTickets[idea.id] = b; }
for (const e of [strLab, counter]) life.label(e);
Wd.F.mango && life.add(Wd.F.mango.root, { click: () => Wd.F.mango.poke(), sound: 'meow' });
for (const sl of slots) life.add(sl.m.root, { click: () => { if (ST.step === 'judge' && !ST.busy && sl !== frontSl() && sl.shown) bringFront(sl.id); else if (sl === frontSl() && !ST.busy) Wd.act(sl, { gain: 0.25 }); }, sound: 'tick' });

// ---- placing everything over the picture, every frame -----------------------------------------------------------------------------------------
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [x + r.left, y + r.top]; };
const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
const shownEl = (e) => !e.hidden && e.style.display !== 'none' && e.style.visibility !== 'hidden';
const vis = (e, on) => { e.style.visibility = on ? '' : 'hidden'; };
let ringPlaces = {};
const restRing = {};
function place() {
  const judging = ST.step === 'judge' && !ST.done, f = frontSl(), turning = ST.busy && ST.turning;
  const W0 = view.clientWidth, H0 = view.clientHeight;
  // the card on the rim of the table (step 1)
  // PROUD-PLAN item 5 (repair after the nearer camera): the picture ends at the top of Florence's band, and nothing may be cut by it
  const band = document.querySelector('.band'), vr0 = view.getBoundingClientRect(), PB = band ? Math.min(H0, band.getBoundingClientRect().top - vr0.top) : H0;
  if (ST.step === 'open') { const [x, y] = toView(Wd.anchors.rim()); cardPlate.style.left = `${Math.min(W0 - 250, x + 40)}px`; cardPlate.style.top = `${Math.max(20, Math.min(PB - Math.max(cardPlate.offsetHeight, cardPlate.getBoundingClientRect().height) - 24, y - 150))}px`; }
  // the front ticket on its clip, at the right of the idea in front, never over the model, the rail or the lever
  for (const idea of IDEAS) { const t = tickets[idea.id], show = (judging || ST.step === 'judge') && f && f.id === idea.id && !turning && ST.step !== 'end'; t.hidden = !show; }
  if (f && !tickets[f.id].hidden) { const t = tickets[f.id], mb = pxBox(Wd.modelBox(f)), rb = Wd.railBox(); const tw0 = t.offsetWidth, th = t.offsetHeight;
    // handover pass: the ticket starts right of the trapdoor lever's ring, which it covered before
    const trapX = toView(Wd.anchors.trap())[0] + 44;
    let x = Math.max(mb[2] + 18, trapX); x = Math.min(x, rb.x - tw0 - 14); let y = Math.round((mb[1] + mb[3]) / 2 - th / 2) - 30; y = Math.max(138, Math.min(PB - th - 8, y));
    // PROUD-PLAN item 5 (repair): when the rail pushes the ticket back over the trapdoor lever's ring, the ticket stands above that ring instead
    if (x < trapX) { const trapY = toView(Wd.anchors.trap())[1]; y = Math.max(138, Math.min(y, trapY - 44 - th)); }
    // PROUD-PLAN item 5 (repair): and never up into the thrown-out ideas' tickets on their line at the top
    { const vrT = view.getBoundingClientRect(); let low = 0; for (const e of layer.querySelectorAll('.ii-strtk')) { if (!shownEl(e)) continue; const q = e.getBoundingClientRect(); if (q.width && q.left - vrT.left < x + tw0 && q.right - vrT.left > x) low = Math.max(low, q.bottom - vrT.top + 8); } y = Math.max(y, low); }
    t.style.left = `${x}px`; t.style.top = `${y}px`; }
  // the rings of the parts of the idea in front; two rings never lie over one another (each is pushed half the overlap away from the other)
  const rp = [];
  for (const [id, b] of Object.entries(rings)) { const on = judging && !turning && f && sourceOf(id) === f.id && !ST.rail.includes(id) && !ST.done;
    vis(b, on || (ST.trying && f && sourceOf(id) === f.id)); if (!(on || ST.trying) || !f || sourceOf(id) !== f.id || ST.rail.includes(id)) continue;
    // handover pass: while the model acts out its claim, its rings stay where its parts rest, so that a moving ring never escapes the pointer
    let xy = Wd.acting() && restRing[id] && restRing[id].f === f.id ? restRing[id].xy : null;
    if (!xy) { const a = Wd.partAnchor(f, id); if (!a) continue; xy = toView(a); if (!Wd.acting() && !ST.busy) restRing[id] = { f: f.id, xy }; }
    // handover pass: the radius is the ring's real half-width with its border (68 pixels across), not 30, so pushed rings no longer touch
    const [x, y] = xy; rp.push({ b, x, y, r: (b.offsetWidth || 68) / 2, id }); }
  // PROUD-PLAN item 5 (repair): the stand's ring is kept wholly above Florence's band
  if (f && judging && !turning) { const [x, y] = toView(Wd.standAnchor(f)), sr = (standRing.offsetWidth || 74) / 2; rp.push({ b: standRing, x, y: Math.min(y + 6, PB - sr - 6), r: sr, fixed: true }); vis(standRing, true); } else vis(standRing, false);
  // PROUD-PLAN item 5 (repair): with the nearer camera the parts lie closer together; two rings are pushed apart until their squares do not meet,
  // along the line in which they are furthest apart already, so that each ring stays as near its part as it can
  for (let pass = 0; pass < 12; pass++) for (let i = 0; i < rp.length; i++) for (let j = i + 1; j < rp.length; j++) { const a = rp[i], c = rp[j], dx = c.x - a.x, dy = c.y - a.y, gap = a.r + c.r + 6;
    if (Math.abs(dx) < gap && Math.abs(dy) < gap) { const alongX = Math.abs(dx) >= Math.abs(dy), d = alongX ? dx : dy, sg = d >= 0 ? 1 : -1, push = (gap - Math.abs(d)) / (a.fixed || c.fixed ? 1 : 2);
      if (!a.fixed) { if (alongX) a.x -= sg * push; else a.y -= sg * push; } if (!c.fixed) { if (alongX) c.x += sg * push; else c.y += sg * push; } } }
  for (const p of rp) if (!p.fixed) p.y = Math.min(p.y, PB - p.r - 6);
  ringPlaces = {}; for (const p of rp) { p.b.style.left = `${p.x}px`; p.b.style.top = `${p.y}px`; if (p.id) ringPlaces[p.id] = [p.x, p.y]; }
  // the picked part's name, above its ring
  if (ST.picked && (ST.picked.kind === 'idea' || ringPlaces[ST.picked.id])) { nameLab.hidden = false; const [x, y] = ST.picked.kind === 'idea' ? [parseFloat(standRing.style.left), parseFloat(standRing.style.top)] : ringPlaces[ST.picked.id];
    // handover pass: the name stands just under the front stand's ring, where nothing can be pressed (above the ring it lay over the other rings and plates)
    // PROUD-PLAN item 5 (repair after the nearer camera): the name takes the first of these places that touches no ring, plate or ticket that can be
    // seen and stays above the band: under the stand's ring, to the left of it, to the left of the picked ring, above the picked ring
    const nw = nameLab.offsetWidth, nh = nameLab.offsetHeight, sr = (standRing.offsetWidth || 74) / 2, standOn = standRing.style.visibility !== 'hidden';
    const sx = standOn ? parseFloat(standRing.style.left) || x : x, sy = standOn ? parseFloat(standRing.style.top) || y : y;
    const vrN = view.getBoundingClientRect(), busyRects = [...layer.querySelectorAll('.ii-ring, .ii-plate, .ii-ticket, .ii-strtk')].filter((e) => e !== nameLab && shownEl(e) && getComputedStyle(e).visibility !== 'hidden').map((e) => { const q = e.getBoundingClientRect(); return [q.left - vrN.left, q.top - vrN.top, q.right - vrN.left, q.bottom - vrN.top]; }).filter((q) => q[2] > q[0]);
    const clear = ([l, t]) => t >= 4 && t + nh <= PB - 4 && l >= 8 && l + nw <= W0 - 8 && !busyRects.some((q) => l < q[2] + 4 && l + nw > q[0] - 4 && t < q[3] + 4 && t + nh > q[1] - 4);
    const tries = [[x - nw / 2, (standOn ? sy : y) + 26], [sx - sr - 10 - nw, sy - nh / 2], [x - 40 - nw, y - nh / 2], [x - nw / 2, y - 44 - nh]].map(([l, t]) => [Math.round(l), Math.round(t)]);
    const [nl, nt] = tries.find(clear) || [Math.max(8, Math.min(W0 - nw - 8, x - nw / 2)), Math.min(PB - nh - 4, sy + 26)];
    nameLab.style.left = `${nl}px`; nameLab.style.top = `${nt}px`; } else nameLab.hidden = true;
  // the plates under the other ideas
  for (const sl of slots) { const p = plates[sl.id], on = judging && !turning && sl.shown && sl !== f; vis(p, on); Wd.setPlate(sl, on); if (!on) continue;
    // the yellow plate is drawn in the picture under the model; the button is a clear round place over the model and its plate
    const b = pxBox(Wd.modelBox(sl)), [sx, sy] = toView(Wd.baseAnchor(sl)), sz = Math.max(70, Math.min(96, Math.max(b[2] - b[0], b[3] - b[1]) + 14));
    p.style.width = p.style.height = `${sz}px`; p.style.margin = `${-sz / 2}px 0 0 ${-sz / 2}px`; p.style.left = `${sx}px`; p.style.top = `${(b[1] + sy) / 2 + 4}px`; }
  // the two levers
  { const on = ST.step === 'post' && !ST.busy; vis(popRing, on); const [x, y] = toView(Wd.anchors.popperLever()); popRing.style.left = `${x}px`; popRing.style.top = `${y}px`; }
  { const on = judging && !turning && !!f; vis(trapRing, on); Wd.setTrapHandle(on); const [x, y] = toView(Wd.anchors.trap()); trapRing.style.left = `${x}px`; trapRing.style.top = `${y}px`; }
  // the rail's rings
  const rb = Wd.railBox(); railRings.forEach((b, i) => { const on = i < ST.rail.length && !ST.done && ST.step === 'judge' && !ST.busy; vis(b, on); const [hx, hy] = Wd.hookAt(i); b.style.left = `${hx}px`; b.style.top = `${hy + Wd.slotPx() * 0.42}px`; b.setAttribute('aria-label', ST.rail[i] ? nm(ST.rail[i]) : ''); });
  // the string of thrown-out ideas at the top right: the label, the string, the tickets in two tiers on six pegs, the counter beside it
  const sx1 = rb.x - 16, sx0 = sx1 - 6 * 66 - 70; strLab.style.left = `${sx0}px`; strLab.style.top = '10px'; strLine.style.left = `${sx0 + strLab.offsetWidth + 10}px`; strLine.style.width = `${sx1 - sx0 - strLab.offsetWidth - 10}px`; strLine.style.top = '22px';
  const showStr = ST.step === 'judge' || ST.step === 'end'; for (const e of [strLab, strLine, counter]) e.hidden = !showStr || ST.endGone;
  ST.out.forEach((id, i) => { const b = strTickets[id]; if (b.flying) return; const x0 = parseFloat(strLine.style.left) + 8 + i * 62, tier = i % 2; b.style.left = `${x0}px`; b.style.top = `${24 + tier * 64}px`; });
  counter.textContent = W.counter(ST.looked.size); counter.style.left = `${sx0 - 18 - counter.offsetWidth}px`; counter.style.top = strLab.style.top;
  placeBubble();
  // the places of the targets, for the play scripts only
  const T = window.fair.targets; T.card = mid(cardPlate); T.popper = shownEl(popRing) && popRing.style.visibility !== 'hidden' ? mid(popRing) : null; T.trap = trapRing.style.visibility !== 'hidden' ? mid(trapRing) : null;
  T.stand = standRing.style.visibility !== 'hidden' ? mid(standRing) : null; T.tab = f && !tickets[f.id].hidden && !ST.flaps.has(f.id) ? mid(tickets[f.id].querySelector('.ii-tab')) : null;
  for (const [id, b] of Object.entries(rings)) T[`ring:${id}`] = b.style.visibility !== 'hidden' ? mid(b) : null;
  for (const [id, b] of Object.entries(plates)) T[`plate:${id}`] = b.style.visibility !== 'hidden' ? mid(b) : null;
  for (const [id, b] of Object.entries(strTickets)) T[`str:${id}`] = !b.hidden ? mid(b) : null;
  ST.rail.forEach((id, i) => { T[`rail:${id}`] = mid(railRings[i]); }); for (const id of Object.keys(PARTS)) if (!ST.rail.includes(id)) T[`rail:${id}`] = null;
  if (card) for (const t of card.el.querySelectorAll('.ticket')) T[`rule:${t.dataset.rule}`] = t.classList.contains('ii-rp') ? mid(t) : null;
  for (const id of Object.keys(PARTS)) { const sl = f; T[`mid:${id}`] = sl && sourceOf(id) === sl.id && !ST.rail.includes(id) ? (() => { if (Wd.acting() && restRing[id] && restRing[id].f === sl.id) return pageXY(restRing[id].xy); const a = Wd.partAnchor(sl, id); return a ? pageXY(toView(a)) : null; })() : null; }
  T.workshop = workshopBtn && workshopBtn.isConnected ? mid(workshopBtn) : null;
  requestAnimationFrame(place);
}
requestAnimationFrame(place);
const sourceOf = (partId) => (IDEAS.find((d) => [d.parts.wayUp, d.parts.seat, ...d.parts.extras].includes(partId)) || {}).id;

// ---- the one next press: marked with .ii-next for ../../yard/click.js (the brief, step 4, "The next press") --------------------------------
function nextThing() {
  const mode = document.body.dataset.instruct; if (mode === 'on' || ST.busy || ST.done) return null;
  if (mode === 'try') return null;
  if (ST.step === 'open') return cardPlate; if (ST.step === 'post') return popRing;
  if (ST.step !== 'judge') return null;
  if (ST.picked || ST.ruleMode) return null;
  const f = frontSl();
  if (f && !ST.looked.has(f.id) && !ST.flaps.has(f.id)) return tickets[f.id].querySelector('.ii-tab');
  if (f && (ST.stamps[f.id] || []).length) return trapRing;
  if (allLooked() && canGo()) return null;   // the band's "Take my parts to the workshop"
  const start = f ? f.i : ST.front; for (let k = 1; k <= 6; k++) { const sl = slots[(start + k) % 6]; if (sl.shown && sl !== f && !ST.looked.has(sl.id)) return plates[sl.id]; }
  return null; }
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  if (workshopBtn) workshopBtn.classList.toggle('ii-still', !allLooked()); }, 120);
clickLevel({ press: '.ii-ring, .ii-plate, .ii-tab, .ii-rp, .ii-strtk, .ii-cardplate', next: '.ii-next', notNext: '.ii-choose, .ii-still',
  off: (e) => e.style.visibility === 'hidden' || e.hidden || (e.classList.contains('ii-strtk') && ST.busy) });

// ---- the band: the two buttons of a pick in the action place, and "Take my parts to the workshop" at the right end ---------------------------
let workshopBtn = null;
function band() { if (ST.step !== 'judge' || ST.done) return; const els = [];
  if (ST.picked && !ST.ruleMode && ST.picked.kind === 'part') { const a = btn(W.take, 'sun ii-choose', takePart), b = btn(W.breaks, 'sun ii-choose', askRule); els.push(a, el('span', 'ii-gap'), b); }
  if (ST.picked && !ST.ruleMode && ST.picked.kind === 'idea') els.push(btn(W.misses, 'sun ii-choose', askRuleIdea));
  if (canGo()) { if (!workshopBtn) workshopBtn = btn(W.workshop, 'sun ii-still', toWorkshop); workshopBtn.classList.toggle('ii-still', !allLooked()); els.push(el('span', 'ii-push'), workshopBtn); } else workshopBtn = null;
  setTray(els); }

// ---- step 1 and 2: the card into Popper's slot, and Popper's lever ---------------------------------------------------------------------------
async function postCard() {
  if (ST.step !== 'open' || ST.busy) return; ST.busy = true; C.moveOn++; sound('pop', { gain: 0.6 });
  const r0 = cardPlate.getBoundingClientRect(), vr = view.getBoundingClientRect(), [sx, sy] = toView(Wd.anchors.slot());
  cardPlate.classList.add('flying'); const x0 = r0.left - vr.left, y0 = r0.top - vr.top;
  await tw(0.7, (q) => { const e = q * q * (3 - 2 * q); cardPlate.style.left = `${x0 + (sx - r0.width * 0.1 - x0) * e}px`; cardPlate.style.top = `${y0 + (sy - 10 - y0) * e - Math.sin(q * Math.PI) * 60}px`; cardPlate.style.transform = `scale(${1 - 0.9 * e}) rotate(${-8 + 8 * e}deg)`; cardPlate.style.opacity = String(1 - Math.max(0, (q - 0.8) / 0.2)); });
  cardPlate.remove(); sound('rattle', { gain: 0.6 }); Wd.yard.popper.rattle(0.8); hangCard(); card.el.animate([{ transform: 'translateY(-30px) rotate(-4deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'ease-out' });
  ST.step = 'post'; Wd.yard.popper.setHandle(true); ST.busy = false; restFlo(); }
async function pullPopper(o = {}) {
  if (ST.step !== 'post' || ST.busy) return; ST.busy = true; if (!o.fast) C.moveOn++; ST.step = 'storm'; Wd.yard.popper.setHandle(false); restFlo();
  const t0 = performance.now(); await storm(o.fast); C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000); ST.busy = false; }
async function storm(fast) {
  if (fast) { for (const sl of slots) { sl.shown = true; sl.m.root.visible = true; sl.pop = 1; } return; }
  await Wd.pullPopper(); const J = Wd.F.juno; J.pose('stand');
  // six capsules, one each second; Juno counts on her fingers
  const t0 = performance.now(); const pops = [];
  for (let i = 0; i < 6; i++) { const due = t0 + i * 1000 - 600; const lag = due - performance.now(); if (lag > 0) await wait(lag / 1000);
    pops.push(Wd.capsule(slots[i])); J.RA.rotation.x = i % 2 ? -1.3 : -1.6; J.LA.rotation.x = i % 2 ? -1.6 : -1.3; J.nod(0.3); }
  await Promise.all(pops); J.pose('lean'); }

// ---- the instruction pages after the storm (step 3) ----------------------------------------------------------------------------------------------
const pg = (fn, r) => () => { const b = pxBox(fn()), vr = view.getBoundingClientRect(); return { x: vr.left + (b[0] + b[2]) / 2, y: vr.top + (b[1] + b[3]) / 2, w: b[2] - b[0] + (r || 0), h: b[3] - b[1] + (r || 0) }; };
// PROUD-PLAN round 2 item 6: the ring of instruction pages 1 and 2 is a box inside the picture, at most 440 pixels across with the ring's own edge of 10,
// centred on the thing it points at, and ending at least 8 pixels above Florence's band
const inBox = (fn, max = 440) => () => { const b = pxBox(fn()), vr = view.getBoundingClientRect(), pad = 10, cap = max - 2 * pad;
  const cx = vr.left + (b[0] + b[2]) / 2, top = vr.top + 8 + pad, bottom = vr.bottom - 8 - pad;
  const w = Math.min(cap, b[2] - b[0] + 10), h = Math.min(cap, b[3] - b[1] + 10, bottom - top); let cy = vr.top + (b[1] + b[3]) / 2;
  cy = Math.max(top + h / 2, Math.min(bottom - h / 2, cy)); return { x: cx, y: cy, w, h }; };
function stormPages(from = 0) {
  const f = () => frontSl() || slots[0];
  const railRing = () => { const b = Wd.railBox(), vr = view.getBoundingClientRect(); return { x: vr.left + b.x + b.w / 2, y: vr.top + b.y + b.h / 2, w: b.w - 6, h: b.h - 24 }; };
  const list = [
    { say: W.storm1, show: () => point(inBox(() => Wd.modelBoxAll())), hide: () => point(null) },
    { say: W.storm2, show: () => point([inBox(() => Wd.modelBox(f())), railRing, trapRing]), hide: () => point(null) },
    { say: W.storm3, show: () => { ST.trying = true; ST.tryPicked = false; markTry(true); }, hide: () => { ST.trying = false; markTry(false); unpick(); },
      tryIt: { ready: () => ST.tryPicked, showMe: () => ghost([{ at: () => mid(rings.pod) && { x: mid(rings.pod)[0], y: mid(rings.pod)[1] }, ms: 700, press: true, then: () => pickPart('pod', { demo: true }) }, { at: () => ({ x: mid(rings.pod)[0] + 90, y: mid(rings.pod)[1] + 40 }), ms: 500, after: 900, then: () => unpick() }]) } },
  ].slice(from);
  return pages(list, { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.storm.told' }); }
function markTry(on) { for (const [id, b] of Object.entries(rings)) { if (on && sourceOf(id) === (frontSl() || {}).id) b.setAttribute('data-instruct-try', ''); else b.removeAttribute('data-instruct-try'); } }

// ---- picking a part or the whole idea -------------------------------------------------------------------------------------------------------
function unpick() { const f = frontSl(); if (ST.picked && ST.picked.kind === 'part' && f) Wd.liftPart(f, ST.picked.id, false); ST.picked = null; ST.ruleMode = null; setRulePlates(false); nameLab.hidden = true; band(); }
function pickPart(id, o = {}) {
  const f = frontSl(); if (!f || ST.busy || sourceOf(id) !== f.id || ST.rail.includes(id)) return;
  if (ST.trying || o.demo) { if (ST.picked && ST.picked.id !== id) Wd.liftPart(f, ST.picked.id, false); Wd.stopAct(f); ST.picked = { kind: 'part', id }; Wd.liftPart(f, id, true); nameLab.textContent = nm(id); sound(partSoundOf(id), { gain: 0.6 }); f.inv.trick(id); if (!o.demo) ST.tryPicked = true; return; }
  if (ST.step !== 'judge') return;
  if (ST.picked && ST.picked.kind === 'part') Wd.liftPart(f, ST.picked.id, false);
  Wd.stopAct(f); ST.picked = { kind: 'part', id }; ST.ruleMode = null; setRulePlates(false); Wd.liftPart(f, id, true); f.inv.trick(id); sound(partSoundOf(id), { gain: 0.7 });
  nameLab.textContent = nm(id); look(f.id); band(); restFlo(); }
const partSoundOf = (id) => ({ balloons: 'balloons', rockets: 'rockets', spring: 'spring', crawler: 'crawler', carpet: 'carpet', hoist: 'hoist', bell: 'bell', horn: 'horn' }[id] || 'tick');
function pickIdea() { const f = frontSl(); if (!f || ST.busy || ST.step !== 'judge') return; if (ST.picked && ST.picked.kind === 'part') Wd.liftPart(f, ST.picked.id, false);
  Wd.stopAct(f); ST.picked = { kind: 'idea' }; ST.ruleMode = null; setRulePlates(false); nameLab.textContent = f.idea.name; sound('tick'); band(); restFlo(); }
function look(id) { const was = ST.looked.size; ST.looked.add(id); if (ST.looked.size !== was) counter.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 300 }); }

// ---- lifting the flap of small print ------------------------------------------------------------------------------------------------------------
function liftFlap(id) { const f = frontSl(); if (!f || f.id !== id || ST.busy || ST.step !== 'judge') return; if (ST.flaps.has(id)) return; unpick();
  ST.flaps.add(id); look(id); tickets[id].classList.add('up'); tickets[id].querySelector('.flap').setAttribute('aria-hidden', 'true'); speakable(tickets[id].querySelector('.fold')); sound('tick', { gain: 1.2 }); flo([W.small(IDEA[id].small)]);
  if (ST.flaps.size >= 3) found(DISCOVERIES, 'storm.assume', { at: tickets[id].querySelector('.fold') }); band(); }

// ---- taking a part for the rail -----------------------------------------------------------------------------------------------------------------
async function takePart() { const f = frontSl(); if (!f || !ST.picked || ST.picked.kind !== 'part' || ST.busy) return; const id = ST.picked.id;
  if (ST.rail.length >= 8) { const rb = Wd.RAIL; ST.busy = true; sound('clank', { gain: 0.6 }); await tw(0.4, (q) => { rb.shake = Math.sin(q * 30) * 6 * (1 - q); }); ST.busy = false; flo(W.full); return; }
  C.decisions++; Wd.liftPart(f, id, false); const from = Wd.partAnchor(f, id); ST.picked = null; ST.rail.push(id); Wd.setPale(f.inv.parts[id], true); nameLab.hidden = true; band();
  ST.busy = true; await Wd.hang(id, ST.rail.length - 1, from); ST.busy = false;
  const ideasOnRail = new Set(ST.rail.map(sourceOf)); if (ideasOnRail.size >= 2) { found(DISCOVERIES, 'storm.combine', { at: pageXY([Wd.railBox().x + 40, Wd.hookAt(ST.rail.length - 1)[1] + 20]) }); remark('mix', W.junoMix); }
  if (id === 'hoist') remark('hoist', W.junoHoist);
  band(); restFlo(); }
async function sendBack(i) { const id = ST.rail[i]; if (!id || ST.busy || ST.step !== 'judge') return; C.decisions++; ST.busy = true; unpick();
  const h = Wd.hung.find((x) => x.id === id), sl = slotOf(sourceOf(id)); const to = sl.shown ? Wd.partAnchor(sl, id) || Wd.baseAnchor(sl) : Wd.anchors.globe();
  ST.rail.splice(i, 1); Wd.restack(); band(); if (h) await Wd.unhang(h, to); Wd.setPale(sl.inv.parts[id], false); Wd.restack(); ST.busy = false; restFlo(); }

// ---- pointing at a rule ---------------------------------------------------------------------------------------------------------------------------
function askRule() { if (!ST.picked || ST.busy) return; ST.ruleMode = 'part'; setRulePlates(true); band(); flo(W.whichRule); }
function askRuleIdea() { if (!ST.picked || ST.busy) return; ST.ruleMode = 'idea'; setRulePlates(true); band(); flo(W.whichRule); }
async function clickRule(r) { const f = frontSl(); if (!ST.ruleMode || !f || ST.busy) return; C.decisions++; const idea = f.idea;
  if (ST.ruleMode === 'part') { const id = ST.picked.id;
    if (['quiet', 'gentle', 'stairs'].includes(r) && partBreaks(id, r)) { setRulePlates(false); ST.ruleMode = null; ST.busy = true; Wd.liftPart(f, id, false); band(); const t0 = performance.now();
      if (r === 'quiet') await Wd.soundRings(f, id); else if (r === 'gentle') await Wd.bounceOff(f); else await Wd.stuckOnStairs(f, id);
      C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000); addStamp(f.id, { rule: r, kind: 'break', part: id }); ST.busy = false; ST.picked = null; nameLab.hidden = true;
      flo([`${doesPhrase(id, r)}. ${W.says(r)}`]); band(); return; }
    Wd.shakePart(f, id); sound('bonk', { gain: 0.2, toy: true });
    if (r === 'sparkly' || r === 'fast') { flo(W.whichRule); return; }
    setRulePlates(false); ST.ruleMode = null; band(); flo(notTrue(id, r, idea)); return; }
  // the whole idea: it keeps or misses "sparkle" and "fast" as a whole
  if ((r === 'sparkly' || r === 'fast') && ideaMisses(idea.parts, r)) { setRulePlates(false); ST.ruleMode = null; ST.busy = true; band(); const t0 = performance.now();
    if (r === 'sparkly') await Wd.dullShake(f); else await Wd.slowGo(f); C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000);
    addStamp(f.id, { rule: r, kind: 'miss' }); ST.busy = false; ST.picked = null; nameLab.hidden = true; flo([W.says(r)]); band(); return; }
  Wd.dullShake(f); sound('bonk', { gain: 0.2, toy: true });
  if (r === 'sparkly' || r === 'fast') { flo(W.whichRule); return; }
  setRulePlates(false); ST.ruleMode = null; ST.picked = null; nameLab.hidden = true; band(); flo(W.pointPart); }
function addStamp(id, s) { const list = ST.stamps[id] || (ST.stamps[id] = []); look(id); if (list.some((x) => x.rule === s.rule && x.kind === s.kind)) { drawStamps(id); return; } list.push(s); drawStamps(id);
  const e = tickets[id].querySelector('.stamps').lastElementChild; if (e) e.animate([{ transform: 'scale(1.8) rotate(-12deg)', opacity: 0 }, { transform: 'scale(.94) rotate(-3deg)', opacity: 1, offset: 0.7 }, { transform: 'rotate(-3deg)' }], { duration: 300, easing: 'ease-in' });
  sound('bonk', { gain: 0.5 }); }

// ---- the trapdoor, the string, and bringing an idea back -------------------------------------------------------------------------------------
async function throwOut() { const f = frontSl(); if (!f || ST.busy || ST.step !== 'judge') return; C.decisions++; unpick(); ST.busy = true; const id = f.id; look(id);
  const stamped = (ST.stamps[id] || []).length > 0; const t = tickets[id], tr = t.getBoundingClientRect(), vr = view.getBoundingClientRect();
  Wd.stopAct(f); await Wd.drop(f);
  // its ticket flies up to a peg on the string
  ST.out.push(id); const s = strTickets[id]; drawStrMarks(id); s.hidden = false; s.flying = true; const i = ST.out.length - 1, tx = parseFloat(strLine.style.left) + 8 + i * 62, ty = 24 + (i % 2) * 64;
  const x0 = tr.left - vr.left, y0 = tr.top - vr.top; t.hidden = true;
  if (stamped) found(DISCOVERIES, 'storm.reject', { at: pageXY([tx + 50, ty + 30]) });
  await tw(0.6, (q) => { const e = q * q * (3 - 2 * q); s.style.left = `${x0 + (tx - x0) * e}px`; s.style.top = `${y0 + (ty - y0) * e - Math.sin(q * Math.PI) * 40}px`; s.style.transform = `rotate(${(1 - e) * 10}deg)`; });
  s.style.transform = ''; s.flying = false; sound('tick');
  if (id === 'rocketKennel') remark('rocket', W.junoRocket), junoClutch();
  // the table turns to the next idea still on it
  const nxt = [1, 2, 3, 4, 5].map((k) => slots[(f.i + k) % 6]).find((sl) => sl.shown);
  if (nxt) { ST.turning = true; await Wd.turnTo(nxt); ST.front = nxt.i; ST.turning = false; }
  ST.busy = false; band(); restFlo(); }
function drawStrMarks(id) { const m = strTickets[id].querySelector('.marks'); m.innerHTML = ''; for (const st of ST.stamps[id] || []) { const e = el('span', 'mk', CROSS); m.append(e); } }
async function bringBack(id) { if (ST.busy || ST.step !== 'judge' || !ST.out.includes(id)) return; C.decisions++; unpick(); ST.busy = true; const sl = slotOf(id);
  ST.out.splice(ST.out.indexOf(id), 1); strTickets[id].hidden = true; ST.turning = true; await Wd.turnTo(sl); ST.front = sl.i; ST.turning = false; await Wd.rise(sl); ST.busy = false; band(); restFlo(); }
async function bringFront(id) { if (ST.busy || ST.step !== 'judge') return; const sl = slotOf(id); if (!sl.shown || sl === frontSl()) return; unpick(); ST.busy = true; ST.turning = true; const f = frontSl(); if (f) Wd.stopAct(f);
  await Wd.turnTo(sl); ST.front = sl.i; ST.turning = false; ST.busy = false; band(); restFlo(); }
function junoClutch() { const J = Wd.F.juno; J.pose('stand'); J.LA.rotation.x = J.RA.rotation.x = -2.7; J.LA.rotation.z = 0.3; J.RA.rotation.z = -0.3; setTimeout(() => J.pose('lean'), 1800); }

// ---- the front model acts out Popper's claim again and again, while nothing is picked --------------------------------------------------------
(async function actLoop() { for (;;) { await wait(1.4); const f = frontSl(); if (ST.step === 'judge' && f && !ST.busy && !ST.picked && !ST.hoverRing && !ST.done && document.body.dataset.instruct !== 'try') await Wd.act(f); } })();

// ---- step 6 and 7: the parts go to the workshop --------------------------------------------------------------------------------------------------
async function toWorkshop() { if (!canGo() || ST.busy || ST.done) return; C.moveOn++; ST.done = true; ST.busy = true; unpick(); setTray([]); workshopBtn = null; ST.step = 'end';
  const storm = { flaps: [...ST.flaps], stamps: Object.fromEntries(Object.entries(ST.stamps).map(([k, v]) => [k, v.map((s) => s.rule)])), rail: [...ST.rail], out: [...ST.out] };
  const prev = record.get('storm'); storm.first = prev && prev.first ? prev.first : { rail: [...ST.rail], out: [...ST.out] }; record.put('storm', storm);
  const ideas = new Set(ST.rail.map(sourceOf)).size; flo(W.end(ST.rail.length, ideas, ST.out.length));
  for (const t of Object.values(tickets)) t.hidden = true;
  // PROUD-PLAN item 5: the ideas still on the table drop back into the globe, and the kept parts stay on their hooks and the thrown-out drawings on
  // their line until the child presses "Go to the yard map"; only then does Juno carry the rail out and the drawings fly out through the flap
  const J = Wd.F.juno; const j0 = J.root.position.clone();
  const flyOut = ST.out.map((id) => strTickets[id]);
  await Wd.swallow();
  ST.busy = false;
  try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  let leaving = false;
  setTray([el('span', 'ii-push'), btn(NEXT || W.map, 'sun', async () => { if (leaving) return; leaving = true; C.moveOn++; J.pose('hold');
    await Promise.all([
      tw(1.4, (q) => { Wd.RAIL.lift = q * q * (view.clientHeight + 40); J.root.position.x = j0.x + Math.sin(q * Math.PI) * 0.05; }),
      tw(1.2, (q) => { flyOut.forEach((b, i) => { b.style.transform = `translate(${-q * 260 - i * 20}px, ${-q * 200}px) rotate(${q * 20}deg) scale(${1 - 0.6 * q})`; b.style.opacity = String(1 - q); }); }),
    ]);
    flyOut.forEach((b) => { b.hidden = true; }); ST.endGone = true;
    try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'next', part: PART }, '*'); else location.href = '../../game/index.html'; } catch (e) { /* nothing */ } })]); }

// ---- starting the level, or opening it at one step (?at=) ---------------------------------------------------------------------------------------
async function begin() {
  const at = AT || 'open';
  if (at === 'open') { ST.step = 'open'; restFlo(); return; }
  cardPlate.remove(); hangCard(); ST.step = 'post'; Wd.yard.popper.setHandle(true); restFlo(); if (at === 'post') return;
  if (at === 'storm') { await pullPopper({ fast: false }); await afterStorm(0); return; }
  await pullPopper({ fast: true });
  if (at.startsWith('storm.')) { await afterStorm(Math.max(0, +at.split('.')[1] - 1)); return; }
  ST.step = 'judge'; restFlo(); band();
  const R = slotOf('rocketKennel');
  if (at === 'front1') { Wd.setFront(slotOf('skySausage')); ST.front = 1; ST.looked.add('rocketKennel'); ST.flaps.add('rocketKennel'); tickets.rocketKennel.classList.add('up'); restFlo(); return; }
  if (at === 'flap') { liftFlap('rocketKennel'); return; }
  if (at === 'pick') { pickPart('rockets'); return; }
  if (at === 'rule') { pickPart('rockets'); askRule(); return; }
  if (at === 'stamp') { ST.flaps.add('rocketKennel'); tickets.rocketKennel.classList.add('up'); pickPart('rockets'); addStamp('rocketKennel', { rule: 'quiet', kind: 'break', part: 'rockets' }); ST.picked = null; flo([`${doesPhrase('rockets', 'quiet')}. ${W.says('quiet')}`]); band(); return; }
  if (at === 'out') { ST.flaps.add('rocketKennel'); tickets.rocketKennel.classList.add('up'); addStamp('rocketKennel', { rule: 'quiet', kind: 'break', part: 'rockets' }); await throwOut(); return; }
  if (at === 'rail' || at === 'end') { const ready = record.READY.storm; for (const id of IDEAS.map((d) => d.id)) look(id);
    for (const id of ready.rail) { ST.rail.push(id); Wd.setPale(slotOf(sourceOf(id)).inv.parts[id], true); Wd.hang(id, ST.rail.length - 1, null); }
    for (const id of ready.out) { const sl = slotOf(id); sl.shown = false; sl.m.root.visible = false; ST.out.push(id); drawStrMarks(id); strTickets[id].hidden = false; }
    const sky = slotOf('skySausage'); Wd.setFront(sky); ST.front = sky.i; restFlo(); band(); if (at === 'end') { await wait(0.8); await toWorkshop(); } return; }
}
async function afterStorm(from) { ST.step = 'storm'; restFlo(); await stormPages(from); ST.step = 'judge'; restFlo(); band(); }
// a straight play: the storm leads into the pages
const _pull = pullPopper; popRing.onclick = async () => { if (ST.step !== 'post' || ST.busy) return; await _pull(); await afterStorm(0); };
// nothing starts behind the page: the level begins once the page has drawn
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
