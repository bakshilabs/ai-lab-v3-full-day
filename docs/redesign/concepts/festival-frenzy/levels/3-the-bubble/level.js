// The Bubble, level 3 of Festival Frenzy (levels/3-the-bubble/BRIEF.md), built on the shared festival ground (../../ground/) and the level kit.
// At 18:00 among the game tents, inside a great soap bubble over Bo. The child looks at the pale places outside, opens round windows in the film,
// turns the wooden wheel to say how many of Bo's next ideas are something new, and gives Bo his next hour (ten seconds), which ground/tip.js makes.
// The result is a row of eight faces on the rail. Every word comes from the brief or WORDS-WRITTEN.md; sentences the brief gives only as examples are
// made in words.js in the same pattern and listed in ../../game/NEW-WORDS.md.
// ?at=<name> opens one step (page-1, bubble, outside, window, wheel-try, wheel, hour, result, why, learns, again, earlier, end);
// ?speed=N plays faster; ?next=<words> names the last button inside the joined game; ?look=<attraction id> shows Bo's hour at one stop.
import { $, says, setTray, btn, setPlace, showTitle, MARK } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, cam, view, canvas, tw, wait, SPEED, renderer } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, ghost, point } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { speakable } from '../../../explorer/speak.js';   // the speaker buttons on the sheets that hold a whole sentence (../../game/PART-2-PLAN.md section 6)
import { DISCOVERIES } from '../../ground/discoveries.js';
import { KINDS, KIND, A } from '../../ground/layout.js';
import { BO, hour, learn } from '../../ground/tip.js';
import { readField, writeField } from '../../ground/record.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { heldBreath, bright } from '../../ground/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { turn } from '../../../engage/hand.js';
import { sfx, hum } from '../../../engage/sound.js';
import { slow } from '../../../engage/breath.js';
import { makeBursts } from '../../../engage/burst.js';
import { reduced, unitFor } from '../../../engage/base.js';
import { whyCard } from '../../ground/why.js';
import { kindSvg } from '../../ground/signs.js';
import { buildPlace, CAM, EYE, AT, OUTSIDE, INSIDE, PLACE_KIND, KIND_PLACE, BUBBLE, VFOV, BASE_H, exitPoint, visitView, spot } from './scene.js';
import { W, cardWords, resultOf, whyWords, endWords, bare } from './words.js';

const PART = 'bubble', AT_ = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 7, town: 'Festival Frenzy', level: 'The Bubble', label: '' });
$('label').hidden = true;

// ---- the place --------------------------------------------------------------------------------------------------------------------------------
const emblemOf = () => { const e = readField('emblem', null); return typeof e === 'string' ? e : e && typeof e === 'object' && typeof e.name === 'string' ? e.name : 'kite'; };
const s = newScene(40, { haze: 0 });
const P = buildPlace(s, { emblem: emblemOf() }), { ground, R, people, tip, post, film, extras } = P, bo = people.bo, wren = people.wren;
const setCam = (c) => { s.eye = [...c.eye]; s.at = [...c.at]; s.fov = c.fov; };
Object.assign(s, { still: true, minAspect: 1.7 }); setCam(CAM);
const token3 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 20), new THREE.MeshStandardMaterial({ color: '#d9a441', metalness: 0.6, roughness: 0.35 })); token3.rotation.z = Math.PI / 2; bo.hold(token3, 'R');
bo.feel('flat'); wren.wave(1e6);
const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip'); alive.add(bo, 'person', { evidence: true }); alive.add(wren, 'person'); for (const v of extras) alive.add(v, 'visitor');
for (const k of KINDS) alive.add({ hit: tip.jarHit(k) }, 'jar', { evidence: true });
ambience.set({ people: 40, evening: 0.45, bubble: true, stage: 'loop' });

// ---- the overlay over the picture ----------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const told = (text, cls = '', parent = ov) => { const e = el('div', `told ${cls}`, '', parent); e.textContent = text; e.dataset.told = 'picture'; aliveLabel(e); return e; };
// a yellow thing that is pressable but still: no turning outline and no shine. Only the most likely next press has the outline (setNext)
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
const sayNow = (p) => says([].concat(p).filter(Boolean));

// the four feelings on Bo's face (wide grin, smile, flat mouth, yawn), told apart by eyes and mouth down to 17 pixels; Bo's coral cap on top
function faceSvg(n, size = 44) { const eyes = n === 3 ? '<path d="M12 19 Q15 15 18 19 M26 19 Q29 15 32 19" stroke="#3a2a22" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
    : n === 0 ? '<path d="M11 20 L18 20 M26 20 L33 20" stroke="#3a2a22" stroke-width="2.8" stroke-linecap="round"/>' : '<circle cx="15" cy="19" r="2.6" fill="#3a2a22"/><circle cx="29" cy="19" r="2.6" fill="#3a2a22"/>';
  const mouth = n === 3 ? '<path d="M11 27 Q22 41 33 27 Z" fill="#7a2a2a"/>' : n === 2 ? '<path d="M13 28 Q22 35 31 28" stroke="#3a2a22" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : n === 1 ? '<path d="M14 31 L30 31" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/>' : '<ellipse cx="22" cy="32" rx="4.8" ry="6" fill="#7a2a2a"/>';
  return `<svg viewBox="0 0 44 44" width="${size}" height="${size}" aria-hidden="true"><circle cx="22" cy="23" r="19" fill="#f6c99a" stroke="#6b4a2a" stroke-width="2"/><path d="M5 17 Q22 -2 39 17 Z" fill="#f0705a"/>${eyes}${mouth}</svg>`; }
// a round token: the kind's colour round the edge, Bo's face in the middle, and the kind's picture sign at the top right
function tokenSvg(v, size = 52) { const c = KIND[v.kind].colour, face = faceSvg(v.smiles).replace(/<svg[^>]*>/, '').replace('</svg>', ''), sign = kindSvg(v.kind, 16, '#ffffff').replace(/<svg[^>]*>/, '').replace('</svg>', '');
  return `<svg viewBox="0 0 52 52" width="${size}" height="${size}" aria-hidden="true"><circle cx="26" cy="26" r="25" fill="${c}"/><circle cx="26" cy="26" r="20.5" fill="#fbf6ec"/><g transform="translate(5.5 5) scale(0.93)">${face}</g><circle cx="42" cy="10" r="9.5" fill="${c}" stroke="#fbf6ec" stroke-width="2"/><g transform="translate(34 2) scale(0.16)">${sign}</g></svg>`; }
// the painted picture of four dots, of which n are ringed
const dotsSvg = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 76 24" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<circle cx="${10 + i * 19}" cy="12" r="5.5" fill="#4a2e14"/>${i >= 4 - n ? `<circle cx="${10 + i * 19}" cy="12" r="9.5" fill="none" stroke="#4a2e14" stroke-width="2.6"/>` : ''}`).join('')}</svg>`;

// ---- the pale places outside the film, the windows and their tags -----------------------------------------------------------------------------
const PLACES = {};
for (const id of OUTSIDE) { const r = still(el('button', 'ring')); r.type = 'button'; r.setAttribute('aria-label', A[id].name); r.onclick = (e) => { e.stopPropagation(); placeClick(id); };
  const w = still(el('button', 'ring win')); w.type = 'button'; w.setAttribute('aria-label', A[id].name); w.hidden = true; w.onclick = (e) => { e.stopPropagation(); windowClick(PLACE_KIND[id]); };
  const tg = el('div', 'tag', `${kindSvg(PLACE_KIND[id], 22)}<span>${KIND[PLACE_KIND[id]].name}</span>`); tg.hidden = true;
  PLACES[id] = { ring: r, win: w, tag: tg, kind: PLACE_KIND[id] }; }

// ---- the wheel: a wooden board with four painted notches round a wheel with a yellow rim, on a post ---------------------------------------------
const NOTCH_A = [180, 225, 270, 315], WC = [176, 150], NOTCH_R = 118;
const dial = el('div', 'dial');
dial.innerHTML = `<svg class="board" viewBox="0 0 300 248" aria-hidden="true"><defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2c393"/><stop offset="1" stop-color="#c99f66"/></linearGradient></defs>
  <rect x="${WC[0] - 12}" y="${WC[1]}" width="24" height="${248 - WC[1]}" rx="4" fill="#8a6440"/><path d="M ${WC[0] - 160} ${WC[1] + 34} A 160 160 0 0 1 ${WC[0] + 160} ${WC[1] + 34} L ${WC[0] + 76} ${WC[1] + 34} A 76 76 0 0 0 ${WC[0] - 76} ${WC[1] + 34} Z" fill="url(#wd)" stroke="#8a6440" stroke-width="3"/>
  ${NOTCH_A.map((a) => { const r1 = 80, r2 = 92, c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180); return `<line x1="${WC[0] + c * r1}" y1="${WC[1] + sn * r1}" x2="${WC[0] + c * r2}" y2="${WC[1] + sn * r2}" stroke="#4a2e14" stroke-width="5" stroke-linecap="round"/>`; }).join('')}</svg>`;
const wheelEl = el('div', 'wheel', `<svg viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="72" fill="#ffcf3d" stroke="#1d2433" stroke-width="3"/><circle cx="75" cy="75" r="60" fill="#c9965a" stroke="#8a6440" stroke-width="3"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="75" y1="75" x2="${75 + Math.cos(i * Math.PI / 4) * 58}" y2="${75 + Math.sin(i * Math.PI / 4) * 58}" stroke="#a87b48" stroke-width="5"/>`).join('')}
  <circle cx="75" cy="75" r="22" fill="#a87b48" stroke="#6e4c2c" stroke-width="3"/><path d="M 75 63 L 136 75 L 75 87 Z" fill="#4a2e14"/><circle cx="75" cy="75" r="7" fill="#6e4c2c"/></svg>`, dial);
wheelEl.dataset.pressable = ''; wheelEl.setAttribute('role', 'slider'); wheelEl.setAttribute('aria-label', W.wheel[0]); wheelEl.dataset.instructTry = ''; still(wheelEl);
Object.assign(wheelEl.style, { left: `${WC[0] - 75}px`, top: `${WC[1] - 75}px` });
const notches = W.wheel.map((words, k) => { const b = el('button', 'notch', `${dotsSvg(k)}<span>${words}</span>`, dial); b.type = 'button'; b.dataset.instructTry = ''; const a = NOTCH_A[k] * Math.PI / 180;
  Object.assign(b.style, { left: `${WC[0] + Math.cos(a) * NOTCH_R}px`, top: `${WC[1] + Math.sin(a) * NOTCH_R}px`, transform: 'translate(-50%, -50%)' }); b.onclick = (e) => { e.stopPropagation(); if (dragMoved) return; turnTo(k, 'child'); }; return b; });
const putBack = still(btn(W.putBack, 'sun putback', () => putBubbleBack())); ov.append(putBack); putBack.hidden = true;

// ---- the rail, the lines above it, the test button, the list of tries ------------------------------------------------------------------------------
const rail = el('div', 'rail'); el('div', 'wood', '', rail); const railName = told(W.rail, 'name', rail); const holesEl = el('div', 'holes', '', rail);
const holes = Array.from({ length: 8 }, () => el('div', 'hole', '', holesEl));
const linesEl = el('div', 'lines'); linesEl.hidden = true;
const testBtn = still(btn(W.test, 'sun testbtn', () => giveHour())); ov.append(testBtn);
const triesEl = el('div', 'tries'); const triesHead = told(W.tried, '', triesEl), triesRow = el('div', 'row', '', triesEl); triesEl.hidden = true;
const useBtn = still(btn(W.useThis, 'sun use', () => useThisBubble())); triesEl.append(useBtn); useBtn.hidden = true;
const bub = el('div', 'bub'); bub.hidden = true;
const wipeEl = el('div', 'wipe'); const fadeEl = el('div', 'fade');

// ---- screen helpers ------------------------------------------------------------------------------------------------------------------------
const V = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (p) => { V.copy(p).project(cam); return [(V.x + 1) / 2 * view.clientWidth, (1 - V.y) / 2 * view.clientHeight]; };
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x, r.top + y]; };
const boxPx = (obj) => { BX.setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
const rectIn = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(), v = view.getBoundingClientRect(); return { x: r.left - v.left, y: r.top - v.top, w: r.width, h: r.height }; };
const overlap = (a, b) => (!a || !b) ? 0 : Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
// the middle of each pale place: the middle of its building, a little above the ground
const placeMid = {}; for (const id of OUTSIDE) { const g = ground.acts[id].g; BX.setFromObject(g); const c = BX.getCenter(new THREE.Vector3()); c.y = Math.min(Math.max(c.y, 1.9), 2.4); placeMid[id] = c; }
const jarsBox = () => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const k of KINDS) { const b = boxPx(tip.jarHit(k)); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h); } return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
const boFace = () => { const b = boxPx(bo.head); return { x: b.x, y: b.y, w: b.w, h: b.h }; };

// ---- the state of the level ------------------------------------------------------------------------------------------------------------------
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null };
const S = { mode: 'start', step: 'start', busy: false, wheel: 0, windows: [], swell: 1, childWheel: false, wheelPageDone: false, card: null, cardFor: null, shown: null, result: null,
  tests: 0, fairSaid: false, using: false, win: {}, standing: W.lookOut, ripple: null, endCam: null };
let lastPress = performance.now(), waitFrom = null, pagesLeftAt = null;
const pressed = () => { lastPress = performance.now(); };
const readyAgain = () => { if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); };
const firstActed = () => { if (C.firstAction === null) C.firstAction = pagesLeftAt === null ? 0 : Math.round((performance.now() - pagesLeftAt) / 100) / 10; };
const setStep = (name) => { S.step = name; document.body.dataset.step = name; };
// the record: bubble { wheel, windows, first: { smiles, found }, last: { smiles, found }, tries: [ { wheel, windows, smiles, found } ] }
const READY = { wheel: 2, windows: ['sport'], first: { smiles: 9, found: null }, last: { smiles: 18, found: 'Climbing Wall' }, tries: [] };
let REC = (() => { const f = readField(PART, null), g = f && typeof f === 'object' && !Array.isArray(f) ? f : {};
  const okTry = (t) => t && typeof t === 'object' && Number.isInteger(t.wheel) && t.wheel >= 0 && t.wheel <= 3 && Array.isArray(t.windows) && t.windows.every((k) => KIND_PLACE[k]);
  return { wheel: Number.isInteger(g.wheel) ? g.wheel : 0, windows: Array.isArray(g.windows) ? g.windows.filter((k) => KIND_PLACE[k]).slice(0, 2) : [], first: g.first || null, last: g.last || null,
    tries: Array.isArray(g.tries) ? g.tries.filter(okTry).map((t) => ({ wheel: t.wheel, windows: t.windows.slice(0, 2), smiles: t.smiles, found: t.found ?? null })) : [] }; })();
const save = () => writeField(PART, REC);
const hourOf = (t) => hour(BO.jars, BO.liking, { wheel: t.wheel, windows: t.windows });

// ---- the band ------------------------------------------------------------------------------------------------------------------------------
async function held(words) { busyFrom(); readyAgain(); setNext(null); await hold([].concat(words), { say: sayNow, tray: setTray, button: btn }); C.pages++; pressed(); }
const stand = (words) => { S.standing = words; sayNow(words); };
let bAgain = null, bFinish = null;
function resultTray() { bAgain = still(btn(W.again, 'sun', () => { pressed(); changeAgain(); })); bFinish = still(btn(W.finish, 'sun', () => { pressed(); C.moveOn++; theEnd(); }));
  setTray([bAgain, sp(), bFinish]); markNext(); }
// the next press of each state (BRIEF.md "The next press")
function markNext() { if (S.busy) return setNext(null);
  if (S.mode === 'card') return setNext(S.card && S.card.btn);
  if (S.mode === 'result') { const good = S.result && S.result.smiles >= 15 && S.result.found; return setNext(good ? bFinish : bAgain); }
  if (S.mode === 'set') { if (!S.windows.length) return setNext(null); return setNext(S.wheel > 0 ? testBtn : wheelEl); }
  setNext(null); }

// ---- laying out the furniture over the picture, every picture ---------------------------------------------------------------------------------
function layout() { const w = view.clientWidth, h = view.clientHeight;
  Object.assign(dial.style, { left: `${w - 300 - 16}px`   /* (round 4) 16 from the right edge, so "3 in 4 new" stands clear of it */, top: `${h - 248 - 74}px` });
  Object.assign(putBack.style, { left: `${w - 16 - putBack.offsetWidth}px`, top: `${h - 16 - putBack.offsetHeight}px` });
  if (S.mode === 'hour' || S.mode === 'end') return;
  for (const id of OUTSIDE) { const p = PLACES[id], [x0, y0] = scr(placeMid[id]), x = Math.max(63, Math.min(w - 63, x0)), y = Math.max(63, Math.min(h - 63, y0)); Object.assign(p.ring.style, { left: `${x}px`, top: `${y}px` });   // (round 4) every pale ring wholly inside the picture
    const wi = S.win[p.kind]; if (wi && wi.c) { const [cx, cy] = scr(wi.c), edge = wi.c.clone().addScaledVector(new THREE.Vector3().subVectors(wi.c, cam.position).cross(new THREE.Vector3(0, 1, 0)).normalize(), wi.r * wi.k), [ex, ey] = scr(edge), rr = Math.max(30, Math.hypot(ex - cx, ey - cy));
      Object.assign(p.win.style, { left: `${cx}px`, top: `${cy}px`, width: `${rr * 2 + 8}px`, height: `${rr * 2 + 8}px`, margin: `${-rr - 4}px 0 0 ${-rr - 4}px` });
      // (round 4) the window's name stands at its lower right edge; when that would leave the picture, it stands at the window's left edge instead
      { const tw2 = p.tag.offsetWidth || 90, th2 = p.tag.offsetHeight || 28, right = cx + rr * 0.62 + tw2 <= w - 12;
        Object.assign(p.tag.style, { left: `${Math.max(12, right ? cx + rr * 0.62 : cx - rr - tw2 + 4)}px`, top: `${Math.max(12, Math.min(h - th2 - 12, right ? cy + rr * 0.62 : cy + rr * 0.3))}px` }); } wi.px = { x: cx, y: cy, r: rr }; } }
  if (!bub.hidden) placeBubble(); }

// ---- the soap film: windows, swelling and ripples ---------------------------------------------------------------------------------------------
const winU = film.mat.uniforms.win.value;
function syncWindows() { S.windows.forEach((k, i) => { const wi = S.win[k]; const c = exitPoint(placeMid[KIND_PLACE[k]].toArray(), S.swell); wi.c = c;
    const d = c.distanceTo(new THREE.Vector3(...EYE)); wi.r = 65 * (2 * Math.tan(VFOV * Math.PI / 360) * d) / BASE_H; winU[i].set(c.x, c.y, c.z, wi.r * wi.k); });
  for (let i = S.windows.length; i < 2; i++) winU[i].set(0, 0, 0, 0); }
function swellTo(k, sec = 0.4) { const from = S.swell; return tw(sec, (u) => { const e = u < 1 ? 1 - Math.pow(1 - u, 3) : 1; S.swell = from + (k - from) * e; film.mesh.scale.set(S.swell, BUBBLE.h * S.swell, S.swell); syncWindows(); }); }
function ripple(at) { S.ripple = { p: at, t0: performance.now() }; snd.creak && 0; }
// the Tip post inside the bubble: as many arms point at open windows as the wheel's notch, the rest at the game tents
const tentAt = (id) => { const p = new THREE.Vector3(); ground.acts[id].g.getWorldPosition(p); return [p.x, p.z]; };
function aimPost() { const v = new THREE.Vector3(); post.root.getWorldPosition(v); const ang = ([x, z]) => Math.atan2(-(z - v.z), x - v.x);
  const out = [0, 1, 2].map((i) => (i < S.wheel && S.windows.length ? ang(tentAt(KIND_PLACE[S.windows[i % S.windows.length]])) : ang(tentAt(INSIDE[i]))));
  post.point(out); snd.creak(); }

// ---- looking outside: a click on a pale place ripples the film and opens its card ------------------------------------------------------------------
function placeClick(id) { if (S.busy || !['set', 'card', 'result'].includes(S.mode)) return tooEarly(); pressed(); firstActed();
  const k = PLACE_KIND[id]; if (S.win[k]) return windowClick(k);
  closeCard(); if (S.mode === 'result') clearResult();
  const ex = exitPoint(placeMid[id].toArray(), S.swell); if (ex) S.ripple = { p: ex, t0: performance.now() }; snd.pop(true); ground.acts[id].perform && ground.acts[id].perform();
  const words = cardWords(id, BO.jars), c = el('div', 'card'); const cv = el('canvas', '', '', c); cv.width = 604; cv.height = 300; snapshot(id, cv);
  el('p', '', '', c).textContent = words; const b = still(btn(W.openHere, 'sun', () => { pressed(); openWindow(k); })); c.append(b);
  c.addEventListener('click', (e) => e.stopPropagation());
  S.card = { el: c, btn: b, id }; S.mode = 'card'; setStep('outside'); placeCard(c, scr(placeMid[id]), id); stand(words); markNext();
  found(DISCOVERIES, 'bubble.outside', { at: pageXY(scr(placeMid[id])) }); }
function windowClick(k) { if (S.busy || !['set', 'card', 'result'].includes(S.mode)) return tooEarly(); pressed(); closeCard();
  const id = KIND_PLACE[k], c = el('div', 'card small'); const b = still(btn(W.closeThis, 'sun', () => { pressed(); closeWindow(k); })); c.append(b); c.addEventListener('click', (e) => e.stopPropagation());
  S.card = { el: c, btn: b, id, close: true }; S.mode = S.mode === 'result' ? 'result' : 'card'; placeCard(c, scr(placeMid[id]), id); setNext(b); }
function closeCard() { if (!S.card) return; S.card.el.remove(); S.card = null; if (S.mode === 'card') { S.mode = 'set'; markNext(); } }
// a card sits beside its place, on the side away from Bo where it can, and never over Bo's face, Tip's jars, the wheel, the rail, a button or a window
function placeCard(c, [px, py], id) { const w = view.clientWidth, h = view.clientHeight; c.style.left = '0px'; c.style.top = '0px'; c.style.transform = ''; const cw = c.offsetWidth, ch = c.offsetHeight;
  const keep = [boFace(), jarsBox(), rectIn(dial.querySelector('.wheel')), ...notches.map(rectIn), rectIn(rail), rectIn(testBtn), rectIn(putBack), rectIn(linesEl), ...Object.values(PLACES).filter((p) => !p.win.hidden && (!id || p !== PLACES[id])).map((p) => rectIn(p.win)), ...Object.entries(PLACES).filter(([pid, p]) => pid !== id && !p.ring.hidden).map(([, p]) => rectIn(p.ring)), rectIn(triesEl)].filter(Boolean);
  const boX = boFace().x + boFace().w / 2, away = px >= boX ? 1 : -1;
  const cand = [[px + away * 70 + (away < 0 ? -cw : 0), py - ch / 2], [px - away * 70 - (away < 0 ? 0 : cw), py - ch / 2], [px - cw / 2, py + 64], [px - cw / 2, py - 64 - ch], [16, 84], [w - 16 - cw, 84], [w / 2 - cw / 2, 84], [px - cw / 2, 250], [w / 2 - cw / 2, 250], [16, h - ch - 100]];
  let best = null; cand.forEach(([x, y], i) => { x = Math.max(12, Math.min(w - 12 - cw, x)); y = Math.max(84, Math.min(h - 12 - ch, y)); const r = { x, y, w: cw, h: ch }; const o = keep.reduce((sum, k) => sum + overlap(r, k), 0) + i * 40; if (!best || o < best.o) best = { x, y, o }; });
  Object.assign(c.style, { left: `${best.x}px`, top: `${best.y}px` }); }
// a clear picture of the place in colour, drawn by a second camera in front of it with the film taken away for that one picture
const SNAP = new Map();
function snapshot(id, cv) { const x = cv.getContext('2d'); if (SNAP.has(id)) { x.drawImage(SNAP.get(id), 0, 0, cv.width, cv.height); return; }
  const g = ground.acts[id].g, p = new THREE.Vector3(); g.getWorldPosition(p); const ry = g.rotation.y, n = [Math.sin(ry), Math.cos(ry)];
  const c2 = new THREE.PerspectiveCamera(44, canvas.width / canvas.height, 0.3, 300); c2.position.set(p.x + n[0] * 6.2, 2.2, p.z + n[1] * 6.2); c2.lookAt(p.x, id === 'climbingWall' ? 1.9 : 1.2, p.z); c2.updateMatrixWorld();
  film.mesh.visible = false; const hid = []; for (const v of [bo, wren, tip, ...extras]) { if (v.root.visible) { hid.push(v); v.root.visible = false; } }
  try { renderer.setRenderTarget(null); renderer.render(s.scene, c2); const W2 = canvas.width, H2 = canvas.height, cw = Math.min(W2, H2 * 2), sx = (W2 - cw) / 2; x.drawImage(canvas, sx, 0, cw, H2, 0, 0, cv.width, cv.height);
    const keep = document.createElement('canvas'); keep.width = cv.width; keep.height = cv.height; keep.getContext('2d').drawImage(cv, 0, 0); SNAP.set(id, keep); } catch (e) { /* the card still shows its words */ }
  film.mesh.visible = true; for (const v of hid) v.root.visible = true; }

// ---- windows ---------------------------------------------------------------------------------------------------------------------------------
async function openWindow(k, o = {}) { if (S.windows.includes(k)) { closeCard(); return; }
  if (S.windows.length >= 2) { closeCard(); stand(W.twoEnough); return; }
  if (!o.quiet) { C.decisions++; firstActed(); } closeCard(); if (S.mode === 'result' && !S.using) clearResult();
  S.windows.push(k); const wi = S.win[k] = { k: 0 }; syncWindows(); const p = PLACES[KIND_PLACE[k]]; p.ring.hidden = true; p.win.hidden = false; p.tag.hidden = false;
  sfx('pop'); setTimeout(() => snd.kind(k), 180); ambience.set({ bubble: false }); setStep('window'); putBack.hidden = false; aimPost(); markNext();
  const pop = tw(o.instant ? 0.01 : 0.4, (u) => { const c = 1.7; wi.k = u >= 1 ? 1 : 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); syncWindows(); });
  if (!o.quiet && S.mode !== 'result') stand(W.wheelPage);
  await pop; if (!o.quiet && !S.wheelPageDone) await wheelPage(); }
function closeWindow(k, o = {}) { if (!S.windows.includes(k)) return; if (!o.quiet) C.decisions++; closeCard(); if (S.mode === 'result' && !S.using) clearResult();
  S.windows = S.windows.filter((x) => x !== k); delete S.win[k]; syncWindows(); const p = PLACES[KIND_PLACE[k]]; p.ring.hidden = false; p.win.hidden = true; p.tag.hidden = true; snd.pop(true);
  if (!S.windows.length) { ambience.set({ bubble: true }); if (S.wheel > 0) turnTo(0, 'auto'); }
  putBack.hidden = !S.windows.length && S.wheel === 0; aimPost(); if (!o.quiet && S.mode === 'set') stand(S.windows.length ? W.wheelPage : W.lookOut); markNext(); }
function putBubbleBack() { if (S.busy) return; pressed(); for (const k of [...S.windows]) closeWindow(k, { quiet: true }); turnTo(0, 'auto'); putBack.hidden = true; if (S.mode === 'set') stand(W.lookOut); markNext(); }

// ---- the wheel: dragging round or clicking a notch ------------------------------------------------------------------------------------------------
let dragging = false, dragMoved = false;
const arrow = (deg) => { wheelEl.querySelector('svg').style.transform = `rotate(${deg}deg)`; };
const wheelCentre = () => { const r = wheelEl.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const nearestNotch = (deg) => { let best = 0, bd = 1e9; NOTCH_A.forEach((a, k) => { const d = Math.abs(((deg - a + 540) % 360) - 180); if (d < bd) { bd = d; best = k; } }); return best; };
function turnTo(k, by) { if (k === S.wheel) { arrow(NOTCH_A[k]); return; } if (!inTurn) queueMicrotask(armWheel);   /* the hand's own angle follows every other way of turning the wheel */
  if (k > 0 && !S.windows.length) { arrow(NOTCH_A[0]); dial.classList.remove('spring'); void dial.offsetWidth; dial.classList.add('spring'); snd.clack(); if (by === 'child') stand(W.nothingYet); return; }
  if (S.mode === 'result' && !S.using && by !== 'auto') clearResult();
  S.wheel = k; if (by === 'child') S.childWheel = true; arrow(NOTCH_A[k]); notches.forEach((b, i) => b.classList.toggle('on', i === k)); wheelEl.setAttribute('aria-label', W.wheel[k]);
  for (let i = 0; i < 2; i++) setTimeout(() => snd.clack(), i * 70); swellTo(1 + 0.045 * k); aimPost(); setStep('wheel');
  putBack.hidden = !S.windows.length && k === 0; if (by === 'child' && S.mode === 'set') stand(W.wheelPage); markNext(); }
// (engagement round, FF-6) the wheel is turned by hand: it follows the hand round and not across, a tone rises between two notches, and on release it comes to rest in the
// nearest notch. Every notch it passes changes the bubble at once, as before. A press without turning goes to the next notch, and a click on a notch goes there, as before
const canTurn = () => !S.busy && ['set', 'card', 'result', 'pages'].includes(S.mode) && !(S.mode === 'pages' && document.body.dataset.instruct !== 'try') && !demo;
const A0 = NOTCH_A[0], A3 = NOTCH_A[NOTCH_A.length - 1], onDial = (deg) => { let a = ((deg - 90) % 360 + 360) % 360; if (a < A0 - 20 || a > A3 + 20) { const over = Math.min(Math.abs(a - A3), 360 - Math.abs(a - A3)), under = Math.min(Math.abs(a - A0), 360 - Math.abs(a - A0)); a = under < over ? A0 - 20 : A3 + 20; } return a; };
let wheelTurn = null, tone = null, inTurn = false; const hushTone = () => { if (tone) tone.stop(); tone = null; };
function letWheel() { dragging = false; wheelEl.classList.remove('drag'); alive.holding(false); hushTone(); }
function armWheel() { if (wheelTurn) wheelTurn.stop(); letWheel();
  wheelTurn = turn({ view: wheelEl, hit: canTurn, next: () => canTurn() && nextEl === wheelEl, centre: wheelCentre, stops: NOTCH_A.map((a) => (a + 90) % 360), at: (NOTCH_A[S.wheel] + 90) % 360, click: false, sound: false,
    onHint: (h) => arrow(NOTCH_A[S.wheel] + h * 70),
    onAngle: (deg, { held: byHand }) => { const a = onDial(deg); if (byHand && !dragMoved) { dragMoved = true; }
      if (byHand) { if (!tone) tone = hum({ from: 170, to: 430 }); const k = nearestNotch(a); tone.set(Math.min(1, Math.abs(a - NOTCH_A[k]) / 22.5)); if (k !== S.wheel) { const shut = k > 0 && !S.windows.length; inTurn = true; turnTo(k, 'child'); inTurn = false; if (shut) { armWheel(); return; } } }
      else hushTone(); arrow(a); },
    onStop: (stop, i) => { inTurn = true; if (i !== S.wheel) turnTo(i, 'child'); inTurn = false; arrow(NOTCH_A[S.wheel]); if (!(i > 0 && !S.windows.length)) sfx('clack', { gain: 0.6 }); armWheel(); } }); }
wheelEl.addEventListener('pointerdown', (e) => { if (!canTurn()) return; e.preventDefault(); dragging = true; dragMoved = false; wheelEl.classList.add('drag'); alive.holding(true); pressed(); });
for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, () => { if (!dragging) return; dragging = false; setTimeout(() => { alive.holding(false); if (!dragMoved) { wheelEl.classList.remove('drag'); turnTo((S.wheel + 1) % 4, 'child'); } dragMoved = false; }, 0); });

// ---- step 4: the wheel page, shown when the first window opens ---------------------------------------------------------------------------------
const notchTip = (k, r = 52) => () => { const [cx, cy] = wheelCentre(), a = NOTCH_A[k] * Math.PI / 180; return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }; };
const notchAt = (k) => () => { const r = notches[k].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
let demo = false; const show = (k) => { demo = true; S.wheel = k; arrow(NOTCH_A[k]); notches.forEach((b, i) => b.classList.toggle('on', i === k)); snd.clack(); swellTo(1 + 0.045 * k, 0.25); aimPost(); };
async function wheelPage() { S.wheelPageDone = true; const mode0 = S.mode; S.mode = 'pages'; setStep('wheel-try'); alive.pages(true); setNext(null); const before = S.wheel;
  const r = await pages([{ say: [W.wheelPage], show: () => point(wheelEl, { pad: 14 }), hide: () => point(null),
    tryIt: { ready: () => S.childWheel && S.wheel > 0, showMe: async () => { C.pages++; await ghost([{ at: notchTip(before), ms: 600, press: true, hold: 260, then: () => show(before) }, { at: notchTip(1), ms: 420, then: () => show(1) }, { at: notchTip(2), ms: 420, then: () => show(2) },
      { at: notchTip(1), ms: 420, then: () => show(1) }, { at: notchTip(0), ms: 420, then: () => show(0) }, { at: notchAt(3), ms: 700, press: true, then: () => show(3) }, { at: notchAt(0), ms: 700, press: true, then: () => show(0) }]);
      demo = false; show(before); demo = false; armWheel(); } } }],
    { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.bubble.wheel' });
  alive.pages(false); point(null); S.mode = mode0 === 'pages' ? 'set' : mode0 === 'card' ? 'set' : mode0; if (S.mode !== 'result') S.mode = 'set'; setTray(S.mode === 'result' ? trayNow() : []); stand(W.wheelPage); setStep('wheel'); markNext(); void r; }
const trayNow = () => (bAgain && bFinish ? [bAgain, sp(), bFinish] : []);

// ---- steps 5 to 9: the test, Bo's hour, the result, the why card and what Tip learns -----------------------------------------------------------
const FEEL = ['yawn', 'flat', 'smile', 'grin'];
let shownVisits = null;
function setBusy(on) { S.busy = on; testBtn.disabled = false; if (on) { setNext(null); busyFrom(); } else { readyAgain(); markNext(); } }
function tooEarly() { if (S.busy && S.mode === 'hour') { snd.tick(); } }
const hideSetting = (on) => { for (const p of Object.values(PLACES)) { p.ring.style.visibility = on ? 'hidden' : ''; p.win.style.visibility = on ? 'hidden' : ''; p.tag.style.visibility = on ? 'hidden' : ''; }
  dial.style.visibility = on ? 'hidden' : ''; testBtn.style.visibility = on ? 'hidden' : ''; putBack.style.visibility = on ? 'hidden' : ''; triesEl.style.visibility = on ? 'hidden' : ''; };
function clearRail() { for (const h of holes) h.replaceChildren(); linesEl.hidden = true; linesEl.classList.remove('marked'); shownVisits = null; }
function clearResult() { if (S.mode !== 'result') return; S.mode = 'set'; S.result = null; S.shown = null; clearRail(); closeWhy(); useBtn.hidden = true; setTray([]); bAgain = bFinish = null; drawTries(); markNext(); }
function changeAgain() { if (S.busy) return; clearResult(); setStep('again'); stand(S.windows.length ? W.wheelPage : W.lookOut); markNext(); }
function placeBubble() { const f = boFace(); const bw = bub.offsetWidth, right = f.x + f.w + 14 + bw <= view.clientWidth - 16; bub.className = right ? 'bub' : 'bub r'; Object.assign(bub.style, { left: `${right ? f.x + f.w + 14 : Math.max(16, f.x - 14 - bw)}px`, top: `${Math.max(84, f.y - 4)}px` }); }
function boSays(text) { if (!text) { bub.hidden = true; return; } bub.textContent = text; bub.hidden = false; speakable(bub); placeBubble(); bo.talk(1.2); }
function dropToken(i, v, quick = false) { const t = el('button', `token${quick ? '' : ' drop'}`, tokenSvg(v), holes[i]); t.type = 'button'; t.setAttribute('aria-label', `${A[v.id].name}`); still(t); t.dataset.i = i;
  t.onclick = (e) => { e.stopPropagation(); tokenWhy(i); };
  const sm = el('div', 'sm', '', holes[i]); sm.innerHTML = '<i></i>'.repeat(v.smiles); if (!quick) { snd.clack(); if (v.smiles >= 3) setTimeout(() => snd.tink(v.smiles), 120); } return t; }
function showLines(r, marks = true) { linesEl.replaceChildren(); for (const l of r.lines) { const ln = told('', 'ln', linesEl); ln.innerHTML = `<span>${l.text}</span><span class="mark ${l.mark}">${MARK[l.mark]}</span>`; }
  linesEl.hidden = false; linesEl.classList.toggle('marked', marks); }
async function giveHour() { if (S.busy) return tooEarly(); if (!['set', 'card', 'result'].includes(S.mode)) return; pressed(); firstActed(); C.decisions++; closeCard();
  const repeat = S.tests > 0;
  if (repeat && !S.fairSaid) { S.fairSaid = true; S.mode = 'set'; clearRail(); setTray([]); await held([W.fair]); }
  if (S.mode === 'result') { S.mode = 'set'; S.result = null; }
  const h = hour(BO.jars, BO.liking, { wheel: S.wheel, windows: S.windows }), r = resultOf(h), trySet = { wheel: S.wheel, windows: S.windows.slice() };
  tip.setJars(BO.jars); clearRail(); useBtn.hidden = true; setTray([]); bAgain = bFinish = null; S.shown = null; drawTries();
  setStep('hour'); S.mode = 'hour'; setBusy(true); heldBreath(); S.lovedNew = false; alive.testing(true); hideSetting(true); sayNow(repeat ? [W.twice, W.watch] : [W.watch]);
  await playHour(h, repeat ? 0.5 : 1);
  // back in the bubble: the result, evidence first
  REC.tries.push({ ...trySet, smiles: h.smiles, found: h.found ? bare(h.found) : null }); if (!REC.first) REC.first = { smiles: h.smiles, found: h.found ? bare(h.found) : null }; save();
  S.tests++; S.shown = REC.tries.length - 1; showResult(h, r, { live: true });
  if (trySet.windows.length && trySet.wheel > 0) found(DISCOVERIES, 'bubble.test', { at: rectXY(rail) });
  if (h.smiles >= 15 && h.found) found(DISCOVERIES, 'bubble.widen', { at: pageXY([boFace().x + boFace().w / 2, boFace().y + boFace().h / 2]) });
  await tipLearns(h, r); }
const rectXY = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
async function playHour(h, k) { const dur = 1.25 * k; S.hourAt = 0;
  film.mesh.visible = false; for (const v of extras) v.root.visible = false; tip.root.visible = false; wren.root.visible = false; bo.hold && token3.removeFromParent();
  let run = 0, prevKind = null;
  for (let i = 0; i < h.visits.length; i++) { const v = h.visits[i]; S.hourAt = i; boSays(null);
    wipeEl.classList.remove('go', 'fast'); void wipeEl.offsetWidth; wipeEl.classList.add('go'); if (k < 1) wipeEl.classList.add('fast'); await wait(0.22 * k);
    const vv = visitView(ground, v.id); bo.stop(); bo.at(vv.bo[0], 0, vv.bo[1]); bo.face(vv.boFace); bo.look([vv.attraction[0], 1.2, vv.attraction[1]]); bo.feel('flat'); setCam(vv);
    await wait(0.25 * k); ground.acts[v.id].perform && ground.acts[v.id].perform(); snd.kind(v.kind);
    await wait(0.3 * k); bo.look([vv.eye[0], vv.eye[1], vv.eye[2]]); bo.feel(FEEL[v.smiles]); if (v.smiles === 3) bo.cheer(0.9 * k); else if (v.smiles === 2) bo.wave(0.7 * k); if (v.smiles === 0) snd.wah && 0;
    run = v.kind === 'games' && !v.isNew ? (prevKind === 'games' ? run + 1 : 1) : 0; prevKind = v.kind === 'games' && !v.isNew ? 'games' : v.kind;
    if (run === 3) boSays(W.gamesAgain); else if (v.isNew && v.smiles >= 3) boSays(W.loved); else if (v.isNew && v.smiles === 0) boSays(W.notForMe);
    dropToken(i, v); if (v.isNew && v.smiles >= 3 && !S.lovedNew) { S.lovedNew = true; loves(v); await wait(0.6); } await wait(Math.max(0.1, dur - 0.77 * k)); }
  await wait(0.35 * k); boSays(null);
  // back to the bubble, with the same soft wipe
  wipeEl.classList.remove('go', 'fast'); void wipeEl.offsetWidth; wipeEl.classList.add('go'); await wait(0.22);
  const [bx, bz] = spot(...AT.bo); bo.at(bx, 0, bz); bo.face(Math.atan2(EYE[0] - bx, EYE[2] - bz) + 0.55); bo.look([EYE[0], 1.0, EYE[2]]); setCam(CAM);
  film.mesh.visible = true; for (const v of extras) v.root.visible = true; tip.root.visible = true; wren.root.visible = true; hideSetting(false); S.hourAt = null; }
// (engagement round, FF-7) the first new thing in an hour that Bo loves: the place runs at half speed for half a second, he jumps with both arms up, and confetti in the colour of
// that kind of thing rises behind him. Once in each hour
const bursts = makeBursts(THREE, s.scene); let rate = 1, clock = null, hop = null;
function loves(v) { S.loves = (S.loves || 0) + 1; slow((q) => { rate = q; }, { rate: 0.5, sec: 0.5 }); bo.talk(0); bo.feel('grin'); bo.cheer(1.5); hop = { t: 0 }; const p = bo.root.position, away = new THREE.Vector3(p.x - cam.position.x, 0, p.z - cam.position.z).normalize(), side = new THREE.Vector3(-away.z, 0, away.x);
  // he fills the right of the picture, so the confetti goes up at both his sides, a little behind him: straight behind him nobody would see it
  for (const q of [-0.72, 0.72]) { const at = new THREE.Vector3(p.x, 1.0, p.z).addScaledVector(away, 0.7).addScaledVector(side, q); bursts.burst('confetti', at, { size: 'm', colour: [KIND[v.kind].colour, KIND[v.kind].colour, '#f4efe2'], unit: 1.7 * unitFor(cam, at, view, { person: 2.05 }) }); } }
function showResult(h, r, o = {}) { S.mode = 'result'; S.result = r; setStep('result'); shownVisits = h.visits; clearRail(); shownVisits = h.visits;
  h.visits.forEach((v, i) => dropToken(i, v, true)); for (const t of ov.querySelectorAll('.token')) t.classList.add('ringed');
  bo.feel(h.smiles >= 15 ? 'grin' : h.smiles >= 10 ? 'smile' : 'flat'); if (h.smiles >= 15) bo.cheer(1.2);
  showLines(r, false); stand(r.say); setTimeout(() => { if (S.result === r) { linesEl.classList.add('marked'); if (h.smiles >= 15 && h.found) { chime(); if (o.live) bright(); } else if (h.smiles <= 9) snd.wah(); } }, o.live ? 900 : 300);
  alive.testing(false); setBusy(false); resultTray(); drawTries(); }
// step 9: marbles fly from the tokens into Bo's jars on Tip; a jar that gains its first marbles is named
async function tipLearns(h, r) { const before = { ...BO.jars }, after = learn(BO.jars, h.visits), gained = KINDS.filter((k) => !(before[k] > 0) && after[k] > 0);
  const flights = []; h.visits.forEach((v, i) => { const n = v.smiles >= 3 ? 2 : v.smiles === 2 ? 1 : 0; for (let m = 0; m < n; m++) flights.push({ i, k: v.kind, m }); });
  const vr = view.getBoundingClientRect(); const marbles = flights.map((f, j) => { const e = el('div', 'marble'); e.style.background = KIND[f.k].colour; const hr = holes[f.i].getBoundingClientRect(); const x0 = hr.left - vr.left + 17, y0 = hr.top - vr.top + 17; e.style.transform = `translate(${x0}px, ${y0}px)`; return { e, x0, y0, f, j }; });
  const T0 = performance.now(); await tw(2, (u) => { for (const m of marbles) { const d = Math.min(1, Math.max(0, (u * 2 - m.j * 0.04) / 1.4)); const [tx, ty] = scr(tip.jarTop(m.f.k)); const x = m.x0 + (tx - 9 - m.x0) * d, y = m.y0 + (ty - 9 - m.y0) * d - Math.sin(d * Math.PI) * 120; m.e.style.transform = `translate(${x}px, ${y}px)`; m.e.style.opacity = d >= 1 ? 0 : 1; if (d >= 1 && !m.done) { m.done = true; snd.tink(m.j % 10); } } });
  void T0; for (const m of marbles) m.e.remove(); tip.setJars(after, true); if (S.result !== r) return;
  if (gained.length) { setStep('learns'); setTray([]); setNext(null); await held([W.learned(gained[0])]); if (S.result === r) { stand(r.say); resultTray(); setStep('result'); } } }
// step 8: the why card of one token
let whyEl = null;
function closeWhy() { if (whyEl) { whyEl.remove(); whyEl = null; triesEl.style.visibility = ''; } }
function tokenWhy(i) { if (S.busy || S.mode !== 'result' || !shownVisits) return; pressed(); closeWhy(); closeCard(); const v = shownVisits[i];
  const card = whyCard({ jars: BO.jars, mattered: v.isNew ? [] : v.kind, pick: v.id, parent: ov, at: [16, 84] }); whyEl = card.el || card; whyEl.addEventListener('click', (e) => e.stopPropagation());
  // the card stands beneath the top strip just right of Bo's face, at its full size (it may cover part of Tip's jars, which it shows itself);
  // only if there is no room there does it stand at the left, made a little smaller
  const f = boFace(), wv = whyEl.offsetWidth, x0 = f.x + f.w + 10;
  let left = 16, k = 1; if (x0 + wv <= view.clientWidth - 16) left = x0; else if (f.x - 28 < wv) k = Math.max(0.84, (f.x - 28) / wv);
  whyEl.style.transformOrigin = '0 0'; whyEl.style.transform = k < 1 ? `scale(${k})` : ''; Object.assign(whyEl.style, { left: `${left}px`, top: '84px' }); setStep('why'); sayNow(whyWords(v, i, shownVisits, S.windows)); }
view.addEventListener('click', (e) => { if (e.target.closest('.card, .ff-why, .ring, .token, .dial, .btn, .try')) return; if (whyEl) { closeWhy(); if (S.result) sayNow(S.result.say); setStep('result'); } if (S.card) { closeCard(); sayNow(S.standing); } });

// ---- step 10: the tries, each shown again and used again ----------------------------------------------------------------------------------------
function drawTries() { triesRow.replaceChildren(); triesEl.hidden = !REC.tries.length;
  REC.tries.forEach((t, i) => { const h = hourOf(t), b = el('button', `try${S.shown === i ? ' now' : ''}`, `<span class="toks">${h.visits.map((v) => faceSvg(v.smiles, 17)).join('')}</span><span class="set">${dotsSvg(t.wheel, 'dots')}${t.windows.map((k) => kindSvg(k, 16).replace('<svg', '<svg class="k"')).join('')}</span>`, triesRow);
    b.type = 'button'; b.setAttribute('aria-label', `${W.tried} ${i + 1}`); still(b); b.onclick = (e) => { e.stopPropagation(); showTry(i); }; });
  useBtn.hidden = !(S.mode === 'result' && S.shown !== null && !sameSet(REC.tries[S.shown]) ); }
const sameSet = (t) => !!t && t.wheel === S.wheel && t.windows.length === S.windows.length && t.windows.every((k) => S.windows.includes(k));
function showTry(i) { if (S.busy) return; pressed(); closeCard(); closeWhy(); const t = REC.tries[i], h = hourOf(t), r = resultOf(h); S.shown = i; setStep('earlier'); showResult(h, r); }
async function useThisBubble() { if (S.busy || S.shown === null) return; pressed(); const t = REC.tries[S.shown]; S.using = true;
  for (const k of [...S.windows]) if (!t.windows.includes(k)) closeWindow(k, { quiet: true });
  for (const k of t.windows) if (!S.windows.includes(k)) await openWindow(k, { quiet: true });
  turnTo(t.wheel, 'use'); S.using = false; drawTries(); markNext(); }

// ---- step 11: the end --------------------------------------------------------------------------------------------------------------------------
async function theEnd() { if (S.busy) return; closeCard(); closeWhy(); const kept = S.shown !== null ? REC.tries[S.shown] : null; setStep('end'); S.mode = 'end'; setBusy(true); setTray([]);
  const h = kept ? hourOf(kept) : null;
  if (kept) { REC.wheel = kept.wheel; REC.windows = kept.windows.slice(); REC.last = { smiles: kept.smiles, found: kept.found }; } save();
  // the kept bubble: its size is the kept wheel, its windows the kept windows
  S.using = true; for (const k of [...S.windows]) if (!kept || !kept.windows.includes(k)) closeWindow(k, { quiet: true }); if (kept) for (const k of kept.windows) if (!S.windows.includes(k)) await openWindow(k, { quiet: true, instant: true }); S.wheel = kept ? kept.wheel : 0; S.using = false;
  await swellTo(1 + 0.045 * S.wheel, 0.3);
  for (const e of [dial, testBtn, putBack, triesEl, rail, linesEl, ...Object.values(PLACES).flatMap((p) => [p.ring, p.win, p.tag])]) e.style.visibility = 'hidden'; useBtn.hidden = true; bub.hidden = true;
  // the camera moves back, with nothing held, until the whole bubble is seen from just outside it
  const c = new THREE.Vector3(BUBBLE.c[0], 0, BUBBLE.c[1]), back = new THREE.Vector3(EYE[0], 0, EYE[2]).sub(c).setY(0).normalize(), dist = BUBBLE.r * S.swell + 6.5;
  const END = { eye: [c.x + back.x * dist, 6.8, c.z + back.z * dist], at: [c.x - back.x * 3.0, 2.6, c.z - back.z * 3.0], fov: 50 };
  const from = { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov };
  const loved = kept && kept.found ? Object.keys(A).find((id) => bare(A[id].name) === kept.found) : null;
  // Bo goes to the new thing he loved, or back to the Pixel Tent; Wren can reach him if any window is open
  const target = loved ? ground.acts[loved].front : ground.acts.pixelTent.front; const [bx, bz] = [bo.root.position.x, bo.root.position.z];
  bo.walk([[bx, bz], [target[0], target[1]]], 2.2); bo.feel(loved ? 'grin' : 'smile');
  if (kept && kept.windows.length) { const [wx, wz] = [wren.root.position.x, wren.root.position.z]; wren.walk([[wx, wz], [target[0] - 0.9, target[1] + 0.5]], 1.9); }
  ambience.set({ bubble: !(kept && kept.windows.length) });
  await tw(2.6, (u) => { const e = u * u * (3 - 2 * u); setCam({ eye: from.eye.map((v, i) => v + (END.eye[i] - v) * e), at: from.at.map((v, i) => v + (END.at[i] - v) * e), fov: from.fov + (END.fov - from.fov) * e }); });
  S.endCam = END; film.mat.uniforms.pale.value = 0.62;
  const f = (h && kept) ? { windows: kept.windows, triedNew: h.triedNew, found: h.found } : null; sayNow(endWords(f)); jingle();
  setTimeout(() => { snd.kind('music'); ambience.set({ people: 120, stage: 'loop' }); }, 900);
  if (loved) setTimeout(() => { bo.cheer(3); wren.cheer && wren.cheer(3); }, 2400);
  try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  S.busy = false; readyAgain(); const b = btn(NEXT || W.playAgain, 'sun', () => { pressed(); C.moveOn++; try { if (FRAMED && NEXT) window.parent.postMessage({ festivalFrenzy: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } });
  setTray([sp(), b]); setNext(b); }

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
// PROUD-PLAN round 2 item 4: when Bo cheers or waves, his arms go up beside his head and never across his face (the shared people raise their arms
// forwards; seen from the front at Bo's visits that crosses his face). Read after his own tick: both arms raised is a cheer, the right one alone a wave.
function armsBeside(t) { const la = bo.LA.g.rotation.x, ra = bo.RA.g.rotation.x;
  if (la < -2.2 && ra < -2.2) { const k = Math.sin(t * 9) * 0.12; bo.LA.g.rotation.x = bo.RA.g.rotation.x = -0.25; bo.LA.g.rotation.z = 2.75 + k; bo.RA.g.rotation.z = -2.75 - k; }
  else if (ra < -2.2) { bo.RA.g.rotation.x = -0.25; bo.RA.g.rotation.z = -2.6 + Math.sin(t * 12) * 0.25; } }
s.tick = (t0, dt0) => { const dt = dt0 * rate; clock = clock === null ? t0 : clock + dt; const t = clock;   /* the level's own time, which loves() slows for a moment */
  ground.tick(t, dt); bursts.tick(dt); tip.tick(t, dt); post.tick && post.tick(t, dt); alive.tick(t, dt); for (const p of [bo, wren, ...extras]) p.tick(t, dt);
  if (hop) { hop.t += dt; bo.root.position.y = reduced() ? 0 : Math.abs(Math.sin(Math.min(1, hop.t / 0.75) * Math.PI * 2)) * 0.32; if (hop.t >= 0.75) { bo.root.position.y = 0; hop = null; } }
  armsBeside(t);
  film.mat.uniforms.t.value = t; const rp = film.mat.uniforms.rip.value; if (S.ripple) { const a = (performance.now() - S.ripple.t0) / 1000; if (a > 1.6) S.ripple = null; else rp.set(S.ripple.p.x, S.ripple.p.y, S.ripple.p.z, a); } else rp.w = 0;
  layout(); };

// ---- the instruction page (step 1) ------------------------------------------------------------------------------------------------------------
const jarRing = () => { const b = boxPx(tip.jarHit('games')), r = view.getBoundingClientRect(); return { x: r.left + b.cx, y: r.top + b.cy, w: Math.max(56, b.w + 26), h: b.h + 30 }; };
const filmRing = () => { const r = view.getBoundingClientRect(); return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.3, w: r.width * 0.74, h: r.height * 0.42 }; };
async function page1() { setStep('page-1'); S.mode = 'pages'; alive.pages(true); setNext(null);
  const r = await pages([{ say: [W.page1], show: () => point(() => (Math.floor(performance.now() / 2600) % 2 ? filmRing() : jarRing()), { pad: 0 }), hide: () => point(null) }],
    { say: sayNow, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.pages++; f(); }), seen: 'festival.bubble.told' });
  alive.pages(false); point(null); pagesLeftAt = performance.now(); return r; }
async function opening() { // Bo drops his token into the Pixel Tent's slot and sighs
  bo.face(bo.root.rotation.y - 0.9); await wait(0.7); bo.wave(0.5); await wait(0.45); token3.visible = false; snd.kind('games'); await wait(0.5); bo.face(bo.root.rotation.y + 0.9); bo.feel('flat'); snd.creak && snd.tick(); }

// ---- what a play script reads (window.fest) ----------------------------------------------------------------------------------------------------
const rectOf = (e) => { if (!e || e.hidden || e.closest('[hidden]') || getComputedStyle(e).visibility === 'hidden') return null; const r = e.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; };
const trayBtn = (words) => [...document.querySelectorAll('#tray button')].find((b) => b.textContent === words) || null;
armWheel();
window.fest = { loves: () => S.loves || 0, arrowAt: () => wheelEl.querySelector('svg').style.transform, counts: C, get step() { return S.step; }, get phase() { return S.mode; }, get busy() { return S.busy; }, record: () => readField(PART, null), wheel: () => S.wheel, windows: () => S.windows.slice(),
  words: () => $('say').textContent, lines: () => (linesEl.hidden ? [] : [...linesEl.children].map((l) => l.textContent)), result: () => (S.result ? { smiles: S.result.smiles, found: S.result.found, say: S.result.say, lines: S.result.lines.map((l) => l.text) } : null), tries: () => REC.tries.slice(), bubble: () => (bub.hidden ? '' : bub.textContent),
  jars: () => tip.count(), hourAt: () => S.hourAt,
  targets: () => ({ places: Object.fromEntries(OUTSIDE.map((id) => [id, rectOf(PLACES[id].ring)])), windows: Object.fromEntries(OUTSIDE.map((id) => [PLACE_KIND[id], rectOf(PLACES[id].win)])),
    openHere: rectOf(S.card && !S.card.close ? S.card.btn : null), closeThis: rectOf(S.card && S.card.close ? S.card.btn : null), wheel: rectOf(wheelEl), wheelCentre: (() => { const [x, y] = wheelCentre(); return { x, y }; })(),
    notchTips: NOTCH_A.map((a, k) => notchTip(k)()), notches: notches.map(rectOf), test: rectOf(testBtn), putBack: rectOf(putBack), tokens: holes.map((h) => rectOf(h.querySelector('.token'))), tries: [...triesRow.children].map(rectOf), use: rectOf(useBtn),
    again: rectOf(trayBtn(W.again)), finish: rectOf(trayBtn(W.finish)), next: rectOf(document.querySelector('#tray [data-instruct="next"], #tray [data-instruct="last"], #tray [data-instruct="hold"]')),
    showMe: rectOf(document.querySelector('#tray [data-instruct="showme"]')), skip: rectOf(document.querySelector('#tray [data-instruct="skip"]')), last: rectOf(trayBtn(NEXT || W.playAgain)),
    bo: (() => { const f = boFace(), r = view.getBoundingClientRect(); return { x: r.left + f.x + f.w / 2, y: r.top + f.y + f.h / 2 }; })(), pick: rectOf(document.querySelector('[data-press-pick]')) }),
  protect: () => ({ bo: boFace(), jars: jarsBox(), wheel: rectIn(wheelEl), rail: rectIn(rail), test: rectIn(testBtn), card: S.card ? rectIn(S.card.el) : null, why: whyEl ? rectIn(whyEl) : null, tries: rectIn(triesEl) }) };

// ---- starting the level, or one step of it (?at=) ---------------------------------------------------------------------------------------------
setScene(s); start(); glass(DISCOVERIES, { slip: 'top' }); showTitle(); drawTries(); arrow(NOTCH_A[0]); notches[0].classList.add('on'); aimPost();
const ready = (o = {}) => { S.mode = 'set'; S.wheelPageDone = true; pagesLeftAt = performance.now(); stand(W.lookOut); if (o.windows) for (const k of o.windows) openWindowNow(k); if (o.wheel) turnTo(o.wheel, 'auto'); markNext(); };
function openWindowNow(k) { S.windows.push(k); S.win[k] = { k: 1 }; syncWindows(); const p = PLACES[KIND_PLACE[k]]; p.ring.hidden = true; p.win.hidden = false; p.tag.hidden = false; putBack.hidden = false; ambience.set({ bubble: false }); aimPost(); }
async function runTest(wheel, windows, fast = false) { for (const k of [...S.windows]) closeWindow(k, { quiet: true }); for (const k of windows) openWindowNow(k); if (wheel) turnTo(wheel, 'auto');
  if (fast) { const h = hour(BO.jars, BO.liking, { wheel, windows }); REC.tries.push({ wheel, windows: windows.slice(), smiles: h.smiles, found: h.found ? bare(h.found) : null }); S.tests++; return h; } await giveHour(); }
async function begin() { await wait(0.1);
  const LOOK = QS.get('look'); if (LOOK && A[LOOK]) { S.mode = 'hour'; hideSetting(true); film.mesh.visible = false; tip.root.visible = false; wren.root.visible = false; for (const v of extras) v.root.visible = false;
    const vv = visitView(ground, LOOK); bo.at(vv.bo[0], 0, vv.bo[1]); bo.face(vv.boFace); bo.look([vv.eye[0], vv.eye[1], vv.eye[2]]); bo.feel('grin'); setCam(vv); setStep(`look-${LOOK}`); sayNow(W.watch); return; }
  switch (AT_) {
    case 'bubble': ready(); return;
    case 'outside': ready(); placeClick('climbingWall'); return;
    case 'window': ready({ windows: (QS.get('win') || 'sport').split(',') });   /* ?win=making,music (address only) opens other windows for a picture */ stand(W.wheelPage); return;
    case 'wheel-try': S.mode = 'set'; openWindowNow('sport'); await wheelPage(); return;
    case 'wheel': ready({ windows: ['sport'], wheel: 2 }); stand(W.wheelPage); return;
    case 'hour': ready({ windows: ['music', 'making'], wheel: 3 }); giveHour(); return;
    case 'result': case 'learns': ready({ windows: ['sport'], wheel: 2 }); S.fairSaid = true; await giveHour(); return;
    case 'why': { ready({ windows: ['sport'], wheel: 2 }); S.fairSaid = true; const h = hour(BO.jars, BO.liking, { wheel: 2, windows: ['sport'] }); S.tests = 1; showResult(h, resultOf(h)); await wait(0.5); tokenWhy(2); return; }
    case 'again': ready(); await runTest(0, [], true); await runTest(3, ['music', 'making'], true); ready(); S.fairSaid = true; for (const k of [...S.windows]) closeWindow(k, { quiet: true }); openWindowNow('sport'); turnTo(2, 'auto'); drawTries(); stand(W.wheelPage); setStep('again'); markNext(); return;
    case 'earlier': ready(); await runTest(0, [], true); await runTest(3, ['music', 'making'], true); await runTest(2, ['sport'], true); S.fairSaid = true; drawTries(); showTry(0); return;
    case 'end': ready(); await runTest(0, [], true); await runTest(2, ['sport'], true); showTry(1); await theEnd(); return;
    case 'page-1': default: { await opening(); const r = await page1(); if (r === 'cancelled') return; S.mode = 'set'; setStep('bubble'); stand(W.lookOut); readyAgain(); markNext(); }
  } }
begin();
