// E5. The success wave, the travelling pulse and the row of notes. docs/redesign/engagement/BUILD-PLAN.md, section 1.
//   wave({ from, things: [{ at, on }], sec, notes, size, wash: { scene, THREE, colour, radius }, out })   gives a promise, kept when the last thing has answered
//      on(k) is called once for each thing, when the wave reaches it; k is how far along the wave that is, from 0 to 1. at and from are points of the scene, or { x, y } on the page
//   pulse({ THREE, scene, path, sec, colour, onPass: [{ at, fn }], unit })   one bead of light along a path, and a promise. unit: give it unitFor(camera, point, view, { pulse: true }) of base.js, with a point near the middle of the path, and the bead is 16 pixels across whatever the camera.  pulseDom({ from, to, sec, colour })   the same between two points of the page
// The wash and the bead move by themselves; the level goes on drawing its scene as it does
import { reduced, speed, clampColour, CREAM, wait, run } from './base.js';
import { scale, chord, sfx } from './sound.js';
const xyz = (p) => (Array.isArray(p) ? [p[0], p[1], p[2] || 0] : [p.x, p.y, p.z || 0]), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const MOST = 24;

export async function wave({ from, things = [], sec = 1.6, notes = true, size = 'm', wash = null, out = false } = {}) {
  if (!things.length) return; const calm = reduced(), time = Math.min(2.5, Math.max(0, sec)), home = xyz(from), list = things.map((t) => ({ t, d: far(xyz(t.at), home) })).sort((a, b) => a.d - b.d), most = list[list.length - 1].d || 1, n = list.length;
  const chime = () => { if (notes) chord({ size }); }, low = () => sfx('thud', { gain: 0.6 });
  if (calm) { await wait(0.2); for (const { t } of list) t.on && t.on(1); if (out) low(); else chime(); return; }
  // more than twenty-four things answer in twenty-four groups; more than twelve share the twelve notes
  const groups = []; list.forEach((x, i) => { const g = Math.floor(i * Math.min(n, MOST) / n); (groups[g] = groups[g] || { d: 0, all: [] }).all.push(x); groups[g].d = Math.max(groups[g].d, x.d); });
  const tunes = Math.min(12, groups.length), row = scale({ steps: tunes }); let played = -1;
  if (wash && !out) spread(home, wash, time);
  await Promise.all(groups.map(async (g, i) => { const k = g.d / most; await wait(k * time); for (const { t } of g.all) t.on && t.on(k); if (out) return void low(); if (!notes) return; const step = Math.floor(i * tunes / groups.length); if (step > played) { played = step; row.next(); } }));
  if (!out) chime(); }

// a flat disc of light on the ground. Its strength falls to nothing over its outer part, so that it has no edge that could be taken for a ring
function spread(home, { scene, THREE, colour = CREAM, radius = 4 }, sec) { const geo = new THREE.RingGeometry(0.001, 1, 64, 10), p = geo.attributes.position, c = new THREE.Color(clampColour(colour)), a = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); a.set([c.r, c.g, c.b, r < 0.5 ? 1 : Math.cos((r - 0.5) * Math.PI) ** 2], i * 4); } geo.setAttribute('color', new THREE.BufferAttribute(a, 4));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.set(home[0], home[1] + 0.015, home[2]); m.scale.setScalar(0.001); m.raycast = () => {}; m.name = 'engage-wash'; scene.add(m);
  run(sec + 0.4, (k) => { const grow = Math.min(1, k * (sec + 0.4) / sec); m.scale.setScalar(Math.max(0.001, radius * grow)); mat.opacity = 0.35 * (k < 0.5 ? 1 : 1 - (k - 0.5) / 0.5); }).then(() => { scene.remove(m); geo.dispose(); mat.dispose(); }); }

// how the bead's length changes on the way: 30 per cent longer as it leaves, 20 per cent shorter as it arrives
const stretch = (k) => (k < 0.2 ? 1 + 0.3 * Math.sin(k / 0.2 * Math.PI) : k > 0.88 ? 1 - 0.2 * (k - 0.88) / 0.12 : 1);
const passer = (onPass) => { const left = [...onPass].sort((a, b) => a.at - b.at); return (k) => { while (left.length && left[0].at <= k) left.shift().fn(); }; };

export async function pulse({ THREE, scene, path, sec = 1, colour = CREAM, onPass = [], unit = 1 }) { const pts = path.map((p) => new THREE.Vector3(...xyz(p))), pass = passer(onPass); if (reduced() || pts.length < 2) { await wait(0.2); pass(1); return; }
  const legs = pts.slice(1).map((p, i) => p.distanceTo(pts[i])), all = legs.reduce((a, b) => a + b, 0) || 1, col = clampColour(colour), g = new THREE.Group(); g.name = 'engage-pulse';
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.075 * unit, 14, 10), new THREE.MeshBasicMaterial({ color: col })), tail = new THREE.Mesh(new THREE.ConeGeometry(0.06 * unit, 1, 12, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.5), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6, depthWrite: false })); g.add(bead, tail); g.traverse((m) => { m.raycast = () => {}; }); scene.add(g);
  const aim = new THREE.Vector3();   // the bead's front is the group's own +z, which is where lookAt turns an object that is not a camera
  await run(sec, (k) => { let d = k * all, i = 0; while (i < legs.length - 1 && d > legs[i]) d -= legs[i++]; g.position.lerpVectors(pts[i], pts[i + 1], Math.min(1, d / (legs[i] || 1))); aim.copy(pts[i + 1]).sub(pts[i]); if (aim.lengthSq() > 0) { aim.add(g.position); if (g.parent) g.parent.localToWorld(aim); g.lookAt(aim); } const s = stretch(k); bead.scale.set(1 / Math.sqrt(s), 1 / Math.sqrt(s), s); tail.scale.z = Math.max(0.001, Math.min(0.262 * unit, d)); pass(k); });
  scene.remove(g); g.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); }

export async function pulseDom({ from, to, sec = 1, colour = CREAM }) { if (reduced()) return wait(0.2); const col = clampColour(colour), a = [from.x, from.y], b = [to.x, to.y], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), way = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const el = document.createElement('div'); el.setAttribute('aria-hidden', 'true'); el.className = 'engage-pulse'; el.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:9999';
  el.innerHTML = `<i style="position:absolute;right:0;top:-5px;height:10px;clip-path:polygon(0 50%,100% 0,100% 100%);background:${col};opacity:.6"></i><b style="position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:${col}"></b>`; document.body.append(el); const [tail, bead] = el.children;
  await run(sec, (k) => { const s = stretch(k); el.style.transform = `translate(${a[0] + (b[0] - a[0]) * k}px,${a[1] + (b[1] - a[1]) * k}px) rotate(${ang}rad)`; bead.style.transform = `scale(${s},${1 / Math.sqrt(s)})`; tail.style.width = `${Math.min(30, way * k)}px`; }); el.remove(); }
