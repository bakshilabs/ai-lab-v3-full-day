// For You Festival, level 2 of Festival Frenzy (levels/2-for-you-festival/BRIEF.md), built on the shared festival ground (../../ground/) and the level kit.
// Inside the crew tent at 16:30, Ines, Tariq and Wren stand at the far side of Marlo's table with the model of the ground on it. The child sends them round
// Marlo's Top Four, asks Tip for a route for each, walks each route with its visitor on the real ground, changes stops by dragging places from the model
// onto the route cards, and lets Tip learn from a walk. Every word comes from the brief or WORDS-WRITTEN.md; sentences the brief gives only as examples
// are made in words.js in the same pattern and listed in ../../game/NEW-WORDS.md.
// ?at=<name> opens one step (page-1, meet, topfour, topfour-walk, topfour-result, tip, why, jars, walk, result, drag-try, change, learn, newroute, end);
// ?speed=N plays faster; ?next=<words> names the last button inside the joined game.
import { $, says, setTray, btn, setPlace, MARK } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, hitBox, QS, cam, view, canvas, tw, wait, SPEED } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { speakable } from '../../../explorer/speak.js';   // the speaker buttons on the sheets that hold a whole sentence (../../game/PART-2-PLAN.md section 6)
import { DISCOVERIES } from '../../ground/discoveries.js';
import { named } from '../../ground/folk.js';
import { KINDS, KIND, A, EMBLEM_COLOUR, TEAL, PATH_CELLS, LANDMARKS, toCell, dist } from '../../ground/layout.js';
import { VISITORS, TOP_FOUR, walk, learn, tipRoute, why as whyOf, isEmpty } from '../../ground/tip.js';
import { readField, writeField } from '../../ground/record.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { heldBreath, bright } from '../../ground/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { carryDom } from '../../../engage/carry.js';
import { pulse } from '../../../engage/wave.js';
import { sfx } from '../../../engage/sound.js';
import { reduced, unitFor } from '../../../engage/base.js';
import { whyCard } from '../../ground/why.js';
import { kindSvg } from '../../ground/signs.js';
import { buildPlace, VIS, RIBBON, TABLE, TABLE_CAM, STEP_H, PEOPLE_AT, routeCells, ribbon, standAt, benchNear, pathCells, corners, cellX, cellZ } from './scene.js';
import { W, NAME, topFourWords, whyWords, walkWords, sayAfter, resultLines, learnWords, endWords } from './words.js';

const PART = 'routes', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 7, town: 'Festival Frenzy', level: 'For You Festival', label: '' });
$('label').hidden = true;

// ---- the routes that the brief names ---------------------------------------------------------------------------------------------------------
const TIP0 = Object.fromEntries(VIS.map((v) => [v, tipRoute(VISITORS[v].jars)]));
const R19 = ['pizzaWheel', 'noodleCart', 'ukuleleTree', 'iceLollyLab'], R21 = ['potteryWheel', 'badgeBench', 'ukuleleTree', 'noodleCart'];
const LANE = { ines: -1, tariq: 0, wren: 1 };
const FEEL = ['yawn', 'flat', 'smile', 'grin'];
const resOf = (r) => ({ smiles: r.smiles, walked: r.walked, sat: r.sat, kinds: r.kinds });
const READY = { ines: { route: R19, jars: { ...VISITORS.ines.jars }, first: resOf(walk(TIP0.ines, 'ines')), last: resOf(walk(R19, 'ines')), tries: [] },
  tariq: { route: TIP0.tariq, jars: { ...VISITORS.tariq.jars }, first: resOf(walk(TIP0.tariq, 'tariq')), last: resOf(walk(TIP0.tariq, 'tariq')), tries: [] },
  wren: { route: R21, jars: { ...VISITORS.wren.jars }, first: resOf(walk(TIP0.wren, 'wren')), last: resOf(walk(R21, 'wren')), tries: [] }, topFour: true };

// ---- the place --------------------------------------------------------------------------------------------------------------------------------
const emblemOf = () => { const e = readField('emblem', null); return typeof e === 'string' ? e : e && typeof e === 'object' && typeof e.name === 'string' ? e.name : 'kite'; };
const EMB = emblemOf();
const s = newScene(40, { haze: 0 });
const P = buildPlace(s, { emblem: EMB }), { ground, R, model, people, tip } = P;
const num3 = (q) => { const a = (QS.get(q) || '').split(',').map(Number); return a.length === 3 && a.every(Number.isFinite) ? a : null; };
const TABLE_VIEW = { eye: num3('eye') || TABLE_CAM.eye, at: num3('look') || TABLE_CAM.at, fov: +QS.get('fov') || TABLE_CAM.fov };
Object.assign(s, { eye: [...TABLE_VIEW.eye], at: [...TABLE_VIEW.at], fov: TABLE_VIEW.fov, still: true });
const EYE = new THREE.Vector3(...TABLE_VIEW.eye);
for (const v of VIS) people[v].look([EYE.x, EYE.y, EYE.z]);
people.bo.look([cellX(15), 1.2, cellZ(11)]);   // Bo looks out at the game tents
people.marlo.look([TABLE.x, TABLE.y, 19.4]);
// the walkers: a second Ines, Tariq, Wren and Bo out on the real ground, seen only in the walk view
const walkers = Object.fromEntries([...VIS, 'bo'].map((v) => { const p = named(R, v); p.root.visible = false; return [v, p]; }));
const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip'); alive.add(people.marlo, 'person'); alive.add(people.bo, 'person');
for (const v of VIS) { alive.add(people[v], 'visitor', { evidence: true }); alive.add(walkers[v], 'visitor', { evidence: true }); }
for (const k of KINDS) alive.add({ hit: tip.jarHit(k) }, 'jar', { evidence: true });
ambience.set({ people: 40, evening: 0, stage: 'brass' });

// ---- the overlay over the picture ----------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const told = (text, cls = '', parent = ov) => { const e = el('div', `told ${cls}`, '', parent); e.textContent = text; e.dataset.told = 'picture'; aliveLabel(e); return e; };
// a yellow thing that is pressable but still: no turning outline and no shine. Only the most likely next press has the outline (setNext)
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const ribCss = (v) => { const c = RIBBON[v].colour, p = RIBBON[v].pattern;
  return p === 'dots' ? `radial-gradient(circle, #fff 1.6px, transparent 2px) 0 0/8px 8px, ${c}` : p === 'stripes' ? `repeating-linear-gradient(90deg, ${c} 0 6px, #fff 6px 9px)` : `linear-gradient(135deg, ${c} 35%, #fff 35% 50%, ${c} 50% 85%, #fff 85%) 0 0/8px 8px`; };
const SHOE = '<svg class="shoe" viewBox="0 0 36 22" aria-hidden="true"><path d="M3 4 C3 2 5 1 7 2 L12 5 C15 7 22 9 30 11 C34 12 35 15 34 18 L33 20 L4 20 C2 20 2 18 2 16 Z" fill="#8a5a32"/><path d="M2 17 L34 17" stroke="#fbf6ec" stroke-width="2"/></svg>';
const BAND = (v) => `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="11" width="26" height="10" rx="5" fill="${RIBBON[v].colour}"/><rect x="11" y="9" width="10" height="14" rx="3" fill="#1d2433"/><rect x="13" y="11" width="6" height="10" rx="2" fill="#9fe8e0"/></svg>`;
const TALK = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 7 C5 5 6 4 8 4 L24 4 C26 4 27 5 27 7 L27 18 C27 20 26 21 24 21 L14 21 L8 27 L9 21 L8 21 C6 21 5 20 5 18 Z" fill="#fbf6ec" stroke="#1d2433" stroke-width="2.4" stroke-linejoin="round"/><circle cx="11" cy="12.5" r="1.8" fill="#1d2433"/><circle cx="16" cy="12.5" r="1.8" fill="#1d2433"/><circle cx="21" cy="12.5" r="1.8" fill="#1d2433"/></svg>';
// the four feelings, told apart by eyes and mouth at 44 pixels, and a bench for a stop that was missed
function faceSvg(n, size = 44) { const eyes = n === 3 ? '<path d="M12 17 Q15 13 18 17 M26 17 Q29 13 32 17" stroke="#3a2a22" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    : n === 0 ? '<path d="M11 18 L18 18 M26 18 L33 18" stroke="#3a2a22" stroke-width="2.6" stroke-linecap="round"/>' : '<circle cx="15" cy="17" r="2.4" fill="#3a2a22"/><circle cx="29" cy="17" r="2.4" fill="#3a2a22"/>';
  const mouth = n === 3 ? '<path d="M11 26 Q22 40 33 26 Z" fill="#7a2a2a"/>' : n === 2 ? '<path d="M13 27 Q22 34 31 27" stroke="#3a2a22" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
    : n === 1 ? '<path d="M14 30 L30 30" stroke="#3a2a22" stroke-width="2.8" stroke-linecap="round"/>' : '<ellipse cx="22" cy="31" rx="4.5" ry="5.5" fill="#7a2a2a"/>';
  return `<svg viewBox="0 0 44 44" width="${size}" height="${size}" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#f6c99a" stroke="#6b4a2a" stroke-width="2"/>${eyes}${mouth}</svg>`; }
const BENCH = (size = 44) => `<svg viewBox="0 0 44 44" width="${size}" height="${size}" aria-hidden="true"><rect x="5" y="17" width="34" height="6" rx="2" fill="#a07a4a"/><rect x="5" y="9" width="34" height="5" rx="2" fill="#a07a4a"/><rect x="8" y="23" width="4" height="13" fill="#6b4a2a"/><rect x="32" y="23" width="4" height="13" fill="#6b4a2a"/></svg>`;
const blockSvg = (id) => `<svg class="blk" viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="3" width="34" height="34" rx="8" fill="${KIND[A[id].kind].colour}"/><rect x="7" y="7" width="26" height="26" rx="5" fill="#fbf6ec" opacity=".25"/></svg>`;
const slotPic = (id) => `${blockSvg(id).replace('</svg>', '')}<g transform="translate(9 9) scale(0.22)">${kindSvg(A[id].kind, 22, '#fff').replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g></svg>`;
const FEET_N = Object.fromEntries(VIS.map((v) => [v, Math.floor(VISITORS[v].limit / 4)]));

// the route cards, the rows under them, the meeting plates
const UI = {};
for (const v of VIS) { const u = UI[v] = {};
  u.card = el('div', 'rc'); u.card.dataset.v = v; u.front = el('div', 'face front', '', u.card); u.back = el('div', 'face back', '', u.card);
  u.who = el('div', 'who', `<b>${NAME[v]}</b><i class="rib" style="background:${ribCss(v)}"></i>`, u.front); u.feet = el('div', 'feet', SHOE + '<i></i>'.repeat(FEET_N[v]), u.who);
  const sl = el('div', 'slots', '', u.front); u.slots = [0, 1, 2, 3].map((i) => { const b = el('button', 'slot', `<span class="n">${i + 1}</span>`, sl); b.type = 'button'; b.dataset.v = v; b.dataset.i = i; b.onclick = (e) => { e.stopPropagation(); slotClick(v, i); }; return b; });
  u.back.addEventListener('click', () => { if (!S.busy && S.mode === 'free') flip(v, false); });
  u.row = el('div', 'rr'); u.walk = still(btn(W.walkWith(v), 'sun', () => walkWith(v))); u.plate = still(el('button', 'band-plate', BAND(v), null)); u.plate.type = 'button';
  u.plate.setAttribute('aria-label', NAME[v]); u.plate.onclick = (e) => { e.stopPropagation(); wristband(v); }; u.row.append(u.walk, u.plate);
  u.mp = still(el('button', 'mp', TALK)); u.mp.type = 'button'; u.mp.setAttribute('aria-label', NAME[v]); u.mp.onclick = (e) => { e.stopPropagation(); speak(v); };
  u.card.hidden = true; u.row.hidden = true; u.mp.hidden = true; }
const bub = el('div', 'bub'); bub.hidden = true;
// the lines under the focused card, "Walks so far" and "Back to Tip's route", in one block at the right of the table (QUESTIONS.md)
const fb = el('div', 'fb'); fb.hidden = true;
const fbHead = told('', 'head', fb), fbLines = el('div', 'lines', '', fb), fbWalks = told(W.walks, '', fb), fbTries = el('div', 'tries', '', fb);
const bBack = still(btn(W.back, 'sun small', () => backToTip(S.focus))); fb.append(bBack);
const walkFeet = el('div', 'walkfeet'); walkFeet.hidden = true;
const chip = el('div', 'chip'); chip.hidden = true; const selRing = el('div', 'selring'); selRing.hidden = true;
const fd = el('div', 'fade');

// ---- screen helpers ------------------------------------------------------------------------------------------------------------------------
const V = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (p) => { V.copy(p).project(cam); return [(V.x + 1) / 2 * view.clientWidth, (1 - V.y) / 2 * view.clientHeight]; };
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x, r.top + y]; };
const rectXY = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const boxPx = (obj) => { BX.setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
// where a person's head is on the screen: its middle, its top and its chin
const headPx = (p) => { const b = boxPx(p.head); return { x: b.cx, top: b.y, chin: b.y + b.h, w: b.w }; };
// the middle of each block's top, on the screen: a click there chooses that block (the nearest middle wins)
let BLOCK = {};
const blockPx = (id) => { const b = model.block(id); BX.setFromObject(b); const c = BX.getCenter(new THREE.Vector3()); c.y = BX.max.y; return scr(c); };
const pickBlock = (x, y) => { let best = null, bd = 34; for (const id of Object.keys(A)) { const [bx, by] = BLOCK[id] || blockPx(id), d = Math.hypot(bx - x, by - y); if (d < bd) { bd = d; best = id; } } return best; };
const jarPx = (k) => scr(tip.jarTop(k));
function layout() { if (S.view !== 'table') return; const w = view.clientWidth; for (const id of Object.keys(A)) BLOCK[id] = blockPx(id);
  const stageTop = Math.min(...['mainStage', 'drumCircle', 'goalWall'].map((id) => boxPx(model.block(id)).y));
  for (const v of VIS) { const u = UI[v], h = headPx(people[v]), cw = 339, ch = 76;
    let top = h.chin + 6; const rowH = 46; if (top + ch + 6 + rowH > stageTop - 6) top = Math.max(h.chin - 20, stageTop - 6 - rowH - 6 - ch);
    const left = Math.max(16, Math.min(w - 16 - cw, h.x - cw / 2));
    Object.assign(u.card.style, { left: `${left}px`, top: `${top}px` }); Object.assign(u.row.style, { left: `${left}px`, top: `${top + ch + 6}px` });
    u.box = { left, top, bottom: top + ch + 6 + rowH, x: h.x };
    const [mx, my] = scr(new THREE.Vector3(PEOPLE_AT[v][0], TABLE.y + 0.02, TABLE.z0 + 0.12)); Object.assign(u.mp.style, { left: `${mx}px`, top: `${Math.min(my, stageTop - 36)}px` }); }
  // (round 4) the block stands at least 12 pixels to the right of Wren's round wristband button, and is made narrower to fit (never under 200 pixels)
  const plateR = UI.wren.plate.offsetWidth ? UI.wren.plate.getBoundingClientRect().right - view.getBoundingClientRect().left : 0;
  const fl = Math.min(w - 16 - 200, Math.max(w - 236 - 16, plateR + 12)), fw = w - 16 - fl; Object.assign(fb.style, { left: `${fl}px`, top: `${Math.min(view.clientHeight - fb.offsetHeight - 8, UI.wren.box.top + 76 + 8)}px`, width: `${fw}px` });
  if (!bub.hidden && bub.dataset.who) placeBubble(bub.dataset.who);
  if (S.sel && !selRing.hidden) { const [x, y] = BLOCK[S.sel]; Object.assign(selRing.style, { left: `${x}px`, top: `${y}px` }); } }

// ---- the state of the level ------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null };
const S = { view: 'table', mode: 'start', step: 'start', busy: false, spoken: new Set(), talk: false, route: {}, tip: {}, jars: {}, walked: { ines: 0, tariq: 0, wren: 0 }, last: {},
  focus: null, jarsShown: null, modal: null, sel: null, press: null, placed: 0, practice: null, dragDone: false, learnFor: null, newFor: null, choosing: null, newRoute: null,
  rib: {}, pale: null, own: null, showing: {}, firstWalk: false };
for (const v of VIS) { S.jars[v] = { ...VISITORS[v].jars }; S.route[v] = []; S.tip[v] = []; }
let lastPress = performance.now(), waitFrom = null, pagesLeftAt = null;
const pressed = () => { lastPress = performance.now(); };
const readyAgain = () => { if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); };
const firstActed = () => { if (C.firstAction === null) C.firstAction = pagesLeftAt === null ? 0 : Math.round((performance.now() - pagesLeftAt) / 100) / 10; };
const setStep = (name) => { S.step = name; document.body.dataset.step = name; };
const sameRoute = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
// the record: routes { ines: { route, jars, first, last, tries }, tariq, wren, topFour }
let REC = (() => { const f = readField(PART, null); const out = { topFour: false }; for (const v of VIS) { const g = f && typeof f === 'object' && f[v] && typeof f[v] === 'object' ? f[v] : {};
  out[v] = { route: Array.isArray(g.route) ? g.route : [], jars: g.jars || { ...VISITORS[v].jars }, first: g.first || null, last: g.last || null, tries: [] }; } return out; })();
function save() { for (const v of VIS) Object.assign(REC[v], { route: S.route[v].slice(), jars: { ...S.jars[v] } }); writeField(PART, REC); }

// ---- the band ------------------------------------------------------------------------------------------------------------------------------
const sayNow = (p) => says([].concat(p).filter(Boolean));
async function held(words) { busyFrom(); readyAgain(); setNext(null); await hold([].concat(words), { say: sayNow, tray: setTray, button: btn }); C.pages++; pressed(); }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
// the band's buttons while the child plans: "Let Tip learn from this walk", "Show Tip's new route", "Use Tip's new route" and "Keep my route" at the
// left, still; "Finish" at the right end from the moment all three have walked once
let bFinish = null;
function freeTray() { if (S.mode !== 'free') return; const left = [];
  if (S.choosing) { left.push(still(btn(W.useNew, 'sun', () => useNew(S.choosing))), still(btn(W.keep, 'sun', () => keepMine(S.choosing)))); }
  else if (S.newFor) left.push(still(btn(W.showNew, 'sun', () => showNew(S.newFor))));
  else if (S.learnFor) left.push(still(btn(W.learn, 'sun', () => letLearn(S.learnFor))));
  const all = VIS.every((v) => S.walked[v] > 0); bFinish = all ? still(btn(W.finish, 'sun', () => { pressed(); C.moveOn++; theEnd(); })) : null;
  setTray([...left, sp(), ...(bFinish ? [bFinish] : [])]); markNext(); }
function markNext() { if (S.mode !== 'free' || S.busy) return; const v = VIS.find((x) => S.walked[x] === 0); setNext(v ? UI[v].walk : bFinish); }
function setBusy(on) { S.busy = on; for (const v of VIS) UI[v].walk.disabled = on; if (on) { setNext(null); busyFrom(); } else { readyAgain(); markNext(); } }

// ---- speech bubbles: one open at a time, beside the speaker's head; none opens or closes on a timer --------------------------------------------
function placeBubble(who) { const p = who === 'marlo' ? people.marlo : S.mode === 'end' && walkers[who] ? walkers[who] : people[who], h = headPx(p), bw = bub.offsetWidth, bh = bub.offsetHeight, w = view.clientWidth;
  if (who === 'marlo') { bub.className = 'bub d'; Object.assign(bub.style, { left: `${Math.max(540, w - 16 - bw)}px`, top: `${Math.max(8, h.top - 12 - bh)}px` }); return; }
  const right = who !== 'wren'; bub.className = `bub ${right ? 'l' : 'r'}`;
  const x = right ? h.x + h.w / 2 + 16 : h.x - h.w / 2 - 16 - bw; Object.assign(bub.style, { left: `${Math.max(16, Math.min(w - 16 - bw, x))}px`, top: `${Math.max(84, h.top - 6)}px` }); }
function bubble(who, text) { if (!who) { bub.hidden = true; delete bub.dataset.who; return; } bub.textContent = text; speakable(bub); bub.dataset.who = who; bub.style.maxWidth = who === 'marlo' ? '380px' : '250px'; bub.hidden = false; placeBubble(who);
  const p = who === 'marlo' ? people.marlo : people[who]; p.talk(Math.min(3, text.length / 28)); }

// ---- the ribbons on the model -----------------------------------------------------------------------------------------------------------------
const fadeMesh = (m, from, to, sec) => { m.material.transparent = true; m.material.opacity = from; return tw(sec, (k) => { m.material.opacity = from + (to - from) * k; }); };
async function drawRibbon(v, sec = 0.5) { const old = S.rib[v]; const m = ribbon(model, routeCells(S.route[v]), { colour: RIBBON[v].colour, pattern: RIBBON[v].pattern, lane: LANE[v] }); S.rib[v] = m;
  if (sec > 0) { if (old) fadeMesh(old, 1, 0, sec); await fadeMesh(m, 0, 1, sec); } if (old) model.g.remove(old); m.material.opacity = 1; }
// (engagement round, FF-5) after the child changes a stop, the ribbon is drawn from the gate to each stop in turn behind one bead of light, in 0.8 seconds, with a clack at each stop
async function runRibbon(v, sec = 0.8) { const old = S.rib[v], route = S.route[v].slice(), cells = routeCells(route), m = ribbon(model, cells, { colour: RIBBON[v].colour, pattern: RIBBON[v].pattern, lane: LANE[v] }), me = (S.ribTurn = (S.ribTurn || 0) + 1); S.rib[v] = m;
  const calm = reduced(); m.userData.grow(calm ? 1 : 0); if (old) fadeMesh(old, 1, 0, 0.2).then(() => model.g.remove(old)); if (calm) fadeMesh(m, 0, 1, 0.3);
  const line = m.userData.line, mid = new THREE.Vector3(...line[Math.floor(line.length / 2)]); model.g.localToWorld(mid); let from = 0; const stops = route.map((id) => { const f = A[id].front; let n = cells.findIndex((c, q) => q >= from && c[0] === f[0] && c[1] === f[1]); if (n < 0) n = from; from = n; return n / (cells.length - 1 || 1); });
  if (!calm) tw(sec, (k) => m.userData.grow(k)); await pulse({ THREE, scene: model.g, path: line, sec, unit: unitFor(cam, mid, view, { pulse: true }) / model.g.getWorldScale(V3).x, colour: RIBBON[v].colour, onPass: stops.map((at, i) => ({ at, fn: () => { if (me === S.ribTurn && (!calm || i === 0)) { sfx('clack', { gain: 0.8, pitch: 1 + i * 0.06 }); S.clacks = (S.clacks || 0) + 1; } } })) }); m.userData.grow(1); m.material.opacity = 1; }
const V3 = new THREE.Vector3();
// the child's own ribbon from Pick the Line-up, in the emblem's colour with a teal ring round it (step 1)
function ownRibbon(on) { if (on) { if (S.own) return; const f = readField('lineup', null), jars = f && f.jars && !isEmpty(f.jars) ? f.jars : { music: 4 }, cells = routeCells(tipRoute(jars));
    const ring = ribbon(model, cells, { colour: TEAL, pattern: 'plain', lane: 0, width: 0.085 }), mine = ribbon(model, cells, { colour: EMBLEM_COLOUR[EMB] || EMBLEM_COLOUR.kite, pattern: 'plain', lane: 0, width: 0.05, lift: 0.002 }); S.own = [ring, mine]; return; }
  if (!S.own) return; const [ring, mine] = S.own; S.own = null; const y0 = ring.position.y;
  tw(0.6, (k) => { for (const m of [ring, mine]) { m.position.y = y0 + k * 0.25; m.material.transparent = true; m.material.opacity = 1 - k; } }).then(() => { model.g.remove(ring); model.g.remove(mine); }); snd.whoosh(); }

// ---- the route cards ----------------------------------------------------------------------------------------------------------------------------
function fillSlots(v, route = S.route[v]) { UI[v].slots.forEach((b, i) => { const id = route[i]; b.innerHTML = `<span class="n">${i + 1}</span>${id ? slotPic(id) : ''}`; b.classList.toggle('full', !!id); b.title = id ? A[id].name : ''; b.setAttribute('aria-label', `${i + 1} ${id ? A[id].name : ''}`); }); }
function cardBack(v, faces) { UI[v].back.innerHTML = faces.map((f) => `<div class="fc">${f ? faceSvg(f.smiles) : BENCH()}<span class="sm">${f ? [0, 1, 2].map((i) => `<i${i < f.smiles ? '' : ' class="no"'}></i>`).join('') : ''}</span></div>`).join(''); }
function flip(v, on) { UI[v].card.classList.toggle('flip', on); }
const setFeet = (v, gone) => { const n = Math.min(FEET_N[v], Math.floor(gone / 4 + 1e-6)); [...UI[v].feet.querySelectorAll('i')].forEach((e, i) => e.classList.toggle('gone', i < n)); [...walkFeet.querySelectorAll('i')].forEach((e, i) => e.classList.toggle('gone', i < n)); };
function showCards(on) { for (const v of VIS) { UI[v].card.hidden = !on; } }
function showRows(on) { for (const v of VIS) UI[v].row.hidden = !on; }

// ---- the focus block: the lines of the newest walk (or of an earlier one), "Walks so far" and "Back to Tip's route" ---------------------------------
function focus(v, o = {}) { S.focus = v; const tries = REC[v].tries; fb.hidden = !v || (!tries.length && !differs(v)); if (fb.hidden) return;
  fbHead.innerHTML = `<i class="rib" style="background:${ribCss(v)}"></i><span>${NAME[v]}</span>`;
  const t = o.try ?? (S.showing[v] ?? tries.length - 1), shown = tries[t];
  fbLines.replaceChildren(); if (shown) for (const l of shown.lines) { const ln = told('', 'ln', fbLines); ln.innerHTML = `<span>${l.text}</span>${l.mark && !o.noMarks ? `<span class="mark ${l.mark}">${MARK[l.mark]}</span>` : ''}`; }
  fbWalks.hidden = !tries.length; fbTries.replaceChildren();
  tries.forEach((tr, i) => { const b = el('button', `try${i === t ? ' now' : ''}`, tr.faces.map((f) => (f === null ? BENCH(16) : faceSvg(f, 16))).join(''), fbTries); b.type = 'button'; b.setAttribute('aria-label', `${W.walks} ${i + 1}`);
    b.onclick = (e) => { e.stopPropagation(); if (S.busy) return; pressed(); S.showing[v] = i; cardBack(v, tr.faces.map((n, k) => (n === null ? null : { smiles: n, id: tr.route[k] }))); flip(v, true); focus(v); }; });
  bBack.hidden = !differs(v); layout(); }
const differs = (v) => S.tip[v].length === 4 && S.route[v].length === 4 && !sameRoute(S.route[v], S.tip[v]);

// ---- step 1: the instruction page ---------------------------------------------------------------------------------------------------------------
async function page1() { setStep('page-1'); S.mode = 'pages'; alive.pages(true); setNext(null);
  const r = await pages([{ say: [W.page1], show: () => ownRibbon(true), hide: () => ownRibbon(false) }],
    { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.routes.told' });
  alive.pages(false); pagesLeftAt = performance.now(); ownRibbon(false); return r; }

// ---- meeting the visitors ------------------------------------------------------------------------------------------------------------------------
for (const v of VIS) { const [x, z] = PEOPLE_AT[v], y = v === 'ines' ? 0 : STEP_H, k = people[v].k;
  hitBox(s, R, x, y, z, 0.85 * k + 0.2, 2.2 * k, 0.7, () => S.talk && S.view === 'table' && !S.busy && !S.modal, () => speak(v), { lure: false }); }
function speak(v) { if (!S.talk) return; pressed(); firstActed(); C.decisions++; S.spoken.add(v); people[v].wave(1.2); snd.toy('person'); bubble(v, W.hope[v]); UI[v].mp.classList.add('done');
  if (S.step === 'meet') { const nx = VIS.find((x) => !S.spoken.has(x)); setNext(nx ? UI[nx].mp : null); if (!nx && !S.meetDone) { S.meetDone = true; setTray([sp(), btn(W.next, 'sun', () => { pressed(); C.pages++; marloIdea(); })]); } } }
async function meet() { setStep('meet'); S.mode = 'meet'; S.talk = true; showCards(false); showRows(false); for (const v of VIS) UI[v].mp.hidden = false;
  sayNow(W.meet); setTray([]); readyAgain(); setNext(UI[VIS.find((x) => !S.spoken.has(x)) || 'ines'].mp); }

// ---- step 2: Marlo's idea --------------------------------------------------------------------------------------------------------------------
async function marloIdea() { setStep('topfour'); S.mode = 'topfour'; setTray([]); bubble(null); for (const v of VIS) { UI[v].mp.hidden = true; fillSlots(v, []); } showCards(true); setNext(null); busyFrom();
  people.marlo.pose('point');
  for (const id of TOP_FOUR) { const b = model.block(id), y0 = b.position.y; people.marlo.look([b.getWorldPosition(new THREE.Vector3()).x, TABLE.y, b.getWorldPosition(new THREE.Vector3()).z]); snd.clack(true);
    await tw(0.45, (k) => { b.position.y = y0 + Math.sin(k * Math.PI) * 0.03; }); b.position.y = y0; await wait(0.15); }
  people.marlo.pose('stand'); people.marlo.look([EYE.x, EYE.y, EYE.z]); bubble('marlo', W.marlo); sayNow(W.testMarlo); readyAgain();
  const b = btn(W.sendTop, 'sun', () => { pressed(); C.decisions++; firstActed(); topFourWalk(); }); setTray([b, sp()]); setNext(b); }

// ---- the walk view -------------------------------------------------------------------------------------------------------------------------------
const WC = { eye: new THREE.Vector3(), at: new THREE.Vector3(), want: new THREE.Vector3(), fov: 50, snap: true, who: null, stop: null, side: 1, fixed: null };
const walkCam = (c) => { const min = 1.9, f = WC.fov * Math.PI / 180; c.fov = c.aspect >= min ? WC.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI; c.position.copy(WC.eye); c.lookAt(WC.at); };
const onPath = (x, z) => PATH_CELLS.has(toCell(x, z).join(','));
function camTick(dt) { if (S.view !== 'walk') return; if (WC.fixed) { WC.eye.set(...WC.fixed.eye); WC.at.set(...WC.fixed.at); WC.fov = WC.fixed.fov; return; } const w = WC.who; if (!w) return;
  const p = w.root.position, k = w.k, H = 2.16 * k, d = H * 1.75; let dx, dz;
  if (WC.stop) { dx = p.x - WC.stop[0]; dz = p.z - WC.stop[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const a = WC.stopSide ?? 0.3, cx = dx * Math.cos(a) - dz * Math.sin(a), cz = dx * Math.sin(a) + dz * Math.cos(a); dx = cx; dz = cz; }
  else { const ry = w.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), side = (sg) => [fz * sg * 0.85 + fx * 0.5, -fx * sg * 0.85 + fz * 0.5];
    const [ax, az] = side(WC.side), [bx, bz] = side(-WC.side); if (!onPath(p.x + ax * d, p.z + az * d) && onPath(p.x + bx * d, p.z + bz * d)) WC.side = -WC.side;
    [dx, dz] = side(WC.side); const l = Math.hypot(dx, dz); dx /= l; dz /= l; }
  WC.want.set(p.x + dx * d, p.y + 1.45 * k, p.z + dz * d); const at = new THREE.Vector3(p.x, p.y + H * 0.55, p.z);
  // the camera always looks at the visitor, and its place follows closely, so that a fast walk never leaves the visitor out of the picture
  // PROUD-PLAN item 4: at a stop the camera comes round in front of the visitor in one eased move (WC.glide), and then holds still
  if (WC.stop && WC.glide && !WC.snap) { const g = WC.glide, k = Math.min(1, (performance.now() - g.t0) / g.ms), e = k * k * (3 - 2 * k); WC.eye.copy(g.from).lerp(WC.want, e); WC.at.copy(g.at0).lerp(at, e); return; }
  if (WC.snap) { WC.eye.copy(WC.want); WC.at.copy(at); WC.snap = false; } else { const r = 1 - Math.exp(-dt * (WC.stop ? 3 : 12)); WC.eye.lerp(WC.want, r); WC.at.copy(at);
    // never closer than most of the set distance, so that the camera never ends inside the visitor when they turn towards it
    const hx = WC.eye.x - p.x, hz = WC.eye.z - p.z, hl = Math.hypot(hx, hz), min = d * 0.8; if (hl < min) { if (hl > 1e-3) { WC.eye.x = p.x + hx / hl * min; WC.eye.z = p.z + hz / hl * min; } else WC.eye.copy(WC.want); } } }
function setView(which) { S.view = which; if (which === 'walk') { s.camera = walkCam; s.still = true; } else { delete s.camera; Object.assign(s, { eye: [...TABLE_VIEW.eye], at: [...TABLE_VIEW.at], fov: TABLE_VIEW.fov }); for (const v of [...VIS, 'bo']) walkers[v].root.visible = false; }
  const t = which === 'table'; for (const v of VIS) { UI[v].card.style.visibility = t ? '' : 'hidden'; UI[v].row.style.visibility = t ? '' : 'hidden'; } fb.style.visibility = t ? '' : 'hidden'; walkFeet.hidden = t; if (!t) { bubble(null); closeModal(); clearSel(); } }
async function fade(fn) { fd.style.opacity = 0; await tw(0.25, (k) => { fd.style.opacity = k; }); await fn(); await tw(0.25, (k) => { fd.style.opacity = 1 - k; }); }
const world = ([c, r]) => [cellX(c), cellZ(r)];
const attrAt = (id) => (id === 'mainStage' ? [cellX(9.5), cellZ(1.4)] : world(A[id].cell));
const faceTo = (p, x, z) => { p.root.rotation.y = Math.atan2(x - p.root.position.x, z - p.root.position.z); };
const moving = new Set();
// moves a person along points [x, z] in a given time, turning to where they go, and tells the distance gone so far
function follow(p, pts, secs, onD) { const seg = []; let L = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; }
  if (L < 1e-3) return Promise.resolve(); moving.add(p);
  return tw(Math.max(0.05, secs), (k) => { let d = k * L, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const a = pts[i], b = pts[i + 1], f = seg[i] ? Math.min(1, d / seg[i]) : 1;
    p.root.position.x = a[0] + (b[0] - a[0]) * f; p.root.position.z = a[1] + (b[1] - a[1]) * f; if (seg[i] > 1e-3) { const want = Math.atan2(b[0] - a[0], b[1] - a[1]); let da = want - p.root.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); p.root.rotation.y += da * 0.25; }
    if (onD) onD(k * L, L); }).then(() => moving.delete(p)); }
const cutAt = (pts, frac) => { const seg = []; let L = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; }
  let d = L * Math.max(0, Math.min(1, frac)); const out = [pts[0]]; for (let i = 0; i < seg.length; i++) { if (d >= seg[i]) { out.push(pts[i + 1]); d -= seg[i]; continue; } const f = seg[i] ? d / seg[i] : 0; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]); break; } return out; };
const BENCH_FACE = { n: 0, s: Math.PI, e: -Math.PI / 2, w: Math.PI / 2 };
async function sitDown(p, x, z, slow = 1) { const b = benchNear(ground, x, z); p.rub(1.2 * slow); snd.creak(true); await wait(0.6 * slow); if (b) { await follow(p, [[p.root.position.x, p.root.position.z], [b.x, b.z]], 0.4 * slow); p.root.rotation.y = BENCH_FACE[b.side] ?? 0; }
  p.pose('sit'); p.root.position.y = 0.42; p.feel('flat'); }
const standUp = (p) => { p.pose('stand'); p.root.position.y = 0; p.feel('smile'); p.stop(); };
// the legs of the walk: from the gate along the paths to each stop, with the cells each leg costs (across and down added together, as tip.js counts)
function legsOf(route) { let cell = LANDMARKS.gate.cell, front = LANDMARKS.gate.cell, pos = world(LANDMARKS.gate.cell); const legs = [];
  for (const id of route) { const pts = [pos, ...corners(pathCells(front, A[id].front)).map(world), standAt(id)], cost = dist(cell, A[id].cell); let len = 0; for (let i = 0; i + 1 < pts.length; i++) len += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    legs.push({ id, pts, cost, len }); cell = A[id].cell; front = A[id].front; pos = standAt(id); } return legs; }
// PROUD-PLAN item 4: the camera's side at a stop is chosen so that no post, sign or flag stands close in front of it: of a few sides round the front of
// the visitor, the first whose view has nothing within reach of the camera is taken
const GLIDE_T = 0.5, SIDES = [0.3, -0.3, 0.55, -0.55, 0.1, -0.1, 0.8, -0.8];
const RAY = new THREE.Raycaster();
function clutterFrom(eye, look, who) { const fwd = new THREE.Vector3().subVectors(look, eye), L = fwd.length(); fwd.normalize(); const right = new THREE.Vector3(-fwd.z, 0, fwd.x).normalize(), up = new THREE.Vector3().crossVectors(right, fwd);
  let n = 0; for (const gx of [-0.85, -0.55, -0.25, 0, 0.25, 0.55, 0.85]) for (const gy of [-0.3, 0, 0.3]) { const d = fwd.clone().addScaledVector(right, gx * 0.9).addScaledVector(up, gy * 0.45).normalize(); RAY.set(eye, d); RAY.far = L * 0.92;
    for (const it of RAY.intersectObjects(s.scene.children, true)) { let o = it.object, mine = false, shown = true; while (o) { if (o === who.root) mine = true; if (!o.visible) shown = false; o = o.parent; } if (mine || !shown) continue; if (it.object.isInstancedMesh || it.object.isLine || it.object.isSprite) continue; n++; break; } }
  return n; }
function stopSide(p, stop) { const k = p.k, H = 2.16 * k, d = H * 1.75, q = p.root.position; let dx = q.x - stop[0], dz = q.z - stop[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; let best = SIDES[0], bn = Infinity;
  for (const a of SIDES) { const cx = dx * Math.cos(a) - dz * Math.sin(a), cz = dx * Math.sin(a) + dz * Math.cos(a), eye = new THREE.Vector3(q.x + cx * d, q.y + 1.45 * k, q.z + cz * d), n = clutterFrom(eye, new THREE.Vector3(q.x, q.y + H * 0.55, q.z), p); if (n < bn) { bn = n; best = a; } if (n === 0) break; }
  return best; }
async function comeRound(p, stop, secs) { WC.stopSide = stopSide(p, stop); WC.glide = { t0: performance.now(), ms: Math.max(1, secs * 1000 / SPEED), from: WC.eye.clone(), at0: WC.at.clone() }; WC.stop = stop; await wait(secs); }
// one visitor walks one route on the real ground, in 8 seconds (4 when walked again). The footprints empty in step with the cells walked
async function doWalk(v, route, fast) { const p = walkers[v], r = walk(route, v), lim = VISITORS[v].limit, legs = legsOf(route), n = r.sat === null ? 4 : r.sat, slow = fast ? 0.5 : 1;
  for (const q of Object.values(walkers)) q.root.visible = false; standUp(p); p.root.visible = true; p.root.position.set(...[world(LANDMARKS.gate.cell)[0], 0, world(LANDMARKS.gate.cell)[1]]); p.feel('smile');
  walkFeet.innerHTML = SHOE + '<i></i>'.repeat(FEET_N[v]); setFeet(v, 0); WC.who = p; WC.stop = null; WC.glide = null; WC.fixed = null; WC.snap = true; WC.side = 1;
  let part = null; if (r.sat !== null) { const L = legs[r.sat], frac = Math.max(0, (lim - r.walked) / L.cost); part = { pts: cutAt(L.pts, frac * 0.999), len: L.len * frac }; }
  const total = legs.slice(0, n).reduce((a, l) => a + l.len, 0) + (part ? part.len : 0), stopT = 1.0 * slow, sitT = part ? 1.2 * slow : 0, travel = Math.max(1, 8 * slow - n * (stopT + GLIDE_T * slow) - sitT);
  let used = 0;
  for (let i = 0; i < n; i++) { const L = legs[i]; await follow(p, L.pts, travel * L.len / total, (d, len) => setFeet(v, used + L.cost * (len ? d / len : 1))); used += L.cost; setFeet(v, used);
    // the visitor turns to face the camera, the camera comes round in front of them in one eased move, and the picture holds for the reaction
    const f = r.faces[i], [ax, az] = attrAt(L.id); faceTo(p, p.root.position.x * 2 - ax, p.root.position.z * 2 - az); await comeRound(p, [ax, az], GLIDE_T * slow); p.feel(FEEL[f.smiles]);
    const act = ground.acts[L.id]; if (act && act.perform) act.perform(); snd.kind(f.kind); if (f.smiles === 3) chime(); else if (f.smiles === 0) snd.wah();
    if (f.smiles === 3) p.cheer(0.8 * slow); await wait(stopT); WC.stop = null; WC.glide = null; }
  if (part) { await follow(p, part.pts, Math.max(0.4, travel * part.len / total), (d, len) => setFeet(v, used + (lim - used) * (len ? d / len : 1))); setFeet(v, lim);
    const [x, z] = [p.root.position.x, p.root.position.z]; await sitDown(p, x, z, slow); await wait(0.3 * slow); }
  return r; }

// ---- step 3: the Top Four walk, each visitor's best and worst moment, 3 seconds each -------------------------------------------------------------
const TOP = Object.fromEntries(VIS.map((v) => [v, walk(TOP_FOUR, v)]));
async function moment(v, kind) { const p = walkers[v], r = TOP[v]; for (const q of Object.values(walkers)) q.root.visible = false; standUp(p); p.root.visible = true; WC.who = p; WC.fixed = null;
  const reached = r.faces.map((f, i) => (f ? i : -1)).filter((i) => i >= 0);
  if (kind === 'worst' && r.sat !== null) { const lastId = TOP_FOUR[reached[reached.length - 1]], [x, z] = standAt(lastId); p.root.position.set(x, 0, z); const b = benchNear(ground, x, z);
    if (b) { p.root.position.set(b.x, 0.42, b.z); p.root.rotation.y = BENCH_FACE[b.side] ?? 0; } p.pose('sit'); p.feel('flat'); p.rub(1.4); WC.stop = null; WC.snap = true; return; }
  const pick = reached.reduce((a, i) => (a === null || (kind === 'best' ? r.faces[i].smiles > r.faces[a].smiles : r.faces[i].smiles < r.faces[a].smiles) ? i : a), null), id = TOP_FOUR[pick], f = r.faces[pick];
  const [x, z] = standAt(id), [ax, az] = attrAt(id); p.root.position.set(x, 0, z); faceTo(p, x * 2 - ax, z * 2 - az); WC.glide = null; WC.stopSide = stopSide(p, [ax, az]); WC.stop = [ax, az]; p.feel(FEEL[f.smiles]); WC.snap = true;
  const act = ground.acts[id]; if (act && act.perform) act.perform(); snd.kind(f.kind); if (f.smiles === 3) { chime(); p.cheer(1); } else if (f.smiles === 0) snd.wah(); }
async function topFourWalk() { setStep('topfour-walk'); S.mode = 'walking'; setTray([]); setBusy(true); bubble(null);
  await fade(async () => { setView('walk'); sayNow(W.watch); await moment('ines', 'best'); });
  for (const [v, k] of [['ines', 'worst'], ['tariq', 'best'], ['tariq', 'worst'], ['wren', 'best'], ['wren', 'worst']]) { await wait(1.25); await moment(v, k); }
  await wait(1.2); await fade(async () => setView('table')); await topFourResult(); }

// ---- step 4: the Top Four result ---------------------------------------------------------------------------------------------------------------
async function topFourResult() { setStep('topfour-result'); S.mode = 'topfour-result'; showCards(true); setBusy(true);
  for (const v of VIS) { fillSlots(v, TOP_FOUR); cardBack(v, TOP[v].faces); }
  for (const v of VIS) { flip(v, true); snd.flutter(); await wait(0.2); }
  REC.topFour = true; save(); setBusy(false); setNext(null);
  await held(topFourWords(TOP)); await tipStep(); }

// ---- step 5: Tip's routes ------------------------------------------------------------------------------------------------------------------------
async function tipStep() { setStep('tip'); S.mode = 'tip'; for (const v of VIS) { flip(v, false); fillSlots(v, []); } sayNow(topFourWords(TOP));   // the band is never empty: the Top Four result stays until the writer gives a sentence for this moment (game/NEW-WORDS.md)
  const b = btn(W.askTip, 'sun', () => { pressed(); C.decisions++; askTip(); }); setTray([b, sp()]); setNext(b); }
async function askTip(instant = false) { setStep('tip'); setTray([]); setBusy(true);
  for (const v of VIS) { const [x, z] = PEOPLE_AT[v];
    if (!instant) { tip.face(Math.atan2(x - tip.root.position.x, z - tip.root.position.z) * 0.5 + Math.atan2(EYE.x - tip.root.position.x, EYE.z - tip.root.position.z) * 0.5); tip.spin(); snd.tip(); }
    tip.setJars(S.jars[v], !instant); if (!instant) for (const k of KINDS) if (S.jars[v][k]) { snd.tink(S.jars[v][k]); await wait(0.08); }
    S.tip[v] = tipRoute(S.jars[v]); S.route[v] = S.tip[v].slice();
    if (instant) { fillSlots(v); await drawRibbon(v, 0); continue; }
    const rib = drawRibbon(v, 0.8); for (let i = 0; i < 4; i++) { fillSlots(v, S.route[v].slice(0, i + 1)); UI[v].slots[i].classList.add('drop'); snd.clack(); await wait(0.18); } await rib; await wait(0.2); }
  tip.face(Math.atan2(EYE.x - tip.root.position.x, EYE.z - tip.root.position.z)); S.jarsShown = null;
  save(); S.mode = 'free'; setStep('routes'); showRows(true); sayNow(S.dragDone ? W.drag : W.tipMade); setBusy(false); freeTray(); }

// ---- step 6: looking closer -----------------------------------------------------------------------------------------------------------------------
function closeModal() { if (!S.modal) return; S.modal.close(); S.modal = null; }
function modal(m) { closeModal(); S.modal = m; setTimeout(() => window.addEventListener('pointerdown', (e) => { if (S.modal !== m) return; e.stopPropagation(); e.preventDefault();
  window.addEventListener('click', (c) => { c.stopPropagation(); c.preventDefault(); }, { once: true, capture: true }); closeModal(); pressed(); sayNow(S.dragDone ? W.drag : W.tipMade); }, { once: true, capture: true }), 50); }
function slotClick(v, i) { if (S.busy || S.mode !== 'free' && S.mode !== 'drag') return; if (UI[v].card.classList.contains('flip')) { flip(v, false); return; }
  if (S.sel) { place(v, i, S.sel); clearSel(); return; }
  if (S.mode === 'drag') return;
  pressed(); firstActed(); const id = S.route[v][i]; focus(v);
  if (!S.tip[v].includes(id)) { sayNow(W.drag); return; }
  C.decisions++; const card = whyCard({ jars: S.jars[v], mattered: whyOf(S.jars[v]).forYou, pick: id, parent: ov, at: [0, 0] });
  const r = UI[v].slots[i].getBoundingClientRect(), vr = view.getBoundingClientRect(), w = card.el.offsetWidth, h = card.el.offsetHeight;
  card.el.style.left = `${Math.max(16, Math.min(view.clientWidth - 16 - w, r.left - vr.left + r.width / 2 - w / 2))}px`; card.el.style.top = `${Math.min(view.clientHeight - h - 8, UI[v].box.bottom + 8)}px`;
  modal(card); sayNow(whyWords(v, S.jars[v])); found(DISCOVERIES, 'routes.why', { at: rectXY(UI[v].slots[i]) }); }
function wristband(v) { if (S.busy || S.mode !== 'free') return; pressed(); firstActed(); C.decisions++; focus(v);
  if (S.jarsShown && S.jarsShown !== v) { compare(S.jarsShown, v); return; }
  S.jarsShown = v; tip.setJars(S.jars[v], true); snd.tink(3); const [x, z] = PEOPLE_AT[v]; tip.face(Math.atan2(x - tip.root.position.x, z - tip.root.position.z) * 0.4 + Math.atan2(EYE.x - tip.root.position.x, EYE.z - tip.root.position.z) * 0.6); }
function compare(a, b) { const c = el('div', 'cmp'); for (const v of [a, b]) { const col = el('div', 'col', '', c); el('b', '', NAME[v], col); const row = el('div', 'jars', '', col);
    for (const k of KINDS) { const j = el('div', 'jar', '', row); const g = el('div', 'glass', '', j); for (let i = 0; i < Math.min(10, S.jars[v][k] || 0); i++) { const m = el('i', 'm', '', g); m.style.background = KIND[k].colour; } j.insertAdjacentHTML('beforeend', kindSvg(k, 22)); }
    const rr = el('div', 'slots', '', col); rr.innerHTML = S.tip[v].map((id) => slotPic(id).replace('class="blk"', 'class="blk" width="30" height="30"')).join(''); }
  const w = c.offsetWidth, h = c.offsetHeight; c.style.left = `${Math.max(16, (view.clientWidth - w) / 2)}px`; c.style.top = `${Math.min(view.clientHeight - h - 8, Math.max(UI.tariq.box.bottom + 8, 90))}px`;
  modal({ el: c, close: () => c.remove() }); sayNow(W.compare); S.jarsShown = null; found(DISCOVERIES, 'routes.compare', { at: rectXY(c) }); }

// ---- step 10: changing a route: drag a block onto a slot, or click the block and then the slot -----------------------------------------------------
const canPick = () => S.view === 'table' && !S.busy && !S.modal && (S.mode === 'free' || S.mode === 'drag');
const slotOK = (sl) => sl && (!S.practice || sl.dataset.v === S.practice);
function clearSel() { S.sel = null; selRing.hidden = true; }
const blockMesh = (id) => model.block(id);
const allSlots = () => VIS.flatMap((v) => UI[v].slots);
const chipC = carryDom(chip, { weight: 'light', material: 'card', pullWithin: 60, places: allSlots() });
let chipN = 0; const chipAway = async (n, done) => { await done; if (n !== chipN) return; chip.hidden = true; chipC.stop(); };
canvas.addEventListener('pointerdown', (e) => { if (!canPick()) return; const r = view.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, id = pickBlock(x, y);
  if (!id) { if (S.sel) { clearSel(); missed(); } return; }
  S.press = { id, x0: e.clientX, y0: e.clientY, drag: false }; try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* the press still works */ } e.preventDefault(); });
window.addEventListener('pointermove', (e) => { const p = S.press; if (!p) return;
  if (!p.drag && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 6) { p.drag = true; clearSel(); alive.holding(true); const b = blockMesh(p.id); p.y0b = b.position.y; b.position.y += 0.035; chip.innerHTML = slotPic(p.id); chipN++; chipC.stop(); chip.hidden = false; const r0 = view.getBoundingClientRect(); Object.assign(chip.style, { left: `${p.x0 - r0.left}px`, top: `${p.y0 - r0.top}px` }); snd.pop(); flipAllFront(); }
  if (!p.drag) return; chipC.to([e.clientX, e.clientY]);
  const sl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.slot'); for (const v of VIS) for (const b of UI[v].slots) b.classList.toggle('over', b === sl && slotOK(sl)); });
window.addEventListener('pointerup', (e) => { const p = S.press; if (!p) return; S.press = null;
  if (!p.drag) { pressed(); firstActed(); S.sel = p.id; const [x, y] = BLOCK[p.id] || blockPx(p.id); Object.assign(selRing.style, { left: `${x}px`, top: `${y}px` }); selRing.hidden = false; snd.pop(true); flipAllFront(); return; }
  const b = blockMesh(p.id); b.position.y = p.y0b; setTimeout(() => alive.holding(false), 0); for (const v of VIS) for (const q of UI[v].slots) q.classList.remove('over');
  const sl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.slot');
  if (!slotOK(sl)) { chipAway(chipN, chipC.miss()); missed(); return; }
  // the picture lands on the slot first and the route changes as it lands, 0.25 seconds after the release
  chipAway(chipN, chipC.drop(sl)); wait(0.25).then(() => place(sl.dataset.v, +sl.dataset.i, p.id, true)); });
function flipAllFront() { for (const v of VIS) if (UI[v].card.classList.contains('flip')) flip(v, false); }
function missed() { pressed(); snd.toy('label'); sayNow(W.missed); }
async function place(v, i, id, landed = false) { if (S.practice && v !== S.practice) { missed(); return; } pressed(); firstActed(); C.decisions++; flip(v, false);
  const route = S.route[v].slice(), j = route.indexOf(id); if (j === i) { if (!landed) snd.clack(); return; } if (j >= 0) route[j] = route[i]; route[i] = id; S.route[v] = route;
  fillSlots(v); UI[v].slots[i].classList.remove('drop'); void UI[v].slots[i].offsetWidth; UI[v].slots[i].classList.add('drop'); if (j >= 0) UI[v].slots[j].classList.add('drop'); if (!landed) snd.clack();
  S.placed++; S.showing[v] = undefined; save(); focus(v); if (S.mode === 'free') sayNow(W.drag); await runRibbon(v, 0.8); }
function backToTip(v) { if (!v || S.busy || !differs(v)) return; pressed(); C.decisions++; S.route[v] = S.tip[v].slice(); fillSlots(v); flip(v, false); snd.clack(); save(); focus(v); drawRibbon(v, 0.5); }

// ---- step 7 and 8: walking a route, and the result, evidence first ----------------------------------------------------------------------------------
async function walkWith(v) { if (S.busy || S.mode !== 'free') return; pressed(); heldBreath(); firstActed(); C.decisions++; closeModal(); clearSel(); bubble(null);
  const route = S.route[v].slice(), again = S.walked[v] > 0; setStep('walk'); S.mode = 'walking'; setBusy(true); setTray([]); S.learnFor = null; S.newFor = null; S.choosing = null; removePale();
  const routeSet = new Set(routeCells(route).map((c) => c.join(','))), passes = (id) => { const f = A[id].front; for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) if (routeSet.has(`${f[0] + dc},${f[1] + dr}`)) return true; return false; };
  let r; await fade(async () => { setView('walk'); sayNow([again ? W.twice : null, walkWords(v, route, passes)]); });
  r = await doWalk(v, route, again);
  await fade(async () => setView('table'));
  S.walked[v]++; const res = resOf(r), lines = resultLines(v, route), tr = { route, ...res, faces: r.faces.map((f) => (f ? f.smiles : null)), lines };
  REC[v].tries.push(tr); REC[v].last = res; if (!REC[v].first && sameRoute(route, TIP0[v])) REC[v].first = res; save();
  S.last[v] = { route, faces: r.faces }; S.showing[v] = REC[v].tries.length - 1;
  people[v].feel(r.smiles >= 10 ? 'grin' : r.smiles >= 7 ? 'smile' : 'flat');
  await showResult(v, r, route);
  S.mode = 'free'; setStep('result'); S.learnFor = v; setBusy(false); sayNow(S.dragDone ? W.drag : W.tipMade); freeTray();
  if (!S.dragDone) await dragPage(v); }
async function showResult(v, r, route) { setStep('result'); cardBack(v, r.faces); fillSlots(v, route); flip(v, true); snd.flutter(); await wait(0.5);
  focus(v, { noMarks: true }); const lines = [...fbLines.children]; for (const l of lines) l.style.opacity = 0; for (const l of lines) { await wait(0.35); l.style.opacity = 1; snd.tick(); }
  await wait(0.4); bubble(v, sayAfter(v, route)); await wait(0.7); focus(v); const t = r.smiles >= 10 ? 'g' : r.smiles >= 7 ? 'f' : 'p'; if (t === 'g') { chime(); if (S.mode === 'walking') bright(); } else snd.pop(); }

// ---- the dragging page, after the first result ------------------------------------------------------------------------------------------------------
async function dragPage(v) { setStep('drag-try'); S.mode = 'drag'; S.practice = v; flip(v, false); bubble(null); setNext(null); const tries = UI[v].slots; for (const b of tries) b.dataset.instructTry = '';
  const placed0 = S.placed;
  const r = await pages([{ say: [W.drag], tryIt: { ready: () => S.placed > placed0, showMe: async () => { C.pages++; await showMe(v); } } }],
    { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.routes.drag' });
  for (const b of tries) delete b.dataset.instructTry; S.practice = null; S.dragDone = true; clearSel();
  if (r === 'cancelled') return; S.mode = 'free'; setStep('change'); sayNow(W.drag); freeTray(); }
// "Show me": a drawn pointer carries the Noodle Cart's block to slot 4 of that card and back again, changing nothing
async function showMe(v) { const id = 'noodleCart', [bx, by] = BLOCK[id] || blockPx(id), r = view.getBoundingClientRect(), from = { x: r.left + bx, y: r.top + by }, slot = UI[v].slots[3], [sx, sy] = rectXY(slot);
  const chipTo = (x, y, ms) => { const x0 = parseFloat(chip.style.left) || bx, y0 = parseFloat(chip.style.top) || by; return tw(ms / 1000, (k) => { Object.assign(chip.style, { left: `${x0 + (x - x0) * k}px`, top: `${y0 + (y - y0) * k}px` }); }); };
  const down = () => document.querySelector('.ins-ghost');
  await ghost([
    { at: from, ms: 800, then: () => { const g = down(); if (g) g.classList.add('down'); chip.innerHTML = slotPic(id); Object.assign(chip.style, { left: `${bx}px`, top: `${by}px` }); chip.hidden = false; }, after: 150 },
    { at: { x: sx, y: sy }, ms: 1100, then: () => { chipTo(sx - r.left, sy - r.top, 1100); slot.classList.add('over'); }, after: 500 },
    { at: from, ms: 1000, then: () => { slot.classList.remove('over'); chipTo(bx, by, 1000); }, after: 200 },
    { at: { x: from.x, y: from.y + 2 }, ms: 120, then: () => { const g = down(); if (g) g.classList.remove('down'); chip.hidden = true; }, after: 200 } ]);
  chip.hidden = true; slot.classList.remove('over'); }

// ---- step 11: letting Tip learn ---------------------------------------------------------------------------------------------------------------------
function marble(kind, from, to, o = {}) { const m = el('div', 'marble', kindSvg(kind, 14, '#fff')); m.style.background = KIND[kind].colour; const lift = o.lift ?? Math.max(60, Math.abs(to[0] - from[0]) * 0.3), cx = (from[0] + to[0]) / 2, cy = Math.min(from[1], to[1]) - lift, fr = [];
  for (let i = 0; i <= 18; i++) { const t = i / 18, u = 1 - t; fr.push({ transform: `translate(${u * u * from[0] + 2 * u * t * cx + t * t * to[0] - 10}px, ${u * u * from[1] + 2 * u * t * cy + t * t * to[1] - 10}px)`, offset: t }); }
  const an = m.animate(fr, { duration: (o.ms || 700) / SPEED, easing: 'cubic-bezier(.4,.1,.4,1)', fill: 'forwards' }); return new Promise((res) => { an.onfinish = () => { m.remove(); res(); }; }); }
async function letLearn(v) { if (S.busy || !S.last[v]) return; pressed(); C.decisions++; setBusy(true); setTray([]); S.learnFor = null; bubble(null); closeModal();
  const { route, faces } = S.last[v], before = { ...S.jars[v] }, after = learn(before, faces), tipBefore = tipRoute(before);
  cardBack(v, faces); flip(v, true); S.jarsShown = v; tip.setJars(before, false); const [px, pz] = PEOPLE_AT[v]; tip.face(Math.atan2(px - tip.root.position.x, pz - tip.root.position.z) * 0.4 + Math.atan2(EYE.x - tip.root.position.x, EYE.z - tip.root.position.z) * 0.6);
  await wait(0.5); const vr = view.getBoundingClientRect(), faceEls = [...UI[v].back.querySelectorAll('.fc')]; let shown = { ...before };
  for (let i = 0; i < faces.length; i++) { const f = faces[i]; if (!f) continue; const [fx, fy] = rectXY(faceEls[i]), from = [fx - vr.left, fy - vr.top];
    if (f.smiles >= 2) { for (let n = 0; n < (f.smiles === 3 ? 2 : 1); n++) { await marble(f.kind, from, jarPx(f.kind), { ms: 650 }); shown[f.kind] = (shown[f.kind] || 0) + 1; tip.setJars(shown, true); snd.tink(shown[f.kind]); } }
    else if (shown[f.kind] > 0) { const top = jarPx(f.kind); shown[f.kind]--; tip.setJars(shown, true); snd.tink(1, true); await marble(f.kind, top, [top[0] + 80, view.clientHeight - 20], { ms: 600, lift: 60 }); } else await wait(0.2); }
  S.jars[v] = after; tip.setJars(after, false); save();
  const more = whyOf(after).forYou.length > whyOf(before).forYou.length, notTip = route.some((id) => !tipBefore.includes(id));
  if (more && notTip) { const ks = whyOf(after).forYou, top = jarPx(ks[ks.length - 1]); found(DISCOVERIES, 'routes.learn', { at: pageXY(top) }); }
  setBusy(false); setStep('learn'); await held(learnWords(v, before, after, faces)); S.newFor = v; S.mode = 'free'; sayNow(S.dragDone ? W.drag : W.tipMade); freeTray(); }
function removePale() { if (S.pale) { model.g.remove(S.pale); S.pale = null; } }
function showNew(v) { if (S.busy) return; pressed(); C.decisions++; setStep('newroute'); S.newFor = null; S.newRoute = tipRoute(S.jars[v]); S.tip[v] = S.newRoute.slice();
  removePale(); S.pale = ribbon(model, routeCells(S.newRoute), { colour: RIBBON[v].colour, pattern: RIBBON[v].pattern, lane: LANE[v] + 0.5, pale: true, lift: 0.001 }); fadeMesh(S.pale, 0, 0.85, 0.5); snd.whoosh();
  S.choosing = v; focus(v); freeTray(); }
function useNew(v) { if (S.busy) return; pressed(); C.decisions++; S.route[v] = S.newRoute.slice(); S.choosing = null; removePale(); fillSlots(v); flip(v, false); save(); focus(v); drawRibbon(v, 0.5); freeTray(); }
function keepMine(v) { if (S.busy) return; pressed(); C.decisions++; S.choosing = null; removePale(); focus(v); freeTray(); }

// ---- step 13: the end, at the crossing of the Long Walk and Ribbon Row ------------------------------------------------------------------------------
async function theEnd() { setStep('end'); S.mode = 'end'; setTray([]); setBusy(true); closeModal(); clearSel(); bubble(null); removePale(); save();
  const last = Object.fromEntries(VIS.map((v) => [v, REC[v].last || resOf(walk(S.route[v], v))]));
  // proud plan item 7: the last picture is taken close to the Pixel Tent. Bo runs towards its door in the foreground, his wristband glowing teal;
  // Wren stands near and watches him; Ines and Tariq go by behind on their own ribbons.
  const TX = cellX(15), TZ = cellZ(11), door = [TX - 0.9, TZ - 2.7];
  await fade(async () => { setView('walk'); WC.fixed = { eye: [TX - 3.7, 1.5, TZ - 5.9], at: [TX + 1.1, 1.3, TZ - 3.5], fov: 34 }; WC.who = null;
    const go = { ines: [[TX + 5, TZ + 2.5], [TX + 5, TZ - 9.5]], tariq: [[TX + 7, TZ - 7.5], [TX + 7, TZ + 3.5]] };
    for (const v of VIS) { const p = walkers[v]; standUp(p); p.root.visible = true; const r = last[v]; p.feel(r.smiles >= 10 ? 'grin' : r.smiles >= 7 ? 'smile' : 'flat'); if (go[v]) p.walk(go[v], 0.9); }
    const wren = walkers.wren, wp = [TX + 1.5, TZ - 4.3], bp = [TX + 0.5, TZ - 3.2]; wren.at(wp[0], 0, wp[1]); wren.face(Math.atan2(bp[0] - wp[0], bp[1] - wp[1])); wren.look([bp[0], 1.1, bp[1]]);
    const bo = walkers.bo; standUp(bo); bo.root.visible = true; bo.feel('grin'); bo.band(TEAL); bo.walk([[TX + 4.0, TZ - 4.6], bp], 2.4); });
  (async () => { await wait(1.8); const bo = walkers.bo; bo.face(Math.atan2(door[0] - bo.root.position.x, door[1] - bo.root.position.z)); await wait(0.4); bubble('wren', W.wrenEnd); })();
  (async () => { await wait(2.6); for (const v of ['ines', 'tariq']) walkers[v].wave(1.6); })();   // Wren keeps watching Bo
  REC = { ...REC }; save(); readyAgain(); sayNow(endWords(last)); jingle();
  try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  S.busy = false; const b = btn(NEXT || W.playAgain, 'sun', () => { pressed(); C.moveOn++; try { if (FRAMED && NEXT) window.parent.postMessage({ festivalFrenzy: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } });
  setTray([sp(), b]); setNext(b); }

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
s.tick = (t, dt) => { ground.tick(t, dt); tip.tick(t, dt); alive.tick(t, dt); for (const p of Object.values(people)) p.tick(t, dt);
  for (const p of Object.values(walkers)) if (p.root.visible) p.tick(t, dt);
  // the legs of a person moved by follow(): a steady stride, set after the person's own tick
  for (const p of moving) { const sw = Math.sin(t * 11); p.L.rotation.x = sw * 0.6; p.R.rotation.x = -sw * 0.6; p.LA.g.rotation.x = -sw * 0.45; p.RA.g.rotation.x = sw * 0.45; }
  chipC.tick(dt); camTick(dt); layout(); };

// ---- what a play script reads (window.fest) ----------------------------------------------------------------------------------------------------
const rectOf = (e) => { if (!e || e.hidden || e.closest('[hidden]') || e.style.visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };
const trayBtn = (words) => [...document.querySelectorAll('#tray button')].find((b) => b.textContent === words) || null;
window.fest = { counts: C, get step() { return S.step; }, get phase() { return S.mode; }, get busy() { return S.busy; }, record: () => readField(PART, null), routes: () => ({ ...S.route }), tipRoutes: () => ({ ...S.tip }), jars: () => JSON.parse(JSON.stringify(S.jars)),
  words: () => $('say').textContent, bubble: () => (bub.hidden ? '' : bub.textContent), lines: () => [...fbLines.children].map((l) => l.textContent),
  // checks for PROUD-PLAN item 4: puts a visitor at one stop as ?look= does, and measures the face, the height and what stands in front of the face
  lookAt: (id, v = 'ines') => { const p = walkers[v], [x, z] = standAt(id), [ax, az] = attrAt(id); for (const q of Object.values(walkers)) q.root.visible = false;
    setView('walk'); standUp(p); p.root.visible = true; p.root.position.set(x, 0, z); WC.who = p; WC.glide = null; faceTo(p, x * 2 - ax, z * 2 - az); WC.stopSide = stopSide(p, [ax, az]); WC.stop = [ax, az]; WC.fixed = null; WC.snap = true; p.feel('grin'); setStep(`look-${id}`); return true; },
  stopCheck: (v = 'ines') => { const p = walkers[v], w = view.clientWidth, h = view.clientHeight, pr = (q) => { const a = q.clone().project(cam); return [(a.x + 1) / 2 * w, (1 - a.y) / 2 * h]; };
    const hb = new THREE.Box3().setFromObject(p.head), hc = hb.getCenter(new THREE.Vector3()), hs = hb.getSize(new THREE.Vector3());
    const corners = []; for (const dx of [-1, 1]) for (const dy of [-1, 1]) for (const dz of [-1, 1]) corners.push(pr(new THREE.Vector3(hc.x + dx * hs.x / 2, hc.y + dy * hs.y / 2, hc.z + dz * hs.z / 2)));
    const fx = corners.map((c) => c[0]), fy = corners.map((c) => c[1]); const face = { x: Math.min(...fx), y: Math.min(...fy), w: Math.max(...fx) - Math.min(...fx), h: Math.max(...fy) - Math.min(...fy) };
    const bb = new THREE.Box3().setFromObject(p.root); const ys = [bb.min.y, bb.max.y].map((y) => pr(new THREE.Vector3((bb.min.x + bb.max.x) / 2, y, (bb.min.z + bb.max.z) / 2))[1]);
    const toCam = new THREE.Vector3().subVectors(cam.position, hc).setY(0).normalize(), fwd = new THREE.Vector3(Math.sin(p.root.rotation.y), 0, Math.cos(p.root.rotation.y)), facing = Math.round(Math.acos(Math.max(-1, Math.min(1, fwd.dot(toCam)))) * 180 / Math.PI);
    const ray = new THREE.Raycaster(), hits = new Set(); for (const gx of [-0.3, 0, 0.3]) for (const gy of [-0.3, 0, 0.3]) { const q = hc.clone().add(new THREE.Vector3(toCam.z * gx * hs.x, gy * hs.y, -toCam.x * gx * hs.x)).addScaledVector(toCam, hs.z * 0.55); const d = new THREE.Vector3().subVectors(q, cam.position); const L = d.length(); ray.set(cam.position, d.normalize()); ray.far = L - 0.02;
      for (const it of ray.intersectObjects(s.scene ? s.scene.children : R.children, true)) { let o = it.object, mine = false; while (o) { if (o === p.root) { mine = true; break; } o = o.parent; } if (!mine && it.object.visible && !(it.object.material && it.object.material.transparent && it.object.material.opacity < 0.3)) { hits.add(it.object.name || it.object.type + ':' + (it.object.parent && it.object.parent.name || '')); break; } } }
    return { face, tall: Math.round(Math.abs(ys[0] - ys[1])), facing, blocked: [...hits], inside: face.x >= 0 && face.y >= 0 && face.x + face.w <= w && face.y + face.h <= h }; },
  info: () => ({ step: S.step, mode: S.mode, view: S.view, counts: { ...C }, routes: S.route, focus: S.focus, words: $('say').textContent }),
  targets: () => { const v = view.getBoundingClientRect(), Pg = ([x, y]) => ({ x: v.left + x, y: v.top + y });
    return { visitors: Object.fromEntries(VIS.map((x) => [x, rectOf(UI[x].mp) || Pg([headPx(people[x]).x, headPx(people[x]).chin + 20])])),
      blocks: Object.fromEntries(Object.keys(A).map((id) => [id, Pg(BLOCK[id] || blockPx(id))])),
      slots: Object.fromEntries(VIS.map((x) => [x, UI[x].slots.map(rectOf)])), walk: Object.fromEntries(VIS.map((x) => [x, rectOf(UI[x].walk)])), plate: Object.fromEntries(VIS.map((x) => [x, rectOf(UI[x].plate)])),
      back: rectOf(bBack), tries: [...fbTries.children].map(rectOf), send: rectOf(trayBtn(W.sendTop)), ask: rectOf(trayBtn(W.askTip)), learn: rectOf(trayBtn(W.learn)), showNew: rectOf(trayBtn(W.showNew)),
      useNew: rectOf(trayBtn(W.useNew)), keep: rectOf(trayBtn(W.keep)), finish: rectOf(trayBtn(W.finish)), next: rectOf(document.querySelector('#tray [data-instruct="next"], #tray [data-instruct="last"], #tray [data-instruct="hold"]') || trayBtn(W.next)),
      showMe: rectOf(document.querySelector('#tray [data-instruct="showme"]')), skip: rectOf(document.querySelector('#tray [data-instruct="skip"]')), last: rectOf(trayBtn(NEXT || W.playAgain)), pick: rectOf(document.querySelector('[data-press-pick]')) }; } };

// ---- starting the level, or one step of it (?at=) ---------------------------------------------------------------------------------------------
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' }); new ResizeObserver(() => requestAnimationFrame(layout)).observe(view);
const met = () => { for (const v of VIS) { S.spoken.add(v); UI[v].mp.classList.add('done'); } S.talk = true; S.meetDone = true; showCards(true); };
async function walked(v, route) { S.route[v] = route.slice(); fillSlots(v); await drawRibbon(v, 0); const r = walk(route, v), lines = resultLines(v, route);
  S.walked[v]++; REC[v].tries.push({ route: route.slice(), ...resOf(r), faces: r.faces.map((f) => (f ? f.smiles : null)), lines }); REC[v].last = resOf(r); if (!REC[v].first && sameRoute(route, TIP0[v])) REC[v].first = resOf(r);
  S.last[v] = { route: route.slice(), faces: r.faces }; S.showing[v] = REC[v].tries.length - 1; return r; }
async function begin() { await wait(0.1);
  // ?look=<attraction id>[&who=tariq]: the walk view with a visitor at one stop, for checking the camera at all twenty attractions (BRIEF.md, risk 2)
  const LOOK = QS.get('look'); if (LOOK && A[LOOK]) { const v = VIS.includes(QS.get('who')) ? QS.get('who') : 'ines', p = walkers[v], [x, z] = standAt(LOOK), [ax, az] = attrAt(LOOK);
    setView('walk'); standUp(p); p.root.visible = true; p.root.position.set(x, 0, z); WC.who = p; WC.glide = null; faceTo(p, x * 2 - ax, z * 2 - az); WC.stopSide = stopSide(p, [ax, az]); WC.stop = [ax, az]; WC.fixed = null; WC.snap = true; p.feel('grin'); setStep(`look-${LOOK}`); return; }
  switch (AT) {
    case 'meet': await meet(); return;
    case 'topfour': met(); await marloIdea(); return;
    case 'topfour-walk': met(); await topFourWalk(); return;
    case 'topfour-result': met(); await topFourResult(); return;
    case 'tip': met(); REC.topFour = true; await tipStep(); return;
    case 'why': case 'jars': case 'walk': met(); REC.topFour = true; await askTip(true);
      if (AT === 'why') { slotClick('ines', 1); } else if (AT === 'jars') { wristband('ines'); await wait(0.4); wristband('wren'); } else await walkWith('ines'); return;
    case 'result': { met(); REC.topFour = true; await askTip(true); S.dragDone = true; setBusy(true); const r = await walked('ines', S.route.ines); await showResult('ines', r, S.route.ines); S.mode = 'free'; S.learnFor = 'ines'; setBusy(false); freeTray(); return; }
    case 'drag-try': met(); REC.topFour = true; await askTip(true); { const r2 = await walked('ines', S.route.ines); cardBack('ines', r2.faces); focus('ines'); } S.mode = 'free'; freeTray(); await dragPage('ines'); return;
    case 'change': met(); REC.topFour = true; await askTip(true); await walked('ines', S.route.ines); S.dragDone = true; S.mode = 'free'; freeTray(); sayNow(W.drag);
      for (let i = 0; i < 4; i++) if (S.route.ines[i] !== R19[i]) { await wait(0.6); await place('ines', i, R19[i]); } return;
    case 'learn': case 'newroute': met(); REC.topFour = true; await askTip(true); S.dragDone = true; for (const v of VIS) await walked(v, v === 'wren' ? R21 : S.route[v]); S.mode = 'free'; S.learnFor = 'wren'; freeTray();
      await letLearn('wren'); if (AT === 'newroute') showNew('wren'); return;
    case 'end': met(); for (const v of VIS) { S.route[v] = READY[v].route.slice(); S.tip[v] = TIP0[v].slice(); REC[v].last = READY[v].last; REC[v].first = READY[v].first; fillSlots(v); await drawRibbon(v, 0); S.walked[v] = 1; } REC.topFour = true; await theEnd(); return;
    default: { const r = await page1(); if (r === 'cancelled') return; await meet(); }
  } }
begin();
