// Go Viral!, level 4 of Festival Frenzy (levels/4-go-viral/BRIEF.md), built on the shared festival ground (../../ground/) and the level kit.
// On the Lookout at 19:30, high above the whole crowd: Luna Loop climbs the Big Board, Tip shouts about her, and the crowd follows the board. The child
// drags the board desk's slats into a new order, sets Tip's megaphone and Marlo's two switches, and holds a plan to count it: how many stand outside
// the ropes, how many of Luna Loop's fans missed her, and how many places have nobody watching. Every word comes from the brief or WORDS-WRITTEN.md;
// sentences the brief gives only as examples are made in words.js in the same pattern and listed in ../../game/NEW-WORDS.md.
// ?at=<name> opens one step (page-1, calm, trend-1, trend-2, trend-3, surge, loop, why, desk-1, desk-try, desk, paused, plans, hold, result, again, again3, end);
// ?speed=N plays faster; ?next=<words> names the last button inside the joined game.
import { $, says, setTray, btn, setPlace, showTitle, MARK } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, cam, view, canvas, tw, wait, renderer } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, ghost, point } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { speakable, speaker } from '../../../explorer/speak.js';   // the speaker buttons on the sheets that hold a whole sentence (../../game/PART-2-PLAN.md section 6)
import { DISCOVERIES } from '../../ground/discoveries.js';
import { KIND, ROOMS } from '../../ground/layout.js';
import { PLANS, stageOf } from '../../ground/tip.js';
import { readField, writeField } from '../../ground/record.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { heldBreath, bright } from '../../ground/tune.js';
import { kindSvg } from '../../ground/signs.js';
import { visitor, person } from '../../ground/folk.js';
import { buildPlace, obstacles, places, buildRopes, buildFlock, CAM3, FIG3, WHO3, LH, SILVER, OTHERS } from './scene.js';
import { W, MEGA, NAME, KIND_OF, placeOf, resultOf, countLines, counterWords, whyWords, endWords, START, SURGE } from './words.js';

const PART = 'viral', AT_ = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 7, town: 'Festival Frenzy', level: 'Go Viral!', label: '' });
$('label').hidden = true;

// ---- the place --------------------------------------------------------------------------------------------------------------------------------
const emblemOf = () => { const e = readField('emblem', null); return typeof e === 'string' ? e : e && typeof e === 'object' && typeof e.name === 'string' ? e.name : 'kite'; };
// the view of PROUD-PLAN round 3 (the level's only view): from high above the south side of the ground, with Marlo and Tip small at the Lookout's
// south rail; ?who=mx_mz_mface_tx_tz_tface moves Marlo and Tip on the Lookout (address only)
const WHOQ = (QS.get('who') || '').split(/[,_]/).map(Number);
const WHO = WHOQ.length === 6 && WHOQ.every(isFinite) ? { marlo: WHOQ.slice(0, 3), tip: WHOQ.slice(3, 6) } : WHO3;
const s = newScene(40, { haze: 0 });
const PL = buildPlace(s, { emblem: emblemOf(), full: W.full, who: WHO }), { ground, R, people, tip } = PL, marlo = people.marlo;
const OBS = obstacles(ground), P = places(ground, OBS), ROPES = buildRopes(R, P, PL.signTex), flock = buildFlock(R, P, { obs: OBS, fig: +QS.get('fig') || FIG3 });   // ?fig=1.3 draws the crowd's figures larger (address only)
{ const c = CAM3; Object.assign(s, { eye: [...c.eye], at: [...c.at], fov: c.fov, still: true, minAspect: 2.4 }); }
// address-only switches for trying a view (PROUD-PLAN round 3); none of them changes anything unless it is given in the address:
//   ?cam=ex,ey,ez,ax,ay,az,fov   the camera (commas or underscores)     ?ui=off   hides the furniture over the picture     ?hideg=balloon,wheel   hides parts of the shared ground
{ const qc = QS.get('cam'); if (qc) { const v = qc.split(/[,_]/).map(Number); if (v.length >= 6 && v.every(isFinite)) { s.eye = v.slice(0, 3); s.at = v.slice(3, 6); if (v[6]) s.fov = v[6]; } }
  for (const k of (QS.get('hideg') || '').split(/[,_]/).filter(Boolean)) { const o = ground[k]; const g = o && (o.isObject3D ? o : o.g || o.root); if (g) g.visible = false; } }
const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip'); alive.add(marlo, 'person'); alive.add(people.luna, 'performer'); for (const b of people.badgers) alive.add(b, 'performer');
let HOUR = 19.5; ground.setHour(HOUR);
// (round 4) Tip's shout seen on the ground: three thin rings of pale light spread from the foot of the Lookout each time the megaphone is set and each
// time a plan is held; they reach further the louder it is. ?rings=quiet|normal|loud (address only) holds them part-way for a still picture
const RINGS = { reach: { quiet: 16, normal: 30, loud: 50 }, list: [], t0: -99, level: 'normal', hold: QS.get('rings') };
for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.972, 1, 120), new THREE.MeshBasicMaterial({ color: '#fff3cf', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(WHO.tip[0], 0.16, WHO.tip[1]); m.visible = false; m.renderOrder = 2; R.add(m); RINGS.list.push(m); }
let ringNow = 0; function shout(level) { RINGS.level = level; RINGS.t0 = ringNow; }
function ringTick(t) { ringNow = t; const reach = RINGS.reach[RINGS.hold || RINGS.level] || 30;
  RINGS.list.forEach((m, i) => { const u = RINGS.hold ? [0.85, 0.6, 0.35][i] : (t - RINGS.t0 - i * 0.4) / 1.8; if (u <= 0 || u >= 1) { m.visible = false; return; } const r = 2 + (reach - 2) * (1 - (1 - u) * (1 - u)); m.visible = true; m.scale.setScalar(r); m.material.opacity = 0.7 * (1 - u); }); }

// ---- the overlay over the picture ----------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov); if (QS.get('ui') === 'off') ov.style.visibility = 'hidden';
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const told = (text, cls = '', parent = ov) => { const e = el('div', `told ${cls}`, '', parent); e.textContent = text; e.dataset.told = 'picture'; aliveLabel(e); return e; };
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
const sayNow = (p) => says([].concat(p).filter(Boolean));

// ---- the board desk: five yellow slats, Pause on top, the loop chalked on its front -----------------------------------------------------------------
const desk = el('div', 'desk'); el('div', 'wood', '', desk);
const pauseBtn = still(btn(W.pause, 'sun pause', () => togglePause())); desk.append(pauseBtn); pauseBtn.hidden = true;
const slatBox = el('div', 'slats', '', desk);
const slatEl = {}; const NUMS = [];
for (let i = 0; i < 5; i++) { const n = el('div', 'num', String(i + 1), slatBox); NUMS.push(n); }
const PIC = { luna: 'loop', badgers: 'brass', pixelTent: 'games', pizzaWheel: 'food', climbingWall: 'sport' };
function slatHtml(p) { return `<span class="pic">${kindSvg(KIND_OF[p], 34)}</span><span class="nm"><b>${NAME[p]}</b><i>${placeOf(p, D.lunaStage)}</i></span>`; }
// a ring of three chalked arrows: the left word up to the top word, the top word down to the right word, and the right word back to the left word
const chalkLine = (d) => `<path d="${d}" stroke="#f4f1e6" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const chalk = el('div', 'chalk', `<svg viewBox="0 0 320 62" preserveAspectRatio="none" aria-hidden="true">${chalkLine('M40 38 C 42 22, 58 12, 78 11')}${chalkLine('M71 6 L79 11 L71 16')}${chalkLine('M242 11 C 262 12, 276 22, 280 38')}${chalkLine('M274 32 L280 39 L285 31')}${chalkLine('M174 53 L153 53')}${chalkLine('M159 48 L152 53 L159 58')}</svg>
  <span class="c1">${W.loop[0]}</span><span class="c2">${W.loop[1]}</span><span class="c3">${W.loop[2]}</span>`, desk); chalk.hidden = true;
// the megaphone lever on Tip's side of the desk: three yellow plates
const horn = (n) => `<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M6 12 L18 12 L34 4 L34 30 L18 22 L6 22 Z" fill="#1d2433"/>${[0, 1, 2].slice(0, n).map((k) => `<path d="M${40 + k * 7} ${11 - k * 2} Q ${45 + k * 7} 17 ${40 + k * 7} ${23 + k * 2}" stroke="#1d2433" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}</svg>`;
const lever = el('div', 'lever'); const plates = MEGA.map((m, k) => { const b = still(el('button', 'mplate', `${horn(3 - k)}<span>${W.lever[k]}</span>`, lever)); b.type = 'button'; b.onclick = (e) => { e.stopPropagation(); setMega(m, 'child'); }; return b; });
// Marlo's two switches on the rail
const switches = el('div', 'switches'); const swLuna = still(el('button', 'paddle', `<span class="tk"></span><span>${W.moveLuna}</span>`, switches)), swTwo = still(el('button', 'paddle', `<span class="tk"></span><span>${W.second}</span>`, switches));
swLuna.type = swTwo.type = 'button'; swLuna.onclick = (e) => { e.stopPropagation(); setSwitch('lunaStage'); }; swTwo.onclick = (e) => { e.stopPropagation(); setSwitch('secondShow'); };
// the three counts, the counters beside the ropes, the words about the small figures
const countsEl = el('div', 'counts'); const countLn = [0, 1, 2].map(() => { const d = el('div', 'ln', '<span class="t"></span><span class="mark"></span>', countsEl); d.dataset.told = 'picture'; aliveLabel(d); return d; });
const ropeCount = {}; for (const id of ['littleStage', 'mainStage', 'pixelTent', 'pizzaWheel', 'climbingWall']) ropeCount[id] = told('', 'counter');
const scaleEl = told(W.scale, 'scale');
// the round pictures of a result, the list of held plans, the buttons under the desk, Marlo's bubble, the why card, the second-show slip
const rounds = el('div', 'rounds'); const roundC = [0, 1, 2].map(() => { const c = el('canvas', 'rpic', '', rounds); c.width = 340; c.height = 340; return c; }); rounds.hidden = true;
const heldEl = el('div', 'heldlist'); const heldHead = told(W.held, 'head', heldEl), heldRow = el('div', 'row', '', heldEl); heldEl.hidden = true;
const holdBtn = still(btn(W.hold, 'sun holdbtn', () => holdPlan())); ov.append(holdBtn); holdBtn.hidden = true;
const backBtn = still(btn(W.putBack, 'sun putback', () => putBack())); ov.append(backBtn); backBtn.hidden = true;
const bub = el('div', 'bub'); bub.hidden = true;
const secondSlip = el('div', 'slip2', W.secondSlip); secondSlip.hidden = true;
let whyEl = null;

// ---- screen helpers ------------------------------------------------------------------------------------------------------------------------
const V3 = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (x, y, z) => { V3.set(x, y, z).project(cam); return [(V3.x + 1) / 2 * view.clientWidth, (1 - V3.y) / 2 * view.clientHeight]; };
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x, r.top + y]; };
const boxPx = (obj) => { BX.setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(x, y, z); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
const rectIn = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(), v = view.getBoundingClientRect(); return r.width ? { x: r.left - v.left, y: r.top - v.top, w: r.width, h: r.height } : null; };
// Marlo's face on the screen: a square round the middle of his head (the head's own box also holds his hair and the radio arm)
const marloFace = () => { const v = new THREE.Vector3(); marlo.head.getWorldPosition(v); const [x, y] = scr(v.x, v.y + 0.3, v.z), [, y2] = scr(v.x, v.y + 0.62, v.z), r = Math.max(20, Math.abs(y - y2) * 1.15);
  return { x: x - r, y: y - r, w: 2 * r, h: 2 * r }; };
// the middle of a place's roped space on the screen, and its whole rope
const placeMid = (id) => { const p = P[id], sp2 = p.inside.length ? p.inside : [[p.face[0], p.face[1]]]; let x = 0, z = 0; for (const q of sp2) { x += q[0]; z += q[1]; } return scr(x / sp2.length, 0.6, z / sp2.length); };
const stagePx = (id) => { const g = id === 'mainStage' ? ground.acts.mainStage.g : ground.acts[id].g; return boxPx(g); };

// ---- the state of the level ------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null };
const S = { mode: 'start', step: 'start', busy: false, chosen: null, lastHeld: null, held: 0, result: null, shown: null, pauseSaid: false, plansAsked: false, tryMoved: false, locked: true, demo: null };
let D = { ...START, order: START.order.slice() };
let lastPress = performance.now(), waitFrom = null, pagesLeftAt = null;
const pressed = () => { lastPress = performance.now(); };
const readyAgain = () => { if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); };
const firstActed = () => { if (C.firstAction === null) C.firstAction = pagesLeftAt === null ? 0 : Math.round((performance.now() - pagesLeftAt) / 100) / 10; };
const setStep = (name) => { S.step = name; document.body.dataset.step = name; };
const sameDesk = (a, b) => !!a && !!b && a.megaphone === b.megaphone && a.lunaStage === b.lunaStage && !!a.secondShow === !!b.secondShow && a.order.every((p, i) => p === b.order[i]);
const copyDesk = (d) => ({ order: d.order.slice(), megaphone: d.megaphone, lunaStage: d.lunaStage, secondShow: !!d.secondShow });
// the record: viral { order, megaphone, lunaStage, secondShow, askedFlorence, first, last, tries: [ { order, megaphone, lunaStage, secondShow, outside, missed, nobody } ] }
const okDesk = (t) => t && Array.isArray(t.order) && t.order.length === 5 && ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'].every((p) => t.order.includes(p)) && MEGA.includes(t.megaphone) && ['little', 'main'].includes(t.lunaStage);
let REC = (() => { const f = readField(PART, null), g = f && typeof f === 'object' && !Array.isArray(f) ? f : {};
  return { order: okDesk(g) ? g.order : null, megaphone: g.megaphone, lunaStage: g.lunaStage, secondShow: !!g.secondShow, askedFlorence: !!g.askedFlorence, first: g.first || null, last: g.last || null,
    tries: Array.isArray(g.tries) ? g.tries.filter(okDesk).map((t) => ({ ...copyDesk(t), ...resultOf(t).v && { outside: resultOf(t).outside, missed: resultOf(t).missed, nobody: resultOf(t).nobody } })) : [] }; })();
const save = () => writeField(PART, REC);

// ---- the band ------------------------------------------------------------------------------------------------------------------------------
async function held(words) { busyFrom(); readyAgain(); setNext(null); await hold([].concat(words), { say: sayNow, tray: setTray, button: btn }); C.pages++; pressed(); }
let standing = W.page1; const stand = (w) => { standing = w; sayNow(w); };
let askBtn = null, finishBtn = null;
function deskTray() { const items = [];
  if (!S.plansAsked) { askBtn = still(btn(W.ask, 'sun ask', () => askFlorence())); items.push(askBtn); } else { askBtn = null; items.push(...planCards()); }
  items.push(sp()); if (S.held > 0) { finishBtn = still(btn(W.finish, 'sun', () => { pressed(); C.moveOn++; theEnd(); })); items.push(finishBtn); } else finishBtn = null;
  setTray(items, S.plansAsked); markNext(); }
// the next press of each state (BRIEF.md "The next press")
function markNext() { if (S.busy || S.mode === 'pages') return setNext(null);
  if (S.mode === 'loop') return setNext(slatEl[D.order[0]]);
  if (S.mode === 'desk') { if (!S.lastHeld || !sameDesk(D, S.lastHeld)) return setNext(holdBtn);
    if (S.result && S.result.outside === 0 && finishBtn) return setNext(finishBtn); return setNext(null); }
  setNext(null); }

// ---- laying out the furniture over the picture, every picture ---------------------------------------------------------------------------------
const L = {};
// what may hide a place from a counter (round 2 item 1): the switches, the desk, the megaphone's buttons and the two buttons under the desk, on the
// screen; Marlo and Tip, by a ray from the camera to the place's middle and to the counter
const COVERS = () => [rectIn(switches), rectIn(desk), rectIn(lever), rectIn(holdBtn), rectIn(backBtn)];
const inRect = ([x, y], r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const RC = new THREE.Raycaster(), NDC = new THREE.Vector2();
function hidByPeople(p, pts) { const w = view.clientWidth, h = view.clientHeight;
  for (const [sx, sy] of pts) { NDC.set(sx / w * 2 - 1, -(sy / h * 2 - 1)); RC.setFromCamera(NDC, cam); if (RC.intersectObjects([marlo.root, tip.root], true).length) return true; } return false; }
function layout() { const w = view.clientWidth, h = view.clientHeight;
  fitSlats(h); L.deskX = w - 16 - 320; L.deskY = 8; Object.assign(desk.style, { left: `${L.deskX}px`, top: `${L.deskY}px` });
  // (round 3) the three round pictures, 108 pixels across, in a row at the top ending 12 pixels left of the desk
  const rr = L.deskX - 12; L.round = 108; Object.assign(rounds.style, { left: `${rr - 3 * L.round - 2 * 8}px`, top: '8px' });
  for (const c of roundC) Object.assign(c.style, { width: `${L.round}px`, height: `${L.round}px` });
  // (round 3) the three counts at the top left, to the right of the joined game's round map button; the sentence about the small figures directly under them
  Object.assign(countsEl.style, { left: '74px', right: 'auto', top: '10px' }); Object.assign(scaleEl.style, { left: '74px', top: `${10 + countsEl.offsetHeight + 3}px` });
  // the megaphone's buttons on Tip's side of the desk, 112 pixels left of it, at a fixed height (round 3)
  L.leverX = L.deskX - 12 - 100; L.leverY = 230; Object.assign(lever.style, { left: `${L.leverX}px`, top: `${L.leverY}px` });
  Object.assign(holdBtn.style, { left: `${w - 16 - holdBtn.offsetWidth}px`, top: `${h - 10 - holdBtn.offsetHeight}px` });
  Object.assign(backBtn.style, { left: `${w - 16 - holdBtn.offsetWidth - 10 - backBtn.offsetWidth}px`, top: `${h - 10 - backBtn.offsetHeight}px` });
  // (round 3) Marlo's two switches at the left edge, and under them the plans that have been held, one under another (shown only while the desk is the
  // child's, so a return visit's old plans do not stand over the trend)
  Object.assign(switches.style, { left: '16px', top: '116px' });
  Object.assign(heldEl.style, { left: '16px', top: `${116 + switches.offsetHeight + 8}px`, width: '170px' }); heldEl.style.visibility = S.mode === 'desk' ? '' : 'hidden';
  // the counters of each roped space (PROUD-PLAN item 1): centred directly above the place it counts, above its rope, its crowd outside the rope and the
  // steward's raised sign; hidden when that place is outside the picture
  for (const [id, e] of Object.entries(ropeCount)) { const p = P[id]; if (!p.rope) continue; let behind = false;
    const pr = (x, y, z) => { V3.set(x, y, z).project(cam); if (V3.z > 1 || V3.z < -1) behind = true; return [(V3.x + 1) / 2 * w, (1 - V3.y) / 2 * h]; };
    const foot = p.rope.corners.map((c) => pr(c[0], 0, c[1])), n = (() => { try { return live.at[id] || 0; } catch (err) { return 0; } })(), outN = Math.max(0, n - (p.room || 0));
    const tops = [...p.rope.corners.map((c) => pr(c[0], 3.4, c[1])), ...p.outside.slice(0, outN).map((q) => pr(q[0], 1.7, q[1]))];
    const x = foot.reduce((a, q) => a + q[0], 0) / foot.length, y = Math.min(...tops.map((q) => q[1])) - 4, ew = e.offsetWidth || 160;
    // (round 2 item 1) also hidden whenever its place is behind Marlo, Tip, the switches, the desk or the megaphone's buttons, or the counter itself
    // would stand over one of them, so that no counter floats over something that is not its place
    const eh = e.offsetHeight || 20, cb = { x: x - ew / 2, y: y - eh, w: ew, h: eh }, mid = [x, (foot.reduce((a, q) => a + q[1], 0) / foot.length)];
    const covered = behind ? false : COVERS().some((r) => r && (inRect(mid, r) || overlap(cb, r))) || hidByPeople(p, [mid, [x, y - eh / 2]]);
    const out = behind || covered || x - ew / 2 < 0 || x + ew / 2 > w || y < 24 || y > h - 4;
    e.style.visibility = out ? 'hidden' : ''; e.style.pointerEvents = out ? 'none' : ''; Object.assign(e.style, { left: `${x}px`, top: `${y}px` }); }
  // Marlo's bubble to the right of Marlo, its top at his head, never wider than the room up to 12 pixels left of the desk (round 3)
  if (!bub.hidden) { const f = marloFace(); Object.assign(bub.style, { left: `${f.x + f.w + 14}px`, top: `${Math.max(10, f.y - 6)}px`, maxWidth: `${Math.max(180, L.deskX - 12 - (f.x + f.w + 14))}px` }); }
  // "Second show" directly above the counter of the stage Luna Loop is on, on either stage (round 3; .slip2 is anchored at its bottom middle)
  if (!secondSlip.hidden) { const ls = stageOf('luna', D.lunaStage), a = ls === 'mainStage' ? ground.acts.mainStage.g : ground.acts.littleStage.g; const b = boxPx(a);
    const c = ropeCount[ls], cx = parseFloat(c.style.left) || b.cx, cy = parseFloat(c.style.top) || b.y; Object.assign(secondSlip.style, { left: `${cx}px`, top: `${cy - (c.offsetHeight || 20) - 1}px` }); }
  if (whyEl) placeWhy(); }

// ---- the slats: drawn in the desk's order; dragged, or clicked then clicked -----------------------------------------------------------------------
// (Part 2 repairs) on a low screen the slats are 60 pixels high instead of 64, so that the loop's words on the chalk stand clear of "Hold this plan and count" under them
let SLAT_H = 64; const SLAT_GAP = 3;
function fitSlats(h) { const v = h < 560 ? 60 : 64; if (v === SLAT_H && NUMS[4].style.top) return; SLAT_H = v; desk.style.setProperty('--slat-h', `${v}px`); NUMS.forEach((n, i) => { n.style.top = `${yOf(i)}px`; }); drawSlats(); }
const yOf = (i) => i * (SLAT_H + SLAT_GAP);
for (const p of ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall']) { const b = still(el('button', 'slat', '', slatBox)); b.type = 'button'; b.dataset.place = p; b.dataset.instructTry = ''; b.setAttribute('aria-label', NAME[p]); slatEl[p] = b;
  b.addEventListener('pointerdown', (e) => slatDown(e, p)); }
function drawSlats(shown = D.order, gap = null) { shown.forEach((p, i) => { const b = slatEl[p]; b.innerHTML = slatHtml(p); if (drag && drag.p === p) return; let k = i; if (gap) { const from = gap.from, to = gap.to; if (from < to && i > from && i <= to) k = i - 1; if (from > to && i >= to && i < from) k = i + 1; }
  b.style.transform = `translateY(${yOf(k)}px)`; b.classList.toggle('chosen', S.chosen === p); }); }
let drag = null, dragMoved = false;
const canTouchDesk = () => !S.busy && (['desk', 'loop'].includes(S.mode) || (S.mode === 'pages' && document.body.dataset.instruct === 'try'));
function slatDown(e, p) { if (!canTouchDesk()) { tooEarly(); return; } e.preventDefault(); slatEl[p].setPointerCapture(e.pointerId); const i = D.order.indexOf(p); drag = { p, i, y0: e.clientY, to: i, moved: false }; alive.holding(true); pressed(); }
slatBox.addEventListener('pointermove', (e) => { if (!drag) return; const dy = e.clientY - drag.y0; if (!drag.moved && Math.abs(dy) < 5) return; if (S.mode === 'loop') return; drag.moved = true; slatEl[drag.p].classList.add('lift');
  slatEl[drag.p].style.transform = `translateY(${yOf(drag.i) + dy}px)`; const to = Math.max(0, Math.min(4, Math.round((yOf(drag.i) + dy) / (SLAT_H + SLAT_GAP)))); if (to !== drag.to) { drag.to = to; snd.tick(); } drawSlats(D.order, { from: drag.i, to }); });
const slatUp = () => { if (!drag) return; const d0 = drag; drag = null; alive.holding(false); slatEl[d0.p].classList.remove('lift');
  if (!d0.moved) { slatClick(d0.p); return; }
  if (d0.to !== d0.i) { const o = D.order.slice(); o.splice(d0.i, 1); o.splice(d0.to, 0, d0.p); moveTo(o, 'child'); } else drawSlats(); S.chosen = null; closeWhy(); };
document.addEventListener('pointerup', slatUp); document.addEventListener('pointercancel', slatUp);
// a click on a slat opens its why card and lifts it; a click on another slat then puts the lifted one in that place
function slatClick(p) { if (S.mode === 'loop') { if (p === D.order[0]) loopWhy(); else sayNow(W.clickTop); return; }
  if (S.chosen && S.chosen !== p) { const from = D.order.indexOf(S.chosen), to = D.order.indexOf(p), o = D.order.slice(); o.splice(from, 1); o.splice(to, 0, S.chosen); S.chosen = null; closeWhy(); moveTo(o, 'child'); return; }
  if (S.chosen === p) { S.chosen = null; closeWhy(); drawSlats(); sayNow(standing); return; }
  S.chosen = p; drawSlats(); if (S.mode === 'desk') openWhy(p); }
function moveTo(order, by) { D.order = order; drawSlats(); boardShow(); snd.clack(); if (by === 'child') { C.decisions++; firstActed(); if (S.mode === 'pages') S.tryMoved = true; } changed(by); }
// the real Big Board in the plaza flips its slats to match
function boardShow() { D.order.forEach((p, i) => ground.board.show(i, KIND_OF[p])); setTimeout(() => snd.clack(), 140); }

// ---- the why card of a slat --------------------------------------------------------------------------------------------------------------------
function openWhy(p) { closeWhy(); const i = D.order.indexOf(p), n = liveAt(p); const words = whyWords(p, i, n);
  whyEl = el('div', 'why', `<p></p>`); whyEl.querySelector('p').textContent = words; whyEl.dataset.for = p; placeWhy(); sayNow(words);
  found(DISCOVERIES, 'viral.why', { at: rectXY(slatEl[p]) }); setStep('why'); }
function placeWhy() { const b = rectIn(slatEl[whyEl.dataset.for]); if (!b) return; const w = whyEl.offsetWidth, h = whyEl.offsetHeight; const x = L.deskX - 16 - w; const y = Math.max(86, Math.min(view.clientHeight - h - 70, b.y + b.h / 2 - h / 2)); Object.assign(whyEl.style, { left: `${x}px`, top: `${y}px` }); }
function closeWhy() { if (whyEl) { whyEl.remove(); whyEl = null; } }
const rectXY = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
// how many people watched a place this hour: the number the board's plan sends there
const liveAt = (p) => resultOf(D).v.places.find((q) => q.place === p).n;

// ---- the lever and the switches ------------------------------------------------------------------------------------------------------------------
function drawControls() { plates.forEach((b, k) => b.classList.toggle('on', MEGA[k] === D.megaphone)); swLuna.classList.toggle('on', D.lunaStage === 'main'); swTwo.classList.toggle('on', !!D.secondShow);
  tip.megaphone(D.megaphone === 'loud' ? 1 : D.megaphone === 'normal' ? 0.6 : 0.25); secondSlip.hidden = !D.secondShow; }
function setMega(m, by) { if (by === 'child' && !canTouchDesk()) return tooEarly(); if (by === 'child' && S.mode !== 'desk') return; if (D.megaphone === m) return; D.megaphone = m; drawControls(); snd.clack(); shout(m);
  const k = MEGA.indexOf(m); setTimeout(() => notes(k), 150); if (by === 'child') { C.decisions++; firstActed(); pressed(); } changed(by); }
const notes = (k) => { const v = [1, 0.55, 0.25][k]; [784, 988, 1175].forEach((f, i) => setTimeout(() => { try { snd.tink(4 + i * 3, v < 0.5); } catch (e) { /* no sound */ } }, i * 120)); if (k === 0) snd.tip(); tip.sing(0.8); };
function setSwitch(which, by = 'child') { if (by === 'child' && (!canTouchDesk() || S.mode !== 'desk')) return tooEarly(); if (which === 'lunaStage') { D.lunaStage = D.lunaStage === 'main' ? 'little' : 'main'; actsCross(); } else D.secondShow = !D.secondShow;
  drawControls(); drawSlats(); snd.pop(); if (by === 'child') { C.decisions++; firstActed(); pressed(); } changed(by); }
// Luna Loop and the Brass Badgers cross the plaza with their instruments in 4 seconds, waving
async function actsCross(instant = false) { const ls = D.lunaStage === 'main' ? 'mainStage' : 'littleStage', bs = D.lunaStage === 'main' ? 'littleStage' : 'mainStage';
  if (instant) { PL.placeActs(D.lunaStage); return; }
  const walkTo = (p, [x, z], y, k) => { const s0 = [p.root.position.x, p.root.position.z]; p.root.position.y = 0; p.walk([s0, [s0[0] + (x - s0[0]) * 0.5, s0[1] + 3], [x, z]], Math.hypot(x - s0[0], z - s0[1]) / 3.6 + 0.6); p.wave(4); };
  walkTo(people.luna, PL.STAGE_SPOTS[ls](-1)); people.badgers.forEach((b, i) => walkTo(b, PL.STAGE_SPOTS[bs](i))); await wait(4.2); PL.placeActs(D.lunaStage); }

// a change of the desk: the crowd sets off for its new places at once
function changed(by) { if (S.mode === 'pages') { drawSlats(); markNext(); return; } flock.setDesk(D); if (by !== 'auto' && S.result) clearResult(); backBtn.hidden = !(S.mode === 'desk' && !sameDesk(D, S.lastHeld || SURGE)); markNext(); }

// ---- the three counts, live from the figures that have arrived ------------------------------------------------------------------------------
let live = { outside: 0, missed: 0, nobody: 0, at: {} };
function drawCounts(marks = null) { const lines = countLines(live); countLn.forEach((d, k) => { d.querySelector('.t').textContent = lines[k]; const m = d.querySelector('.mark'); m.className = `mark ${marks ? marks[k] : ''}`; m.textContent = marks ? MARK[marks[k]] : ''; });
  for (const [id, e] of Object.entries(ropeCount)) { const room = ROOMS[id], n = live.at[id] || 0; e.textContent = counterWords(n, room); e.hidden = n === 0; e.classList.toggle('over', n > room); ROPES[id] && (ROPES[id].steward.root.visible = n > room); } }

// ---- Pause and Put the desk back ----------------------------------------------------------------------------------------------------------------
function togglePause() { if (S.busy) return tooEarly(); pressed(); const on = !flock.paused; flock.pause(on); pauseBtn.textContent = on ? W.carryOn : W.pause; ambience.set({ people: on ? 60 : 260 }); setStep(on ? 'paused' : 'desk');
  if (on && !S.pauseSaid) { S.pauseSaid = true; stand(W.paused); } else if (!on) sayNow(standing === W.paused ? (S.result ? S.result.say : W.desk1) : standing); }
function putBack() { if (S.busy) return tooEarly(); pressed(); const to = copyDesk(S.lastHeld || SURGE); const moved = to.lunaStage !== D.lunaStage; D = to; drawSlats(); boardShow(); drawControls(); if (moved) actsCross(); C.decisions++; changed('child'); }

// ---- step 6: Florence's two plans --------------------------------------------------------------------------------------------------------------
function miniDesk(d) { return `<svg class="mini" viewBox="0 0 60 64" aria-hidden="true">${d.order.map((p, i) => `<rect x="2" y="${2 + i * 12}" width="56" height="10" rx="2" fill="#f4ead6" stroke="#8a6440" stroke-width="1"/><rect x="2" y="${2 + i * 12}" width="10" height="10" rx="2" fill="${KIND[KIND_OF[p]].colour}"/>${p === 'luna' ? `<rect x="16" y="${5 + i * 12}" width="${d.lunaStage === 'main' ? 36 : 20}" height="4" rx="2" fill="#7b52c9"/>` : ''}`).join('')}</svg>`; }
function planCards() { return [['share', W.tryShare], ['room', W.tryRoom]].map(([k, words]) => { const d = PLANS[k], c = el('div', 'pcard', `${miniDesk(d)}<span class="lv">${horn(3 - MEGA.indexOf(d.megaphone))}<span>${W.lever[MEGA.indexOf(d.megaphone)]}</span>${d.secondShow ? '<i class="two">2</i>' : ''}</span>`, null);
  const b = still(btn(words, 'sun', () => tryPlan(k))); c.append(b);
  // the plan's name is on its button, which speakable() passes over, so the button is named here and is read with the word for how loudly Tip shouts
  const h = speaker({ read: () => [b, c.querySelector('.lv > span')] }); c.prepend(h); return c; }); }
function askFlorence() { if (S.busy) return tooEarly(); pressed(); S.plansAsked = true; REC.askedFlorence = true; save(); C.decisions++; stand(W.plans); setStep('plans'); deskTray(); }
function tryPlan(k) { if (S.busy) return tooEarly(); pressed(); const d = copyDesk(PLANS[k]), moved = d.lunaStage !== D.lunaStage; D = d; drawSlats(); boardShow(); drawControls(); if (moved) actsCross(); C.decisions++; firstActed(); changed('child'); }

// ---- steps 7 to 9: holding a plan, the count and the result ---------------------------------------------------------------------------------------
function setBusy(on) { S.busy = on; document.body.classList.toggle('locked', on); if (on) { setNext(null); busyFrom(); } else { readyAgain(); markNext(); } }
function tooEarly() { snd.tick(); if (S.busy && S.mode === 'count') sayNow(standing); }
function clearResult() { if (!S.result) return; S.result = null; rounds.hidden = true; drawCounts(null); if (S.mode === 'desk') stand(S.plansAsked ? W.plans : W.desk1); drawHeld(); markNext(); }
async function holdPlan() { if (S.busy) return tooEarly(); if (S.mode !== 'desk') return; pressed(); firstActed(); C.decisions++; closeWhy(); S.chosen = null; drawSlats();
  if (flock.paused) togglePause(); const repeat = S.held > 0, d = copyDesk(D); S.mode = 'count'; setStep('hold'); setBusy(true); heldBreath(); alive.testing(true); clearResult();
  stand(repeat ? [W.twice, W.counting] : [W.counting]); flock.setDesk(d); shout(d.megaphone);
  // the light dims one step towards dusk while the crowd settles
  const h0 = HOUR, h1 = Math.min(20.6, HOUR + 0.12); const sec = repeat ? 4 : 8; await tw(sec, (u) => { HOUR = h0 + (h1 - h0) * u; if (Math.floor(u * 20) !== Math.floor((u - 0.0001) * 20)) ground.setHour(HOUR); }); ground.setHour(HOUR);
  // anyone still on the way takes their place
  flock.settleNow(); await wait(0.2); live = flock.counted(D);
  const r = resultOf(d); S.lastHeld = d; S.held++; const t = { ...d, outside: r.outside, missed: r.missed, nobody: r.nobody }; REC.tries.push(t); if (!REC.first) REC.first = { outside: r.outside, missed: r.missed, nobody: r.nobody };
  REC.last = { outside: r.outside, missed: r.missed, nobody: r.nobody }; Object.assign(REC, copyDesk(d)); save();
  S.mode = 'desk'; S.shown = REC.tries.length - 1; backBtn.hidden = true; await showResult(r, { live: true });
  const prev = REC.tries.slice(0, -1).some((q) => q.megaphone !== d.megaphone); if (prev) found(DISCOVERIES, 'viral.megaphone', { at: rectXY(lever) });
  if (r.outside === 0 && r.nobody === 0 && r.missed <= 30) { const ls = stageOf('luna', d.lunaStage); const [x, y] = placeMid(ls); found(DISCOVERIES, 'viral.revise', { at: pageXY([x, y]) }); }
  alive.testing(false); setBusy(false); deskTray(); }
// the result, evidence first: the crowd where the plan put it, the three round pictures, then Florence's sentence, then the marks
async function showResult(r, o = {}) { S.result = r; setStep('result'); drawCounts(null); await drawRounds(r); rounds.hidden = false; flock.cheer(`${stageOf('luna', D.lunaStage)}.in`, r.v.places.find((q) => q.place === 'luna').outside === 0);
  await wait(o.live ? 1.0 : 0.2); stand(r.say); await wait(o.live ? 0.9 : 0.1); drawCounts(r.marks);
  if (r.outside === 0 && r.nobody === 0) { chime(); bright(); } else if (r.marks.includes('p')) snd.wah(); drawHeld(); }

// ---- the three round pictures: close views of Luna Loop's stage, a fan with a silver armband and the juggler at the Skipping Square ----------------
const close = { folk: [0, 1, 2, 3].map((i) => visitor(R, i + 40, { band: false })), fan: visitor(R, 77, { band: SILVER }), steward: person(R, { k: 0.95, skin: '#d9a679', hair: '#2a1d14', style: 'short', shirt: '#2f5fb8', legs: '#2b3a55', shoes: '#2a2a33', vest: 'crew', band: false }) };
const fullSign = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), new THREE.MeshBasicMaterial({ map: PL.signTex, side: THREE.DoubleSide })); fullSign.position.set(0, 2.75, 0.1); close.steward.root.add(fullSign); close.steward.pose('up');
for (const p of [...close.folk, close.fan, close.steward]) p.root.visible = false;
const c2 = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
function snap(cv, setup, sign = false) { const x = cv.getContext('2d'), keep = []; for (const m of [flock.draw.legs, flock.draw.body, flock.draw.head, flock.draw.band, flock.arms]) { keep.push(m.visible); m.visible = false; }
  // the close camera draws the whole wide picture at the picture's own shape, and the round takes the square in its middle, so nothing is stretched
  const rv = Object.values(ROPES).map((q) => [q.steward.root, q.steward.root.visible]); for (const [o] of rv) o.visible = false;
  const shown = setup(); c2.aspect = canvas.width / canvas.height; c2.updateMatrixWorld(); c2.updateProjectionMatrix();
  for (const p of shown) { p.root.visible = true; p.tick(performance.now() / 1000, 0.016); }
  try { renderer.setRenderTarget(null); renderer.render(s.scene, c2); const Wc = canvas.width, Hc = canvas.height, sz = Math.min(Wc, Hc); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(canvas, (Wc - sz) / 2, (Hc - sz) / 2, sz, sz, 0, 0, cv.width, cv.height);
    // the steward's flat grey "Full" sign, held up at the top of the round
    if (sign && PL.signTex && PL.signTex.image) { x.save(); x.translate(cv.width * 0.66, cv.height * 0.2); x.rotate(-0.12); x.fillStyle = '#6a7080'; x.fillRect(-6, 30, 12, 70); x.drawImage(PL.signTex.image, -70, -35, 140, 70); x.restore(); } } catch (e) { /* the round stays empty */ }
  for (const [o, v] of rv) o.visible = v; for (const p of shown) p.root.visible = false; [flock.draw.legs, flock.draw.body, flock.draw.head, flock.draw.band, flock.arms].forEach((m, k) => { m.visible = keep[k]; }); }
// each round is a close portrait: the camera stands about 1.4 units in front of the faces, on the side of the act they watch, so that a face is at
// least 70 pixels high in the round
const headOf = (f) => { f.root.updateMatrixWorld(true); const v = new THREE.Vector3(); f.head.getWorldPosition(v); return v; };
function portrait(heads, toward, dist = 1.4) { const m = new THREE.Vector3(); for (const h of heads) m.add(h); m.multiplyScalar(1 / heads.length); m.y += 0.22;
  c2.position.set(m.x + toward[0] * dist, m.y + 0.12, m.z + toward[1] * dist); c2.lookAt(m.x, m.y, m.z); }
async function drawRounds(r) { const ls = stageOf('luna', D.lunaStage), luna = r.v.places.find((q) => q.place === 'luna'), squashed = luna.outside > 0;
  // 1: Luna Loop's stage: calm and happy faces with room round them, or faces squashed together at the rope, with the steward's "Full" sign
  snap(roundC[0], () => { const p = P[ls], [fx, fz] = p.front, d = p.d, x = p.x; const out = [], gap = squashed ? 0.36 : 0.62, b = squashed ? 0.9 : 1.3;
    close.folk.slice(0, 3).forEach((f, i) => { const a = (i - 1) * gap; f.at(fx + d[0] * (b + (i === 1 ? 0.1 : 0)) + x[0] * a, 0, fz + d[1] * (b + (i === 1 ? 0.1 : 0)) + x[1] * a); f.face(Math.atan2(-d[0], -d[1]) + (i - 1) * (squashed ? 0.1 : 0.25));
      f.feel(squashed ? 'flat' : 'grin'); if (!squashed) f.cheer(2); out.push(f); });
    portrait(out.map(headOf), [-d[0], -d[1]], squashed ? 1.55 : 1.7); out.forEach((f) => f.look([c2.position.x, c2.position.y, c2.position.z])); return out; }, squashed);
  // 2: one fan with a silver armband: dancing inside the ropes, or outside the ropes with a flat mouth
  const fanIn = r.missed === 0 || (luna.inside >= 1 && r.missed < 60);
  snap(roundC[1], () => { const p = P[ls], [fx, fz] = p.front, d = p.d; const o = !fanIn && p.outside.length ? p.outside[Math.min(2, p.outside.length - 1)] : null, bx = o ? o[0] : fx + d[0] * 1.2, bz = o ? o[1] : fz + d[1] * 1.2;
    const f = close.fan; f.at(bx, 0, bz); f.face(Math.atan2(-d[0], -d[1]) + 0.35); f.feel(fanIn ? 'grin' : 'flat'); if (fanIn) f.cheer(2); else f.pose && f.pose('up');
    portrait([headOf(f)], [-d[0], -d[1]], 1.3); f.look([c2.position.x, c2.position.y, c2.position.z]); return [f]; });
  // 3: the Skipping Square: a small audience clapping, or the two skippers alone with nobody watching
  snap(roundC[2], () => { const a = ground.acts.skippingSquare, c = new THREE.Vector3(); a.hit.getWorldPosition(c); const ry = a.g.rotation.y, n = [Math.sin(ry), Math.cos(ry)], out = [];
    if (r.nobody === 0) { close.folk.slice(0, 3).forEach((f, i) => { const s2 = i - 1; f.at(c.x + n[0] * 2.2 + n[1] * s2 * 0.55, 0, c.z + n[1] * 2.2 - n[0] * s2 * 0.55); f.face(Math.atan2(-n[0], -n[1]) + s2 * 0.2); f.feel('smile'); f.clap(2); out.push(f); });
      portrait(out.map(headOf), [-n[0], -n[1]], 1.5); out.forEach((f) => f.look([c2.position.x, c2.position.y, c2.position.z])); }
    else { const who = (a.people || []).filter((q) => q && q.head); if (who.length) portrait(who.map(headOf), [n[0], n[1]], 2.0); else { c2.position.set(c.x + n[0] * 2.4, 1.6, c.z + n[1] * 2.4); c2.lookAt(c.x, 1.2, c.z); } }
    return out; }); }

// ---- step 9: the held plans, each shown again and set back on the desk ------------------------------------------------------------------------------
function drawHeld() { heldRow.replaceChildren(); heldEl.hidden = !REC.tries.length; const list = REC.tries.map((t, i) => [t, i]).slice(-3);   // the last three held plans (round 3: four do not fit above the band)
  for (const [t, i] of list) { const r = resultOf(t), b = still(el('button', `held${S.shown === i ? ' now' : ''}`, `${miniDesk(t)}<span class="info"><b>${W.lever[MEGA.indexOf(t.megaphone)]}</b><span class="n">${[r.outside, r.missed, r.nobody].map((n, k) => `<i class="${r.marks[k]}">${n}</i>`).join('')}</span></span>`, heldRow));
    b.type = 'button'; b.setAttribute('aria-label', `${W.held} ${i + 1}`); b.onclick = (e) => { e.stopPropagation(); showHeld(i); }; } layout(); }
function showHeld(i) { if (S.busy) return tooEarly(); pressed(); const t = REC.tries[i], moved = t.lunaStage !== D.lunaStage; D = copyDesk(t); S.lastHeld = copyDesk(t); drawSlats(); boardShow(); drawControls(); if (moved) actsCross();
  flock.setDesk(D); S.shown = i; setStep('again'); showResult(resultOf(t)); backBtn.hidden = true; markNext(); }

// ---- step 10: the end --------------------------------------------------------------------------------------------------------------------------
async function theEnd() { if (S.busy) return; closeWhy(); setStep('end'); S.mode = 'end'; setBusy(true); setTray([]);
  const kept = S.lastHeld ? copyDesk(S.lastHeld) : null, r = kept ? resultOf(kept) : null;
  if (kept) { Object.assign(REC, kept); REC.last = { outside: r.outside, missed: r.missed, nobody: r.nobody }; } save();
  // the counts at the end are the kept plan's, with their marks, so that they always agree with Florence's closing sentence
  // (round 4) the crowd of the last picture is the kept plan's, standing in its places, so that every place shows its count: a child who pressed
  // "Finish" while the figures were still walking used to see counts frozen part-way, some of them missing
  if (kept) { if (flock.paused) flock.pause(false); D = copyDesk(kept); drawSlats(); boardShow(); drawControls(); PL.placeActs(D.lunaStage); flock.setDesk(D, { instant: true }); live = flock.counted(D); }
  if (r) { live = { ...live, outside: r.outside, missed: r.missed, nobody: r.nobody }; drawCounts(r.marks); }
  for (const e of [desk, lever, switches, holdBtn, backBtn, heldEl, rounds]) e.style.visibility = 'hidden';
  marlo.pose('stand'); marlo.look([-6, 0, -6]);
  await tw(2.2, (u) => { ground.setHour(HOUR + (20.75 - HOUR) * u); }); HOUR = 20.75; ground.setHour(HOUR);
  sayNow(endWords(r)); jingle(); ground.buzz.glow(2.2); ground.buzz.poke(); setTimeout(() => { marlo.look([ground.buzz.g.position.x, 2, ground.buzz.g.position.z]); marlo.face(-2.4); }, 900);
  try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  S.busy = false; readyAgain(); const b = btn(NEXT || W.playAgain, 'sun', () => { pressed(); C.moveOn++; try { if (FRAMED && NEXT) window.parent.postMessage({ festivalFrenzy: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } });
  setTray([sp(), b]); setNext(b); }

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
let countT = 0;
s.tick = (t, dt) => { ground.tick(t, dt); tip.tick(t, dt); ringTick(t); alive.tick(t, dt); for (const p of [marlo, people.luna, ...people.badgers]) p.tick(t, dt); flock.step(t, dt);
  countT += dt; if (countT > 0.25 && !flock.paused && S.mode !== 'end') { countT = 0; if (!S.result) { live = flock.counted(D); drawCounts(null); } else { const n = flock.counted(D); live.at = n.at; } }
  layout(); };

// ---- the instruction page, the trend and the loop (steps 1 to 4) ------------------------------------------------------------------------------
const ringAt = (fn, r) => () => { const [x, y] = fn(); const v = view.getBoundingClientRect(); return { x: v.left + x, y: v.top + y, r }; };
const littleRing = ringAt(() => { const b = stagePx('littleStage'); return [b.cx, b.cy]; }, 70);
const boardRing = ringAt(() => { const b = boxPx(ground.board.g); return [b.cx, b.cy]; }, 60);
async function page1() { setStep('page-1'); S.mode = 'pages'; alive.pages(true); setNext(null);
  const r = await pages([{ say: [W.page1], show: () => point(() => (Math.floor(performance.now() / 2600) % 2 ? boardRing() : littleRing())), hide: () => point(null) }],
    { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), last: W.watchBtn, seen: 'festival.viral.told' });
  alive.pages(false); point(null); pagesLeftAt = performance.now(); return r; }
async function trend(o = {}) { S.mode = 'trend'; setBusy(true); stand(W.page1);
  // beat 1: Luna Loop climbs from 4 to 1, one place every 2 seconds, as more people reach her stage
  setStep('trend-1'); if (!o.from || o.from <= 1) { for (let k = 0; k < 3; k++) { const i = D.order.indexOf('luna'), o2 = D.order.slice(); o2.splice(i, 1); o2.splice(i - 1, 0, 'luna'); moveTo(o2, 'auto'); await wait(2); } }
  else { D = copyDesk({ ...START, order: SURGE.order }); drawSlats(); boardShow(); flock.setDesk(D, { instant: true }); }
  setBusy(false); setNext(null); await held(W.beat1); setBusy(true);
  // beat 2: Tip's megaphone swings up, the lever clicks to Loud by itself and Tip's three notes ring out
  setStep('trend-2'); if (!o.from || o.from <= 2) { setMega('loud', 'auto'); tip.spin(); await wait(3); } else { D.megaphone = 'loud'; drawControls(); flock.setDesk(D, { instant: true }); }
  setBusy(false); setNext(null); await held(W.beat2); setBusy(true);
  // beat 3: the streams turn to the Little Stage until 150 are there
  setStep('trend-3'); snd.whoosh(); ambience.set({ people: 300 }); await wait(4); setBusy(false); setNext(null); await held(W.beat3);
  setStep('surge'); }
async function loopStep() { S.mode = 'loop'; setStep('loop'); chalk.hidden = false; layout(); bub.textContent = W.marlo; bub.hidden = false; speakable(bub); marlo.talk && marlo.talk(1.6); snd.creak();
  stand(W.clickTop); drawSlats(); markNext(); }
async function loopWhy() { pressed(); firstActed(); S.chosen = 'luna'; drawSlats(); const words = whyWords('luna', 0, liveAt('luna')); whyEl = el('div', 'why', '<p></p>'); whyEl.querySelector('p').textContent = words; whyEl.dataset.for = 'luna'; placeWhy();
  found(DISCOVERIES, 'viral.why', { at: rectXY(slatEl.luna) }); setStep('why'); bub.hidden = true; S.mode = 'why'; setNext(null); await held(words); closeWhy(); S.chosen = null; drawSlats(); await deskPages(); }
// step 5: the two desk pages
const slatsRing = () => { const r = slatBox.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width + 26, h: r.height + 26 }; };
async function deskPages() { S.mode = 'pages'; setStep('desk-1'); alive.pages(true); setNext(null); S.tryMoved = false; pauseBtn.hidden = false; holdBtn.hidden = false; layout();
  const turn = () => { const k = Math.floor(performance.now() / 2200) % 3; return k === 0 ? slatsRing() : k === 1 ? lever : switches; };
  const r = await pages([{ say: [W.desk1], show: () => { setStep('desk-1'); point(() => { const t = turn(); return t.getBoundingClientRect ? (() => { const q = t.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, w: q.width + 24, h: q.height + 24 }; })() : t; }); }, hide: () => point(null) },
    { say: [W.deskTry], show: () => { setStep('desk-try'); point(slatsRing); }, hide: () => point(null),
      tryIt: { ready: () => S.tryMoved, showMe: async () => { C.pages++; const a = D.order.slice(), b2 = a.slice(); [b2[1], b2[2]] = [b2[2], b2[1]];
        const at = (i) => () => { const q = slatBox.getBoundingClientRect(); return { x: q.left + 160, y: q.top + yOf(i) + SLAT_H / 2 }; };
        await ghost([{ at: at(1), ms: 600, press: true, hold: 300 }, { at: at(2), ms: 700, then: () => drawSlats(b2) }, { at: at(1), ms: 700, press: true, then: () => drawSlats(a) }]); drawSlats(); } } }],
    { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.viral.desk' });
  alive.pages(false); point(null); S.mode = 'desk'; setStep('desk'); flock.setDesk(D); stand(W.desk1); deskTray(); backBtn.hidden = sameDesk(D, SURGE); void r; }

// ---- what a play script reads (window.fest) ----------------------------------------------------------------------------------------------------
const rectOf = (e) => { if (!e || e.hidden || e.closest('[hidden]') || getComputedStyle(e).visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };
const trayBtn = (words) => [...document.querySelectorAll('#tray button')].find((b) => b.textContent === words) || null;
window.fest = { counts: C, get step() { return S.step; }, get phase() { return S.mode; }, get busy() { return S.busy; }, record: () => readField(PART, null), desk: () => copyDesk(D), live: () => ({ ...live, at: { ...live.at } }),
  words: () => $('say').textContent, result: () => (S.result ? { outside: S.result.outside, missed: S.result.missed, nobody: S.result.nobody, say: S.result.say } : null), lines: () => countLn.map((d) => d.textContent), tries: () => REC.tries.slice(),
  moving: () => flock.counted(D).moving, paused: () => flock.paused, bubble: () => (bub.hidden ? '' : bub.textContent),
  counters: () => Object.fromEntries(Object.entries(ropeCount).map(([k, e]) => [k, e.hidden ? '' : e.textContent])),
  figures: () => { const at = {}; for (const f of flock.F) if (f.stood && f.real) { const id = f.real.split('.')[0]; at[id] = (at[id] || 0) + 1; } return at; },
  targets: () => ({ slats: Object.fromEntries(Object.entries(slatEl).map(([p, e]) => [p, rectOf(e)])), slotY: [0, 1, 2, 3, 4].map((i) => { const q = slatBox.getBoundingClientRect(); return { x: q.left + 160, y: q.top + yOf(i) + SLAT_H / 2 }; }),
    plates: Object.fromEntries(MEGA.map((m, k) => [m, rectOf(plates[k])])), moveLuna: rectOf(swLuna), second: rectOf(swTwo), hold: rectOf(holdBtn), putBack: rectOf(backBtn), pause: rectOf(pauseBtn),
    ask: rectOf(trayBtn(W.ask)), share: rectOf(trayBtn(W.tryShare)), room: rectOf(trayBtn(W.tryRoom)), finish: rectOf(trayBtn(W.finish)), held: [...heldRow.children].map(rectOf),
    next: rectOf(document.querySelector('#tray [data-instruct="next"], #tray [data-instruct="last"], #tray [data-instruct="hold"]')), showMe: rectOf(document.querySelector('#tray [data-instruct="showme"]')),
    skip: rectOf(document.querySelector('#tray [data-instruct="skip"]')), last: rectOf(trayBtn(NEXT || W.playAgain)), pick: rectOf(document.querySelector('[data-press-pick]')),
    littleStage: (() => { const [x, y] = placeMid('littleStage'); const [a, b] = pageXY([x, y]); return { x: a, y: b }; })() }),
  scr, cam: () => ({ p: cam.position.toArray(), fov: cam.fov, aspect: cam.aspect }), marloAt: () => marlo.root.position.toArray(), tipAt: () => tip.root.position.toArray(),
  measure: () => { const ptsBox = (pts) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, z] of pts) for (const y of [0, 1.6]) { const [a, b] = scr(x, y, z); x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); } return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
    const out = {}; for (const id of ['littleStage', 'mainStage', 'pixelTent', 'pizzaWheel', 'climbingWall']) { const p = P[id]; const pts = [...p.inside, ...p.outside.slice(0, 40)].map((q) => [q[0], q[1]]); out[id] = { ropes: p.rope ? ptsBox(p.rope.corners) : null, all: ptsBox(pts), act: stagePx(id) };
      const q = p.inside[0]; if (q) { const [, ya] = scr(q[0], 0, q[1]), [, yb] = scr(q[0], 1.5 * 0.9, q[1]); out[id].figure = Math.abs(ya - yb); } }
    for (const id of OTHERS) out[id] = { act: stagePx(id) }; { const dx = s.at[0] - s.eye[0], dz = s.at[2] - s.eye[2], d = Math.hypot(dx, dz); out.horizon = scr(cam.position.x + dx / d * 3000, 0, cam.position.z + dz / d * 3000)[1]; } return out; },
  protect: () => ({ marlo: marloFace(), marloAll: boxPx(marlo.root), tipAll: boxPx(tip.root), desk: rectIn(desk), little: stagePx('littleStage'), main: stagePx('mainStage'), rounds: rectIn(rounds), counts: rectIn(countsEl), held: rectIn(heldEl), why: rectIn(whyEl), lever: rectIn(lever), switches: rectIn(switches), hold: rectIn(holdBtn), back: rectIn(backBtn), scale: rectIn(scaleEl) }) };

// ---- starting the level, or one step of it (?at=) ---------------------------------------------------------------------------------------------
setScene(s); start(); glass(DISCOVERIES, { slip: 'left' }); showTitle();
drawSlats(); boardShow(); drawControls(); flock.setDesk(D, { instant: true }); flock.bandFans(true); live = flock.counted(D); drawCounts(null); drawHeld();
ambience.set({ people: 200, evening: 0.7, stage: 'loop' });
function skipToDesk(d = SURGE) { D = copyDesk(d); drawSlats(); boardShow(); drawControls(); PL.placeActs(D.lunaStage); flock.setDesk(D, { instant: true }); chalk.hidden = false; pauseBtn.hidden = false; holdBtn.hidden = false; S.mode = 'desk'; pagesLeftAt = performance.now(); stand(W.desk1); deskTray(); setStep('desk'); backBtn.hidden = sameDesk(D, SURGE); layout(); }
async function fastHold(d) { D = copyDesk(d); drawSlats(); boardShow(); drawControls(); PL.placeActs(D.lunaStage); flock.setDesk(D, { instant: true }); const r = resultOf(d); S.lastHeld = copyDesk(d); S.held++;
  REC.tries.push({ ...copyDesk(d), outside: r.outside, missed: r.missed, nobody: r.nobody }); if (!REC.first) REC.first = { outside: r.outside, missed: r.missed, nobody: r.nobody }; live = flock.counted(D); return r; }
async function begin() { await wait(0.1);
  switch (AT_) {
    case 'calm': S.mode = 'calm'; setStep('calm'); stand(W.page1); return;
    case 'trend-1': trend(); return;
    case 'trend-2': trend({ from: 2 }); return;
    case 'trend-3': trend({ from: 3 }); return;
    case 'surge': D = copyDesk(SURGE); drawSlats(); boardShow(); drawControls(); flock.setDesk(D, { instant: true }); stand(W.beat3); setStep('surge'); return;
    case 'loop': D = copyDesk(SURGE); drawSlats(); boardShow(); drawControls(); flock.setDesk(D, { instant: true }); loopStep(); return;
    case 'why': D = copyDesk(SURGE); drawSlats(); boardShow(); drawControls(); flock.setDesk(D, { instant: true }); loopStep(); await wait(0.3); loopWhy(); return;
    case 'desk-1': case 'desk-try': { D = copyDesk(SURGE); drawSlats(); boardShow(); drawControls(); flock.setDesk(D, { instant: true }); chalk.hidden = false; const p = deskPages(); if (AT_ === 'desk-try') { await wait(0.3); document.querySelector('#tray [data-instruct="next"]')?.click(); } await p; return; }
    case 'desk': skipToDesk(); return;
    case 'paused': skipToDesk(); await wait(0.3); togglePause(); return;
    case 'plans': skipToDesk(); askFlorence(); return;
    case 'hold': skipToDesk({ ...SURGE, megaphone: 'normal' }); holdPlan(); return;
    case 'result': { skipToDesk(); await fastHold(SURGE); skipToDesk({ ...SURGE, megaphone: 'normal' }); S.lastHeld = copyDesk(SURGE); await holdPlan(); return; }
    case 'again': { skipToDesk(); await fastHold(SURGE); await fastHold({ ...SURGE, megaphone: 'normal' }); skipToDesk(PLANS.room); S.lastHeld = copyDesk({ ...SURGE, megaphone: 'normal' }); S.plansAsked = true; deskTray(); drawHeld(); showHeld(1); return; }
    case 'again3': { skipToDesk(); await fastHold(SURGE); await fastHold({ ...SURGE, megaphone: 'normal' }); await fastHold({ ...PLANS.room, secondShow: true }); skipToDesk({ ...PLANS.room, secondShow: true }); S.lastHeld = copyDesk({ ...PLANS.room, secondShow: true }); S.plansAsked = true; deskTray(); drawHeld(); showHeld(2); return; }   // (round 3, for pictures only) three held plans, the last with Luna Loop on the Main Stage
    case 'end': { skipToDesk(); await fastHold(SURGE); await fastHold({ ...PLANS.room, secondShow: true }); drawHeld(); save(); await theEnd(); return; }
    case 'page-1': default: {
      if (REC.order && false) return;
      const r = await page1(); if (r === 'cancelled') return; await trend(); await loopStep(); }
  } }
begin();
