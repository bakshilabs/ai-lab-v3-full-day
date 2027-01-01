// Rocket Base's creative play, "Rocket Workshop and Flight Playground" (../../game/PART-2-PLAN.md, section 9). The child builds a foam rocket and flies it over the beach with one
// stick. Nothing is asked, counted, timed or judged. The place is scene.js, the rocket craft.js, the flight flight.js and the words words.js.
// The saved world is rocketbase.creative.v1: { v, nose, fins, body, trim, patch, trail, pad }. A flight is not a change: the rocket is on its stand whenever the page opens.
// It never writes to the mission's record, its discoveries or its rewards.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, canvas, cam, view, QS, SPEED, project } from '../../../level-kit/stage.js';
import { beep } from '../../../level-kit/sound.js';
import { chord } from '../../../engage/sound.js';   // (engagement round) the recorded tune is kept for the reward
import { creativeFrame, invite } from '../../../explorer/creative.js';
import { REWARDS } from '../../game/rewards-data.js';
import { alive } from '../../base/alive.js';
import { sfx } from '../../base/base-sound.js';
import { patchTexture, PATCHES } from '../../base/rocket.js';
import * as S from './scene.js';
import { makeFlight, STAND_X, STANDS } from './flight.js';
import { BODY } from './craft.js';
import { C } from './words.js';

const { B, s, BANDS, PZ } = S, KEY = 'rocketbase.creative.v1', REC = 'rocketbase.v1', SHOT = QS.get('shot'), FRAMED = window.parent !== window, ease = (k) => k * k * (3 - 2 * k);
window.base = B; setPlace({ number: 12, town: 'Rocket Base', level: '', label: '' }); document.body.insertAdjacentHTML('beforeend', '<div id="fade"></div>');
const TRIMS = Object.keys(BANDS), BODIES = Object.keys(BODY);

// ---- the world as it is saved and as it is built ----
const W = { nose: 0, fins: 1, body: 'white', trim: 'coral', patch: 'kestrel', trail: 0, pad: 1 }, F = makeFlight({ floor: S.floor }), K = S.rocket;
const read = () => ({ v: 1, ...W }), int = (v, m, d) => (Number.isInteger(v) && v >= 0 && v <= m ? v : d), one = (v, list, d) => (list.includes(v) ? v : d);
function write(d) { const q = d && typeof d === 'object' ? d : {}; job++; acts.length = 0; Object.assign(W, { nose: int(q.nose, 2, 0), fins: int(q.fins, 2, 1), body: one(q.body, BODIES, 'white'), trim: one(q.trim, TRIMS, 'coral'), patch: one(q.patch, PATCHES, 'kestrel'), trail: int(q.trail, 2, 0), pad: int(q.pad, 3, 1) });
  S.setPad(W.pad); S.padFlag(BANDS[W.trim]); dress(); home(); if (frame) draw(); }
function dress() { K.set(W); S.trail.set(W.trail, BANDS[W.trim]); }
// the first world, and the world after "Start again": the colour and the patch of the child's Kestrel
function firstWorld() { let p = {}; try { const r = JSON.parse(localStorage.getItem(REC) || '{}'); p = (r && r.patch) || {}; } catch (e) { p = {}; } return { v: 1, nose: 0, fins: 1, body: 'white', trim: one(p.colour, TRIMS, 'coral'), patch: one(p.patch, PATCHES, 'kestrel'), trail: 0, pad: 1 }; }

// ---- the clock of the play: steps of a sixtieth of a second, and small acts over time ----
const STEP = 1 / 60; let simT = 0, acc = 0, PAUSED = false, job = 0; const acts = [], act = (sec, fn) => new Promise((res) => acts.push({ t0: simT, d: sec, fn, res }));
function runActs() { for (const a of [...acts]) { const k = Math.min(1, (simT - a.t0) / a.d); a.fn(k); if (k >= 1) { const i = acts.indexOf(a); if (i >= 0) acts.splice(i, 1); a.res(); } } }

// ---- the rocket in the picture ----
const POSE = { lean: 0, hop: 0, spin: 0 };
function place() { K.root.position.set(F.x, F.y + POSE.hop, PZ); K.root.rotation.set(0, 0, -POSE.lean); }
function home(keep = false) { F.ready(); POSE.lean = POSE.hop = 0; if (keep) S.trail.stop(); else S.trail.clear(); S.reel(false); S.breeze(0); place(); }

// ---- Florence's band ----
const told = new Set(), say = (id) => { if ($('say').textContent !== C[id]) says([C[id]]); }, once = (id) => { if (!told.has(id)) { told.add(id); say(id); return true; } return false; };

// ---- the two views, cut with a fade ----
let frame = null, MODE = 'invite', busyView = false, launched = false, sticked = false, seenPlay = false; const pause = (ms) => new Promise((r) => setTimeout(r, ms / SPEED));
async function go(v) { if (busyView || MODE === v) return; busyView = true; $('fade').classList.remove('gone'); await pause(200); MODE = v; picking(false); S.trail.clear(); K.edge(v === 'play'); if (v === 'shop') { job++; acts.length = 0; home(); } S.setView(v); draw(); if (v === 'shop') says([]); else { if (!seenPlay) { seenPlay = true; say('C-say-fly'); } else says([]); } $('fade').classList.add('gone'); await pause(200); busyView = false; }

// ---- the band's tools ----
const el = (cls, ...kids) => { const d = document.createElement('div'); d.className = cls; d.append(...kids); return d; }, INK = '#1d2438';
let tab = 'shape', tool = false; const svg = (inner, box = '0 0 64 50') => `<svg viewBox="${box}" aria-hidden="true">${inner}</svg>`;
const PIC = {
  nose: (c) => ['M32 5L47 43H17Z', 'M17 43C17 16 47 16 47 43Z', 'M32 12L46 45H18Z'].map((d, i) => svg(`<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${i === 2 ? `<circle cx="32" cy="8" r="5" fill="${c}" stroke="${INK}" stroke-width="3"/>` : ''}`)),
  fins: (c, b) => ['M24 26L11 34V42H24ZM40 26L53 34V42H40Z', 'M24 12L6 38V48L24 40ZM40 12L58 38V48L40 40Z', null].map((d, i) => svg(`<path d="M26 40H38L41 47H23Z" fill="#30343e"/>${d ? '' : `<circle cx="17" cy="30" r="12.5" fill="${c}" stroke="${INK}" stroke-width="3"/><circle cx="47" cy="30" r="12.5" fill="${c}" stroke="${INK}" stroke-width="3"/>`}<path d="M24 3H40V41H24Z" fill="${b}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${d ? `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` : ''}`)),
  trail: (c) => { const n = `<path d="M32 4H52V24H32Z" fill="none"/><path d="M34 2h16v16H34z" fill="#fbfaf5" stroke="${INK}" stroke-width="3"/><path d="M37 18h10l3 7H34z" fill="#30343e"/>`; return [`${n}${[[42, 36, 8], [35, 48, 9], [47, 52, 9], [40, 66, 10], [28, 62, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#8a96aa" stroke-width="2"/>`).join('')}`, `${n}${[-9, 0, 9].map((x) => `<path d="M${42 + x} 27c-9 9 9 15 0 24s6 12 0 22" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M${42 + x} 27c-9 9 9 15 0 24s6 12 0 22" fill="none" stroke="${c}" stroke-width="4.6" stroke-linecap="round"/>`).join('')}`, `${n}${[[42, 35, 7], [30, 46, 9], [50, 51, 8], [38, 64, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6f5ff" stroke="#4a7fae" stroke-width="2.4"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="2" fill="#fff"/>`).join('')}`].map((q) => svg(q, '0 0 84 76')); } };
function choice(cls, on, fn, inner, word, name) { const b = btn('', `${cls}${on ? ' on' : ''}`, () => { if (!b.classList.contains('on')) fn(); }); b.innerHTML = inner; if (word) { const w = document.createElement('span'); w.textContent = word; b.append(w); } if (name) b.dataset.pick = name; b.setAttribute('aria-pressed', !!on); return b; }
const patchPic = {}; for (const n of PATCHES) patchPic[n] = patchTexture(n).image.toDataURL();
function choices() { const c = BANDS[W.trim], b = BODY[W.body];
  if (tab === 'shape') { const n = PIC.nose(c), f = PIC.fins(c, b); return el('rows', el('row', ...n.map((q, i) => choice('plateb', W.nose === i, () => part('nose', i), q, C[`C-nose-${i}`], `nose-${i}`))), el('row', ...f.map((q, i) => choice('plateb', W.fins === i, () => part('fins', i), q, C[`C-fin-${i}`], `fins-${i}`)))); }
  if (tab === 'trail') { const p = PIC.trail(c); return el('rows', el('row tall', ...p.map((q, i) => choice('plateb', W.trail === i, () => part('trail', i), q, C[`C-trail-${i}`], `trail-${i}`)))); }
  const word = (t) => { const w = document.createElement('b'); w.textContent = t; return w; }, dot = (what, v, look) => { const q = choice('rnd', W[what] === v, () => part(what, v), `<i style="${look}"></i>`, '', `${what}-${v}`); return q; };
  return el('rows', el('row', word(C['C-paint-body']), ...BODIES.map((k) => dot('body', k, `background-color:${BODY[k]}`))), el('row', word(C['C-paint-trim']), ...TRIMS.map((k) => dot('trim', k, `background-color:${BANDS[k]}`)), el('gapw'), ...PATCHES.map((k) => dot('patch', k, `background-image:url(${patchPic[k]});border-color:transparent`)))); }
const LANDINGS = ['C-say-stand', 'C-say-flop', 'C-say-splash', 'C-say-pad'];   // what Florence says about a landing goes when the rocket leaves that place
let bigBtn = null, stick = null;
function draw() { if (MODE === 'invite' || !frame) return; document.body.dataset.view = MODE; const next = (b, on) => { b.classList.toggle('next', on); return b; };
  if (MODE === 'shop') { const tabs = el('tabs', ...['shape', 'paint', 'trail'].map((k) => { const b = btn(C[`C-tab-${k}`], `tab${tab === k ? ' on' : ''}`, () => { if (tab !== k) { tab = k; draw(); say('C-say-open'); } }); b.dataset.tab = k; return b; })); bigBtn = null; setTray([tabs, choices(), next(btn(C['C-to-fly'], 'big fly', () => go('play')), !seenPlay), frame.leaveButton]); return; }
  const onStand = F.phase === 'ready' || (F.phase === 'stand' && F.kind === 'stand'), air = F.phase === 'fly' || F.phase === 'reel'; if ((air || F.phase === 'ready') && LANDINGS.some((k) => $('say').textContent === C[k])) says([]); if (air && $('say').textContent === C['C-say-sky']) says([]); if (!stick) stick = makeStick(); stick.el.querySelector('.knob').classList.toggle('next', launched && !sticked);
  const mover = btn(C['C-tool-pad'], `mover${tool ? ' on' : ''}`, () => picking(!tool)); mover.dataset.tool = 'pad'; if (air) mover.style.visibility = 'hidden'; const shop = btn(C['C-to-shop'], 'shop', () => go('shop'));
  bigBtn = onStand ? next(btn(C['C-launch'], 'big launch', launch), !launched) : btn(C['C-back'], 'big back', back); if (F.phase === 'reel') bigBtn.style.visibility = 'hidden'; setTray([el('stack', shop, mover), stick.el, bigBtn, frame.leaveButton]); }

// ---- the workshop: Gus fits a part, Priya rolls a colour on ----
async function part(what, v) { W[what] = v; const paint = ['body', 'trim', 'patch'].includes(what); frame.changed(); draw(); if (what === 'fins') say(`C-fin-say-${v}`); const id = ++job; acts.length = 0; POSE.hop = 0; place(); K.set(W); if (what === 'trim') S.padFlag(BANDS[W.trim]); S.trail.set(W.trail, BANDS[W.trim]); const who = paint ? S.priya : S.gus; S.gus.pose('hold'); S.priya.pose('clip'); setTimeout(() => sfx(paint ? 'roll' : 'ratchet'), 120);
  await act(1, (k) => { if (id !== job) return; const arm = paint ? who.LA : who.RA; arm.rotation.x = -1.3 - Math.sin(k * Math.PI * 3) * 0.55; who.look([F.x, F.y + 2, PZ]); if (k > 0.72) { POSE.hop = Math.sin((k - 0.72) / 0.28 * Math.PI) * 0.3; } place(); if (what === 'trail') S.trail.demo = k < 0.9; }); S.trail.demo = false; if (id !== job) return; who.pose(paint ? 'clip' : 'hold').look(null); POSE.hop = 0; place(); beep(784, 0.09); }

// ---- the landing pad's tool ----
function picking(on) { if (on && F.phase === 'fly') return; tool = on; S.pickPads(on, (i) => { W.pad = i; const under = Math.abs(F.x - S.SPOTS[i]) < 2.4 || F.kind === 'pad' || F.kind === 'raft'; S.setPad(i); if (under && F.phase !== 'ready') { S.trail.stop(); settle(); } beep(784, 0.09); sfx('thud'); frame.changed(); picking(false); }); draw(); }
// the pad was moved from under the rocket, or under it: it stands, lies or floats on what is there now
function settle() { const f = S.floor(F.x); F.y = f.y; F.kind = f.kind; if (f.kind === 'sea') { F.phase = 'float'; POSE.lean = 0; } else if (F.phase === 'float') F.phase = 'stand'; if (F.phase === 'flop') { POSE.lean = Math.sign(POSE.lean || 1) * Math.PI / 2; } place(); }

// ---- the stick ----
const stickAt = { sx: 0, sy: 0 };
function makeStick() { const ring = el('stick', el('knob')), knob = ring.firstChild; ring.id = 'stick'; knob.dataset.pressable = ''; const R = 66, K0 = 28, REACH = R - K0 - 3; let id = null;
  const at = (e) => { const r = ring.getBoundingClientRect(); let x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2); const d = Math.hypot(x, y); if (d > REACH) { x *= REACH / d; y *= REACH / d; } knob.style.setProperty('--kx', `${x}px`); knob.style.setProperty('--ky', `${y}px`); stickAt.sx = x / REACH; stickAt.sy = Math.max(0, -y / REACH); };
  const off = () => { if (id === null) return; id = null; ring.classList.remove('held'); knob.style.setProperty('--kx', '0px'); knob.style.setProperty('--ky', '0px'); stickAt.sx = stickAt.sy = 0; };
  ring.addEventListener('pointerdown', (e) => { if (e.button !== 0 || PAUSED) return; const r = ring.getBoundingClientRect(); if (Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) > R) return; e.preventDefault(); id = e.pointerId; try { ring.setPointerCapture(id); } catch (x) { /* fine */ } ring.classList.add('held'); if (tool) picking(false); at(e); if (launched && !sticked) { sticked = true; knob.classList.remove('next'); if ($('say').textContent === C['C-say-fly']) says([]); } });
  addEventListener('pointermove', (e) => { if (id === null || e.pointerId !== id) return; if (!(e.buttons & 1)) { off(); return; } at(e); }); for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, off); return { el: ring, off }; }

// ---- the flight ----
async function launch() { const here = F.phase === 'ready' || (F.phase === 'stand' && F.kind === 'stand'); if (!here || MODE !== 'play' || launching) return; launching = true; picking(false); const id = ++job; F.ready(); POSE.lean = 0; place(); bigBtn.style.visibility = 'hidden'; let gone = false;
  await act(0.45, (k) => { S.stamp(k); if (k > 0.55 && !gone && id === job) { gone = true; sfx('pomp'); setTimeout(() => sfx('rise'), 90); F.launch(); launched = true; draw(); } }); S.stamp(0); launching = false; }
let launching = false;
function back() { if (!['flop', 'float', 'stand', 'fly'].includes(F.phase) || MODE !== 'play') return; picking(false); const id = ++job, a = [F.x, F.y + (F.phase === 'flop' ? 0 : 0)], l0 = POSE.lean; F.phase = 'reel'; stick.off(); S.trail.stop(); draw(); sfx('ratchet'); S.wen.pose('stick');
  act(1, (k) => { if (id !== job) return; const e = ease(k); F.x = a[0] + (STAND_X - a[0]) * e; F.y = a[1] + (S.STAND_Y - a[1]) * e + Math.sin(e * Math.PI) * 2.2; POSE.lean = l0 * (1 - e); place(); S.reel(true); }).then(() => { if (id !== job) return; S.wen.pose('pocket'); home(true); sfx('thunk'); draw(); if (anyLanding) once('C-say-sky'); }); }
function flop(was) { const id = job, dir = Math.sign(was.vx) || 1, x0 = F.x, y00 = F.y, x1 = x0 + dir * 0.9; let hit = false; const gy = (x) => Math.max(S.floor(x).y === S.STAND_Y ? S.groundAt(x, PZ) : S.floor(x).y, S.SEA_Y), a = gy(x1), b = gy(x1 + dir * 3.4), tilt = Math.PI / 2 + Math.atan2(a - b, 3.4) * 1, y1 = a + 0.46; sfx('slide');
  act(1.15, (k) => { if (id !== job || F.phase !== 'flop') return; const e = Math.min(1, k / 0.55); POSE.lean = dir * tilt * e * e; F.x = x0 + (x1 - x0) * e; F.y = y00 + (y1 - y00) * e * e; if (e >= 1) { if (!hit) { hit = true; sfx('flumpf'); B.cat.awake = 2; } const q = (k - 0.55) / 0.45; POSE.hop = Math.sin(q * Math.PI) * 0.45 * (1 - q * 0.3); POSE.lean = dir * (tilt - Math.sin(q * Math.PI) * 0.16); } if (k >= 1) POSE.hop = 0; place(); }); }
let anyLanding = false; const glad = (sec) => { const id = job; act(sec, () => {}).then(() => { if (id === job && MODE === 'play') { S.gus.cheer(0.8); S.priya.cheer(0.8); } }); };   // Gus and Priya answer a flop and a splash too
function landed(e) { const before = anyLanding; anyLanding = true; stick.el.classList.contains('held'); S.breeze(0); if (e.type === 'stand') { sfx('thud'); const id = job; act(0.4, (k) => { if (id !== job || F.phase !== 'stand') return; POSE.hop = Math.sin(k * Math.PI) * 0.22; POSE.lean *= 0.8; if (k >= 1) POSE.hop = POSE.lean = 0; place(); });
    if (e.kind === 'pad') { S.padGlad(); chord({ size: 'l' }); S.gus.cheer(1.7); S.priya.cheer(1.7); once('C-say-pad'); } else if (!(e.kind === 'stand' && before && once('C-say-sky'))) once('C-say-stand'); }
  else if (e.type === 'flop') { flop(e.was); glad(0.64); once('C-say-flop'); } else { glad(0.6); sfx('splash'); burst(F.x, S.SEA_Y); once('C-say-splash'); } counts[e.type]++; draw(); }
const counts = { stand: 0, flop: 0, splash: 0 };
function burst(x, y) { for (let i = 0; i < 12; i++) { const a = Math.PI * (0.15 + 0.7 * i / 11); S.trail.puffs.puff(x, y + 0.2, PZ, 1, 0.5, [Math.cos(a) * 5, Math.sin(a) * 5, 0]); } }
function flying(dt) { const x0 = F.x, y0 = F.y, e = F.step(dt, stickAt.sx, stickAt.sy, W.fins); if (F.phase === 'fly') { const want = Math.max(-22, Math.min(22, F.vx * 4)) * Math.PI / 180; POSE.lean += (want - POSE.lean) * Math.min(1, dt * 10); POSE.hop = 0; if (F.breeze) S.breeze(F.breeze); else S.breeze(0); touch(x0, y0); }
  if (e) { if (e.type === 'off') { sfx('pomp'); launched = true; draw(); } else landed(e); } if (F.phase === 'fly' || e) place(); if (F.phase === 'float') { F.y = S.SEA_Y - 1.15 + Math.sin(simT * 2.1) * 0.14; POSE.lean = Math.sin(simT * 1.5) * 0.09; place(); } }
function touch() { for (const b of S.balloons) if (Math.abs(F.x - b.x) < 1.25 && F.y < b.h + 0.6 && F.y + 4 > b.h - 0.6 && b.swing(Math.sign(F.vx) || 1)) { b.paint(BANDS[W.trim]); boing(); } for (const g of B.gulls.list.slice(0, 2)) if (g.hop <= 0 && Math.hypot(F.x - g.home[0], F.y - g.home[1]) < 2 && Math.hypot(F.vx, F.vy) > 1) { g.hop = 0.5; } }
function boing() { beep(330, 0.12, 'sine', 0.07); setTimeout(() => beep(247, 0.2, 'sine', 0.06), 90); }

// ---- everything answers the mouse ----
const A = alive(B, { camera: cam, canvas, busy: () => tool || MODE === 'invite' });
for (const b of S.balloons) A.add(b.hit, () => { if (b.swing(Math.random() < 0.5 ? 1 : -1)) boing(); return null; }); A.add(K.hit, () => { if (F.phase === 'fly' || F.phase === 'reel' || F.phase === 'flop') return 'flop'; const id = job; act(0.4, (k) => { if (id !== job || !['ready', 'stand', 'float'].includes(F.phase)) return; POSE.hop = Math.sin(k * Math.PI) * 0.25; if (k >= 1) POSE.hop = 0; place(); }); return 'pop'; });
A.add(S.pad.children.find((m) => m.isMesh && m.geometry.type === 'CylinderGeometry'), () => { S.padGlad(); return 'ding'; });

// ---- one moment ----
s.tick = (t, dt0) => { if (PAUSED) { S.tick(simT, 0); return; } const dt = Math.min(0.1, dt0) * SPEED; acc += dt; let n = 0; while (acc >= STEP && n++ < 60) { acc -= STEP; simT += STEP; runActs(); if (MODE === 'play') flying(STEP); }
  A.tick(dt0); S.tick(simT, dt); const puff = F.phase === 'fly' && (stickAt.sy > 0.1 || F.air < 1); const c = Math.cos(POSE.lean), sn = Math.sin(POSE.lean); S.trail.tick(dt, { on: puff || !!S.trail.demo, x: F.x, y: F.y + POSE.hop, z: PZ, vx: F.vx, vy: F.vy, stream: S.trail.demo ? 0 : null, sky: MODE === 'play' }); const air = F.phase === 'fly', fl = air ? S.floor(F.x) : null; S.under(air ? F.x : 0, air, air ? F.y - fl.y : 0); S.padOver(air && fl.kind === 'pad'); if (MODE === 'play') S.watch([F.x + sn * 2, F.y + c * 2, PZ]); };

// ---- opening, leaving, and what the play scripts read ----
const leave = () => { frame.close(); if (FRAMED) window.parent.postMessage({ rocketBase: 'left', part: 'playground' }, '*'); else location.href = '../../game/index.html'; };
function ends() { frame.leaveButton.classList.remove('sun', 'next'); frame.leaveButton.classList.add('leave'); view.append(el('corner2', frame.undoButton, frame.resetButton)); }
window.playground = { C, F, W, S, counts, read, mode: () => MODE, tool: () => tool, stick: stickAt, state: () => ({ mode: MODE, phase: F.phase, kind: F.kind, x: F.x, y: F.y, vx: F.vx, vy: F.vy, pad: W.pad, busy: busyView || launching, seen: [K.noses.findIndex((g) => g.visible), K.fins.findIndex((g) => g.visible)] }), pause: (on) => { PAUSED = on; }, leave: () => leave(), first: () => !!frame && $('fade').classList.contains('gone'),
  disc: (i) => project(...S.discSpot(i), canvas.getBoundingClientRect()), at: (x, y) => project(x, y, PZ, canvas.getBoundingClientRect()), T: { go, once, place, POSE, home, landed, S } };
S.setPad(1); if (SHOT) { document.body.classList.add('shot'); import('./shot.js').then((m) => m.pose({ S, F, K, W, POSE, write, place, cam, hold: () => { PAUSED = true; }, open: () => { $('fade').classList.add('gone'); } })); setScene(s); start(); }
else { write(firstWorld()); S.setView('shop'); setScene(s); frame = creativeFrame({ key: KEY, read, write, onLeave: leave }); { const reset = frame.reset; frame.reset = async () => { const yes = await reset(); if (yes) for (const b of S.balloons) b.unpaint(); return yes; }; } ends(); start(); document.body.classList.add('inviting');
  requestAnimationFrame(() => requestAnimationFrame(() => $('fade').classList.add('gone'))); const I = REWARDS.creative; invite({ id: 'rock', picture: I.invite, line: I.line, challenge: I.challenge, onStart() { document.body.classList.remove('inviting'); MODE = 'shop'; draw(); say('C-say-open'); } }); }
export { STANDS };
