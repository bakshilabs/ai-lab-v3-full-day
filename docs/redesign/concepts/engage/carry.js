// Carrying with weight. docs/redesign/engagement/BUILD-PLAN.md, section E2. What the plan left open is in NOTES-B.md.
//   const c = carry3d(THREE, object, { weight, shadow, places, pullWithin, material, burst, flat, lift });   the page kind: carryDom(el, { weight, places, pullWithin, material })
//   c.to(p)         the true point under the pointer: where the level would have put the thing (object.position, in the object's own parent; page pixels for the page kind, for the middle of the picture)
//   c.tick(dt)      once in each frame, dt in seconds.  c.speed() the hand's speed over the last 0.12 seconds
//   c.drop(place)   the landing, a promise.  c.miss(home) back in 0.25 seconds, a promise; without home it goes to where it was picked up.  c.stop() ends everything at once
//   land(THREE, object, { weight, material, burst, at })   the landing alone. at: the resting point, when the thing is still a little above it
// weight is 'light', 'normal' or 'heavy'. material is 'wood', 'metal', 'stone', 'paper', 'wet', 'snow', or the name of any sound of sound.js. burst is a function (at) => {}, given the point under the middle of the thing, or { bursts, kind, size } with bursts from makeBursts(), which goes off at the foot of its front (+z) edge, where it can be seen.
// The level decides where the thing lands, from the true point and never from the picture. This piece never says whether a place is right: every place leans the thing by the same amount.
import { reduced, speed as rate } from './base.js';
import { sfx } from './sound.js';

const LAG = { light: 0.04, normal: 0.07, heavy: 0.16 }, TILT = { light: 12, normal: 12, heavy: 6 }, LEAN = 6, UPRIGHT = 0.25, WINDOW = 0.12;   // seconds, degrees, degrees, seconds, seconds
const FULL = 8;   // the tilt is at its full at eight of the thing's own widths a second, so that it is the same in a small scene and a large one
const SOUND = { wood: 'knock', metal: 'clunk', stone: 'thud', heavy: 'thud', paper: 'slap', card: 'slap', wet: 'squelch', snow: 'flump' };
const landSound = (material, weight) => { const m = material || (weight === 'heavy' ? 'stone' : 'wood'); sfx(SOUND[m] || m, weight === 'heavy' ? { pitch: 0.85, gain: 1.1 } : weight === 'light' ? { pitch: 1.1, gain: 0.8 } : undefined); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rad = Math.PI / 180;
export const ease = (k) => k * k * (3 - 2 * k);

// A movement of sec seconds that can be ended. fn(k) is called on every frame, k from 0 to 1. done is kept with true at the end, with false when cancel() ends it early
export function play(sec, fn) { const t0 = performance.now(), ms = Math.max(1, sec * 1000 / rate()); let on = true, ok; const done = new Promise((r) => { ok = r; });
  const step = () => { if (!on) return; const k = Math.min(1, (performance.now() - t0) / ms); fn(k); if (!on) return; if (k < 1) requestAnimationFrame(step); else { on = false; ok(true); } };
  fn(0); requestAnimationFrame(step); return { done, cancel() { if (on) { on = false; ok(false); } } }; }

// A critically damped spring for a list of numbers. At a steady speed it stays lag seconds behind. It is worked out exactly, so that a slow frame cannot make it swing
export function spring(at, lag) { const x = [...at], v = x.map(() => 0); return { x, v, set(p) { p.forEach((q, i) => { x[i] = q; v[i] = 0; }); },
  tick(p, dt) { const w = 2 * rate() / lag, e = Math.exp(-w * dt); for (let i = 0; i < x.length; i++) { const d = x[i] - p[i], j = v[i] + w * d; x[i] = p[i] + (d + j * dt) * e; v[i] = (v[i] - w * j * dt) * e; } return x; } }; }

// Lays a small change over a thing's own place, turn and size, and takes it off again. If the level moves the thing meanwhile, the level's new values count
export function pose(object) { const last = { p: object.position.clone(), q: object.quaternion.clone(), s: object.scale.clone() }, base = { p: last.p.clone(), q: last.q.clone(), s: last.s.clone() };
  const near = (a, b) => ['x', 'y', 'z', 'w'].every((n) => a[n] === undefined || Math.abs(a[n] - b[n]) < 1e-6);
  const own = () => { if (!near(object.position, last.p)) base.p.copy(object.position); if (!near(object.quaternion, last.q)) base.q.copy(object.quaternion); if (!near(object.scale, last.s)) base.s.copy(object.scale); return base; };
  const keep = () => { last.p.copy(object.position); last.q.copy(object.quaternion); last.s.copy(object.scale); };
  return { base, own, keep, off() { own(); object.position.copy(base.p); object.quaternion.copy(base.q); object.scale.copy(base.s); keep(); } }; }

// The thing's size in its parent's own units, and how far its foot is below its own middle point
function sizeOf(THREE, object) { object.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(object), k = object.parent ? object.parent.getWorldScale(new THREE.Vector3()) : new THREE.Vector3(1, 1, 1);
  if (b.isEmpty()) return { deep: 1, wide: 1, tall: 1, foot: 0 }; const s = b.getSize(new THREE.Vector3()), at = object.getWorldPosition(new THREE.Vector3());
  return { deep: s.z / k.z, wide: Math.max(s.x / k.x, s.z / k.z, 1e-3), tall: Math.max(s.y / k.y, 1e-3), foot: (b.min.y - at.y) / k.y }; }
const point = (THREE, p) => { const q = p && (p.isVector3 ? p : p.isObject3D ? p.position : !Array.isArray(p) && p.at ? p.at : p); return !q ? null : q.isVector3 ? q : Array.isArray(q) ? new THREE.Vector3(...q) : new THREE.Vector3(q.x || 0, q.y || 0, q.z || 0); };

// the squash: 90 per cent of the height for 0.08 seconds, then back in 0.18. fn(high, wide) draws it
function squash(fn, set) { if (reduced()) { fn(1, 1); return Promise.resolve(true); }
  const a = play(0.08, (k) => { const u = 1 - 0.1 * Math.sin(Math.min(1, k * 2) * Math.PI / 2); fn(u, 1 + (1 - u) / 2); }); set(a);
  return a.done.then((ok) => { if (!ok) return false; const b = play(0.18, (k) => { const u = 1 - 0.1 * Math.cos(k * Math.PI * 1.5) * (1 - k); fn(u, 1 + (1 - u) / 2); }); set(b); return b.done; }); }
// falls from where the thing is to rest, sounds, bursts and squashes. set(a) is given each movement, so that the caller can end it
async function fall(THREE, object, rest, { weight, material, burst, set = () => {} }) { const { foot, deep } = sizeOf(THREE, object), y0 = object.position.y; object.position.x = rest.x; object.position.z = rest.z;
  if (y0 - rest.y > 1e-4) { const a = play(0.09, (k) => { object.position.y = y0 + (rest.y - y0) * k * k; }); set(a); if (!await a.done) return false; }
  object.position.copy(rest); landSound(material, weight);
  if (burst) { const at = rest.clone(); at.y += foot; if (typeof burst !== 'function') at.z += deep * 0.55; if (object.parent) object.parent.localToWorld(at); if (typeof burst === 'function') burst(at); else burst.bursts?.burst(burst.kind || 'dust', at, { size: burst.size || 's' }); }
  // the side of the thing that points up is the one that is squashed, so that a thing lying on its side squashes too
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(object.quaternion.clone().invert()), ax = ['x', 'y', 'z'].sort((a, b) => Math.abs(up[b]) - Math.abs(up[a]))[0], s0 = object.scale.clone();
  return squash((high, wide) => { for (const n of ['x', 'y', 'z']) object.scale[n] = s0[n] * (n === ax ? high : wide); object.position.y = rest.y + foot * (1 - high); }, set); }

export function land(THREE, object, { weight = 'normal', material = null, burst = null, at = null } = {}) { return fall(THREE, object, (point(THREE, at) || object.position).clone(), { weight, material, burst }); }

// the hand's path over the last moments, for its speed. dim is the number of numbers in a point
function track(dim) { const list = []; const at = (t) => { if (!list.length) return Array(dim).fill(0); if (t <= list[0].t) return list[0].p; for (let i = list.length - 1; i >= 0; i--) if (list[i].t <= t) { const a = list[i], b = list[i + 1]; if (!b) return a.p; const k = (t - a.t) / Math.max(1e-6, b.t - a.t); return a.p.map((v, n) => v + (b.p[n] - v) * k); } return list[0].p; };
  return { add(p) { const t = performance.now() / 1000; list.push({ t, p }); while (list.length > 2 && list[1].t < t - 2 * WINDOW) list.shift(); }, clear() { list.length = 0; }, velocity() { const t = performance.now() / 1000, a = at(t - WINDOW), b = at(t); return b.map((v, i) => (v - a[i]) / WINDOW); } }; }
const towards = (now, aim, most) => { const d = aim.map((a, i) => a - now[i]), l = Math.hypot(...d); return l <= most ? aim : now.map((v, i) => v + d[i] / l * most); };

export function carry3d(THREE, object, { weight = 'normal', shadow = null, places = [], pullWithin = 0.6, material = null, burst = null, flat = true, lift = null } = {}) {
  const lag = LAG[weight] || LAG.normal, most = TILT[weight] || TILT.normal, size = sizeOf(THREE, object), ground = object.position.y, sh0 = shadow ? shadow.scale.clone() : null, tr = track(3), sp = spring(object.position.toArray(), lag);
  let state = 'rest', aim = null, home = object.position.clone(), quat = object.quaternion.clone(), lastQ = quat.clone(), tilt = [0, 0], high = lift || size.tall, anim = null;
  let full = null;   // the thing's own size while it is being squashed
  const set = (a) => { anim = a; }, end = () => { anim?.cancel(); anim = null; if (full) object.scale.copy(full); full = null; };
  const cast = () => { if (!shadow) return; if (shadow.parent === object.parent) { shadow.position.x = object.position.x; shadow.position.z = object.position.z; } if (!lift) high = Math.max(high, object.position.y - ground); shadow.scale.copy(sh0).multiplyScalar(1 - 0.3 * clamp((object.position.y - ground) / high, 0, 1)); };
  const turn = new THREE.Quaternion(), axis = new THREE.Vector3();
  // tilt is the way the top of the thing goes, along x and z, in degrees
  const show = () => { if (Math.abs(object.quaternion.dot(lastQ)) < 1 - 1e-7) quat.copy(object.quaternion); const a = Math.hypot(tilt[0], tilt[1]); object.quaternion.copy(quat); if (a > 1e-3) object.quaternion.premultiply(turn.setFromAxisAngle(axis.set(tilt[1] / a, 0, -tilt[0] / a), a * rad)); lastQ.copy(object.quaternion); };
  function lean() { let best = null, d = pullWithin; for (const q of places) { const p = point(THREE, q); if (!p) continue; const v = [p.x - aim[0], flat ? 0 : p.y - aim[1], p.z - aim[2]], l = Math.hypot(...v); if (l < d) { d = l; best = v; } } if (!best) return [0, 0]; const l = Math.hypot(best[0], best[2]); if (l < 1e-6) return [0, 0]; const k = LEAN * Math.min(1, l / (0.15 * pullWithin)); return [best[0] / l * k, best[2] / l * k]; }
  return {
    to(p) { if (state !== 'held') { end(); if (state === 'busy') { tilt = [0, 0]; show(); } else { quat.copy(object.quaternion); lastQ.copy(quat); home.copy(object.position); } sp.set(object.position.toArray()); tr.clear(); state = 'held'; } aim = [p.x, p.y, p.z]; tr.add(aim); },
    tick(dt) { if (state === 'held' && dt > 0) { object.position.fromArray(sp.tick(aim, dt));
        let want = [0, 0]; if (!reduced()) { const v = tr.velocity(), sv = Math.hypot(v[0], v[2]), k = Math.min(1, sv / (FULL * size.wide)) * most, l = lean(); if (sv > 1e-6) want = [-v[0] / sv * k, -v[2] / sv * k]; want = [want[0] + l[0], want[1] + l[1]]; }
        tilt = towards(tilt, want, most / UPRIGHT * dt * rate()); show(); } if (state !== 'rest') cast(); },
    async drop(place) { end(); state = 'busy'; full = object.scale.clone(); const rest = (point(THREE, place) || object.position).clone(), from = object.position.clone(), t0 = tilt, over = rest.y + 0.08 * Math.max(from.y - rest.y, 0.6 * size.tall);
      set(play(0.16, (k) => { const e = ease(k); object.position.lerpVectors(from, rest, e); object.position.y = from.y + (over - from.y) * e; tilt = t0.map((v) => v * (1 - e)); show(); cast(); })); if (!await anim.done) return false;
      const ok = await fall(THREE, object, rest, { weight, material, burst, set }); if (ok) { cast(); full = null; state = 'rest'; } return ok; },
    async miss(back = null) { end(); state = 'busy'; const to = (point(THREE, back) || home).clone(), from = object.position.clone(), t0 = tilt; sfx('puff', { gain: 0.6 }); set(play(0.25, (k) => { const e = ease(k); object.position.lerpVectors(from, to, e); tilt = t0.map((v) => v * (1 - e)); show(); cast(); })); const ok = await anim.done; if (ok) state = 'rest'; return ok; },
    speed() { return state === 'held' ? Math.hypot(...tr.velocity()) : 0; },
    stop() { end(); tilt = [0, 0]; show(); if (shadow) cast(); state = 'rest'; } }; }

const middle = (p) => { if (!p) return null; if (p.getBoundingClientRect) { const r = p.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; } if (!Array.isArray(p) && p.at) p = p.at; return Array.isArray(p) ? [p[0], p[1]] : [p.x, p.y]; };
export function carryDom(el, { weight = 'normal', places = [], pullWithin = 40, material = null } = {}) {
  const lag = LAG[weight] || LAG.normal, most = TILT[weight] || TILT.normal, tr = track(2), sp = spring([0, 0], lag); let state = 'rest', aim = null, home = null, off = [0, 0], tilt = 0, anim = null, held = null;
  const set = (a) => { anim = a; }, end = () => { anim?.cancel(); anim = null; };
  el.addEventListener('dragstart', (e) => e.preventDefault());   // the page's own dragging of pictures and chosen words would take the mouse away
  // the piece uses translate, rotate and scale of the page's own style, so that a transform the level has given stays as it is
  function pick() { if (held) return; const cs = getComputedStyle(el), r = el.getBoundingClientRect(), t = cs.translate === 'none' ? ['0px', '0px'] : cs.translate.split(' '), st = el.style; held = { was: [st.translate, st.rotate, st.scale, st.transition], tx: t[0], ty: t[1] || '0px', rot: cs.rotate === 'none' ? 0 : parseFloat(cs.rotate) || 0, sc: cs.scale === 'none' ? [1, 1] : cs.scale.split(' ').map(Number), f: el.offsetWidth && !cs.rotate.match(/\d/) ? r.width / el.offsetWidth / (cs.scale === 'none' ? 1 : parseFloat(cs.scale)) || 1 : 1, wide: r.width || 1, tall: r.height || 1 }; if (held.sc.length < 2) held.sc.push(held.sc[0]); home = [r.left + r.width / 2, r.top + r.height / 2]; off = [0, 0]; tilt = 0; st.transition = 'none'; }
  const draw = (high = 1, wide = 1) => { const h = held, dy = off[1] + h.tall * (1 - high) / 2; el.style.translate = `calc(${h.tx} + ${(off[0] / h.f).toFixed(2)}px) calc(${h.ty} + ${(dy / h.f).toFixed(2)}px)`; el.style.rotate = `${(h.rot + tilt).toFixed(2)}deg`; el.style.scale = `${h.sc[0] * wide} ${h.sc[1] * high}`; };
  const free = () => { if (!held) return; [el.style.translate, el.style.rotate, el.style.scale, el.style.transition] = held.was; held = null; off = [0, 0]; tilt = 0; };
  function lean() { let best = null, d = pullWithin; for (const q of places) { const p = middle(q); if (!p) continue; const l = Math.hypot(p[0] - aim[0], p[1] - aim[1]); if (l < d) { d = l; best = p[0] - aim[0]; } } return best === null ? 0 : LEAN * clamp(best / (0.15 * pullWithin), -1, 1); }
  return {
    to(p) { if (state !== 'held') { end(); if (!held) pick(); sp.set(off); tr.clear(); state = 'held'; } aim = middle(p); tr.add(aim); },
    tick(dt) { if (state !== 'held' || !(dt > 0)) return; off = [...sp.tick([aim[0] - home[0], aim[1] - home[1]], dt)]; const want = reduced() ? 0 : -clamp(tr.velocity()[0] / (FULL * held.wide), -1, 1) * most + lean(); [tilt] = towards([tilt], [want], most / UPRIGHT * dt * rate()); draw(); },
    async drop(place) { end(); pick(); state = 'busy'; const p = middle(place) || [home[0] + off[0], home[1] + off[1]], rest = [p[0] - home[0], p[1] - home[1]], from = off, t0 = tilt, gap = 0.08 * held.tall;
      set(play(0.16, (k) => { const e = ease(k); off = [from[0] + (rest[0] - from[0]) * e, from[1] + (rest[1] - gap - from[1]) * e]; tilt = t0 * (1 - e); draw(); })); if (!await anim.done) return false;
      set(play(0.09, (k) => { off = [rest[0], rest[1] - gap * (1 - k * k)]; draw(); })); if (!await anim.done) return false; landSound(material, weight); const ok = await squash(draw, set); if (ok) state = 'rest'; return ok; },
    async miss(back = null) { end(); pick(); state = 'busy'; const p = middle(back) || home, to = [p[0] - home[0], p[1] - home[1]], from = off, t0 = tilt; sfx('puff', { gain: 0.6 }); set(play(0.25, (k) => { const e = ease(k); off = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e]; tilt = t0 * (1 - e); draw(); })); const ok = await anim.done; if (ok) { state = 'rest'; if (!back) free(); } return ok; },
    speed() { return state === 'held' ? Math.hypot(...tr.velocity()) : 0; },
    // the picture goes back to where the page itself puts it; after drop() the level calls stop() once it has moved the picture to its new place on the page
    stop() { end(); free(); state = 'rest'; } }; }
