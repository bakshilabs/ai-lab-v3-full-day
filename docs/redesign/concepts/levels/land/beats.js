// What the six Eco Town levels share when they use the engagement pieces of ../../engage/ (docs/redesign/engagement/BUILD-PLAN.md, section 2.1). It stands in the Land folder
// because the site copies every .js file of this folder, and only named files of ../../trial/ and ../../game/.
//   runLevel(withBeats({ ... }))     gives the level the breath before its test (ET-2), its bursts, the answers of its scenery (ET-11) and the bright music after its best result (MU-c)
//   throwIt(kind, at, size, more)    a burst at a point of the scene on show, sized for the screen.  ringAt(kind, at, radius, sec) the same for a ring; the radius is in the scene's own units
//   bursts()                         the bursts of the scene on show, for the pieces that ask for them
//   scenery(object, material)        this thing answers a click, unless something that can be pressed was under the pointer. It gives the object back
//   lands(object, options)           land() of carry.js, with the burst sized for the screen
import { THREE, cam, view, canvas, cur, run, SPEED } from '../../level-kit/stage.js';
import { setSpeed, unitFor, pixelsAt, reduced } from '../../engage/base.js';
import { makeBursts } from '../../engage/burst.js';
import { breath, music, after } from '../../engage/breath.js';
import { respond, second } from '../../engage/toy.js';
import { land } from '../../engage/carry.js';
setSpeed(SPEED);
const PERSON = 1.8, made = new WeakMap(), live = new Set();
export const bursts = () => { const s = cur.scene; let b = made.get(s); if (!b) { b = makeBursts(THREE, s, { max: 400 }); made.set(s, b); live.add(b); } return b; };
export const tickBursts = (dt) => { for (const b of live) b.tick(dt); };   // a page without withBeats() calls this from its own tick
const v3 = (p) => (Array.isArray(p) ? { x: p[0], y: p[1], z: p[2] } : p);
export const unit = (at, o = {}) => unitFor(cam, v3(at), view, { person: PERSON, ...o });
// where the camera is so far away that a person's height holds the blocks small, the next size of burst up is thrown (engage/GATE.md)
export const throwIt = (kind, at, size = 's', more = {}) => { const p = v3(at), u = unit(p), far = u * pixelsAt(cam, p, view) < 110; bursts().burst(kind, p, { size: far ? { s: 'm', m: 'l', l: 'l' }[size] : size, unit: u, ...more }); };
export const ringAt = (kind, at, radius, sec = 0.5, more = {}) => { const p = v3(at); bursts().ring(kind, p, { radius, sec, unit: unit(p), ...more }); };
const box = new THREE.Box3(), size = new THREE.Vector3(), way = new THREE.Vector3();
// the burst of a landing comes from the foot of the side that faces the camera, so that the thing does not hide it. kind: null for no burst; onLand is called at the moment of landing
export const lands = (object, { kind = 'dust', size: big = 's', onLand = null, ...o } = {}) => land(THREE, object, { ...o, burst: (at) => { if (kind) { box.setFromObject(object).getSize(size); way.copy(cam.position).sub(at).setY(0).normalize().multiplyScalar(Math.max(size.x, size.z) * 0.55); throwIt(kind, { x: at.x + way.x, y: at.y, z: at.z + way.z }, big); } if (onLand) onLand(at); } });

// ---- the breath before a test: the light of the level goes down by 8 per cent and comes back. If the level sets its own light meanwhile, that is the light that is lowered
const dimmer = (s) => { const L = [s.hemi, s.sun].filter(Boolean).map((l) => ({ l, base: l.intensity, last: null })); return (k) => { for (const q of L) { if (q.l.intensity !== q.last) q.base = q.l.intensity; q.last = q.l.intensity = q.base * (1 - 0.08 * k); } }; };

export function withBeats(L) { const scene = L.scene, best = (i, s) => L.results(i, s).every((r) => r.mark === 'g');
  return { ...L, scene: () => { const s = scene(), test = s.test, town = s.town, tick = s.tick; let back = () => {};
    s.test = async (api) => { const me = run; await breath({ sec: 0.6, dim: dimmer(s) }); return me === run && cur === s ? test(api) : false; };
    s.town = async (pick, api) => { const me = run, out = await town(pick, api); if (me === run && cur === s && best(pick, s)) { back(); music({ mood: 'bright' }); back = after(6, () => music({ mood: null })); } return out; };
    s.tick = (t, dt) => { if (tick) tick(t, dt); tickBursts(dt); };
    return s; } }; }

// ---- the scenery -------------------------------------------------------------------------------------------------------------------------
const stuff = new WeakMap(), ray = new THREE.Raycaster(), p2 = new THREE.Vector2(); let from = null;
export const scenery = (object, material) => { if (object) stuff.set(object, material); return object; };
const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
canvas.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; }, true);
// capture: this listener is asked before the kit's own, so that it sees what could be pressed at the moment of the click
canvas.addEventListener('click', (e) => { if (!cur || !from || Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 6 || (cur.noScenery && cur.noScenery(e))) return;
  const r = canvas.getBoundingClientRect(); p2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(p2, cam);
  for (const p of cur.picks) if (p.can() && ray.intersectObject(p.mesh, false).length) return;
  for (const h of ray.intersectObject(cur.scene, true)) { const m = [].concat(h.object.material)[0]; if (!m || m.visible === false || h.object.isInstancedMesh || !shown(h.object)) continue;
    let o = h.object; while (o && !stuff.has(o)) o = o.parent; if (!o && m.transparent && m.opacity < 0.7) continue;   // a pale sheet of light or of a marked place does not hide what is behind it
    if (o) respond(THREE, o, stuff.get(o), { strong: second(o), bursts: bursts(), at: h.point, camera: cam, view }); return; } }, true);
export { reduced };
