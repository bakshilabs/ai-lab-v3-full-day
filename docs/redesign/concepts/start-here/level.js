// Game 0, "Start here": five minutes with Florence in a small park (docs/redesign/PART-2-SHARED-PLAN.md, section 7.2). The scenes follow one another in SCENES below.
// Florence did exactly what she was asked; nobody had told her who the park is for. Nothing here is a mistake by Florence, and she never says that she can be wrong.
// It keeps one flag only, `startHere` in explorer.v1: 'done' or 'skipped'. Every word comes from ../explorer/words.js by its id. The address settings are listed in index.html.
import { playerReady } from '../explorer/player.js';
import { $, btn, setPlace, esc } from '../level-kit/shell.js';
import { newScene, setScene, start, tw, wait, ease, back, glide, hitBox, plate, project, resize, canvas, view, cam, QS, SPEED } from '../level-kit/stage.js';
import { beep, chime, jingle } from '../level-kit/sound.js';
import { word } from './words.js';
import { playPiece, stop as stopMusic, hush, stage, mood } from '../game/music.js';
import { setSpeed, reduced, unitFor } from '../engage/base.js';
import { sfx, chord, bed } from '../engage/sound.js';
import { makeBursts } from '../engage/burst.js';
import { carry3d } from '../engage/carry.js';
import { pull } from '../engage/hand.js';
import { breath } from '../engage/breath.js';
import { saveExplorer } from '../explorer/record.js';
import { speakable } from './speak.js';
import { buildPark, AT, VIEW } from './park.js';

setPlace({ label: '' }); $('label').remove();
await Promise.race([playerReady, wait0(4200)]); await Promise.all(['800 40px Bricolage', '600 20px Inter'].map((f) => document.fonts.load(f)));
function wait0(ms) { return new Promise((r) => setTimeout(r, ms)); }
const s = newScene(17, { sunPower: 3.4, haze: 0.006, lightPower: 1.5, skies: [['#4a9fe8', '#a9d9f6', '#fff0d2'], ['#4a9fe8', '#a9d9f6', '#fff0d2'], ['#4a9fe8', '#a9d9f6', '#fff0d2']] }), P = buildPark(s);
Object.assign(s, { eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov, minAspect: 2.3, still: true, bloom: 0.25, ao: 0.7 });
const { mina, joss, gran } = P.folk, OFFER = QS.get('shot') === 'offer';
setSpeed(SPEED); const T3 = P.THREE, bursts = makeBursts(T3, s.scene), FRAME = new Set();   // FRAME: what else moves on every frame, for example the thing in the child's hand
const flo = florence(); s.tick = (t, dt) => { P.tick(t, dt); flo.tick(t); for (const f of FRAME) f(dt); bursts.tick(dt); };
const burst = (kind, at, o = {}) => bursts.burst(kind, { x: at[0], y: at[1], z: at[2] }, { ...o, unit: unitFor(cam, at, view) }), ring = (kind, at, o = {}) => bursts.ring(kind, { x: at[0], y: at[1], z: at[2] }, { ...o, unit: unitFor(cam, at, view) });
const glideTo = (to, sec) => glide(to, reduced() ? 0.01 : sec), birds = OFFER ? null : bed('birds');   // a device that asks for less movement gets a cut in place of a glide. The birds are silent until the first press

// ---- Florence on the path: her own picture always faces the camera. Frames 0 to 3 stand, 4 to 19 wave ----------------------------------------------------------------------------
function florence() { const T = P.THREE, tex = new T.TextureLoader().load(new URL('../../animation/florence-sprite.webp', import.meta.url).href); tex.colorSpace = T.SRGBColorSpace; tex.repeat.set(1 / 6, 1 / 5); const h = 1.62, sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, fog: false, depthWrite: false, alphaTest: 0.05 })); sp.center.set(0.5, 0.075); sp.scale.set(h * 340 / 440, h, 1); sp.position.set(AT.florence[0], 0, AT.florence[1]); s.g.add(sp);
  const sh = new T.Mesh(new T.CircleGeometry(0.34, 24), new T.MeshBasicMaterial({ color: '#1d2433', transparent: true, opacity: 0.28, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.set(AT.florence[0], 0.02, AT.florence[1]); s.g.add(sh);
  let waves = false, till = 0; P.A.add(sp, () => { till = performance.now() + 1800; return () => false; }, () => beep(660, 0.09)); return { wave(on) { waves = on; }, tick(t) { const w = waves || performance.now() < till, c = (t * 9) % 22, f = OFFER ? 9 : w && c < 16 ? 4 + Math.floor(c) : Math.floor(t * 3) % 4; tex.offset.set((f % 6) / 6, 1 - (Math.floor(f / 6) + 1) / 5); } }; }

// ---- the band ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
let gone = false;
function leave(how) { if (gone) return; gone = true; skip.hidden = true; birds?.stop(); stopMusic(); saveExplorer({ startHere: how }); const to = where(); window.startHere.went = { how, to }; if (QS.has('nogo')) { band({}); return; } location.href = to; }
// ?then= is followed only when it is a page of this site
function where() { const map = new URL('../world/index.html', location.href).href; try { const u = new URL(QS.get('then') || map, location.href); return u.origin === location.origin && /^https?:$/.test(u.protocol) ? u.href : map; } catch (e) { return map; } }
// the skip stands at the top left of the picture, away from the buttons of the band, and never moves or shines. It goes when the closing begins
const skip = btn(word('W-sh-skip'), 'small', () => leave('skipped')); skip.id = 'skip'; skip.dataset.pressShine = 'no'; $('view').append(skip);
// say: an id for Florence, or a list of them. card: an element that takes the place of her words. tray: the buttons. ask: the sentence with its gap, over the buttons
function band({ say = null, card = null, tray = [], ask = null }) { $('say').replaceChildren(...(say ? [say].flat().map((id) => el('p', '', esc(word(id)))) : card ? [card] : [])); $('say').hidden = !say && !card; const t = $('tray'); t.className = `tray${ask ? ' ask' : ''}`; const row = el('div', 'row'); row.append(...tray); t.replaceChildren(...(ask ? [ask, row] : [row])); }
const press = (id, o = {}, cls = 'sun') => new Promise((ok) => { band({ ...o, tray: [btn(word(id), cls, () => { if (!gone) { band({}); ok(); } })] }); });
const sentence = (html) => el('div', 'askcard', html);

// ---- small helpers for the scenes ---------------------------------------------------------------------------------------------------------------------------------------------------------
const step = (n) => { window.startHere.step = n; };
async function hopTo(n, to, sec = 0.8, down = () => {}) { const o = P.THINGS[n], a = o.position.clone(), q = o.scale.x, [x, z] = to; beep(380, 0.07); P.quiet = true; await tw(sec, (k) => { o.position.set(a.x + (x - a.x) * k, a.y * (1 - k) + Math.sin(k * Math.PI) * 1.7, a.z + (z - a.z) * k); o.scale.setScalar(q + (1 - q) * k); }); P.put(n, to); P.quiet = false; P.thud(); down(); dust(to); if (!reduced()) await tw(0.22, (k) => { o.scale.y = 1 - Math.sin(k * Math.PI) * 0.16; }); }
const dust = ([x, z]) => ring('dust', [x, 0, z], { radius: 0.8 }), cartBob = () => (reduced() ? null : tw(0.4, (k) => { P.cart.scale.y = 1 + Math.sin(k * Math.PI) * 0.03; }));   // a load lands with a ring of dust, and the cart rises a little as the load leaves it
const grow = (o, sec = 0.45) => { o.scale.setScalar(0.01); return tw(sec, (k) => { o.scale.setScalar(Math.max(0.01, back(k))); }); };
// a small picture of the park as it is now, from another place: the picture on the stage is drawn once from there and once again from the camera's own place
function photo({ eye, at, fov }, w = 400, h = 250) { const was = { eye: s.eye, at: s.at, fov: s.fov, minAspect: s.minAspect, still: s.still }; Object.assign(s, { eye, at, fov, minAspect: 0.5, still: true }); const L = (s.lures?.list || []).map((q) => [q.g, q.g.visible]); L.forEach(([g]) => { g.visible = false; }); resize(); const c = document.createElement('canvas'); c.width = w; c.height = h; const r = Math.max(w / canvas.width, h / canvas.height), W = canvas.width * r, H = canvas.height * r; c.getContext('2d').drawImage(canvas, (w - W) / 2, (h - H) / 2, W, H); Object.assign(s, was); L.forEach(([g, v]) => { g.visible = v; }); resize(); return c; }
const SHOTS = {}, WET = 0.05;   // WET: how high the ball floats
const show = (...ps) => ps.forEach((p) => { p.g.visible = true; });
const ride = (on) => { P.riding = on; if (on) { joss.pose('swing', true); P.seat.add(joss.g); joss.g.position.set(0, -2.07, 0); joss.g.rotation.y = 0; } else if (joss.g.parent === P.seat) { s.g.add(joss.g); P.seat.rotation.x = 0; joss.pose('stand', true); } };
const swingAt = () => [P.THINGS.swing.position.x, P.THINGS.swing.position.z];
const RINGS = { gran: false, bench: false, room: false, sun: false };

// what the park holds when a scene opens, so that ?at= can open any of them: every scene begins with the state that the one before it left
function setUp(n) { P.onCart(); if (n >= 2) { P.cart.visible = false; P.put('bench', AT.bench); P.put('swing', AT.swing); P.put('bed', AT.bed); } if (n >= 3) { show(mina, joss, gran); gran.at(...AT.granTree, 0.25).pose('lean', true); mina.at(6.0, -1.6, -0.2).pose('stand', true); joss.at(6.9, -1.0, 0.6).pose('stand', true); P.ball.visible = true; P.ball.position.set(9.2, WET, -1.9); }
  if (n >= 5) { P.time(1); P.skySun.set(1); P.skySun.told(); P.skySun.g.visible = true; P.put('bench', AT.shade); gran.at(AT.shade[0], AT.shade[1] + 0.06, 0).pose('sit', true); } if (n >= 6) { P.put('swing', AT.swingBench); ride(true); mina.at(1.5, 0.6, -0.4).pose('hold', true); gran.pose('sitwave', true); } }

// ================= the scenes ================================================================================================================================================================
const clue = el('div', 'clue'); clue.hidden = true; $('view').append(clue);
function clueCard() { if (!clue.childElementCount) { SHOTS.clue = photo({ eye: [-2.2, 5.6, 9.5], at: [-1.6, 0.2, -1.4], fov: 30 }); const p = el('p', '', esc(word('W-sh-clue'))); SHOTS.clue.className = 'pic'; clue.append(SHOTS.clue, p); speakable(clue); } clue.hidden = false; }

async function hello() { flo.wave(true); await press('W-sh-next', { say: 'W-sh-hello' }); playPiece('summer-park', 0.16); flo.wave(false); }

async function goal() { step('goal-ask'); await press('W-sh-ask-go', { card: sentence(esc(word('W-sh-ask-1'))) }); chime();
  const list = [['bench', 2.3, 1.1], ['swing', 2.8, 1.5], ['bed', 2.6, 1.3]]; for (const q of list) { const [n, w, d] = q; await grow(q[3] = P.outline(...AT[n], w, d), 0.4); beep(560, 0.06); }
  step('goal-plan'); await press('W-sh-build', { card: sentence(esc(word('W-sh-ask-1'))) }); step('goal-build'); await unload(list); P.clearOutlines(); beep(220, 0.12); await tw(1.4, (k) => { P.cart.position.x = AT.cart[0] - 13 * ease(k); }); P.cart.visible = false; step('goal-built'); await wait(0.6); }

// The child unloads the cart: each thing is dragged to its outline, or clicked and goes there by itself. A thing let go anywhere else goes back to the cart. After 8 seconds without a press the rest unload themselves
async function unload(list) { const left = list.map(([n]) => n), size = Object.fromEntries(list.map(([n, w, d]) => [n, [w, d]])), boxes = {}, ray = new T3.Raycaster(), v = new T3.Vector2(); let held = null, busy = 0, last = performance.now(), auto = false;
  P.cart.userData.press = true; for (const [n, w, h] of [['bench', 1.0, 0.6], ['swing', 1.15, 1.15], ['bed', 0.95, 0.4]]) { const o = P.THINGS[n], { x, y, z } = o.position; o.userData.press = true; boxes[n] = hitBox(s, s.g, x, y + 0.05, z, w, h, 0.36, () => !auto && !held && left.includes(n), () => {}, { r: 0.42 }).mesh; }
  const aimAt = (e) => { const r = canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v, cam); };
  const under = (e) => { aimAt(e); let best = null, d = 1e9; for (const n of left) { const h = ray.intersectObject(boxes[n], false)[0]; if (h && h.distance < d) { d = h.distance; best = n; } } return best; };
  // the place on the grass under the pointer, with the thing a little above it
  const ground = (e) => { aimAt(e); const { origin: o, direction: q } = ray.ray, far = 22, k = q.y < -1e-3 ? Math.min(far, -o.y / q.y) : far; return new T3.Vector3(Math.max(-9, Math.min(9, o.x + q.x * k)), 0.5, Math.max(-7, Math.min(8, o.z + q.z * k))); };
  const over = (n, e) => { const [x, z] = AT[n], [w, d] = size[n], c = canvas.getBoundingClientRect(), q = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => project(x + a * w / 2, 0, z + b * d / 2, c)), X = q.map((p) => p[0]), Y = q.map((p) => p[1]); return e.clientX > Math.min(...X) - 34 && e.clientX < Math.max(...X) + 34 && e.clientY > Math.min(...Y) - 34 && e.clientY < Math.max(...Y) + 50; };
  const away = (n) => { left.splice(left.indexOf(n), 1); cartBob(); }, landed = () => { busy--; last = performance.now(); };
  const filled = Object.fromEntries(list.map(([n, , , o]) => [n, () => { o.visible = false; }]));   // an outline goes when its thing stands in it, so that the dust shows on the grass
  const send = async (n) => { away(n); busy++; await hopTo(n, AT[n], 0.8, filled[n]); landed(); };
  const lift = () => { const o = P.THINGS[held.n]; held.home = o.position.clone(); held.q = o.scale.x; o.scale.setScalar(1); const c = held.c = carry3d(T3, o, { places: list.map(([m]) => new T3.Vector3(AT[m][0], 0, AT[m][1])), pullWithin: 1.5, material: 'wood', burst: ((n) => () => { filled[n](); dust(AT[n]); })(held.n) }); o.scale.setScalar(held.q); let q = held.q; held.frame = (dt) => { q += (1 - q) * Math.min(1, dt * 14 * SPEED); o.scale.setScalar(q); c.tick(dt); }; FRAME.add(held.frame); };
  const down = (e) => { if (held || auto || e.button) return; const n = under(e); if (!n) return; last = performance.now(); held = { n, p: [e.clientX, e.clientY] }; P.quiet = true; };
  const move = (e) => { if (!held) return; if (!held.c && Math.hypot(e.clientX - held.p[0], e.clientY - held.p[1]) >= 6) lift(); held.c?.to(ground(e)); };
  const up = async (e) => { if (!held) return; const { n, c, frame, home, q } = held, o = P.THINGS[n]; held = null; last = performance.now(); setTimeout(() => { P.quiet = false; }, 60); if (!c) { if (e.type === 'pointerup') send(n); return; } FRAME.delete(frame); busy++;
    if (e.type === 'pointerup' && over(n, e)) { away(n); o.scale.setScalar(1); await c.drop(new T3.Vector3(AT[n][0], 0, AT[n][1])); c.stop(); P.put(n, AT[n]); } else { const a = o.scale.x; tw(0.25, (k) => { o.scale.setScalar(a + (q - a) * k); }); await c.miss(home); c.stop(); o.position.copy(home); o.scale.setScalar(q); o.rotation.set(0, 0, 0); } landed(); };
  canvas.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  NEXT = () => { if (held || auto || !left.length) return null; const { x, y, z } = P.THINGS[left[0]].position; return [x, y + 0.12, z, 0.52, 0.52]; };
  while (left.length || busy) { await wait(0.1); if (!held && !busy && left.length && performance.now() - last > 8000 / SPEED) { auto = true; for (const n of [...left]) await send(n); } }
  NEXT = null; canvas.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); for (const o of [P.cart, ...Object.values(P.THINGS)]) o.userData.press = false; }

async function outcome() { step('outcome'); band({}); show(gran, mina, joss); P.ball.visible = true; gran.at(1.5, 10.6, 3.1); mina.at(2.7, 11.3, 3.1); joss.at(2.2, 12.6, 3.1); const [bx, bz] = AT.bench; let t = 0; const carry = setInterval(() => { t = 1; P.ball.position.set(joss.g.position.x + 0.42, 0.55, joss.g.position.z); }, 30);
  const kids = Promise.all([mina.walk([[2.9, 6.5], [4.6, -1.4], [3.7, -2.4]], 2.5), joss.walk([[2.5, 7.0], [4.2, -0.8], [AT.swing[0], AT.swing[1] + 0.7]], 2.7)]).then(() => { clearInterval(carry); P.ball.position.set(AT.swing[0] + 0.95, 0.18, AT.swing[1] + 0.35); ride(true); return mina.turn(1.2); });
  await gran.walk([[1.4, 6.5], [bx, bz + 0.75]], 2.0); await gran.turn(0); gran.at(bx, bz + 0.06, 0).pose('sit'); await kids; await wait(0.7);
  P.heat.visible = true; P.heat.position.set(bx, 2.25, bz); gran.pose('fan'); beep(300, 0.2, 'sine'); step('outcome-hot'); await wait(3); P.heat.visible = false; gran.at(bx, bz + 0.6, 0).pose('stand'); await wait(0.4); await gran.walk([[-2.4, 0.9], AT.granTree], 1.7); await gran.turn(0.25); gran.pose('lean'); await wait(0.4);
  const a = P.ball.position.clone(), b = [8.4, -2.1]; mina.lookAt(...b); await tw(1.7, (k) => { P.ball.position.set(a.x + (b[0] - a.x) * k, 0.18, a.z + (b[1] - a.z) * k); P.ball.rotation.z = -k * 12; }); step('outcome-splash'); const d = P.drop(1, b[0] + 0.5, b[1]), wet = [b[0] + 0.5, 0.08, b[1]], pale = ['#ffffff', '#d9f4ff']; sfx('splash'); ring('drops', wet, { radius: 0.6, colour: pale }); wait(0.2).then(() => ring('drops', wet, { radius: 1.1, sec: 0.7, colour: pale })); P.scatter(wet[0], wet[2], tw);
  await tw(1.8, (k) => { d.frame(Math.min(1, k * 2)); P.ball.position.set(b[0] + 0.8 * Math.min(1, k * 1.5), WET + Math.abs(Math.sin(k * 3 * Math.PI)) * 0.24 * (1 - k * 0.7), b[1] + 0.2 * k); }); d.end();   // it bobs three times and settles low
  ride(false); joss.at(AT.swing[0], AT.swing[1] + 0.8, 1.2); await joss.walk([[6.9, -1.0]], 2.2); mina.lookAt(null); mina.walk([[6.0, -1.6]], 2); await joss.turn(1.0); P.ball.position.set(9.2, WET, -1.9); }

async function find() { step('why'); gran.pose('lean', true); band({ say: 'W-sh-why' }); await new Promise((ok) => { granRing(() => { ok(); }); }); step('clue-near'); band({}); beep(620, 0.08); await glideTo({ eye: [-1.5, 1.85, 6.9], at: [-2.9, 1.0, -0.6], fov: 34 }, 1.4); gran.lookAt(-1.5, 6.9); clueCard(); clue.classList.add('near'); step('clue'); await press('W-sh-next', { say: 'W-sh-clue-f' }); clue.hidden = true; clue.classList.remove('near'); gran.lookAt(null); await glideTo(VIEW, 1.2); }
const nx = el('i', 'nx next'); nx.dataset.pressable = ''; nx.dataset.pressShine = 'no'; nx.hidden = true; $('view').append(nx); let NEXT = null;   // NEXT gives the place in the park that the travelling outline goes round: [x, y, z, half its width, half its depth], or null; with no depth it is a circle on the picture
let granGo = null; function granRing(fn) { granGo = () => { granGo = null; RINGS.gran = false; NEXT = null; P.disc.visible = false; fn(); }; RINGS.gran = true; NEXT = () => { const { x, z } = gran.g.position; P.disc.visible = true; P.disc.position.x = x; P.disc.position.z = z; return [x, 0.05, z, 1, 1]; }; }
hitBox(s, gran.g, 0, 0, 0, 2.2, 2.4, 2.2, () => RINGS.gran, () => granGo && granGo(), { r: 0.95 });

// one of the two places that do not suit Gran: the bench goes there, she sits down, and the park shows what it is like. She is standing again at the end
async function tryPlace(pick) { step(`wrong-${pick}`); await breath({ sec: 0.4 }); await hopTo('bench', AT[pick]); P.clearOutlines(); const [x, z] = AT[pick]; await gran.walk([[-1.4, 1.5], [x, z + 0.75]], 2.1); await gran.turn(0); gran.at(x, z + 0.06, 0).pose('sit');
  if (pick === 'sun') { await wait(0.5); P.heat.visible = true; P.heat.position.set(x, 2.25, z); gran.pose('fan'); step('wrong-sun-hot'); await wait(2.4); P.heat.visible = false; }
  else { gran.pose('frown'); const [m, n] = P.bikes; m.visible = n.visible = true; m.rotation.y = n.rotation.y = Math.PI / 2; for (const u of [0, 0.35]) setTimeout(() => { beep(1200, 0.12, 'sine'); }, u * 1000); await tw(4.6, (k) => { m.position.x = -9 + 19 * k; n.position.x = -11.4 + 19 * k; gran.lookAt(m.position.x, 6.6); if (k > 0.36 && k < 0.7) step('wrong-gate-bikes'); }); m.visible = n.visible = false; gran.lookAt(null); await wait(0.3); }
  gran.at(x, z + 0.6, 0).pose('stand'); await wait(0.3); }
const sitInShade = async () => { await gran.walk([[AT.shade[0], AT.shade[1] + 0.75]], 1.8); await gran.turn(0); gran.at(AT.shade[0], AT.shade[1] + 0.06, 0).pose('sit'); };
// a small picture of the bench in one of the two other places, with Gran on it, taken and put back between two pictures of the page
function placeShot(pick) { const [x, z] = AT[pick], [m, n] = P.bikes, sun = P.skySun.g.visible; P.put('bench', AT[pick]); P.skySun.g.visible = false; gran.at(x, z + 0.06, 0).pose(pick === 'sun' ? 'fan' : 'frown', true); gran.tick(1, 1); if (pick === 'sun') { P.heat.visible = true; P.heat.position.set(x, 2.25, z); } else { m.visible = n.visible = true; m.rotation.y = n.rotation.y = Math.PI / 2; m.position.x = x + 2.1; n.position.x = x - 2.0; }
  const c = photo({ eye: [x + 0.2, 2.5, z + 7.5], at: [x + 0.2, 1.05, z], fov: 30 }, 400, 250); P.heat.visible = m.visible = n.visible = false; P.skySun.g.visible = sun; P.put('bench', AT.shade); gran.at(AT.shade[0], AT.shade[1] + 0.06, 0).pose('sitwave', true); gran.tick(1, 1); c.className = 'pic'; return c; }

// The child turns the sun along its arc, and the clock and the shadow follow it. It stays where it is let go. A click on it, or 6 seconds without a press, runs the five seconds by themselves
function turnSun(each) { const S3 = P.skySun, spot = (q) => { const [x, y, z] = S3.at(q); return project(x, y, z, canvas.getBoundingClientRect()); }; let k = 0, held = false; S3.set(0); S3.g.visible = true; grow(S3.g, 0.4); mood('low'); RINGS.sun = true; NEXT = () => (held ? null : [...S3.g.position.toArray(), 2.9]);
  return new Promise((ok) => { sunHand = pull({ view: canvas, hit: (e) => { const [x, y] = spot(k); return Math.hypot(e.clientX - x, e.clientY - y) < 46; }, from: () => spot(0), to: () => spot(1), enough: 1, idle: 6, autoSec: 5, sound: false, onHint: (h) => S3.set(k + h),
    onProgress: (q, { held: h, shake: [dx, dy] }) => { k = q; if (h !== held) P.quiet = held = h; S3.set(q); S3.g.position.x += dx * 0.063; S3.g.position.y -= dy * 0.063; each(q); }, onDone: () => { P.quiet = false; RINGS.sun = false; NEXT = null; S3.set(1); S3.told(); mood(null); ok(); } }); }); }
let sunHand = null; hitBox(s, P.skySun.g, 0, -2.6, 0, 5.2, 5.2, 1, () => RINGS.sun, () => {}, { lure: false });

async function clear() { step('gap'); const used = new Set(), opts = ['shade', 'sun', 'gate'], [head] = word('W-sh-ask-2').split('…'); let again = false; clueCard();
  for (;;) { const pick = await new Promise((ok) => { const ask = sentence(`${esc(head)}<span class="gap now">…</span>`), words = opts.map((o) => { const b = btn(word(`W-sh-opt-${o}`), 'wordbtn', () => { if (gone) return; band({}); beep(700, 0.06); ok(o); }); if (used.has(o)) { b.disabled = true; b.classList.add('greyed'); } return b; }); band({ say: again ? 'W-sh-again' : null, ask, tray: words }); });
    clue.hidden = true; P.clearOutlines(); const o = P.outline(...AT[pick], 2.3, 1.1), full = `${esc(head)}<span class="gap full">${esc(word(`W-sh-opt-${pick}`))}</span>`; await grow(o, 0.4);
    if (pick !== 'shade') { await tryPlace(pick); await gran.walk([[-1.6, 1.4], AT.granTree], 2.0); await gran.turn(0.25); gran.pose('lean'); used.add(pick); again = true; clueCard(); step('gap-again'); continue; }
    // the shade: Florence's prediction is drawn on the grass with its time beside it, and then the real shadow comes
    step('predict'); P.patch.visible = true; const m = P.patch.material; await tw(0.8, (k) => { m.opacity = 0.55 * k; }); noon.hide = false; chime(); await wait(0.1);
    SHOTS.predict = photo({ eye: [-3.0, 3.6, 10.5], at: [-3.8, 0.7, -0.6], fov: 34 }); await press('W-sh-build', { say: 'W-sh-predict' }); void full; step('shade-build'); await breath({ sec: 0.4 }); await gran.walk([[-4.6, 1.6], [-4.4, 1.7]], 2); await gran.turn(0.9); await hopTo('bench', AT.shade); P.clearOutlines(); await sitInShade(); await wait(0.5);
    step('clock'); await turnSun((k) => { P.time(k); m.opacity = k < 0.75 ? 0.55 : 0.55 - 0.40 * ((k - 0.75) / 0.25); if (Math.floor(k * 12) !== clear.n) { clear.n = Math.floor(k * 12); beep(500, 0.04); } });
    // the match: a breath, the edge of the patch brightens once, leaves fall and Gran leans back, and only then the chord (the recorded tune is kept for the end of the game)
    step('match'); await breath({ sec: 0.5, dim: (k) => { s.sun.intensity = 3.4 * (1 - 0.12 * k); } }); step('match-glow'); P.edge.visible = true; burst('leaves', [AT.tree[0] + 2.75, 2.6, AT.tree[1] + 1.9], { size: 'm' }); sfx('rustle'); gran.pose('sitback'); await tw(0.4, (k) => { P.edge.material.opacity = Math.sin(Math.min(1, k * 1.6 + 0.2) * Math.PI) * 0.95; }); P.edge.visible = false; await wait(0.3); chord({ size: 'l' }); mood('bright'); setTimeout(() => mood(null), 6000 / SPEED); step('match-chord'); await wait(0.8); gran.pose('sitwave'); await wait(0.8); SHOTS.shade = photo({ eye: [-2.4, 2.5, 8.6], at: [-3.2, 0.9, 0], fov: 30 }); const others = ['sun', 'gate'].map((o) => [o, placeShot(o)]);
    for (;;) { step('right'); const o = await new Promise((ok) => { const go = (q) => () => { if (gone) return; band({}); ok(q); }; band({ say: ['W-sh-right', 'W-SH-1'], tray: [...others.map(([q, c]) => { const b = btn('', 'picbtn', go(q)); b.setAttribute('aria-label', word(`W-sh-opt-${q}`)); b.append(c); return b; }), btn(word('W-sh-next'), 'sun', go(null))] }); }); if (!o) break;
      gran.at(AT.shade[0], AT.shade[1] + 0.6, 0).pose('stand'); await grow(P.outline(...AT[o], 2.3, 1.1), 0.4); await tryPlace(o); step('back-to-shade'); await hopTo('bench', AT.shade); await gran.walk([[-1.4, 1.5]], 2.4); await sitInShade(); gran.pose('sitwave'); await wait(0.3); }
    gran.pose('sit'); await tw(0.8, (k) => { m.opacity = 0.15 * (1 - k); }); P.patch.visible = false; noon.hide = true; return; } }

const noon = plate(s, '12:00', [-0.55, 0.05, 1.5], 'noon'); noon.hide = true;
const cards = { bench: plate(s, '', [-1.5, 2.05, -0.7], 'choice'), room: plate(s, '', [3.9, 2.05, 2.7], 'choice') }; cards.bench.hide = cards.room.hide = true; let chosen = null;
const PLACES = { bench: AT.swingBench, room: AT.swingRoom };
for (const n of ['bench', 'room']) hitBox(s, s.g, PLACES[n][0], 0, PLACES[n][1], 2.9, 1.5, 1.7, () => RINGS[n], () => chosen && chosen(n), { r: 0.75 });

async function decide() { step('decide-walk'); band({}); const [kx, kz] = AT.kids; await Promise.all([mina.walk([[4.4, 0.4], [kx + 0.42, kz]], 2.4).then(() => mina.turn(0)), joss.walk([[4.6, 0.8], [kx - 0.42, kz + 0.1]], 2.4).then(() => joss.turn(0))]);
  // each card shows what that place would be like: the swing is set there for one picture, with Joss on it, and put back before the next picture of the page is drawn
  for (const [n, id, v] of [['bench', 'W-sh-card-bench', { eye: [-1.6, 2.1, 7.4], at: [-1.6, 1.0, 0], fov: 36 }], ['room', 'W-sh-card-room', { eye: [1.0, 2.6, 11.5], at: [1.3, 0.8, 1.5], fov: 33 }]]) if (!cards[n].el.childElementCount) { const from = swingAt(), jw = [joss.g.position.x, joss.g.position.z], mw = [mina.g.position.x, mina.g.position.z]; P.put('swing', PLACES[n]); ride(true); if (n === 'room') mina.at(0.6, 2.6, -0.9); else mina.at(1.5, -0.4, -1.2); joss.tick(1, 1); mina.tick(1, 1); const c = photo(v, 380, 214); ride(false); P.put('swing', from); joss.at(...jw, 0); mina.at(...mw, 0); joss.tick(1, 1); c.className = 'pic'; cards[n].el.append(c, el('span', '', esc(word(id)))); }
  const marks = {}; for (const n of ['bench', 'room']) { marks[n] = P.outline(...PLACES[n], 2.7, 1.35, true); cards[n].hide = false; await grow(marks[n], 0.4); RINGS[n] = true; }
  step('decide'); band({ say: 'W-sh-decide' }); const over = (n) => { for (const q in marks) marks[q].scale.setScalar(q === n ? 1.08 : 1); }; for (const n in cards) { cards[n].el.onpointerenter = () => over(n); cards[n].el.onpointerleave = () => over(null); cards[n].el.onclick = () => chosen && chosen(n); cards[n].el.dataset.pressable = ''; cards[n].el.setAttribute('role', 'button'); }
  const n = await new Promise((ok) => { chosen = ok; }); chosen = null; RINGS.bench = RINGS.room = false; window.startHere.choice = n; step(`chosen-${n}`); band({}); for (const q in cards) cards[q].hide = true; P.clearOutlines(); chime();
  await hopTo('swing', PLACES[n], 1.1); const [x, z] = PLACES[n]; await joss.walk([[x, z + 0.8]], 2.2); ride(true); gran.pose('sitwave'); gran.lookAt(x, z); await mina.walk([[4.8, -0.2], [6.6, -1.6]], 3); await mina.turn(1.5); mina.pose('reach'); const b = P.ball.position.clone(); await tw(0.8, (k) => { P.ball.position.set(b.x + (7.1 - b.x) * k, b.y + (0.14 - b.y) * k + Math.sin(k * Math.PI) * 0.6, b.z + (-1.5 - b.z) * k); }); const hold = () => { const g = mina.g; P.ball.position.set(g.position.x + Math.sin(g.rotation.y) * 0.42, 0.95, g.position.z + Math.cos(g.rotation.y) * 0.42); }; const old = s.tick; s.tick = (t, dt) => { old(t, dt); hold(); };
  await mina.walk([[4.8, 0.4], [x + (n === 'room' ? -2.0 : 1.9), z + 0.9]], 2.8); await mina.turn(n === 'room' ? 0.5 : -0.5); mina.pose('hold'); step(`living-${n}`); SHOTS.live = photo({ eye: [x * 0.6, 2.3, z + 8.5], at: [x * 0.6, 0.95, z], fov: 34 }); await press('W-sh-next', { say: 'W-sh-chosen' }); }

async function closing() { step('closing'); skip.hidden = true; band({}); flo.wave(true); gran.pose('sitwave'); await glideTo({ eye: [-1.0, 3.5, 15.6], at: [-1.0, 0.5, 0], fov: 40.5 }, 2.2); SHOTS.predict ||= photo({ eye: [-3.0, 3.6, 10.5], at: [-3.8, 0.7, -0.6], fov: 34 }); SHOTS.live ||= photo({ eye: [0, 2.3, 8], at: [0, 0.95, -0.7], fov: 34 }); SHOTS.clue ||= photo({ eye: [-2.2, 5.6, 9.5], at: [-1.6, 0.2, -1.4], fov: 30 });
  const box = el('div', 'lines'); $('view').append(box); for (const [i, n] of [[1, 'predict'], [2, 'clue'], [3, 'live']]) { const p = el('div', 'line'), src = SHOTS[n], c = document.createElement('canvas'); c.width = 320; c.height = 200; c.getContext('2d').drawImage(src, 0, (src.height - src.width * 0.625) / 2, src.width, src.width * 0.625, 0, 0, 320, 200); p.append(c, el('p', '', esc(word(`W-sh-close-${i}`)))); p.classList.add('down'); box.append(p); await wait(0.15); }
  // the photographs lie face down. The child turns them over one after another; after 5 seconds without a press the next one turns by itself
  for (const [i, p] of [...box.children].entries()) { p.classList.add('next'); p.dataset.pressable = ''; p.dataset.sound = 'own'; step(`photo-${i + 1}`); const t = performance.now(); let hit = false; p.onclick = () => { hit = true; }; while (!hit && performance.now() - t < 5000 / SPEED) await wait(0.05); p.onclick = null; delete p.dataset.pressable; p.classList.remove('next'); p.dataset.press = 'off'; sfx('paper');
    const turn = (q) => { p.style.transform = `perspective(900px) rotateX(${q}deg)`; }; if (reduced()) { p.classList.remove('down'); await wait(0.4); } else { await tw(0.2, (k) => turn(-90 * k)); p.classList.remove('down'); await tw(0.2, (k) => turn(90 * (1 - k))); } p.style.transform = ''; step(`closing-${i + 1}`); }
  await wait(2.6);
  step('bye'); jingle(); band({ say: 'W-sh-bye', tray: [btn(word('W-sh-go'), 'sun', () => leave('done'))] }); }

const SCENES = [['hello', hello], ['goal', goal], ['outcome', outcome], ['find', find], ['clear', clear], ['decide', decide], ['closing', closing]];
window.startHere = { step: 'hello', went: null, choice: null, P, s, bursts,
  load: (n) => { const o = P.THINGS[n].position, q = { bench: [0, 0.2], swing: [0.36, 0.45], bed: [0.05, 0.12] }[n]; return project(o.x + q[0], o.y + q[1], o.z, canvas.getBoundingClientRect()); }, outlineAt: (n) => project(AT[n][0], 0, AT[n][1], canvas.getBoundingClientRect()), sunNow: () => project(...P.skySun.g.position.toArray(), canvas.getBoundingClientRect()),
  onScreen: (o, y = 0) => { const q = o.getWorldPosition(new T3.Vector3()); return project(q.x, q.y + y, q.z, canvas.getBoundingClientRect()); }, project: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()),
  spot(n) { const p = n === 'gran' ? [gran.g.position.x, 0.9, gran.g.position.z] : [PLACES[n][0], 0.35, PLACES[n][1]]; return project(...p, canvas.getBoundingClientRect()); } };
// the travelling outline goes round the next thing to press in the park, and follows it on the picture
const base = s.tick; s.tick = (t, dt) => { base(t, dt); const q = NEXT && NEXT(); if (nx.hidden !== !q) nx.hidden = !q; if (!q) return; const [x, y, z, w, d] = q, c = canvas.getBoundingClientRect(), [a, b] = project(x, y, z, c), [e] = project(x + w, y, z, c), high = d ? Math.max(20, (project(x, y, z + d, c)[1] - b) * 2) : (e - a) * 2; Object.assign(nx.style, { left: `${a - c.left}px`, top: `${b - c.top}px`, width: `${(e - a) * 2}px`, height: `${high}px` }); };
const at = Math.max(0, SCENES.findIndex(([n]) => n === QS.get('at'))); setUp(at);
if (OFFER) { document.body.classList.add('bare'); flo.wave(true); Object.assign(s, { eye: [0.25, 1.6, 13.5], at: [0.25, 1.05, 0], fov: 38, minAspect: 1.7, still: true }); show(gran, mina, joss); gran.at(1.5, 7.2, 0).pose('lean', true); mina.at(2.4, 7.3, 0).pose('stand', true); joss.at(3.2, 7.4, 0).pose('stand', true); P.ball.visible = true; P.ball.position.set(3.2, 0.55, 7.75); skip.hidden = true; }
setScene(s); start(); document.addEventListener('visibilitychange', () => hush(document.hidden)); window.ready = true;
if (!OFFER) for (const [i, [n, fn]] of SCENES.entries()) { if (i < at) continue; if (gone) break; stage(i < 1 ? 0 : i < 2 ? 1 : i < 4 ? 2 : 3); step(n); await fn(); }   // the music opens out as the scenes are finished
void view; void cam;
