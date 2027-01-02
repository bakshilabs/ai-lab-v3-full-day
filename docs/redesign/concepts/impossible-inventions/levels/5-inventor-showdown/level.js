// Inventor Showdown, level 5 of Impossible Inventions (levels/5-inventor-showdown/BRIEF.md), built on the shared yard (../../yard/) and the level kit.
// At the real tower at 18:30 the child runs the invention with the real dog (or Tin Pickle, when it is not safe for Pickle), hears three requests that pull
// in three directions, may check each against the brief and try each on the tower, keeps or takes off each change, and then defends the invention by
// tying a ribbon from each request that was turned down to the rule or the photograph that answers it. The judges' board and the rosette close it.
// Every sentence comes from the brief or ../../WORDS-WRITTEN.md (or, for a few forms, the earlier levels' written sentences); the sentences still
// missing are listed in ../../game/NEW-WORDS.md and their places use the nearest written sentence.
import { btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view, THREE, cam } from '../../../level-kit/stage.js';
// the engagement pieces (docs/redesign/engagement/BUILD-PLAN.md, section 2.8: II-4 and the music)
import { unitFor } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';
import { wave } from '../../../engage/wave.js';
import { sfx } from '../../../engage/sound.js';
import { heldBreath, bright, breath, music, after } from '../../yard/tune.js';
import { pages, point, ghost, hold } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../yard/discoveries.js';
import { speakable } from '../../../explorer/speak.js';
import * as record from '../../yard/record.js';
import { alive } from '../../yard/alive.js';
import { clickLevel } from '../../yard/click.js';
import { sound, ambience, partSound } from '../../yard/yard-sound.js';
import { PARTS, facts, egg, breaks, meets, withChange, canAdd, partBreaks, loudParts, POPPER_PARTS, MAX_EXTRAS } from '../../yard/judge.js';
import { briefCard, RULE_WORDS } from '../../yard/brief-card.js';
import { COL } from '../../yard/mats.js';
import { makeWorld, toView, DUR } from './scene.js';

const PART = '5-inventor-showdown', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 8, town: 'Impossible Inventions', level: 'Inventor Showdown', label: '' });

// ---- the words: the brief's own; the forms made from the brief's examples are listed in game/NEW-WORDS.md (Inventor Showdown) ---------------------
const W = {
  fizzOpen: 'And now, on the real tower, with the real dog!',
  open: 'This is the real thing. Press the starter and see how your invention does.',
  double: 'This time it plays at double speed.',
  rideFirst: 'Your invention is setting off up the tower with its passenger.',
  notMine: 'Not with my Pickle in it. Tin Pickle first.',
  req1: 'Three people, three requests. You cannot please all of them.',
  req2: 'You can check any request against your brief, and you can try it on the tower before you decide.',
  check: 'Check it against my brief', tryIt: 'Try this', keep: 'Keep it', takeOff: 'Take it off again', changeSelf: 'Change a part myself', mine: 'This is my invention',
  juno: 'It is so slow! Fit the rocket boosters. The crowd will go wild!', junoOk: 'Now that is an invention. Do not change a thing!',
  fizzHorn: 'It is rather plain, darling. Fit the horn, so that the whole fair hears it arrive.', fizzGlitter: 'Now give it sparkle, darling. Fit the glitter trail.', fizzOk: 'Magnificent. I would not change a thing.',
  nan: { lift: 'It never left the ground with him in it.', hold: 'He came out half-way up. If that had been my Pickle!', gentle: 'That is far too bumpy for his long back.', quiet: 'It frightened him. He will not go near it.',
    stairs: 'Mr Bao cannot get down his own stairs. Nor can I.', dry: 'He was soaked by the time he reached the top.', step: 'It works. But there will be nobody here to lift him in every evening, and I must not. Could it have a low step?', ok: 'It is just right. I would not change a thing.' },
  breaksN: (name, n, list) => `${name} would break ${n} of your rules: ${list}.`, breaksNone: 'This breaks no rule on your brief.',
  aboutRule: (r) => `This is about your rule: ${r}.`, aboutNeed: 'This is about what Pickle needs: to get up to the loft.', noRule: 'Your brief has no rule about this.', addRule: 'Add this rule',
  noPlace: 'There is no free place for an extra.', weigh: (w, way, c) => `Weight ${w}. ${way} can carry ${c}.`,
  room: 'Your brief holds three rules. Click the one that should make room, or keep your brief as it is.', keepBrief: 'Keep my brief as it is',
  fizzDef: 'Inventor! People asked for changes that you did not make. Tell the fair why.',
  def1: 'Answer each request with evidence. Click a request, and then click the rule or the photograph that answers it.',
  junoHeld: 'All right. Rockets and long backs do not mix. It is still slow.', fizzHeld: 'Quiet. For a dog. Well, I suppose it is his lift.',
  slipStairs: 'The rule about the stairs does not answer Juno. What would rocket boosters do to Pickle?',
  nothing: (who, thing, her) => `Nothing on your brief answers ${who} yet, and you have no photograph of ${thing}. You could try ${her} and keep the photograph, or add a rule.`,
  nanSlip: 'That does not help Pickle, dear.', nanFlo: 'Nan Dot’s request is about the one the invention is for. You can go back and change the invention, or leave her request unanswered.',
  goBack: 'Go back to the requests', leave: 'Leave it unanswered', hear: 'Hear the result',
  forPickle: 'For Pickle the dog', rodeIt: 'Pickle rode it.', onlyTin: 'Only Tin Pickle could ride it.', needs: 'Needs to get up to the loft', lifted: 'It lifted him to the loft.',
  rosette: { made: 'Made for Pickle', brief: 'Meets its brief', workshop: 'Still in the workshop' },
  fizzMade: 'It is not the grandest thing at the fair. It is the one that does its job.', nanMeets: 'It does everything your card says. The card never said he must stay dry.',
  fizzWorkshop: 'Every inventor on the Wall of Glorious Flops came back and tried again.',
  map: 'Go to the yard map', yardMap: 'Yard map',
  // the ride's evidence, as the brief's examples and the Crash Dome's written plate sentences give them
  rodeUp: 'Pickle rode up to the loft.', gusLift: 'Gus had to lift him in.', ranOff: 'The rain ran off the umbrella.', soaked: 'He got soaked.', tinRode: 'Tin Pickle rode.',
  smashEars: 'The egg smashed and his ears sprang up.', underBench: 'Pickle is under the bench.',
  egg: { whole: 'The egg is whole.', cracked: 'The egg is cracked.', smashed: 'The egg is smashed.' }, loud: 'His ears sprang up. It is loud.', quietEars: 'His ears stayed down. It is quiet.', fell: 'He fell out.',
  rocketsCap: 'With the rocket boosters: Pickle hid, and the egg smashed.',
  testAgain: 'Test it again', leaveIt: 'Leave it as it is', oneAtATime: 'One change at a time, so that we know what made the difference.', rows: { ways: 'Ways up', seats: 'Seats', extras: 'Extras' },
};
const RULE_NAME = { quiet: 'quiet', gentle: 'gentle', stairs: 'stairs free', sparkly: 'sparkly', fast: 'fast' };
const WHO_NAME = { juno: 'Juno', fizz: 'Ms Fizz', nan: 'Nan Dot' };
const nm = (id) => PARTS[id].name, low = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const joinList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const clone = (v) => JSON.parse(JSON.stringify(v));

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------
const mark = record.get('mark'); let brief = record.get('brief');
const build0 = record.get('build'); const crash0 = record.get('crash');
// the invention as the Crash Dome left it: the build field is the one copy (record.setBuild); the ready-made value is the Crash Dome's
const startInv = (() => { const raw = (() => { try { return JSON.parse(localStorage.getItem(record.KEY) || '{}'); } catch (e) { return {}; } })(); const b = raw.build && raw.build.wayUp ? raw.build : (crash0 && crash0.build) || build0;
  return { wayUp: b.wayUp || 'hoist', seat: b.seat || null, extras: [...(b.extras || [])].filter((e) => PARTS[e]) }; })();
const nameOf = () => { const n = build0.name || ['Sausage', 'Lift']; return `The ${n[0]} ${n[1]}`; };
const prevShow = (() => { try { const r = JSON.parse(localStorage.getItem(record.KEY) || '{}'); return r.showdown && typeof r.showdown === 'object' ? r.showdown : null; } catch (e) { return null; } })();
const ST = { step: 'open', view: 'tower', inv: clone(startInv), busy: false, rides: 0, photos: [], reqs: [], checked: new Set(), tried: new Set(), trying: null, stepAsked: false,
  tries: [], ties: [], unanswered: [], rounds: [], def: null, holding: false, told: false, final: null, rosette: null, repeatSaid: false, firstWritten: false, standing: null, room: null, change: null };
const C = { moveOn: 0, decisions: 0, pagePresses: 0, longestWait: 0, firstAction: null, t0: performance.now() };
window.fair = { get step() { return ST.step; }, record: () => record.read(), counts: C, targets: {}, state: ST, part: PART };

// ---- the world ------------------------------------------------------------------------------------------------------------------------------
const Wd = makeWorld({ paint: mark.paint, stamp: mark.stamp, name: nameOf() });
setScene(Wd.s); start();
const bursts = makeBursts(THREE, Wd.s.scene); { const own = Wd.s.tick; Wd.s.tick = (t, dt) => { own(t, dt); bursts.tick(dt); }; }
const life = alive(Wd.yard, { busy: () => ST.busy || ST.view === 'change' });
window.fair.boxes = () => Wd.measure();
const layer = document.createElement('div'); layer.id = 'ii'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.yardMap, label: W.yardMap, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
// Florence's discovery glass in her band; the slip rises at the top left beside the round map button, because the starter, the crowd and the buttons
// of the change view lie along the bottom
glass(DISCOVERIES, { slip: 'top' });
const PAINT = COL.paints[mark.paint] || COL.paints.teal;
document.documentElement.style.setProperty('--ss-ribbon', PAINT);

// ---- Florence's words, and the speech bubbles of the people ------------------------------------------------------------------------------------
let floNow = [];
const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
const bubs = {};
function bubble(who, text, o = {}) { closeBubble(who); const b = el('div', 'ii-bub'); b.textContent = text; b.dataset.who = who; b._at = performance.now(); b._stay = !!o.stay; layer.append(b); bubs[who] = b; placeBubbles(); }
function closeBubble(who) { if (who) { if (bubs[who]) bubs[who].remove(); delete bubs[who]; return; } for (const k of Object.keys(bubs)) closeBubble(k); }
const HEAD = { gus: () => Wd.anchors.gus(), nan: () => Wd.anchors.nan(), juno: () => Wd.anchors.juno(), fizz: () => Wd.anchors.fizz() };
function placeBubbles() { const Wv = view.clientWidth, vr = view.getBoundingClientRect(); const keep = [card.el, ...cardEls(), rail, boardEl, ...knots.children, ...document.querySelectorAll('.ss-card .plate')].filter(   /* round 4: the ribbons' knots and the cards' plates too */(e) => e && e.offsetParent !== null && e.style.visibility !== 'hidden' && e.getBoundingClientRect().width > 0).map((e) => { const r = e.getBoundingClientRect(); return { l: r.left - vr.left - 6, r: r.right - vr.left + 6, t: r.top - vr.top - 6, b: r.bottom - vr.top + 8 }; });
  const taken = []; for (const [who, b] of Object.entries(bubs)) { const [x, y] = toView(HEAD[who]()), w = b.offsetWidth, h = b.offsetHeight; let left = Math.max(8, Math.min(Wv - w - 8, x - w / 2)), top = Math.max(6, y - h - 12);
    // PROUD-PLAN item 1: in the ride view the speaker can be out of the picture; the bubble then stands at the top right with no tail, clear of the map button and the card
    const far = !(x > 0 && x < Wv && y > 0 && y < view.clientHeight + 40); b.classList.toggle('far', far); if (far) { left = Wv - w - 16; top = 16 + taken.filter((k) => k.far).reduce((a, k) => a + k.b - k.t + 6, 0); b.style.left = `${left}px`; b.style.top = `${top}px`; taken.push({ l: left - 4, r: left + w + 4, t: top - 4, b: top + h + 4, far: true }); continue; }
    const clash = (L, Tp, list) => list.find((k) => L < k.r && L + w > k.l && Tp < k.b && Tp + h > k.t); let up = false;
    for (let i = 0; i < 5; i++) { const hit = clash(left, top, [...keep, ...taken]); if (!hit) break; if (hit.r + w + 8 < Wv && Math.abs(hit.r - x) < w) left = hit.r + 4; else { top = hit.b; up = top > y - h / 2; } }
    b.style.left = `${left}px`; b.style.top = `${top}px`; b.classList.toggle('up', up); b.style.setProperty('--tail', `${Math.max(16, Math.min(w - 16, x - left))}px`); taken.push({ l: left - 4, r: left + w + 4, t: top - 4, b: top + h + 4 }); } }
// a remark stays until the child's next press on anything; the first press starts the evening's sounds
document.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (C.firstAction === null) { C.firstAction = (performance.now() - C.t0) / 1000; ambience('sunset'); }
  for (const [k, b] of Object.entries(bubs)) if (!b._held && !b._stay && performance.now() - b._at > 150) closeBubble(k);
  if (bigPhoto && !e.target.closest('.ss-photo')) closeBig(); }, true);
C.pageLog = []; document.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-instruct]'); if (t) { C.pagePresses++; C.pageLog.push(t.dataset.instruct); } }, true);
async function heldBy(who, text) { bubble(who, text); bubs[who]._held = true; ST.holding = true; band(); await hold(floNow, { say: (ps) => says(ps), tray: setTray, button: btn }); closeBubble(who); ST.holding = false; }
async function heldFlo(text) { ST.holding = true; band(); await hold([text], { say: (ps) => flo(ps), tray: setTray, button: btn }); ST.holding = false; }

// ---- the brief card at the top left, below the round map button, and the photograph rail under it ---------------------------------------------
const card = briefCard(layer, brief, { paint: mark.paint, width: 228 }); card.el.classList.add('ss-hung');
const rail = el('div', 'ss-rail'); layer.append(rail); life.label(rail);
// in the defence a rule ticket is the end of a ribbon
card.el.addEventListener('click', (e) => { const t = e.target.closest('.ticket'); if (!t || !ST.def || !ST.def.sel) return; tie({ kind: 'rule', id: t.dataset.rule }); });
let bigPhoto = null;
// the three request cards, the ribbons, the judges' board and the rosette
const reqEls = {}; for (const who of ['juno', 'nan', 'fizz']) { const c = el('div', 'ss-card'); c.dataset.who = who; c.innerHTML = `<b class="nm ii-told"></b><div class="paper"><p class="words"></p><p class="line"></p><div class="btns"></div></div><i class="plate"></i>`;
  c.querySelector('.nm').textContent = WHO_NAME[who]; c.addEventListener('click', (e) => { if (e.target.closest('button')) return; clickCard(who); }); layer.append(c); speakable(c); reqEls[who] = c; }
const cardEls = () => Object.values(reqEls).filter((c) => c.style.visibility !== 'hidden');
const ribbons = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ribbons.setAttribute('class', 'ss-ribbons'); layer.append(ribbons);
const knots = el('div', 'ss-knots'); layer.append(knots);
const boardEl = el('div', 'ss-board'); boardEl.innerHTML = '<i class="leg l"></i><i class="leg r"></i><div class="sheet"></div>'; layer.append(boardEl); life.label(boardEl);
const rosetteEl = el('div', 'ss-rosette'); rosetteEl.innerHTML = '<i class="tails"></i><div class="disc"><span></span></div>'; layer.append(rosetteEl);
// the invention's own starter at its foot: the winch key, the launch cord or the starting handle, on a yellow plate
const starter = el('button', 'ss-starter'); starter.setAttribute('aria-label', 'starter'); starter.onclick = () => pressStarter(); layer.append(starter);
const SVG = { key: '<svg viewBox="0 0 100 100"><g class="spin"><rect x="45" y="44" width="10" height="40" rx="4" fill="#3a3f4a"/><circle cx="33" cy="34" r="15" fill="none" stroke="#a6744a" stroke-width="9"/><circle cx="67" cy="34" r="15" fill="none" stroke="#a6744a" stroke-width="9"/></g></svg>',
  cord: '<svg viewBox="0 0 100 100"><path d="M50 10 C 40 30, 62 40, 50 62" fill="none" stroke="#d9c49a" stroke-width="6"/><g class="spin"><circle cx="50" cy="72" r="16" fill="none" stroke="#c8343a" stroke-width="9"/></g></svg>',
  handle: '<svg viewBox="0 0 100 100"><g class="spin"><rect x="44" y="20" width="12" height="44" rx="4" fill="#3a3f4a"/><rect x="44" y="54" width="34" height="10" rx="4" fill="#3a3f4a"/><rect x="70" y="58" width="12" height="26" rx="5" fill="#a6744a"/></g><circle cx="50" cy="26" r="9" fill="#5a616e"/></svg>' };
const starterKind = () => (ST.inv.wayUp === 'hoist' ? 'key' : ['rockets', 'balloons', 'spring'].includes(ST.inv.wayUp) ? 'cord' : 'handle');
// the change view: Gus's cart of spares opened out as a pegboard, and a ring on each place of the invention (as in the Crash Dome)
const wall = el('div', 'ct-wall'); layer.append(wall);
const spares = {}; let PICS = {};
const places = {}; for (const p of ['way', 'seat', 'x0', 'x1', 'x2']) { const r = el('button', `ct-place${p === 'way' || p === 'seat' ? '' : ' small'}`); r.dataset.place = p; r.setAttribute('aria-label', p); r.onclick = () => clickPlace(p); layer.append(r); places[p] = r; }
const roomPlates = {};

// ---- placing everything over the picture, every frame -----------------------------------------------------------------------------------------------
const mid = (e) => { const r = e.getBoundingClientRect(); return r.width ? [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)] : null; };
const vis = (e, on) => { e.style.visibility = on ? '' : 'hidden'; };
const shown = (e) => e && e.style.visibility !== 'hidden' && !e.hidden && e.isConnected && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none';
const relBox = (e) => { const r = e.getBoundingClientRect(), v = view.getBoundingClientRect(); return { l: r.left - v.left, t: r.top - v.top, r: r.right - v.left, b: r.bottom - v.top, w: r.width, h: r.height }; };
function place() {
  const Wv = view.clientWidth, Hv = view.clientHeight, sc = Hv / 520, tower = ST.view === 'tower', faces = ST.view === 'faces', chg = ST.view === 'change';
  document.body.dataset.ssView = ST.view; document.body.dataset.ssStep = ST.step;
  // the brief card and the rail: the card at the top left in every view but the change view; the rail under it in the faces view
  vis(card.el, !chg && !ST.roll && ST.step !== 'end'); vis(rail, faces && ST.photos.length > 0);
  if (faces) { const cb = relBox(card.el); rail.style.left = '16px'; rail.style.top = `${cb.b + 10}px`; rail.style.width = '228px'; }
  // the request cards: each above its speaker's head, all beginning 132 pixels from the top, so that the tower's clock shows above them
  const xs = { juno: Wd.anchors.junoFace, nan: Wd.anchors.nanFace, fizz: Wd.anchors.fizzFace }; const left0 = 260;
  const order = ['juno', 'nan', 'fizz']; let prevR = left0 - 14;
  for (const who of order) { const c = reqEls[who]; const on = faces && ST.reqs.length && !ST.busy && !(ST.def && ST.def.folded.has(who)); vis(c, on); if (!on) continue;
    const w = c.offsetWidth; const [hx] = toView(xs[who]()); let L = Math.max(prevR + 14, Math.min(Wv - w - 14, hx - w / 2)); c.style.left = `${L}px`; c.style.top = '132px';   /* PROUD-PLAN item 16: just below the tower's clock */ c.style.setProperty('--tail', `${Math.max(24, Math.min(w - 24, hx - L))}px`); prevR = L + w; }
  // the ribbons: from the knot under the request card to the ticket or the photograph, through the clear band between the cards and the heads
  drawRibbons();
  // the starter at the invention's foot
  { const [x, y] = toView(Wd.anchors.starter()); const s = Math.round(74 * Math.max(1, sc)); starter.style.width = starter.style.height = `${s}px`; starter.style.left = `${Math.max(8, Math.min(Wv - s - 8, x - s / 2))}px`; starter.style.top = `${Math.max(8, Math.min(Hv - s - 8, y - s / 2 + 34 * sc))}px`;
    const k = starterKind(); if (starter.dataset.kind !== k) { starter.dataset.kind = k; starter.innerHTML = SVG[k]; } vis(starter, tower && canStart()); }
  // the judges' board on its easel and the rosette at the right-hand end of the name board, clear of the name, the faces and the lower edge
  if (shown(boardEl)) { boardEl.style.right = `${Math.round(24 * sc)}px`; boardEl.style.top = `${Math.round(70 * sc)}px`; }
  if (shown(rosetteEl)) { const [x, y] = toView(Wd.anchors.board()); rosetteEl.style.left = `${x + 150 * Wv / 1280}px`; rosetteEl.style.top = `${y - 25 * Wv / 1280}px`; }
  // the change view's pegboard and the rings on the places of the invention
  vis(wall, chg && !ST.busy); if (chg) { wall.style.right = `${16 * sc}px`; wall.style.top = `${10 * sc}px`; }
  const held = ST.change && ST.change.held, hk = held ? PARTS[held].kind : null; const pxy = chg ? Wd.placeXY() : {};
  for (const [p, r] of Object.entries(places)) { const xy = pxy[p]; if (!xy) { vis(r, false); continue; } r.style.left = `${xy[0]}px`; r.style.top = `${xy[1]}px`;
    const kind = p === 'way' ? 'way' : p === 'seat' ? 'seat' : 'extra'; const filled = !!placeHas(p); const on = chg && !ST.busy && ((hk && hk === kind) || (!hk && filled)); vis(r, on); r.classList.toggle('filled', filled); r.classList.toggle('target', !!hk && hk === kind);
    if (kind === 'extra') { const want = placeHas(p) || ''; if (r.dataset.has !== want) { r.dataset.has = want; r.innerHTML = want && PICS[want] ? `<img alt="" src="${PICS[want]}">` : ''; } } }
  for (const [r, b] of Object.entries(roomPlates)) { const t = card.el.querySelector(`.ticket[data-rule="${r}"]`); if (!t) continue; const tb = relBox(t); Object.assign(b.style, { left: `${tb.l - 4}px`, top: `${tb.t - 4}px`, width: `${tb.w + 8}px`, height: `${tb.h + 8}px` }); }
  // the yellow plates over the rule tickets during the defence
  for (const t of card.el.querySelectorAll('.ticket')) t.classList.toggle('ss-tie', !!(ST.def && ST.view === 'faces'));
  markCard();
  placeBubbles(); placeBig();
  // the places of the targets, for the play scripts only
  const T = window.fair.targets; for (const k of Object.keys(T)) delete T[k];
  T.starter = shown(starter) ? mid(starter) : null;
  for (const who of order) { const c = reqEls[who]; T[`card:${who}`] = shown(c) ? mid(c.querySelector('.paper')) : null; for (const b of c.querySelectorAll('button')) if (shown(c) && b.dataset.act) T[`${b.dataset.act}:${who}`] = mid(b); }
  for (const t of card.el.querySelectorAll('.ticket')) T[`rule:${t.dataset.rule}`] = mid(t);
  [...rail.querySelectorAll('.ss-photo')].forEach((p, i) => { T[`photo:${i}`] = shown(rail) ? mid(p) : null; T[`photo:${p.dataset.key}`] = shown(rail) ? mid(p) : null; });
  for (const k of knots.children) T[`knot:${k.dataset.who}`] = mid(k);
  for (const [id, b] of Object.entries(spares)) T[`spare:${id}`] = shown(wall) && !b.classList.contains('gone') ? mid(b) : null;
  for (const [p, r] of Object.entries(places)) T[`place:${p}`] = shown(r) ? mid(r) : null;
  for (const [r, b] of Object.entries(roomPlates)) T[`room:${r}`] = mid(b);
  T.empty = [Math.round(view.getBoundingClientRect().left + Wv * 0.5), Math.round(view.getBoundingClientRect().top + Hv * 0.55)];
  requestAnimationFrame(place); }
requestAnimationFrame(place);

// ---- the result of a ride (one object; every sentence, caption, line and mark is made from it) --------------------------------------------------
function result(inv) { const f = facts(inv); const rider = f.lifts && f.holds && f.gentle && f.quiet ? 'pickle' : 'tin';
  return { inv: clone(inv), rider, lifts: f.lifts, holds: f.holds, gentle: f.gentle, quiet: f.quiet, stairsFree: f.stairsFree, dry: f.dry, step: f.lowStep, fast: f.fast, sparkly: f.sparkly, weight: f.weight, carry: f.carry, egg: egg(inv), loud: f.loud }; }
function rideWords(o) { if (!o.lifts) return [W.tinRode, W.weigh(o.weight, nm(o.inv.wayUp), o.carry)].join(' ');
  if (o.rider === 'pickle') return [W.rodeUp, o.step ? '' : W.gusLift, o.dry ? W.ranOff : W.soaked].filter(Boolean).join(' ');
  const out = [W.tinRode]; if (o.egg === 'smashed' && !o.quiet) out.push(W.smashEars); else { if (!o.holds) out.push(W.fell); if (o.egg !== 'whole') out.push(W.egg[o.egg]); if (!o.quiet) out.push(W.loud); }
  if (!o.quiet) out.push(W.underBench); return out.join(' '); }
const changeName = (ch) => (ch.wayUp ? low(nm(ch.wayUp)) : ch.add ? low(nm(ch.add)) : ch.remove ? low(nm(ch.remove)) : '');
function captionOf(o, ch) { if (ch && ch.wayUp === 'rockets' && o.egg === 'smashed' && !o.quiet && o.rider === 'tin') return W.rocketsCap; const what = rideWords(o);
  return ch ? `With ${changeName(ch)}: ${low(what)}` : `${nameOf()}: ${low(what)}`; }

// ---- the three requests, worked out afresh from the invention as it now is -------------------------------------------------------------------------
function requestsFor(inv, rules) { const f = facts(inv), out = [];
  // Juno
  if (!f.fast && inv.wayUp !== 'rockets') out.push({ who: 'juno', words: W.juno, change: { wayUp: 'rockets' }, part: 'rockets' }); else out.push({ who: 'juno', words: W.junoOk, change: null });
  // Nan Dot: the first of these that is true
  const seat = inv.seat; let n;
  if (!f.lifts) n = { key: 'lift', change: null, about: 'need' };
  else if (!f.holds) n = { key: 'hold', change: seat === 'basket' || seat === 'hammock' ? { add: 'strap' } : null, about: 'need' };
  else if (!f.gentle) n = { key: 'gentle', change: facts(withChange(inv, { add: 'cushion' })).gentle && !inv.extras.includes('cushion') ? { add: 'cushion' } : null, about: 'gentle' };
  else if (!f.quiet) n = { key: 'quiet', change: f.loud.length === 1 && ['bell', 'horn'].includes(f.loud[0]) ? { remove: f.loud[0] } : null, about: 'quiet' };
  else if (!f.stairsFree) n = { key: 'stairs', change: null, about: 'stairs' };
  else if (!f.dry) n = { key: 'dry', change: { add: 'umbrella' }, about: 'none' };
  else if (!f.lowStep) n = { key: 'step', change: { add: 'step' }, about: 'none' };
  else n = { key: 'ok', change: null, about: null };
  out.push({ who: 'nan', words: W.nan[n.key], change: n.change, part: n.change ? n.change.add || n.change.remove : null, nan: n.key, about: n.about });
  // Ms Fizz
  if (!inv.extras.includes('horn')) out.push({ who: 'fizz', words: W.fizzHorn, change: { add: 'horn' }, part: 'horn' });
  else if (!inv.extras.includes('glitter')) out.push({ who: 'fizz', words: W.fizzGlitter, change: { add: 'glitter' }, part: 'glitter' });
  else out.push({ who: 'fizz', words: W.fizzOk, change: null });
  return out; }
const reqOf = (who) => ST.reqs.find((r) => r.who === who);
const asks = (r) => !!r && (r.who === 'nan' ? r.nan !== 'ok' : !!r.change);
const keyOf = (r) => `${r.who}:${r.change ? JSON.stringify(r.change) : r.nan || 'none'}`;
// whether a change can be made: an extra needs a free place, and the weight must be no more than the way up can carry
function canMake(ch) { if (!ch) return false; if (ch.remove) return true; if (ch.wayUp) { const f = facts(withChange(ST.inv, ch)); return f.lifts ? true : 'too heavy'; } return canAdd(ST.inv, ch.add); }
function refreshRequests() { brief = record.get('brief'); ST.reqs = requestsFor(ST.inv, brief.rules || []);
  ST.rounds.push({ rules: [...(brief.rules || [])], build: clone(ST.inv), requests: ST.reqs.map((r) => ({ who: r.who, change: r.change })) }); ST.rounds = ST.rounds.slice(-6);
  if (ST.reqs.find((r) => r.who === 'nan' && r.nan === 'step')) { ST.stepAsked = true; Wd.cartParts.step.visible = true; }
  for (const r of ST.reqs) drawCard(r); writeShow(); }
function drawCard(r) { const c = reqEls[r.who]; c.querySelector('.words').textContent = r.words; const line = c.querySelector('.line'); const bs = c.querySelector('.btns'); bs.innerHTML = ''; line.textContent = ''; line.classList.remove('on');
  c.classList.toggle('done', !asks(r)); const k = keyOf(r);
  if (ST.def) { c.classList.toggle('pick', asks(r)); return; } c.classList.remove('pick');
  if (ST.trying && ST.trying.who === r.who) { bs.append(cardBtn(W.keep, 'keep', () => keepIt(true)), cardBtn(W.takeOff, 'takeoff', () => keepIt(false))); return; }
  if (ST.trying) return;
  if (ST.checked.has(k)) showCheck(r, false);
  if (asks(r) && (r.change || r.about)) bs.append(cardBtn(W.check, 'check', () => checkIt(r.who)));
  if (r.change) { const ok = canMake(r.change); if (ok === true) bs.append(cardBtn(W.tryIt, 'try', () => tryIt(r.who)));
    else if (ST.checked.has(k)) { const p = el('p', 'why'); p.textContent = ok === 'no place' ? W.noPlace : (() => { const f = facts(withChange(ST.inv, r.change)); return W.weigh(f.weight, nm(f.wayUp || ST.inv.wayUp), f.carry); })(); c.querySelector('.paper').insertBefore(p, bs); } } }
const cardBtn = (label, act, fn) => { const b = btn(label, 'sun ss-cb', () => { if (ST.busy) return; fn(); }); b.dataset.act = act; return b; };

// ---- "Check it against my brief": the brief swings, the rules the change would break shake and gain a cross, and the card says what is so ----------
function checkLine(r) { const rules = brief.rules || [];
  if (r.who === 'nan') { if (r.about === 'need') return { text: W.aboutNeed, add: null }; if (r.about === 'none') return { text: W.noRule, add: null };
    if (rules.includes(r.about)) return { text: W.aboutRule(RULE_NAME[r.about]), add: null }; return { text: W.noRule, add: r.about }; }
  const br = breaks(withChange(ST.inv, r.change), rules); return { text: br.length ? W.breaksN(nm(r.part), br.length, joinList(br.map((x) => RULE_NAME[x]))) : W.breaksNone, add: null, br }; }
function showCheck(r, fresh) { const c = reqEls[r.who]; const L = checkLine(r); const line = c.querySelector('.line'); line.textContent = L.text; line.classList.add('on');
  c.querySelectorAll('.ss-add').forEach((b) => b.remove()); if (L.add && !(brief.rules || []).includes(L.add)) { const a = cardBtn(W.addRule, 'add', () => addRule(L.add)); a.classList.add('ss-add'); line.after(a); }
  // PROUD-PLAN item 3: a fresh check puts its own result on show; the card's marks are drawn by markCard() from the result on show only
  if (fresh) { ST.checkOn = [...(L.br || [])]; markCard(true); }
  if (r.who === 'nan' && r.about && !['need', 'none'].includes(r.about)) { const t = card.el.querySelector(`.ticket[data-rule="${r.about}"]`); if (t && fresh) t.animate([{ transform: 'scale(1.06)' }, { transform: 'none' }], { duration: 400 }); } }
function checkIt(who) { const r = reqOf(who); if (!r || ST.busy) return; C.decisions++; const k = keyOf(r); ST.checked.add(k); sound('tick', { gain: 1 }); sound('pop', { gain: 0.4 });
  card.el.animate([{ transform: 'rotate(-4deg) translateX(10px)' }, { transform: 'rotate(2deg)' }, { transform: 'none' }], { duration: 520, easing: 'ease-out' });
  drawCard(r); showCheck(r, true); found(DISCOVERIES, 'show.brief', { at: card.el }); band(); restFlo(); }
function addRule(rule) { if (ST.busy || ST.room) return; C.decisions++; brief = record.get('brief');
  if ((brief.rules || []).length >= 3) { ST.room = { rule }; for (const r of brief.rules) { const b = el('button', 'ct-room'); b.dataset.rule = r; b.setAttribute('aria-label', r); b.onclick = () => makeRoom(r); layer.append(b); roomPlates[r] = b; } sound('tick', { gain: 1 }); band(); restFlo(); return; }
  putRule(rule); }
function putRule(rule) { ST.checkOn = null; brief = record.setRule(rule, true); card.update(brief); sound('pop', { gain: 0.6 }); sound('tick', { gain: 1 }); card.el.animate([{ transform: 'rotate(-2deg) scale(1.03)' }, { transform: 'none' }], { duration: 300 }); refreshRequests(); band(); restFlo(); }
function makeRoom(off) { const want = ST.room.rule; record.setRule(off, false); endRoom(); putRule(want); }
function endRoom() { ST.room = null; for (const k of Object.keys(roomPlates)) { roomPlates[k].remove(); delete roomPlates[k]; } band(); restFlo(); }

// PROUD-PLAN item 3: the crosses beside the rules on the brief card come from the result that is on show and from nothing else: a fresh check's
// result; while a tried request's result is on show, that invention's; in the tying step none (its rules are things to press there); otherwise,
// at the requests, the end and every later step, the invention the child has now, judged again by ../../yard/judge.js
function cardMarks() { const rules = brief.rules || [];
  if (ST.def && ST.step === 'defence') return []; if (ST.trying) return breaks(ST.inv, rules); if (ST.checkOn && ST.step === 'requests') return ST.checkOn.filter((r) => rules.includes(r));
  return breaks(ST.inv, rules); }
function markCard(fresh = false) { const want = cardMarks();
  for (const t of card.el.querySelectorAll('.ticket')) { const on = want.includes(t.dataset.rule), x = t.querySelector('.ss-x');
    if (!on && x) x.remove();
    if (on && !x) t.append(el('i', 'ss-x', '<svg viewBox="0 0 40 40"><path d="M10 10l20 20M30 10L10 30" fill="none" stroke="#b8323a" stroke-width="6" stroke-linecap="round"/></svg>'));
    if (on && fresh) t.animate([{ transform: 'translateX(-5px) rotate(-2deg)' }, { transform: 'translateX(5px) rotate(2deg)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], { duration: 420 }); } }

// ---- "Try this", "Keep it" and "Take it off again" --------------------------------------------------------------------------------------------------
async function tryIt(who) { const r = reqOf(who); if (!r || !r.change || ST.busy || canMake(r.change) !== true) return; C.decisions++; ST.checkOn = null;
  ST.trying = { who, change: clone(r.change), base: clone(ST.inv), part: r.part, rode: false }; ST.tried.add(keyOf(r)); ST.inv = withChange(ST.inv, r.change); setInv(ST.inv);
  sound('clank', { gain: 0.5 }); sound(partSound(r.part) || 'pop', { gain: 0.5 }); for (const x of Object.values(reqEls)) drawCardOf(x.dataset.who); ST.step = 'try'; await goTower(); band(); restFlo(); }
const drawCardOf = (who) => { const r = reqOf(who); if (r) drawCard(r); };
function keepIt(kept) { const T = ST.trying; if (!T || ST.busy) return; C.decisions++; ST.checkOn = null; ST.tries.push({ who: T.who, change: T.change, kept }); ST.trying = null;
  if (kept) { record.setBuild(ST.inv); sound('clank', { gain: 0.4 }); } else { ST.inv = T.base; setInv(ST.inv); record.setBuild(ST.inv); sound('pop', { gain: 0.5 }); }
  ST.step = 'requests'; refreshRequests(); band(); restFlo(); }

// ---- a ride on the real tower -----------------------------------------------------------------------------------------------------------------
const canStart = () => !ST.busy && ST.view === 'tower' && !ST.holding && (ST.step === 'open' || ST.step === 'try' || ST.step === 'again') && !document.body.dataset.instruct;
async function pressStarter() { if (!canStart()) return; C.decisions += ST.step === 'open' ? 0 : 0; closeBubble(); await ride(); }
function playFilm(out, spd) { return new Promise((resolve) => { let last = performance.now(), tt = 0; const fired = new Set(); let snapped = null; const tp = Wd.photoT(out);
  let first = true;   // PROUD-PLAN item 1: the ride view follows the seat from the press of the starter until the seat stops
  // ST.pauseAt is for the play scripts only: the film waits at that moment until the script takes its picture and clears it (no child can set it)
  const step = () => { const now = performance.now(); tt += (now - last) / 1000 * spd; last = now; if (ST.pauseAt != null && tt >= ST.pauseAt) tt = ST.pauseAt; const t = Math.min(DUR, tt); Wd.pose(out, t); Wd.followRide(out, t, first); first = false; ST.filmT = t; cues(out, t, fired, spd);
    if (!snapped && t >= tp) snapped = Wd.snap(Wd.focusOf(out));
    if (t >= DUR) { resolve(snapped || Wd.snap(Wd.focusOf(out))); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
function cues(o, t, fired, spd) { const at = (name, s, fn) => { if (t >= s && !fired.has(name)) { fired.add(name); fn(); } }; const g = spd > 1 ? 0.75 : 1, way = o.inv.wayUp;
  at('hush', 0, () => sound('hm', { gain: 0.3 * g }));
  if (o.rider === 'pickle' && o.step) at('paws', 0.5, () => sound('tick', { gain: 0.8 * g })); if (o.rider === 'pickle' && !o.step) at('lift', 1.0, () => sound('hm', { gain: 0.4 * g }));
  if (o.rider === 'tin') at('clank', 1.0, () => sound('clank', { gain: 0.4 * g }));
  at('go', 1.45, () => sound(partSound(way) || 'whirr', { gain: 0.8 * g })); for (const p of loudParts(o.inv)) if (p !== way) at(`loud${p}`, 1.6, () => sound(partSound(p) || 'horn', { gain: 0.7 * g }));
  if (!o.quiet) at('gasp', 1.9, () => sound('whimper', { gain: 0.3 * g }));
  at('rain', 2.2, () => sound('splash', { gain: 0.45 * g })); at('thunder', 2.6, () => sound('hum', { gain: 0.35 * g }));
  if (o.egg === 'smashed' && (way === 'rockets' || way === 'spring')) { at('fly', 2.4, () => sound('whistle', { gain: 0.7 * g })); at('splat', 3.6, () => sound('splat', { gain: 0.6 * g })); at('laugh', 3.8, () => sound('pop', { gain: 0.3 * g })); }
  if (!o.lifts && way === 'balloons') at('loose', 2.4, () => sound('whistle', { gain: 0.6 * g }));
  if (!o.holds && o.lifts) at('out', 3.1, () => sound('whistle', { gain: 0.6 * g }));
  if (o.rider === 'pickle') { if (!o.dry) at('shake', 5.0, () => sound('splash', { gain: 0.4 * g })); at('bark', 5.6, () => sound('bark', { gain: 0.6 * g })); at('gate', 4.85, () => sound('clank', { gain: 0.25 * g })); } }
async function ride(o = {}) { if (ST.busy) return; ST.busy = true; closeBig(); const repeat = ST.rides > 0, spd = o.speed || (repeat ? 2 : 1); const inv = clone(ST.inv); const out = result(inv);
  // PROUD-PLAN round 2 item 1: from the press until the result, Florence's band gives no order that has already been carried out
  // round 4: a repeat ride at double speed keeps the level's own sentence about the ride in the band (W.double, unchanged); a first ride at normal speed
  // shows the writer's sentence about the ride setting off (W.rideFirst, WORDS-WRITTEN.md "Round 4: small faults")
  ST.rideSpd = spd; flo([spd === 2 ? W.double : W.rideFirst]);
  if (out.rider === 'tin' && !o.final) { bubble('nan', W.notMine); }
  setTray([]); starter.classList.add('go'); const t0 = performance.now(); sound('tick', { gain: 1 });
  heldBreath();
  const pic = await playFilm(out, spd);
  // PROUD-PLAN item 1: the view stays on the seat for a second and a half, then eases back to the tower view in one second (half as long at twice the speed)
  ST.filmT = 'hold'; await wait(1.5 / spd); ST.filmT = 'back'; await camTo(Wd.towerCam(), 1.0 / spd); ST.filmT = null; starter.classList.remove('go');
  C.longestWait = Math.max(C.longestWait, (performance.now() - t0) / 1000); ST.rides++;
  if (out.rider === 'pickle') { Wd.F.nanDot.pose('clap'); Wd.F.pickle.wag(2); setTimeout(() => Wd.F.nanDot.pose('stand'), 1500); }
  const ch = ST.trying ? ST.trying.change : (ST.lastChange || null); ST.lastChange = null;
  const ph = { key: `p${ST.rides}`, pic, caption: captionOf(out, ch), out, change: ch }; if (!o.final) addPhoto(ph);
  ST.lastOut = out; if (!ST.firstWritten && !o.final) { ST.firstWritten = true; ST.first = { rider: out.rider, facts: factsOf(out) }; }
  if (ST.trying) { ST.trying.rode = true; if (!ST.altFound) { ST.altFound = true; found(DISCOVERIES, 'show.alt', { at: rail.lastElementChild || rail }); } }
  writeShow(); ST.busy = false; return { out, ph }; }
const factsOf = (o) => ({ lifts: o.lifts, holds: o.holds, gentle: o.gentle, quiet: o.quiet, stairsFree: o.stairsFree, dry: o.dry, lowStep: o.step });
// the photographs on the rail: a seventh pushes the oldest off, but never one that is tied to a ribbon
function addPhoto(ph) { ST.photos.push(ph); const tied = new Set(ST.ties.filter((t) => t.held && t.kind === 'photo').map((t) => t.id));
  while (ST.photos.length > 6) { const i = ST.photos.findIndex((p) => !tied.has(p.key)); if (i < 0) break; ST.photos.splice(i, 1); } drawRail(); }
function drawRail() { rail.innerHTML = ''; for (const ph of ST.photos) { const b = el('button', 'ss-photo'); b.dataset.key = ph.key; b.setAttribute('aria-label', ph.caption); b.innerHTML = `<img alt="" src="${ph.pic}">`; b.onclick = () => clickPhoto(ph.key); rail.append(b); } }
function clickPhoto(key) { if (ST.busy) return; if (ST.def && ST.def.sel) { tie({ kind: 'photo', id: key }); return; } openBig(key); }
function openBig(key) { closeBig(); const ph = ST.photos.find((p) => p.key === key); if (!ph) return; sound('tick', { gain: 1 }); bigPhoto = el('div', 'ss-big'); bigPhoto.innerHTML = `<img alt="" src="${ph.pic}"><p></p>`; bigPhoto.querySelector('p').textContent = ph.caption; bigPhoto.dataset.key = key; layer.append(bigPhoto); placeBig(); }
function closeBig() { if (bigPhoto) bigPhoto.remove(); bigPhoto = null; }
function placeBig() { if (!bigPhoto) return; const rb = relBox(rail); bigPhoto.style.left = `${rb.r + 12}px`; bigPhoto.style.top = `${Math.max(92, Math.min(view.clientHeight - bigPhoto.offsetHeight - 10, rb.t - 40))}px`; }

// after a ride: Florence's held sentence, then the faces view and the requests
async function afterRide(res) { const words = rideWords(res.out); ST.step = ST.step === 'open' ? 'ride1' : ST.step; await heldFlo(words); await goFaces(); ST.step = ST.trying ? 'keep' : 'requests';
  if (!ST.trying) refreshRequests(); else for (const r of ST.reqs) drawCard(r);
  if (!ST.told) { ST.told = true; await requestPages(); } band(); restFlo(); }
const ringOf = (e, pad = 8) => () => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width + pad, h: r.height + pad }; };
function requestPages() { const junoBtns = () => { const bs = [...reqEls.juno.querySelectorAll('.btns button')]; if (!bs.length) return ringOf(reqEls.juno)(); const a = bs[0].getBoundingClientRect(), b = bs[bs.length - 1].getBoundingClientRect(); return { x: (a.left + b.right) / 2, y: (a.top + b.bottom) / 2, w: b.right - a.left + 18, h: b.bottom - a.top + 18 }; };
  return pages([{ say: [W.req1], show: () => point(['juno', 'nan', 'fizz'].map((w) => ringOf(reqEls[w]))), hide: () => point(null) }, { say: [W.req2], show: () => point(junoBtns), hide: () => point(null) }],
    { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.show.told' }); }

// ---- the camera between the views ---------------------------------------------------------------------------------------------------------------
async function camTo(to, sec, people) { const a = Wd.camNow(); const p0 = ST.facesK ?? 0; await tw(sec, (q) => { const k = q * q * (3 - 2 * q); Wd.setCam(Wd.mixCam(a, to, k)); if (people !== undefined) { ST.facesK = p0 + (people - p0) * k; Wd.placePeople(ST.facesK); } }); }
async function goFaces() { if (ST.view === 'faces') return; ST.busy = true; Wd.restPose(); ST.view = 'moving'; await camTo(Wd.facesCam(), 2.0, 1); Wd.showWall(true); Wd.pickleHome(); ST.view = 'faces'; ST.busy = false; }
async function goTower() { if (ST.view === 'tower') return; ST.busy = true; closeBig(); ST.view = 'moving'; Wd.showWall(false); await camTo(Wd.towerCam(), 2.0, 0); Wd.restPose(); ST.view = 'tower'; ST.busy = false; }
function setInv(inv) { ST.inv = { wayUp: inv.wayUp, seat: inv.seat || null, extras: [...(inv.extras || [])] }; Wd.setInvention(ST.inv); for (const id of Object.keys(Wd.inv.parts)) life.part(Wd.inv.parts[id]); }

// ---- the standing sentence and the band ---------------------------------------------------------------------------------------------------------------
function standing() {
  if (ST.final) return floNow;
  if (ST.room) return [W.room];
  if (ST.view === 'change') return [W.oneAtATime];
  if (ST.def) return ST.def.say ? [ST.def.say] : [W.def1];
  if (ST.view === 'tower' && (ST.step === 'try' || ST.step === 'again')) return [W.open];
  if (ST.view === 'tower') return [W.open];
  if (ST.standing) return [ST.standing];
  return [W.req2]; }
const restFlo = () => { if (!document.body.dataset.instruct && !ST.holding) flo(standing()); };
let B = {};
function band() { if (ST.final || document.body.dataset.instruct || ST.holding) return; const els = [];
  const mk = (key, label, fn, cls = 'sun') => { const b = B[key] && B[key].textContent === label ? B[key] : (B[key] = btn(label, cls, fn)); return b; };
  if (ST.room) { els.push(mk('keepBrief', W.keepBrief, () => endRoom())); setTray(els); return; }
  if (ST.busy || ST.view === 'moving') { setTray([]); return; }
  if (ST.view === 'change') { els.push(mk('test', W.testAgain, () => closeChange(true))); els.push(mk('leaveIt', W.leaveIt, () => closeChange(false))); setTray(els); return; }
  if (ST.view === 'tower') { setTray([]); return; }
  if (ST.def) { const D = ST.def; if (D.stuck) { els.push(mk('goBack', W.goBack, () => endDefence())); els.push(mk('leave', W.leave, () => leaveIt())); }
    els.push(el('span', 'ii-push')); if (defenceDone()) els.push(mk('hear', W.hear, () => hearResult())); setTray(els); return; }
  if (!ST.trying) els.push(mk('changeSelf', W.changeSelf, () => openChange()));
  els.push(el('span', 'ii-push')); if (!ST.trying && ST.rides > 0) els.push(mk('mine', W.mine, () => startDefence()));
  setTray(els); }
// the one next press (BRIEF.md, "Step by step"); marked .ii-next for ../../yard/click.js; band buttons that are not it are still (.ii-still)
function nextThing() { if (document.body.dataset.instruct === 'try') return ST.def && !ST.def.sel ? firstOpenCard() : null;
  if (document.body.dataset.instruct || ST.busy || ST.holding || ST.view === 'moving') return null;
  if (ST.final && performance.now() < (ST.quietTill || 0)) return null;
  if (ST.final) return ST.final.rosette === 'made' ? B.mapBtn || null : B.goBackEnd || null;
  if (ST.room) return null;
  if (ST.view === 'tower') return canStart() ? starter : null;
  if (ST.view === 'change') return ST.change && ST.change.changed ? B.test || null : null;
  if (ST.def) { if (defenceDone()) return B.hear || null; if (ST.def.sel) return null; return firstOpenCard(); }
  if (ST.trying) return null;   // between "Keep it" and "Take it off again" the child is choosing
  const firstUnchecked = ['juno', 'nan', 'fizz'].map(reqOf).find((r) => r && r.change && !ST.checked.has(keyOf(r)) && !ST.tried.has(keyOf(r)));
  if (firstUnchecked) return reqEls[firstUnchecked.who].querySelector('button[data-act="check"]');
  return B.mine || null; }
const firstOpenCard = () => { const D = ST.def; if (!D) return null; const w = ['juno', 'nan', 'fizz'].find((x) => !D.folded.has(x) && !D.tied.has(x) && !D.left.has(x)); return w ? reqEls[w].querySelector('.plate') : null; };
setInterval(() => { const n = nextThing(); for (const e of document.querySelectorAll('.ii-next')) if (e !== n) e.classList.remove('ii-next'); if (n) n.classList.add('ii-next');
  for (const b of Object.values(B)) if (b) b.classList.toggle('ii-still', b !== n);
  for (const b of document.querySelectorAll('.ss-cb')) b.classList.toggle('ii-still', b !== n);
  // during the defence, a request card that is neither tied nor left carries a teal dashed ring
  for (const [w, c] of Object.entries(reqEls)) c.classList.toggle('ring', !!(ST.def && asks(reqOf(w)) && !ST.def.folded.has(w) && !ST.def.tied.has(w) && !ST.def.left.has(w) && ST.def.sel !== w)); }, 120);
clickLevel({ press: '.ss-starter, .ss-photo, .ss-card.pick .plate, .ss-knot, .ct-spare:not(.gone), .ct-place, .ct-room, .ss-cb, .ticket.ss-tie', next: '.ii-next', notNext: '.ii-still',
  off: (e) => e.style.visibility === 'hidden' || e.hidden || e.classList.contains('gone') || (e.closest && e.closest('[style*="visibility: hidden"]') !== null) });

// ---- "Change a part myself": the change view, as in the Crash Dome -----------------------------------------------------------------------------------
function buildWall() { wall.innerHTML = ''; const ids = [...POPPER_PARTS, 'umbrella', ...(ST.stepAsked ? ['step'] : [])]; PICS = { ...PICS, ...Wd.partPictures(ids.filter((i) => !PICS[i])) };
  const rows = [['ways', ids.filter((i) => PARTS[i].kind === 'way')], ['seats', ids.filter((i) => PARTS[i].kind === 'seat')], ['extras', ids.filter((i) => PARTS[i].kind === 'extra')]];
  for (const [r, list] of rows) { const row = el('div', 'wrow'); const h = el('div', 'ii-told wlab'); h.textContent = W.rows[r]; row.append(h); const line = el('div', 'wline');
    for (const id of list) { const cell = el('div', 'wcell'); const b = el('button', 'ct-spare'); b.dataset.part = id; b.setAttribute('aria-label', nm(id)); b.innerHTML = `<i class="peg"></i><img alt="" src="${PICS[id]}">`; b.onclick = () => clickSpare(id);
      const n = el('div', 'ii-told wname'); n.textContent = nm(id);   /* PROUD-PLAN item 15: the one name of yard/judge.js, as the writer chose it (WORDS-WRITTEN.md, Part 3 item C) */ cell.append(b, n); line.append(cell); spares[id] = b; }
    row.append(line); wall.append(row); } }
const placeHas = (p) => { const I = ST.inv; if (p === 'way') return I.wayUp; if (p === 'seat') return I.seat; const ex = I.extras.filter((e) => !PARTS[e].noPlace); return ex[+p[1]] || null; };
const diff = (a, b) => { const add = b.extras.filter((e) => !a.extras.includes(e)), rem = a.extras.filter((e) => !b.extras.includes(e)); return (a.wayUp !== b.wayUp ? 1 : 0) + (a.seat !== b.seat ? 1 : 0) + Math.max(add.length, rem.length); };
async function openChange() { if (ST.busy || ST.view !== 'faces' || ST.trying || ST.def) return; C.moveOn++; closeBig(); closeBubble();
  ST.change = { base: clone(ST.inv), held: null, changed: false }; buildWall(); refreshWall(); setTray([]); ST.busy = true; ST.view = 'moving'; ST.step = 'change'; Wd.showWall(false);
  await camTo(Wd.changeCam(), 2.0, 0); Wd.restPose(); ST.view = 'change'; ST.busy = false; band(); restFlo(); }
function refreshWall() { const used = new Set([ST.inv.wayUp, ST.inv.seat, ...ST.inv.extras]); for (const [id, b] of Object.entries(spares)) { b.classList.toggle('gone', used.has(id)); b.classList.toggle('held', ST.change && ST.change.held === id); } }
function tryInv(next) { if (diff(ST.change.base, next) > 1) { sound('bonk', { gain: 0.25, toy: true }); flo([W.oneAtATime]); return false; }
  ST.inv = next; ST.change.changed = diff(ST.change.base, next) > 0; C.decisions++; setInv(ST.inv); refreshWall(); band(); restFlo(); return true; }
function clickSpare(id) { if (ST.busy || !ST.change) return; ST.change.held = ST.change.held === id ? null : id; sound('tick', { gain: 1 }); refreshWall(); }
function clickPlace(p) { if (ST.busy || !ST.change) return; const held = ST.change.held, I = ST.inv, has = placeHas(p);
  if (held) { const kind = PARTS[held].kind; ST.change.held = null; refreshWall(); let next = clone(I);
    if (kind === 'way' && p === 'way') next.wayUp = held; else if (kind === 'seat' && p === 'seat') next.seat = held;
    else if (kind === 'extra' && p !== 'way' && p !== 'seat') { if (PARTS[held].noPlace) next.extras.push(held); else if (has) next.extras = next.extras.map((e) => (e === has ? held : e)); else if (next.extras.filter((e) => !PARTS[e].noPlace).length < MAX_EXTRAS) next.extras.push(held); }
    else { sound('bonk', { gain: 0.2, toy: true }); restFlo(); return; }
    if (tryInv(next)) { sound(partSound(held) || 'pop', { gain: 0.6 }); sound('clank', { gain: 0.35 }); } return; }
  if (!has) return;
  if (p === 'way') { sound('bonk', { gain: 0.2, toy: true }); places.way.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 260 }); flo([W.oneAtATime]); return; }
  const next = clone(I); if (p === 'seat') next.seat = null; else next.extras = next.extras.filter((e) => e !== has); if (tryInv(next)) sound('pop', { gain: 0.5 }); }
async function closeChange(test) { if (ST.busy || !ST.change) return; C.moveOn++; const base = ST.change.base;
  if (!test || !ST.change.changed) { setInv(base); ST.change = null; ST.busy = true; ST.view = 'moving'; await camTo(Wd.facesCam(), 2.0, 1); Wd.showWall(true); Wd.pickleHome(); ST.view = 'faces'; ST.busy = false; ST.step = 'requests'; band(); restFlo(); return; }
  const add = ST.inv.extras.filter((e) => !base.extras.includes(e)), rem = base.extras.filter((e) => !ST.inv.extras.includes(e));
  ST.lastChange = base.wayUp !== ST.inv.wayUp ? { wayUp: ST.inv.wayUp } : base.seat !== ST.inv.seat ? (ST.inv.seat ? { seat: ST.inv.seat } : null) : add[0] ? { add: add[0] } : rem[0] ? { remove: rem[0] } : null;
  if (ST.lastChange && ST.lastChange.seat) ST.lastChange = { add: ST.inv.seat };
  ST.tries.push({ who: 'self', change: ST.lastChange, kept: true }); record.setBuild(ST.inv); ST.change = null; ST.busy = true; ST.view = 'moving'; await camTo(Wd.towerCam(), 2.0, 0); Wd.restPose(); ST.view = 'tower'; ST.step = 'again'; ST.busy = false; band(); restFlo(); }

// ---- the defence ---------------------------------------------------------------------------------------------------------------------------------
async function startDefence() { if (ST.busy || ST.trying || ST.view !== 'faces') return; C.moveOn++; closeBig(); closeBubble(); ST.step = 'defence';
  Wd.F.fizz.pose('fling'); sound('pop', { gain: 0.4 }); await heldBy('fizz', W.fizzDef); Wd.F.fizz.pose('wide');
  ST.def = { sel: null, tied: new Set(), left: new Set(), folded: new Set(['juno', 'nan', 'fizz'].filter((w) => !asks(reqOf(w)))), stuck: false, say: null, ribs: [] }; ST.ties = []; ST.unanswered = [];
  for (const r of ST.reqs) drawCard(r); band(); restFlo();
  if (!ST.defTold) { ST.defTold = true; await defencePage(); } band(); restFlo(); }
function defencePage() { const plates = () => ['juno', 'nan', 'fizz'].forEach((w) => reqEls[w].setAttribute('data-instruct-try', ''));
  return pages([{ say: [W.def1], show: () => { plates(); for (const t of card.el.querySelectorAll('.ticket')) t.setAttribute('data-instruct-try', ''); for (const p of rail.querySelectorAll('.ss-photo')) p.setAttribute('data-instruct-try', ''); },
    hide: () => { document.querySelectorAll('[data-instruct-try]').forEach((e) => e.removeAttribute('data-instruct-try')); }, tryIt: { ready: () => ST.ties.length > 0, showMe: () => showMeTie() } }],
  { say: (ps) => flo(ps), tray: setTray, button: btn, seen: 'inventions.show.defence.told' }).then(() => { band(); restFlo(); }); }
// "Show me": the drawn pointer clicks the first request card and then the first rule ticket, a ribbon is drawn between them, and it is taken away again
async function showMeTie() { const w = ['juno', 'nan', 'fizz'].find((x) => !ST.def.folded.has(x)); const t = card.el.querySelector('.ticket'); if (!w || !t) return; let demo = null;
  await ghost([{ at: reqEls[w].querySelector('.paper'), ms: 700, press: true, then: () => reqEls[w].classList.add('sel') }, { at: t, ms: 900, press: true, after: 900, then: () => { demo = { who: w, kind: 'rule', id: t.dataset.rule, held: true, demo: true }; ST.def.ribs.push(demo); } }]);
  ST.def.ribs = ST.def.ribs.filter((r) => r !== demo); reqEls[w].classList.remove('sel'); }
function clickCard(who) { const D = ST.def; if (!D || ST.busy || D.folded.has(who) || D.left.has(who)) return; if (!asks(reqOf(who))) return;
  C.decisions++; sound('tick', { gain: 1 }); D.sel = who; for (const [w, c] of Object.entries(reqEls)) c.classList.toggle('sel', w === who); D.stuck = false; D.say = null;
  const r = reqOf(who); if (who !== 'nan' && !answerable(r)) { D.stuck = true; D.say = W.nothing(WHO_NAME[who], changeName(r.change), `her ${changeName(r.change).replace(/^the /, '')}`); }
  band(); restFlo(); }
// what truly answers a request: a rule the change would break, or a photograph of a ride in which the requested part failed
const ruleAnswers = (r, rule) => !!r.change && breaks(withChange(ST.inv, r.change), brief.rules || []).includes(rule);
const photoAnswers = (r, ph) => { const part = r.part; if (!part || !ph) return false; const o = ph.out, has = o.inv.wayUp === part || o.inv.seat === part || o.inv.extras.includes(part); if (!has) return false;
  return (partBreaks(part, 'quiet') && !o.quiet) || (partBreaks(part, 'gentle') && !o.gentle) || (partBreaks(part, 'stairs') && !o.stairsFree); };
const answerable = (r) => (brief.rules || []).some((x) => ruleAnswers(r, x)) || ST.photos.some((p) => photoAnswers(r, p));
function tie(ev) { const D = ST.def; if (!D || !D.sel || ST.busy) return; const who = D.sel, r = reqOf(who); C.decisions++;
  const held = who !== 'nan' && (ev.kind === 'rule' ? ruleAnswers(r, ev.id) : photoAnswers(r, ST.photos.find((p) => p.key === ev.id)));
  const rib = { who, kind: ev.kind, id: ev.id, held }; D.ribs.push(rib); ST.ties.push({ who, evidence: ev.kind === 'rule' ? `rule:${ev.id}` : `photo:${ev.id}`, held });
  if (held) { sound('whirr', { gain: 0.35 }); D.tied.add(who); D.sel = null; reqEls[who].classList.remove('sel'); D.say = null; D.stuck = false; const p = Wd.F[who === 'juno' ? 'juno' : 'fizz']; p.nod && p.nod(0.8);
    if (who === 'juno') bubble('juno', W.junoHeld); else if (who === 'fizz' && r.part === 'horn') bubble('fizz', W.fizzHeld); }
  else { rib.slip = performance.now(); sound('bonk', { gain: 0.3, toy: true }); setTimeout(() => { D.ribs = D.ribs.filter((x) => x !== rib); }, 650);
    if (who === 'nan') { bubble('nan', W.nanSlip); D.say = W.nanFlo; D.stuck = true; }
    else D.say = who === 'juno' && ev.kind === 'rule' && ev.id === 'stairs' ? W.slipStairs : W.def1; }
  writeShow(); band(); restFlo(); }
function untie(who) { const D = ST.def; if (!D || ST.busy) return; D.ribs = D.ribs.filter((x) => x.who !== who); D.tied.delete(who); ST.ties = ST.ties.filter((t) => t.who !== who || !t.held); sound('pop', { gain: 0.4 }); C.decisions++; writeShow(); band(); restFlo(); }
function leaveIt() { const D = ST.def; if (!D || !D.sel) return; C.decisions++; D.left.add(D.sel); ST.unanswered.push(D.sel); reqEls[D.sel].classList.remove('sel'); reqEls[D.sel].classList.add('left'); D.sel = null; D.stuck = false; D.say = null; sound('pop', { gain: 0.3 }); writeShow(); band(); restFlo(); }
function endDefence() { if (!ST.def) return; C.moveOn++; ST.def = null; for (const c of Object.values(reqEls)) c.classList.remove('sel', 'left', 'pick'); ST.step = 'requests'; ST.final = null; refreshRequests(); band(); restFlo(); }
const defenceDone = () => { const D = ST.def; return !!D && ['juno', 'nan', 'fizz'].every((w) => D.folded.has(w) || D.tied.has(w) || D.left.has(w)); };
// the ribbons in the child's colour, from a knot under the request card to the middle of the ticket or the photograph
function drawRibbons() { const D = ST.def; const list = D && ST.view === 'faces' ? D.ribs : []; const vr = view.getBoundingClientRect(); ribbons.setAttribute('width', vr.width); ribbons.setAttribute('height', vr.height);
  let html = ''; const kn = []; for (const r of list) { const c = reqEls[r.who]; if (!c || !shown(c)) continue; const cb = relBox(c.querySelector('.paper')); const tEl = r.kind === 'rule' ? card.el.querySelector(`.ticket[data-rule="${r.id}"]`) : rail.querySelector(`.ss-photo[data-key="${r.id}"]`); if (!tEl) continue; const tb = relBox(tEl);
    const a = [cb.l + cb.w / 2, cb.b + 16], b = [tb.r - 6, tb.t + tb.h / 2];   /* final-check repair (17 Dec 2026): the knot starts just under the card (was + 6, which put the knot over the card's lower edge) */ const drop = r.slip ? Math.min(1, (performance.now() - r.slip) / 600) : 0; const midY = Math.max(a[1], b[1]) + 40;
    html += `<path d="M${a[0]},${a[1]} C${a[0]},${midY} ${b[0] + 80},${b[1] + drop * 160} ${b[0]},${b[1] + drop * 200}" class="${r.held ? 'held' : 'slip'}${r.demo ? ' demo' : ''}" style="opacity:${1 - drop}"/>`; if (r.held && !r.demo) kn.push({ who: r.who, x: a[0], y: a[1] }); }
  if (ribbons.innerHTML !== html) ribbons.innerHTML = html;
  const have = [...knots.children].map((k) => k.dataset.who).join(','), want = kn.map((k) => k.who).join(',');
  if (have !== want) { knots.innerHTML = ''; for (const k of kn) { const b = el('button', 'ss-knot'); b.dataset.who = k.who; b.setAttribute('aria-label', 'ribbon'); b.onclick = () => untie(k.who); knots.append(b); } }
  [...knots.children].forEach((b, i) => { const k = kn[i]; if (!k) return; b.style.left = `${k.x}px`; b.style.top = `${k.y}px`; }); }

// ---- the result -------------------------------------------------------------------------------------------------------------------------------------
async function hearResult() { if (!defenceDone() || ST.busy) return; C.moveOn++; ST.step = 'board'; closeBubble(); setTray([]); ST.busy = true;
  ST.view = 'moving'; Wd.showWall(false); await camTo(Wd.towerCam(), 2.0, 0); ST.view = 'tower'; ST.busy = false;
  Wd.yard.setRainbow(0.2); const rb = tw(3.2, (q) => Wd.yard.setRainbow(0.2 + 0.8 * q));
  const { out, ph } = await ride({ speed: 2, final: true }); await rb; ST.busy = true; ST.view = 'tower';
  const rules = brief.rules || []; const met = meets(out.inv, rules) && out.rider === 'pickle';
  const ros = met && out.dry && out.stairsFree && out.step ? 'made' : met ? 'brief' : 'workshop';
  // the judges' board fills line by line: a small picture, then its words, then its mark
  const sheet = boardEl.querySelector('.sheet'); sheet.innerHTML = ''; vis(boardEl, true); boardEl.classList.add('on');
  const lines = [{ t: W.forPickle, w: out.rider === 'pickle' ? W.rodeIt : W.onlyTin, ok: out.rider === 'pickle' }, { t: W.needs, w: out.lifts && out.holds ? (out.rider === 'pickle' ? W.lifted : W.tinRode) : out.lifts ? W.fell : W.nan.lift, ok: out.lifts && out.holds }];
  // the brief's own line for quiet; the other rules show their ticket's words and, for gentle, the egg's written sentence (game/NEW-WORDS.md)
  const ok = { quiet: out.quiet, gentle: out.gentle, stairs: out.stairsFree, sparkly: out.sparkly, fast: out.fast };
  for (const r of rules) { if (r === 'quiet') lines.push({ t: 'It must be quiet:', w: out.quiet ? 'his ears stayed down.' : 'his ears sprang up.', ok: ok[r] });
    else lines.push({ t: RULE_WORDS[r] || '', w: r === 'gentle' ? W.egg[out.egg] : '', ok: ok[r] }); }
  for (const L of lines) { const row = el('div', 'bl'); row.innerHTML = `<img alt="" src="${ph.pic}"><div class="tx"><b></b> <span></span></div><i class="mk"></i>`; row.querySelector('b').textContent = L.t; sheet.append(row); sound('pock', { gain: 0.4 }); await wait(0.35);
    row.querySelector('span').textContent = L.w; await wait(0.35); row.querySelector('.mk').innerHTML = L.ok ? TICK : CROSS; sound(L.ok ? 'tick' : 'bonk', { gain: L.ok ? 0.9 : 0.25, toy: !L.ok }); await wait(0.25); }
  // BUILD-PLAN II-4: the drum roll plays for two seconds over silence while the stage's light rests for 0.4 seconds on each of the four who stand on the stage and then on the child's invention;
  // a breath of 0.3 seconds, and the rosette is pinned to the name board with the bell, streamers from both sides of the stage, and a wave of raised arms through the people watching
  ST.roll = true; flo([]); music({ dip: 0, sec: 0.2 }); sfx('roll', { sec: 2 });
  const nan = Wd.anchors.nanFace(), fizz = Wd.anchors.fizzFace();   // the light comes nearest to these two faces, so it is weaker on them
  for (const at of [Wd.anchors.junoFace(), fizz, nan, Wd.anchors.gusFace(), Wd.anchors.invention()]) { if (at) Wd.shine(at, 0.12, at === nan ? 7 : at === fizz ? 11 : 20); await wait(0.4); }
  await breath({ sec: 0.3, music: false }); ST.roll = false; music({ stage: 3 }); music({ rise: 0.5 });
  rosetteEl.querySelector('span').textContent = W.rosette[ros]; rosetteEl.dataset.kind = ros; rosetteEl.style.visibility = 'visible'; rosetteEl.classList.add('on'); sound('bell', { gain: 0.6 }); prize(); if (ros === 'made') bright();
  const D = ST.def || { tied: new Set(), left: new Set(), folded: new Set() };
  const turned = ST.reqs.filter((r) => asks(r) && !D.folded.has(r.who)); const allTied = turned.length > 0 && turned.every((r) => D.tied.has(r.who)) && !turned.some((r) => D.left.has(r.who));
  ST.final = { rider: out.rider, facts: factsOf(out), rosette: ros }; ST.rosette = ros; ST.step = 'end'; writeShow(true);
  if (ros === 'made') Wd.F.nanDot.pose('clap');
  // the discovery and the speech bubble wait until 1.5 seconds after the rosette, so that the prize is seen alone; a press before then does not lose the discovery
  const find = () => { if (ST.find !== find) return; ST.find = null; if (allTied && met) found(DISCOVERIES, 'show.defend', { at: rosetteEl }); }; ST.find = find;
  after(1.5, () => { if (ST.find !== find) return; find(); if (ros === 'made') bubble('fizz', W.fizzMade, { stay: true }); else if (ros === 'brief') bubble('nan', missingWords(out), { stay: true }); else bubble('fizz', W.fizzWorkshop, { stay: true }); });
  ST.busy = false; flo(finalWords(out, met));
  B.goBackEnd = btn(W.goBack, 'sun', () => backFromEnd()); B.mapBtn = btn(NEXT || W.map, 'sun', () => leaveLevel()); for (const b of [B.goBackEnd, B.mapBtn]) b.classList.add('ii-still');   // no outline yet, not even for a moment
  setTray([B.goBackEnd, el('span', 'ii-push'), B.mapBtn]); try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ } }
// the streamers fly in from the left and the right edge of the picture, red and cream; the people raise their arms, the nearest to the name board first. For 3 seconds nothing shows the outline
function prize() { ST.quietTill = performance.now() + 3000; const home = Wd.anchors.board(), F = Wd.F;
  for (const side of [-1, 1]) { const v = edgePoint(side, home); bursts.burst('streamers', v, { size: 'l', dir: [-side * 0.8, 1, 0], colour: ['#c8343a', '#fff3d6'], unit: unitFor(cam, v, view) * 2.5 }); }
  wave({ from: home, things: [F.juno, F.fizz, F.nanDot, F.gus, ...Wd.crowd].map((p) => ({ at: p.root.getWorldPosition(new THREE.Vector3()), on: () => p.cheer(1.8) })), sec: 1.2, size: 'l' }); after(1.5, () => Wd.shine(null, 0.8)); }
// the point at the depth of the name board where the streamers start: at the two edges, above the faces
function edgePoint(side, home) { const ndc = home.clone().project(cam); return new THREE.Vector3(side * 0.97, side < 0 ? 0.15 : -0.1, ndc.z).unproject(cam); }
const TICK = '<svg viewBox="0 0 40 40"><path d="M8 21l8 8L33 10" fill="none" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 40 40"><path d="M10 10l20 20M30 10L10 30" fill="none" stroke="#b8323a" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="20" r="17" fill="none" stroke="#b8323a" stroke-width="3"/></svg>';
// what Pickle still needs, said by Nan Dot when the brief is met; only the brief's example (dry) is written, so the low step uses her own request
const missingWords = (o) => (!o.dry ? W.nanMeets : !o.stairsFree ? W.nan.stairs : W.nan.step);
function finalWords(o, met) { const D = ST.def || { tied: new Set(), folded: new Set() }; const turned = ST.reqs.filter((r) => r.who !== 'nan' && asks(r) && D.tied.has(r.who)).map((r) => changeName(r.change).replace(/^the rocket boosters$/, 'the rockets'));
  const out = []; if (turned.length) out.push(`You turned down ${joinList(turned)}, and you answered ${turned.length === 2 ? 'both' : turned.length === 1 ? 'it' : 'them'} with your brief.`);
  if (ST.tries.some((t) => t.who === 'nan' && t.change && t.change.add === 'step' && t.kept)) out.push('You added the low step because Nan Dot asked.');
  const n = (brief.rules || []).length, kept = n - breaks(o.inv, brief.rules || []).length; if (met) out.push(`${nameOf()} meets all ${n} rules.`); else out.push(`${nameOf()} meets ${kept} of the ${n} rules.`); return out; }
async function backFromEnd() { if (ST.busy) return; if (ST.find) ST.find(); C.moveOn++; vis(boardEl, false); boardEl.classList.remove('on'); vis(rosetteEl, false); closeBubble(); ST.final = null; ST.def = null; for (const c of Object.values(reqEls)) c.classList.remove('sel', 'left', 'pick');
  await goFaces(); ST.step = 'requests'; refreshRequests(); band(); restFlo(); }
function leaveLevel() { if (ST.find) ST.find(); C.moveOn++; writeShow(true); try { if (FRAMED) window.parent.postMessage({ impossibleInventions: 'next', part: PART }, '*'); else location.href = '../../game/index.html'; } catch (e) { /* nothing */ } }

// ---- the record (BRIEF.md, "The record") --------------------------------------------------------------------------------------------------------
function writeShow(done = false) { try { const raw = JSON.parse(localStorage.getItem(record.KEY) || '{}'); const old = raw.showdown && typeof raw.showdown === 'object' ? raw.showdown : {};
  const s = { rides: (old.ridesBase || 0) + ST.rides, ridesBase: old.ridesBase || 0, first: old.first || ST.first || undefined, tries: ST.tries, ties: ST.ties.map((t) => ({ who: t.who, evidence: t.evidence, held: t.held })), unanswered: [...ST.unanswered],
    rounds: ST.rounds, final: ST.final || old.final || null, rosette: ST.rosette || old.rosette || null };
  if (done) s.done = true; else if (old.done) s.done = old.done; raw.showdown = s; localStorage.setItem(record.KEY, JSON.stringify(raw)); } catch (e) { /* the level still plays without a record */ } }
(() => { try { const raw = JSON.parse(localStorage.getItem(record.KEY) || '{}'); const s = raw.showdown; if (!s || typeof s !== 'object') return; s.ridesBase = s.rides || 0; localStorage.setItem(record.KEY, JSON.stringify(raw)); } catch (e) { /* nothing kept */ } })();

// ---- starting the level, or opening it at one step (?at=) -----------------------------------------------------------------------------------------
// a ride run without its film, for opening the level at a later step
async function quietRide(o = {}) { const out = result(ST.inv); Wd.pose(out, Wd.photoT(out)); const pic = Wd.snap(Wd.focusOf(out)); Wd.restPose(); ST.rides++;
  const ch = ST.trying ? ST.trying.change : null; addPhoto({ key: `p${ST.rides}`, pic, caption: captionOf(out, ch), out, change: ch }); if (!ST.firstWritten) { ST.firstWritten = true; ST.first = { rider: out.rider, facts: factsOf(out) }; } if (ST.trying) ST.trying.rode = true; ST.lastOut = out; writeShow(); return out; }
async function jumpFaces() { Wd.setCam(Wd.facesCam()); ST.facesK = 1; Wd.placePeople(1); Wd.showWall(true); Wd.pickleHome(); ST.view = 'faces'; }
async function begin() {
  setInv(ST.inv); const at = AT || 'open';
  if (at === 'open') { ST.step = 'open'; bubble('fizz', W.fizzOpen, { stay: true }); Wd.F.fizz.pose('wide'); band(); restFlo(); return; }
  if (at === 'ride1') { ST.step = 'open'; band(); restFlo(); await wait(0.4); const res = await ride(); await afterRide(res); return; }
  await quietRide(); ST.step = 'requests'; await jumpFaces();
  if (at === 'requests' || at === 'requests.1') { refreshRequests(); ST.told = true; await requestPages(); band(); restFlo(); return; }
  if (at === 'requests.2') { refreshRequests(); ST.told = true; pages([{ say: [W.req2], show: () => point(() => ringOf(reqEls.juno)()), hide: () => point(null) }], { say: (ps) => flo(ps), tray: setTray, button: btn }).then(() => { band(); restFlo(); }); return; }
  ST.told = true; refreshRequests();
  if (at === 'check') { band(); restFlo(); await wait(0.3); checkIt('juno'); return; }
  if (at === 'try') { checkIt('juno'); await tryIt('juno'); return; }
  checkIt('juno'); ST.trying = { who: 'juno', change: { wayUp: 'rockets' }, base: clone(ST.inv), part: 'rockets' }; ST.tried.add(keyOf(reqOf('juno'))); setInv(withChange(ST.inv, { wayUp: 'rockets' })); await quietRide();
  if (at === 'keep') { for (const r of ST.reqs) drawCard(r); band(); restFlo(); return; }
  keepIt(false); checkIt('fizz');
  if (at === 'change') { band(); await openChange(); return; }
  const nr = reqOf('nan'); ST.trying = { who: 'nan', change: nr.change, base: clone(ST.inv), part: nr.part }; ST.tried.add(keyOf(nr)); setInv(withChange(ST.inv, nr.change)); await quietRide(); keepIt(true);
  if (at === 'defence' || at === 'defence.1') { band(); await startDefence(); return; }
  ST.defTold = true; await startDefenceQuiet();
  if (at === 'tie') { clickCard('juno'); tie({ kind: 'rule', id: 'stairs' }); await wait(0.8); tie({ kind: 'photo', id: ST.photos.find((p) => p.out.inv.wayUp === 'rockets').key }); band(); restFlo(); return; }
  clickCard('juno'); tie({ kind: 'photo', id: ST.photos.find((p) => p.out.inv.wayUp === 'rockets').key }); clickCard('fizz'); tie({ kind: 'rule', id: 'quiet' }); band(); restFlo(); await wait(0.5);
  await hearResult(); }
async function startDefenceQuiet() { ST.step = 'defence'; ST.def = { sel: null, tied: new Set(), left: new Set(), folded: new Set(['juno', 'nan', 'fizz'].filter((w) => !asks(reqOf(w)))), stuck: false, say: null, ribs: [] }; ST.ties = []; ST.unanswered = []; for (const r of ST.reqs) drawCard(r); band(); restFlo(); }
// the first ride from the opening: the starter's press runs it, and the held sentence and the requests follow
const firstRide = ride; ride.after = afterRide;
starter.onclick = async () => { if (!canStart()) return; C.decisions++; const fromTry = !!ST.trying; closeBubble(); const res = await ride(); await afterRide(res); if (fromTry) band(); };
requestAnimationFrame(() => requestAnimationFrame(() => begin()));
