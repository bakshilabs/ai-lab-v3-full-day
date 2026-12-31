// feel.js: drags that have weight, for games 19 to 24 (../AGREEMENT.md, section 7). README.md in this folder says how to call each part.
// Every drag works in two ways, and nothing must be held down: press, drag and let go; or click to take hold, move, and click again to put down.
// The game says which thing has which feel, and gets a value while the mouse moves, not only at the end. Mouse only.
//
//   carry(stage, o)   a thing lifted and carried over a plane, with a weight that swings, drawn into its place from 40 pixels away
//   pull(stage, o)    a thing pulled along a line: a slider, a lever, a knob on a rail, a strap
//   turn(stage, o)    a dial or a ring turned about its middle
//   tilt(stage, o)    a stick that leans with the hand and returns to the middle
//   slide(o)          the feel of a value (friction, notches, coasting, stiffness, a ratchet, a spring back). pull() and turn() make one from the same settings
//   weight(o)         the swing of a thing that hangs from the hand        spring(o)  one number that is drawn to another
//   elastic(l, most)  a string that gives less the more it is stretched     near(p, places, px)  the nearest place and how strongly it draws
//   grip(o)           the hand itself, for a drag of the game's own that is none of these
//   holding()         true while the child holds something: no camera moves then (travel.js waits for it)
import * as S from './sound.js';
export const BUSY = { held: null, moving: 0 };
export const holding = () => !!BUSY.held;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;

// ---- one clock for every feel. It goes by the machine's own time in small equal steps, so a slow page gives the same end as a fast one -------------
const RUN = new Set(); let on = false, last = 0;
function beat(now) { if (!RUN.size) { on = false; return; } requestAnimationFrame(beat); let left = Math.min(1, (now - last) / 1000); last = now; while (left > 0.0001) { const d = Math.min(1 / 120, left); left -= d; for (const f of [...RUN]) f(d); } for (const f of [...RUN]) if (f.after) f.after(); }
export function every(f) { RUN.add(f); if (!on) { on = true; last = performance.now(); requestAnimationFrame(beat); } return () => RUN.delete(f); }

// a change over time by the machine's own clock: over(seconds, fn) calls fn with a share from 0 to 1 and gives back a promise. ?speed= plays it faster or slower. fn may give back false to stop it
export const SPEED = +new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('speed') || 1;
export const ease = (t) => t * t * (3 - 2 * t), smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10), past = (t) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
export const over = (sec, fn = () => {}) => new Promise((done) => { const t0 = performance.now(), ms = Math.max(1, sec * 1000 / SPEED), step = () => { const k = Math.min(1, (performance.now() - t0) / ms); if (fn(k) === false || k >= 1) { done(); return; } requestAnimationFrame(step); }; step(); });
export const wait = (sec) => over(sec);

// ---- the hand ------------------------------------------------------------------------------------------------------------------------------
// grip({ over, take, move, drop, can, hover, name }) : over(p) says what is under the pointer (anything true) or nothing; take(p, what), move(p), drop(p, why) are the drag.
// p is { x, y, dx, dy, speed }: page pixels, how far since it was taken, and pixels a second. why is 'put' or 'lost' (the pointer left the window, or the page was hidden)
const GRIPS = []; let P = { x: 0, y: 0, t: 0, speed: 0 }, start = null, eat = false, under = null, asked = false;
const blocked = () => BUSY.moving > 0 || document.body.dataset.marsPaused !== undefined || document.body.dataset.marsSheet !== undefined;
const point = (e) => { const t = performance.now(), d = Math.max(4, t - P.t), v = Math.hypot(e.clientX - P.x, e.clientY - P.y) / d * 1000; P = { x: e.clientX, y: e.clientY, t, speed: P.t ? mix(P.speed, v, 0.35) : 0 }; return { ...P, dx: start ? P.x - start.x : 0, dy: start ? P.y - start.y : 0 }; };
const inPicture = (e) => { const v = document.getElementById('view') || document.body, t = e.target; return t && v.contains(t) && !(t.closest && t.closest('button, a, [data-pressable], .press-corner, .mf-dim, .disc-shade')); };
// of several things under the pointer the one that is really under it comes first (the nearest to the eye), then a game's own grip, then the one whose middle is nearest
const seek = (p) => { let best = null; for (let i = GRIPS.length - 1; i >= 0; i--) { const g = GRIPS[i]; if (g.can && !g.can()) continue; const what = g.over(p); if (!what) continue; const rank = what.rank ?? 0.5; if (!best || rank < best.rank) best = { g, what, rank }; } return best; };
const cursor = (c) => { const v = document.getElementById('view') || document.body; if (v.dataset.hand !== (c || '')) { v.dataset.hand = c || ''; } };
function put(p, why) { const g = BUSY.held; if (!g) return; BUSY.held = null; start = null; delete document.body.dataset.holding; g.drop(p, why); look(p); }
function look(p) { if (BUSY.held) { cursor('hold'); return; } const h = blocked() ? null : seek(p), was = under; under = h; if ((was && was.g) !== (h && h.g)) { if (was && was.g.hover) was.g.hover(null); } if (h && h.g.hover) h.g.hover(h.what); cursor(h ? 'take' : ''); }
if (typeof document !== 'undefined') {
  const css = document.createElement('style'); css.textContent = '#view[data-hand="take"], #view[data-hand="take"] canvas { cursor: grab !important; } #view[data-hand="hold"], #view[data-hand="hold"] * { cursor: grabbing !important; }'; document.head.append(css);
  addEventListener('pointerdown', (e) => { if (e.button) return; eat = false; const p = point(e); if (BUSY.held) { eat = true; e.stopPropagation(); put(p, 'put'); return; }   // the second click of "click, then click"
    if (blocked() || !inPicture(e)) return; const h = seek(p); if (!h) return; eat = true; start = { x: p.x, y: p.y, t: p.t, far: 0 }; under = null; BUSY.held = h.g; document.body.dataset.holding = ''; cursor('hold'); h.g.take({ ...p, dx: 0, dy: 0 }, h.what); }, true);
  addEventListener('pointermove', (e) => { const p = point(e); if (BUSY.held) { start.far = Math.max(start.far, Math.hypot(p.dx, p.dy)); BUSY.held.move(p); return; } if (!asked) { asked = true; requestAnimationFrame(() => { asked = false; look(P); }); } }, true);
  addEventListener('pointerup', (e) => { if (!BUSY.held || !start) return; const p = point(e); if (start.far < 7) return;   // it was a click: the thing stays in the hand until the next click
    put(p, 'put'); }, true);
  addEventListener('click', (e) => { if (!eat) return; eat = false; e.stopPropagation(); e.preventDefault(); }, true);
  const lose = () => put({ ...P, dx: 0, dy: 0 }, 'lost'); addEventListener('blur', lose); document.addEventListener('visibilitychange', () => { if (document.hidden) lose(); }); addEventListener('pointercancel', lose);
}
export function grip(g) { GRIPS.push(g); return { remove() { const i = GRIPS.indexOf(g); if (i >= 0) GRIPS.splice(i, 1); if (BUSY.held === g) put({ ...P, dx: 0, dy: 0 }, 'lost'); } }; }
// lets go of whatever is held, for a level whose own clock has run out
export const letGo = () => put({ ...P, dx: 0, dy: 0 }, 'lost');

// ---- the feel of a value ---------------------------------------------------------------------------------------------------------------------
// one number that is drawn to another: k is how strongly, c how soon it stops swinging (1 is never past the end, 0.4 swings a few times)
export function spring({ value = 0, k = 180, c = 0.8 } = {}) { const s = { value, v: 0, to: value, k, c, step(d) { s.v += ((s.to - s.value) * s.k - s.v * 2 * Math.sqrt(s.k) * s.c) * d; s.value += s.v * d; return s.value; }, get still() { return Math.abs(s.to - s.value) < 0.0005 && Math.abs(s.v) < 0.002; } }; return s; }
// a string gives less the more it is stretched: the length it really reaches when the hand is l away and it can be stretched to most
export const elastic = (l, most) => (l <= most * 0.6 ? l : most * (0.6 + 0.4 * (1 - Math.exp(-(l - most * 0.6) / (most * 0.4)))));
// slide({ value, notches, friction, coast, stiff, ratchet, returns, bounce, onMove, onNotch, onRest, onEnd })
//   value        0 to 1. hand(v) is where the hand wants it, let() is letting go, set(v) puts it somewhere at once, value is where it is
//   friction     0 follows the hand at once, 0.5 drags, 0.9 is very heavy
//   notches      a number of equal steps (5 gives six places) or a list of places from 0 to 1; pull is how strongly each draws while the hand moves (0 to 1)
//   coast        how long it runs on after a quick throw, in seconds (0.33)
//   stiff(v)     0 to 1: how much harder it moves at v, as a lever that meets something
//   ratchet      true: it climbs click by click and never slips back; release() lets it go. Each notch first resists and then gives
//   returns      true, or a value: it goes back there when it is let go, falling faster and faster if heavy is true
//   bounce       0 settles softly, 1 swings past and back
//   onMove(v, speed), onNotch(i, count, v), onRest(v), onEnd(0 or 1, speed): the answers, all while it moves
export function slide(o = {}) { const list = Array.isArray(o.notches) ? o.notches : o.notches ? Array.from({ length: o.notches + 1 }, (_, i) => i / o.notches) : null, near1 = (v) => list.reduce((b, n, i) => (Math.abs(n - v) < Math.abs(list[b] - v) ? i : b), 0);
  let v = clamp(o.value ?? 0), want = v, held = false, vel = 0, free = 0, stopped = true, notch = list ? near1(v) : 0, floor = 0, was = v, ended = v <= 0 ? 0 : v >= 1 ? 1 : null; const rate = mix(70, 5, clamp(o.friction ?? 0.15) ** 0.7);
  const f = { get value() { return v; }, get notch() { return notch; }, get speed() { return vel; }, get held() { return held; }, get still() { return stopped; }, count: list ? list.length : 0,
    hand(x) { held = true; stopped = false; want = clamp(x); go(); }, let() { if (!held) return; held = false; free = 0; stopped = false; go(); }, set(x) { v = want = was = clamp(x); vel = 0; held = false; if (list) { notch = near1(v); floor = o.ratchet ? notch : 0; } if (o.onMove) o.onMove(v, 0); },
    release() { floor = 0; want = 0; held = false; stopped = false; f.falling = true; go(); }, to(x) { want = clamp(x); held = false; free = 9; f.aim = want; stopped = false; go(); } };
  const step = (d) => { let goal = want; const hard = o.stiff ? clamp(o.stiff(v)) : 0;
    if (held) { f.falling = false; f.aim = null; if (o.ratchet && list) { goal = Math.max(goal, list[floor]); const nx = list[floor + 1]; if (nx !== undefined) { const w = nx - list[floor], k = clamp((goal - list[floor]) / w); goal = goal >= list[floor] + w * 0.72 ? Math.min(goal, nx) : list[floor] + w * k * k * 0.42; } }
      else if (list && (o.pull ?? 0.6) > 0) { const n = list[near1(goal)], gap = 1 / Math.max(1, list.length - 1), k = 1 - clamp(Math.abs(goal - n) / (gap * 0.32)); goal = mix(goal, n, k * (o.pull ?? 0.6)); }
      const x = v + (goal - v) * (1 - Math.exp(-d * rate * (1 - hard * 0.92))); vel = mix(vel, (x - v) / d, 0.25); v = x; }
    else { free += d; if (f.falling) { vel -= 3.2 * d; v += vel * d; }
      else { const home = f.aim != null ? f.aim : o.returns !== undefined && o.returns !== false ? (o.returns === true ? 0 : o.returns) : null, coast = o.coast ?? 0;
        if (home !== null && o.heavy) { vel += Math.sign(home - v) * 5 * d; v += vel * d; if (Math.sign(home - v) !== Math.sign(vel) && Math.abs(home - v) < 0.06) { v = home; vel = 0; } }
        else if (home === null && free < coast) { vel *= Math.exp(-d * 5 / coast); v += vel * d; }
        else if (home !== null || list) { const t = home !== null ? home : list[o.ratchet ? floor : near1(v + vel * 0.05)], k = o.k ?? 260, c = mix(1.05, 0.32, o.bounce ?? 0.35); vel += ((t - v) * k - vel * 2 * Math.sqrt(k) * c) * d; v += vel * d; if (Math.abs(t - v) < 0.0008 && Math.abs(vel) < 0.01) { v = t; vel = 0; } }
        else vel *= Math.exp(-d * 14); } }
    if (v <= 0 || v >= 1) { const e = v <= 0 ? 0 : 1, sp = Math.abs(vel); v = e; if (ended !== e) { ended = e; if (o.onEnd) o.onEnd(e, sp); } if (!held) vel = f.falling || o.heavy ? (sp > 0.6 ? -vel * 0.18 : 0) : vel * -0.1; if (f.falling && Math.abs(vel) < 0.05) f.falling = false; } else if (v > 0.02 && v < 0.98) ended = null;
    if (list) { let i = near1(v); if (o.ratchet && held && v >= list[Math.min(floor + 1, list.length - 1)] - 0.004 && floor < list.length - 1) { floor++; i = floor; } else if (o.ratchet && !f.falling) i = Math.max(i, floor); if (o.ratchet && f.falling) i = near1(v); if (i !== notch && (!o.ratchet || i === floor || f.falling)) { notch = i; if (o.onNotch) o.onNotch(i, list.length, v); } } };
  const run = (d) => step(d); let off = null;
  run.after = () => { if (Math.abs(v - was) > 0.00002 || held) { if (o.onMove) o.onMove(v, vel); was = v; } const rest = !held && !f.falling && Math.abs(vel) < 0.004 && (!list || Math.abs(v - (o.returns || f.aim != null ? v : list[o.ratchet ? floor : near1(v)])) < 0.002) && free > (o.coast ?? 0) * 0.9 && (o.returns === undefined || o.returns === false || Math.abs(v - (o.returns === true ? 0 : o.returns)) < 0.003) && (f.aim == null || Math.abs(v - f.aim) < 0.003);
    if (rest && !stopped) { stopped = true; f.aim = null; vel = 0; if (off) off(); off = null; if (o.onMove) o.onMove(v, 0); if (o.onRest) o.onRest(v); } };
  const go = () => { if (!off) off = every(run); }; return f; }

// ---- the swing of a thing that hangs from the hand -----------------------------------------------------------------------------------------------
// weight({ lag: 0, swing: 0.4, heavy: 1 }): to(x, y, z) is where the hand is; at is where the thing is; lean is how far it swings about x and about z, in radians.
// lag 0 keeps it exactly under the pointer; 0.1 lets it trail a little, as a heavy thing on a cushion of air does. heavy makes the swing slower and wider
export function weight({ lag = 0, swing = 0.4, heavy = 1, most = 0.55, at = [0, 0, 0] } = {}) { const w = { hand: [...at], at: [...at], lean: { x: 0, z: 0 }, turn: { x: 0, z: 0 }, v: [0, 0, 0], speed: 0, to(x, y, z) { w.hand = [x, y, z]; }, set(x, y, z) { w.hand = [x, y, z]; w.at = [x, y, z]; w.v = [0, 0, 0]; },
    step(d) { const a = w.at.slice(), k = lag > 0 ? 1 - Math.exp(-d / lag) : 1; for (let i = 0; i < 3; i++) w.at[i] += (w.hand[i] - w.at[i]) * k; const v = w.at.map((p, i) => mix(w.v[i], (p - a[i]) / d, 0.18)), g = 46 / heavy, c = 2 * Math.sqrt(g) * 0.16;
      const ax = clamp((v[0] - w.v[0]) / d, -60, 60), az = clamp((v[2] - w.v[2]) / d, -60, 60); w.v = v; w.speed = Math.hypot(...v);
      w.turn.z += (-w.lean.z * g - w.turn.z * c + ax * swing) * d; w.turn.x += (-w.lean.x * g - w.turn.x * c - az * swing) * d; w.lean.z = clamp(w.lean.z + w.turn.z * d, -most, most); w.lean.x = clamp(w.lean.x + w.turn.x * d, -most, most); } }; return w; }

// ---- where things are on the page --------------------------------------------------------------------------------------------------------------------
const box = (st) => st.canvas.getBoundingClientRect(), T = (st) => st.THREE, tmp = {};
const onPage = (st, at) => { const v = (tmp.v = tmp.v || new (T(st).Vector3)()); if (at.isObject3D) at.getWorldPosition(v); else if (at.isVector3) v.copy(at); else v.set(...at); v.project(st.cam); const r = box(st); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, front: v.z < 1 }; };
const rayAt = (st, p) => { const r = box(st), c = (tmp.r = tmp.r || new (T(st).Raycaster)()); c.setFromCamera(new (T(st).Vector2)((p.x - r.left) / r.width * 2 - 1, 1 - (p.y - r.top) / r.height * 2), st.cam); return c; };
const vec = (st, a) => (a.isVector3 ? a.clone() : new (T(st).Vector3)(...a));
// the nearest of several places and how strongly it draws: { place, d (pixels), pull (0 to 1) }, or null when none is within px pixels. A place is { at: [x, y, z] } or { x, y } on the page
export function near(p, places, px = 40, st = null) { let best = null; for (const q of places) { if (q.open === false) continue; const c = q.at ? onPage(st, q.at) : q, d = Math.hypot(c.x - p.x, c.y - p.y); if (d <= px && (!best || d < best.d)) best = { place: q, d, pull: 1 - d / px }; } return best; }
// every thing that can be taken, for the play scripts only: careersFeel.things() gives { name, x, y } in page pixels, and `to` for each place it can go or each end of its line
// the place given for a thing is one where a press really takes it: its middle, or, if another thing stands in front of that, the nearest place where it can still be seen. covered: true means there is none
const pressable = (t) => { const m = t.where(), takes = (q) => { const s = seek({ ...q, dx: 0, dy: 0, speed: 0 }); return s && s.g === t.g; }; if (takes(m)) return m; const r = t.bounds(); let best = null; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) { const q = { x: r[0] + (r[2] - r[0]) * i / 12, y: r[1] + (r[3] - r[1]) * j / 12 }, far = Math.hypot(q.x - m.x, q.y - m.y); if ((!best || far < best.far) && takes(q)) best = { ...q, far }; } return best ? { x: best.x, y: best.y } : { ...m, covered: true }; };
const bounds = (st, o) => { const b = new (T(st).Box3)().setFromObject(o.hit || o.thing), xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = onPage(st, [x, y, z]); xs.push(q.x); ys.push(q.y); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
const THINGS = new Set(); if (typeof window !== 'undefined') window.careersFeel = { things: () => [...THINGS].filter((t) => t.can()).map((t) => ({ name: t.name, ...pressable(t), to: t.to() })), get held() { return BUSY.held ? BUSY.held.name || true : null; } };
const heart = (st, o) => (o.middle ? o.middle() : new (T(st).Box3)().setFromObject(o.hit || o.thing).getCenter(new (T(st).Vector3)()));   // the middle of what can be seen of a thing
const listed = (t) => { THINGS.add(t); return () => THINGS.delete(t); };
// is the pointer over the thing: over its own blocks, or within `reach` pixels of its middle, so that a child need not aim
const onStage = (st, o) => { let t = o.thing; while (t.parent) t = t.parent; return !st.cur || t === st.cur.scene; };   // a thing of a scene that is not showing cannot be taken
const overThing = (st, o) => (p) => { if (o.hits) return o.hits(p); if (!onStage(st, o)) return null; const t = o.hit || o.thing, c = onPage(st, heart(st, o)); const h = rayAt(st, p).intersectObject(t, true).find((x) => x.object.visible); if (h) return { rank: h.distance / 1e5 }; const px = Math.hypot(c.x - p.x, c.y - p.y); return px <= (o.reach ?? 26) ? { rank: 1 + px / 1e4 } : null; };
// the camera's slight sway stops, just where it is, the first time a thing of the scene is taken: nothing moves under the hand
const steady = (st) => { const c = st.cur; if (c && !c.still && !c.camera && c.eye) { c.eye = st.cam.position.toArray(); c.still = true; } };
const voiceOf = (name, set) => (name === false || !name ? null : typeof name === 'function' ? name(set) : S.voice(name, set)); const tell = (voice, v, s) => voice.set(voice.by === 'place' ? v : clamp(Math.abs(s) * 0.9), s);   // a string sounds by how far it is stretched, a motor by how fast it goes

// ---- carrying ----------------------------------------------------------------------------------------------------------------------------------------
// carry(stage, { thing, name, places: [{ at: [x, y, z] }, …], on: 0, lift: 0.5, px: 40, swing: 0.4, lag: 0, heavy: 1, home: true, can, material: 'wood', voice: 'carry', onTake, onMove, onNear, onSnap, onPut, onHome })
// The thing moves over the flat ground at height `on` (or over `plane`: { point, normal }, or 'view', a plane that faces the camera through the thing). It rises by lift while it is held.
// Within px pixels of a place it is drawn towards it; let go there, it snaps home with a click: onSnap(place). Let go elsewhere: onPut(point) may give back true to leave it there; otherwise it goes back where it came from.
// onMove(share, speed, point) comes while the mouse moves: share is how near the nearest open place is, from 0 to 1. A place with open: false is passed over
export function carry(st, o) { const th = o.thing, Vec = T(st).Vector3, w = weight({ swing: o.swing ?? 0.4, lag: o.lag ?? 0, heavy: o.heavy ?? 1, most: o.most ?? 0.55 }), home = th.position.clone(), turn = th.rotation.clone(), lift = spring({ k: 220, c: 0.7 }), px = o.px ?? 40, name = o.name || th.name || 'thing';
  const up = th.parent, toLocal = (v) => (up ? up.worldToLocal(v) : v), wp = () => th.getWorldPosition(new Vec()); let off = null, grab = new Vec(), got = null, voice = null, held = false, aim = null, run = null, squash = spring({ value: 1, k: 420, c: 0.45 }); squash.to = 1;
  const plane = new (T(st).Plane)(); const spot = (p) => { const r = rayAt(st, p).ray, h = new Vec(); return r.intersectPlane(plane, h) ? h : null; };
  const draw = () => { const v = new Vec(...w.at); v.y += lift.value; toLocal(v); th.position.copy(v); th.rotation.set(turn.x + w.lean.x, turn.y, turn.z + w.lean.z); if (o.squash !== false) { const s = squash.value; th.scale.set(size.x * (2 - s) ** 0.5, size.y * s, size.z * (2 - s) ** 0.5); } }; const size = th.scale.clone();
  const go = () => { if (off) return; run = (d) => { if (aim) { const k = 1 - Math.exp(-d * 16); w.to(...w.hand.map((c, i) => c + (aim[i] - c) * k)); } w.step(d); lift.step(d); squash.step(d); }; run.after = () => { draw(); if (held && voice) voice.set(clamp(w.speed / 9), w.speed); if (!held && lift.still && squash.still && Math.abs(w.lean.x) + Math.abs(w.lean.z) < 0.002 && Math.abs(w.turn.x) + Math.abs(w.turn.z) < 0.01 && (!aim || Math.hypot(...w.at.map((c, i) => c - aim[i])) < 0.004)) { if (aim) { w.set(...aim); draw(); } off(); off = null; const f = after; after = null; aim = null; if (f) f(); } }; off = every(run); }; let after = null;
  const g = { name, can: () => (o.can ? !!o.can() : true), over: overThing(st, o), hover: o.onHover,
    take(p) { held = true; steady(st); if (!off) { turn.copy(th.rotation); size.copy(th.scale); } aim = null; after = null; const at = wp(); w.set(at.x, at.y - lift.value, at.z); lift.to = o.lift ?? 0.45; if (o.plane === 'view') plane.setFromNormalAndCoplanarPoint(st.cam.getWorldDirection(new Vec()).negate(), at); else if (o.plane && o.plane.point) plane.setFromNormalAndCoplanarPoint(vec(st, o.plane.normal || [0, 1, 0]).normalize(), vec(st, o.plane.point)); else plane.set(new Vec(0, 1, 0), -(o.on ?? at.y)); const h = spot(p); grab = h ? at.clone().sub(h) : new Vec(); grab.y = o.plane ? grab.y : 0; got = null; S.play('pick', { material: o.material }); voice = voiceOf(o.voice ?? 'carry', { material: o.material }); if (o.onTake) o.onTake(); go(); },
    move(p) { const h = spot(p); if (!h) return; h.add(grab); const places = typeof o.places === 'function' ? o.places() : o.places || [], n = near(p, places, px, st); let v = h; if (n) { const q = vec(st, n.place.at); v = h.clone().lerp(q, n.pull ** 0.7 * 0.9); lift.to = (o.lift ?? 0.45) * (1 - n.pull * 0.75); } else lift.to = o.lift ?? 0.45;
      if ((n && n.place) !== got) { got = n ? n.place : null; if (o.onNear) o.onNear(got); if (got) S.play('near', { material: o.material }); } w.to(v.x, v.y, v.z); if (o.onMove) { const far = places.length ? near(p, places, 100000, st) : null; o.onMove(far ? clamp(1 - far.d / (o.far ?? 320)) : 0, w.speed, v); } go(); },
    drop(p, why) { held = false; if (voice) { voice.stop(); voice = null; } lift.to = 0; if (got && why === 'put') { const q = got; got = null; const at = vec(st, q.at); aim = [at.x, at.y, at.z]; home.copy(toLocal(at.clone())); after = null; S.play('snap', { material: o.material, heavy: o.heavy }); squash.v = -3.2; go(); if (o.onNear) o.onNear(null); if (o.onSnap) o.onSnap(q); return; }
      got = null; const v = new Vec(...w.hand); if (why === 'put' && o.onPut && o.onPut(v) === true) { aim = [v.x, v.y, v.z]; home.copy(toLocal(v.clone())); after = null; S.play('put', { material: o.material, heavy: o.heavy }); squash.v = -2; go(); return; }
      const b = up ? up.localToWorld(home.clone()) : home.clone(); aim = [b.x, b.y, b.z]; if (o.home === false && why === 'put') { aim = [v.x, v.y, v.z]; home.copy(toLocal(v.clone())); } after = () => { S.play('put', { material: o.material, soft: true }); if (o.onHome) o.onHome(); }; go(); } };
  const a = grip(g), un = listed({ name, g, bounds: () => bounds(st, o), can: () => g.can() && onStage(st, o), where: () => onPage(st, heart(st, o)), to: () => (typeof o.places === 'function' ? o.places() : o.places || []).filter((q) => q.open !== false).map((q) => onPage(st, q.at)) });
  return { get held() { return held; }, weight: w, home(at) { home.copy(at); }, remove() { a.remove(); un(); if (off) off(); } }; }

// ---- pulling along a line -------------------------------------------------------------------------------------------------------------------------------
// pull(stage, { thing, name, from: [x, y, z], to: [x, y, z], …the settings of slide(), voice, notch: 'notch', pitch, place: true })
// The line runs from `from` (value 0) to `to` (value 1); the value follows the pointer along the line as it is seen on the page. place: true moves the thing along the line by itself;
// give place: false and turn or bend the thing in onMove(v, speed) instead, as for a lever whose handle goes round. from and to may be functions
export function pull(st, o) { const at = (e) => (typeof e === 'function' ? e() : e), name = o.name || o.thing.name || 'slider'; let base = 0, voice = null, held = false;
  const share = (p) => { const a = onPage(st, at(o.from)), b = onPage(st, at(o.to)), x = b.x - a.x, y = b.y - a.y; return ((p.x - a.x) * x + (p.y - a.y) * y) / Math.max(1, x * x + y * y); };
  const f = slide({ ...o, onMove(v, s) { if (o.place !== false) { const a = vec(st, at(o.from)).lerp(vec(st, at(o.to)), v); o.thing.position.copy(o.thing.parent ? o.thing.parent.worldToLocal(a) : a); } if (voice) tell(voice, v, s); if (o.onMove) o.onMove(v, s); }, onNotch(i, n, v) { if (o.notch !== false) S.play(o.notch || (o.ratchet ? 'ratchet' : 'notch'), { i, of: n, pitch: o.pitch, back: f.speed < 0, material: o.material }); if (o.onNotch) o.onNotch(i, n, v); },
    onEnd(e, s) { if (o.endSound !== false && s > 0.15) S.play('stop', { hard: clamp(s / 3), heavy: o.heavy ? 2 : 1, material: o.material }); if (o.onEnd) o.onEnd(e, s); }, onRest(v) { if (voice && !held) { voice.stop(); voice = null; } if (o.onRest) o.onRest(v); } });
  const g = { name, can: () => (o.can ? !!o.can() : true), over: overThing(st, o), hover: o.onHover, take(p) { held = true; steady(st); base = f.value - share(p); if (!voice) voice = voiceOf(o.voice, { material: o.material, pitch: o.pitch }); S.play('grab', { material: o.material }); f.hand(f.value); if (o.onTake) o.onTake(); }, move(p) { f.hand(share(p) + base); }, drop() { held = false; f.let(); if (o.onLet) o.onLet(f.value); } };
  if (o.place !== false) f.set(f.value); const a = grip(g), un = listed({ name, g, bounds: () => bounds(st, o), can: () => g.can() && onStage(st, o), where: () => onPage(st, heart(st, o)), to: () => [onPage(st, at(o.from)), onPage(st, at(o.to))] });
  return Object.assign(f, { feel: f, remove() { a.remove(); un(); if (voice) voice.stop(); } }); }

// ---- turning ----------------------------------------------------------------------------------------------------------------------------------------------
// turn(stage, { thing, name, centre: [x, y, z] (the thing's own middle), sweep: 270, start: -135, …the settings of slide(), onMove(v, speed, degrees) })
// The value goes from 0 to 1 over `sweep` degrees round the centre as it is seen on the page; start is where 0 is, clockwise from the top. sweep over 360 is several turns
export function turn(st, o) { const c = () => onPage(st, o.centre ? (typeof o.centre === 'function' ? o.centre() : o.centre) : o.thing), sweep = o.sweep ?? 270, name = o.name || o.thing.name || 'dial'; let last = 0, sum = 0, voice = null, held = false; const ang = (p) => { const m = c(); return Math.atan2(p.x - m.x, m.y - p.y) * 180 / Math.PI; };
  const f = slide({ ...o, onMove(v, s) { if (voice) tell(voice, v, s); if (o.onMove) o.onMove(v, s, (o.start ?? -135) + v * sweep); }, onNotch(i, n, v) { if (o.notch !== false) S.play(o.notch || (o.ratchet ? 'ratchet' : 'notch'), { i, of: n, pitch: o.pitch, back: f.speed < 0, material: o.material }); if (o.onNotch) o.onNotch(i, n, v); }, onEnd(e, s) { if (o.endSound !== false && s > 0.15) S.play('stop', { hard: clamp(s / 3), material: o.material }); if (o.onEnd) o.onEnd(e, s); }, onRest(v) { if (voice && !held) { voice.stop(); voice = null; } if (o.onRest) o.onRest(v); } });
  const g = { name, can: () => (o.can ? !!o.can() : true), over: overThing(st, o), hover: o.onHover, take(p) { held = true; steady(st); last = ang(p); sum = f.value; if (!voice) voice = voiceOf(o.voice, { material: o.material, pitch: o.pitch }); S.play('grab', { material: o.material }); f.hand(f.value); if (o.onTake) o.onTake(); },
    move(p) { const a = ang(p); let d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a; sum = clamp(sum + d / sweep, -0.05, 1.05); f.hand(sum); }, drop() { held = false; f.let(); if (o.onLet) o.onLet(f.value); } };
  const a = grip(g), un = listed({ name, g, bounds: () => bounds(st, o), can: () => g.can() && onStage(st, o), where: () => { return onPage(st, heart(st, o)); }, to: () => [0, 0.25, 0.5, 0.75, 1].map((v) => { const m = c(), t = ((o.start ?? -135) + v * sweep) * Math.PI / 180, r = o.radius ?? 40; return { x: m.x + Math.sin(t) * r, y: m.y - Math.cos(t) * r }; }) });
  return Object.assign(f, { feel: f, remove() { a.remove(); un(); if (voice) voice.stop(); } }); }

// ---- a stick -------------------------------------------------------------------------------------------------------------------------------------------------
// tilt(stage, { thing, name, reach: 60, dead: 0.08, returns: true, voice, onMove(x, y, amount) }) : x and y run from -1 to 1 (y is up); radius is how many pixels of the page make a full push.
// It leans the thing by `lean` radians unless lean is 0. Clicked, it stays where it is put until the next click, so that nobody has to hold it down
export function tilt(st, o) { const x = spring({ k: o.k ?? 170, c: o.c ?? 0.34 }), y = spring({ k: o.k ?? 170, c: o.c ?? 0.34 }), R = o.radius ?? 90, name = o.name || o.thing.name || 'stick', r0 = o.thing.rotation.clone(); let held = false, off = null, voice = null, from = [0, 0], tick = false;
  const api = { get x() { return x.value; }, get y() { return y.value; }, get held() { return held; } }, run = (d) => { x.step(d); y.step(d); };
  run.after = () => { const m = Math.min(1, Math.hypot(x.value, y.value)), live = m < (o.dead ?? 0.06) ? 0 : m; if (o.lean !== 0) o.thing.rotation.set(r0.x - y.value * (o.lean ?? 0.45), r0.y, r0.z - x.value * (o.lean ?? 0.45)); if (voice) voice.set(live, live); if (o.onMove) o.onMove(live ? x.value : 0, live ? y.value : 0, live); if (m > 0.985 && !tick) { tick = true; S.play('stop', { hard: 0.2, material: o.material }); } if (m < 0.9) tick = false;
    if (!held && x.still && y.still) { off(); off = null; if (voice) { voice.stop(); voice = null; } if (o.onMove) o.onMove(x.to, y.to, 0); } };
  const g = { name, can: () => (o.can ? !!o.can() : true), over: overThing(st, o), hover: o.onHover, take(p) { held = true; steady(st); from = [x.value, y.value]; x.k = y.k = 900; x.c = y.c = 1; S.play('grab', { material: o.material }); if (!voice) voice = voiceOf(o.voice, { material: o.material }); if (!off) off = every(run); if (o.onTake) o.onTake(); }, move(p) { let a = from[0] + p.dx / R, b = from[1] - p.dy / R; const m = Math.hypot(a, b); if (m > 1) { a /= m; b /= m; } x.to = a; y.to = b; },
    drop() { held = false; x.k = y.k = o.k ?? 170; x.c = y.c = o.c ?? 0.34; if (o.returns !== false) x.to = y.to = 0; S.play('put', { material: o.material, soft: true }); if (o.onLet) o.onLet(); } };
  const a = grip(g), un = listed({ name, g, bounds: () => bounds(st, o), can: () => g.can() && onStage(st, o), where: () => onPage(st, heart(st, o)), to: () => { const c = onPage(st, heart(st, o)); return [[0, -R], [R, 0], [0, R], [-R, 0]].map(([dx, dy]) => ({ x: c.x + dx, y: c.y + dy })); } });
  return Object.assign(api, { set(a1, b1) { x.to = a1; y.to = b1; if (!off) off = every(run); }, remove() { a.remove(); un(); if (off) off(); if (voice) voice.stop(); } }); }
