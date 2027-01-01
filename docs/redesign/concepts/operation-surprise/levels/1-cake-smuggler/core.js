// Cake Smuggler's core: the one scene with the shared house in it, the people, the hat, Sensor Vision, the layer of pressable things drawn over the
// picture, the cake drawing and clock at the top left, and the small helpers the parts share. level.js runs the parts; routes.js holds the three ways.
import '../../../level-kit/shell.js';
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, fit } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk } from '../../house/folk.js';
import { CAMERAS, HOURS, DEVICES } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { makeVision } from '../../house/vision.js';
import { bubble } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { sound } from '../../house/house-sound.js';
import { CARDS, PALE, shelf } from '../../house/nook.js';
import { load, save, READY } from '../../house/record.js';
import { cakeBox, cakeSVG, W } from './props.js';

export { THREE, view, cam, QS, SPEED, W, says, setTray, btn, CARDS, PALE, DEVICES };
export const AT = QS.get('at') || '';
export const NEXT_WORDS = QS.get('next') || '';
export const COLOUR = QS.get('colour') || 'teal';

// ---- the scene ------------------------------------------------------------------------------------------------------------------------------
export const s = newScene(60);
export const house = buildHouse(s, { hour: HOURS.cake, open: 'cutaway', colour: COLOUR });
Object.assign(s, { eye: CAMERAS.cake.eye, at: CAMERAS.cake.at, fov: CAMERAS.cake.fov, still: true, minAspect: 1.7 });
export const folk = buildFolk(house.root, { colour: COLOUR });
export const hat = makeHat(view, { colour: COLOUR, n: 0 });
export const alive = makeAlive(house, folk, { sound });
export const vision = makeVision(house, s, { into: view, onCard: (id) => onCardHooks.forEach((f) => f(id)) });
export const onCardHooks = [];
s.viewH = view.clientHeight;
// the vision button can always be pressed, also on the first instruction page, which is a tryIt page
vision.button.dataset.instructTry = '';
export const dev = house.devices;
if (house.vanDoor && typeof house.vanDoor === 'object' && house.vanDoor.rotation) house.vanDoor.rotation.y = -1.6;

// the cake box that Juno carries (it rides in the pod on the tubes)
export const box = cakeBox(folk.juno.root, 1);
box.root.position.set(0, 0.62, 0.34);

// ---- the state of a play ------------------------------------------------------------------------------------------------------------------------
export const S = { part: '', route: '', choices: {}, clues: [], lost: 0, T: 0, paused: false, mins: 0, gen: 0, runs: [], looked: [], visits: 0, lastResult: null };
const blank = () => ({ looked: [], runs: [], first: null, kept: null });
export const rec = (() => { const r = load(); const c = r.cake ? JSON.parse(JSON.stringify(r.cake)) : (QS.get('record') === 'ready' ? JSON.parse(JSON.stringify(READY.cake)) : blank()); c.looked = c.looked || []; c.runs = c.runs || []; return c; })();
export function saveCake() { if (AT) return; const r = load(); r.cake = rec; save(r); }
// the hat holds the kept cards of the other levels and the cards of the run in progress
export const baseClues = () => shelf({ ...load(), cake: undefined }).length;
export function setHat(bump = false) { const n = baseClues() + S.clues.length; hat.set(n, bump); house.setShelf(n); }

// ---- the layer of things drawn over the picture -------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'cs-layer'; view.append(layer);
export const lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lines.classList.add('cs-lines'); layer.append(lines);
let tracked = [];
// keep el over a place in the world: where() gives a Vector3 (or null to hide it); dx and dy move it in pixels
export function track(el, where, dx = 0, dy = 0) { tracked.push({ el, where, dx, dy }); if (!el.parentNode) layer.append(el); place(tracked[tracked.length - 1]); return el; }
export function untrack(el) { tracked = tracked.filter((t) => t.el !== el); el.remove(); }
export function clearLayer() { for (const t of tracked) t.el.remove(); tracked = []; for (const c of [...layer.children]) if (c !== lines) c.remove(); lines.innerHTML = ''; }
// a world point on the view, in the view's pixels, or null when it is behind the camera
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export function pagePt(p) { const q = scr(p); if (!q) return null; const r = view.getBoundingClientRect(); return [r.left + q[0], r.top + q[1]]; }
function place(t) { const q = scr(t.where()); if (!q) { t.el.style.display = 'none'; return; } t.el.style.display = ''; t.el.style.left = `${q[0] + t.dx}px`; t.el.style.top = `${q[1] + t.dy}px`; }
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

// ---- people -----------------------------------------------------------------------------------------------------------------------------------
export function facing(p, x, z) { return Math.atan2(x - p.root.position.x, z - p.root.position.z); }
export function put(id, e, sth, pose = 'stand', expr = 'smile', look = 'cam') {
  const p = id === 'turbo' ? folk.turbo : folk[id]; p.show().atPlan(e, sth, 0, 0);
  if (look === 'cam') p.face(facing(p, s.eye[0], s.eye[2])); else if (Array.isArray(look)) { const w = W(look[0], look[1]); p.face(facing(p, w.x, w.z)); } else if (typeof look === 'number') p.face(look);
  if (p.pose) p.pose(pose); if (p.expr) p.expr(expr); if (p.look) p.look(look === 'cam' ? new THREE.Vector3(...s.eye) : null); return p; }
export function hideAll() { for (const id of ['juno', 'teddy', 'granny', 'dad', 'mum', 'ravi', 'mabel', 'pia', 'leo', 'okoro', 'dot']) if (folk[id] && folk[id].root) folk[id].root.visible = false; if (folk.turbo && folk.turbo.root) folk.turbo.root.visible = false; }
export const head = (id) => () => { const p = folk[id]; const q = scr(p.headTop()); return q; };
// a speech bubble over a person or a machine; it goes after ms (0 keeps it until said.remove())
let bubbles = [];
export function speak(who, text, ms = 3200, at = null) { const b = bubble(view, { who, text, at: at || head(who) }); bubbles.push(b); if (ms) setTimeout(() => { b.remove(); bubbles = bubbles.filter((x) => x !== b); }, ms / Math.max(1, SPEED * 0.6)); return b; }
export function hush() { for (const b of bubbles) b.remove(); bubbles = []; }
export const devAt = (id) => () => { const d = dev[id]; if (!d) return null; const v = new THREE.Vector3(); (d.ring || d.root).getWorldPosition(v); return v; };
export const machineHead = (id, up = 0.5) => () => { const p = devAt(id)(); return p ? scr(p.add(new THREE.Vector3(0, up, 0))) : null; };

// ---- the cake drawing and the house clock at the top left (part two) ----------------------------------------------------------------------------
export const cakeTop = el('div', 'cs-cake hide'); view.append(cakeTop);
export function drawCake() { const n = 10 - S.lost, mins = Math.round(S.mins), h = 10 + Math.floor((30 + mins) / 60), m = (30 + mins) % 60;
  cakeTop.innerHTML = `${cakeSVG(n)}<div><div class="cs-tell cs-clock">${h}:${String(m).padStart(2, '0')}</div><div class="cs-tell">${n} of 10 sugar flowers in place.</div></div>`; box.setFlowers(n); }
// see(): what a lost flower looks like (feel.js); the count is the same whether it is given or not
export function loseFlower(see = null) { S.lost += 1; snd('flutter'); drawCake(); if (see) see(); }

// ---- sound ------------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }

// ---- clue cards --------------------------------------------------------------------------------------------------------------------------------
let cardTimer = 0;
export async function addClue(id, fromWorld, over = {}) {
  if (S.clues.includes(id)) return; S.clues.push(id); const c = CARDS[id] || {}, from = fromWorld ? pagePt(fromWorld) : null;
  snd('clueRun'); clearTimeout(cardTimer); await hat.card({ from: from || undefined, device: over.device || c.device, text: over.text || c.text, instant: !!over.instant });
  house.setShelf(baseClues() + S.clues.length); cardTimer = setTimeout(() => hat.close(), 3200 / SPEED);
}
export async function paleCard(id, fromWorld, instant = false) { const c = PALE[id] || {}, from = fromWorld ? pagePt(fromWorld) : null; snd('page'); await hat.card({ from: from || undefined, device: c.device, text: c.text, pale: true, instant }); }

// ---- Florence's words held until the child's next press ---------------------------------------------------------------------------------------
// when a held sentence goes, Florence's box falls back to the route's own instruction sentence, so that it is never empty (BUILDER-RULES 4.7)
let floor = '';
export function setFloor(text) { floor = text || ''; }
export function holdSay(text) { says([text]); const me = text; setTimeout(() => document.addEventListener('pointerdown', () => { const p = document.querySelector('#say p'); if (p && p.textContent === me && floor && floor !== me) says([floor]); }, { once: true, capture: true }), 60); }

// ---- the camera --------------------------------------------------------------------------------------------------------------------------------
export function cut(c) { s.eye = [...c.eye]; s.at = [...c.at]; s.fov = c.fov; fit(); }
export const camOf = (eW, sW, y, ate, ats, aty, fov) => { const a = W(eW, sW, y), b = W(ate, ats, aty); return { eye: [a.x, a.y, a.z], at: [b.x, b.y, b.z], fov }; };

// ---- the tick ----------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
const keepRings = new Set(['cabinet']);
let frames = 0;
s.tick = (t, dt) => {
  const d = S.paused ? 0 : Math.min(dt, 0.1) * SPEED; S.T += d;
  house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight;
  // the house's own 3D rings are hidden: this level draws its rings over the picture, where they can be pressed
  for (const [id, x] of Object.entries(dev)) if (x.ring && !keepRings.has(id)) x.ring.visible = false;
  for (const f of tickers) f(t, d);
  for (const tr of tracked) place(tr);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); }
export const pause = (v) => { S.paused = v; };
window.cs1 = { folk, house, s, cam, THREE, W, vision };   // for picture checks only
