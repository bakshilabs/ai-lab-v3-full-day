// travel.js: every camera move of games 19 to 24, as one eased move with no cut (../AGREEMENT.md, section 7). README.md in this folder says how to call each part.
//
//   glide(stage, view, seconds, o)   from where the camera is to another view: { eye: [x, y, z], at: [x, y, z], fov }
//   through(stage, o)                a move that passes a surface: the sea, a sheet of glass, a door. The scene may change at the moment it passes
//   moving()                         true while a move runs
//
// Nothing can be pressed while a move runs, and no move begins while the child holds something: it waits until the thing is put down.
// A move that a child has already seen in the same level takes half the time. The muffle of the sound runs with it.
import { BUSY, holding, over, smooth } from './feel.js';
import * as S from './sound.js';
export const moving = () => BUSY.moving > 0;
if (typeof document !== 'undefined') { const c = document.createElement('style'); c.textContent = 'body[data-travelling] .app { pointer-events: none; }'; document.head.append(c); }
const SEEN = new Set(); export const forgetMoves = () => SEEN.clear();   // a level that starts again from its beginning may show its moves whole again
const mix = (a, b, k) => a + (b - a) * k, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const here = (st) => ({ eye: [...st.cur.eye], at: [...st.cur.at], fov: st.cur.fov, drop: st.cur.drop || 0 });
const curve = (p0, p1, p2, p3, t) => p1.map((_, i) => { const a = p0[i], b = p1[i], c = p2[i], d = p3[i]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); });
// a smooth line through a list of views, at an even speed along the way
function line(views) { const v = views.map((x, i) => ({ fov: views[Math.max(0, i - 1)].fov, drop: 0, ...x })), len = [0]; for (let i = 1; i < v.length; i++) len.push(len[i - 1] + Math.max(0.001, dist(v[i].eye, v[i - 1].eye) + 0.35 * dist(v[i].at, v[i - 1].at))); const all = len[len.length - 1];
  return (k) => { const d = k * all; let i = 1; while (i < v.length - 1 && len[i] < d) i++; const t = Math.min(1, Math.max(0, (d - len[i - 1]) / (len[i] - len[i - 1]))), a = v[i - 1], b = v[i], z = v[Math.max(0, i - 2)], y = v[Math.min(v.length - 1, i + 1)]; return { eye: curve(z.eye, a.eye, b.eye, y.eye, t), at: curve(z.at, a.at, b.at, y.at, t), fov: mix(a.fov, b.fov, t), drop: mix(a.drop || 0, b.drop || 0, t) }; }; }
const put = (st, v, apply) => { if (apply) { apply(v); return; } Object.assign(st.cur, v); st.fit(); };
let TURN = Promise.resolve();   // moves wait for each other, so that two calls never pull the camera two ways
async function run(st, o, work) { const before = TURN; let free; TURN = new Promise((r) => { free = r; }); await before; while (holding()) await new Promise((r) => requestAnimationFrame(r));   // the thing in the child's hand comes first
  BUSY.moving++; document.body.dataset.travelling = ''; const id = o.id, sec = o.sec * (id && SEEN.has(id) ? 0.5 : 1); if (id) SEEN.add(id); try { await work(sec); } finally { if (--BUSY.moving === 0) delete document.body.dataset.travelling; free(); } }

// glide(stage, { eye, at, fov }, 1.6, { by: [views on the way], id, sound: false, during(k), apply(view) })
// id names the move, so that the second time in a level it is shorter; without one the end of the move is its name. during(k) is called at every picture, for a door that opens or a light that changes as the camera comes.
// apply(view) is for a scene that places its camera by itself
export function glide(st, to, sec = 1.6, o = {}) { return run(st, { ...o, sec, id: o.id ?? JSON.stringify(to) }, (s) => { const way = line([here(st), ...(o.by || []), to]); if (o.sound !== false && s > 0.9) S.play('whoosh', { d: s }); return over(s, (k) => { const e = smooth(k); put(st, way(e), o.apply); if (o.during) o.during(e); }); }); }

// through(stage, { kind, look, sec, by, to, at, swap, after, colour, muffle, id, during })
//   kind    'water' (down through a surface), 'water-up', 'glass', 'door' or 'plain'
//   look    what lookOn() gave: the surface itself is drawn in the picture as it goes past
//   by, to  the views on the way and the last one. Without swap the whole move is in one scene
//   swap    called at the moment the surface passes; it puts the next scene on the stage (stage.setScene) or shows the other side. after is then the list of views in the new scene, from its first to its last
//   at      where in the move the surface is passed, from 0 to 1 (0.5)
//   muffle  'stay' (the sound stays dull afterwards), 'pass' (only while it passes), 'lift' (a dull sound becomes clear) or 'none'. By itself: water stays, water-up lifts, glass and door pass
export function through(st, o) { const kind = o.kind || 'glass', wet = kind.startsWith('water'), muf = o.muffle || { water: 'stay', 'water-up': 'lift', glass: 'pass', door: 'pass', plain: 'none' }[kind], at = o.at ?? 0.5, wide = o.wide ?? (wet ? 0.24 : 0.2);
  return run(st, { ...o, sec: o.sec ?? 3, id: o.id ?? `${kind}:${JSON.stringify(o.after || o.to)}` }, async (s) => { const first = o.swap ? [here(st), ...(o.by || []), ...(o.to ? [o.to] : [])] : [here(st), ...(o.by || []), o.to]; let way = line(first), swapped = false, heard = false; const eAt = smooth(at); S.play('whoosh', { d: s });
    if (muf === 'pass') S.muffle(true, s * at, 0.6);
    await over(s, (k) => { const e = smooth(k); if (!heard && k >= at - 0.05) { heard = true; if (wet) S.play('splash', { light: kind === 'water-up' }); else if (kind === 'glass') S.play('glassrush', { d: s * 0.3 }); if (muf === 'stay') S.muffle(true, 0.5); else if (muf === 'lift' || muf === 'pass') S.muffle(false, muf === 'pass' ? s * 0.4 : 0.6); }
      if (o.swap && !swapped && k >= at) { swapped = true; const next = o.swap(); if (next && next.scene) st.setScene(next); if (o.after) way = line(o.after); }
      put(st, way(o.swap && o.after ? (swapped ? (e - eAt) / (1 - eAt) : e / eAt) : e), o.apply); if (o.look && kind !== 'plain' && kind !== 'door') { const p = Math.min(1, Math.max(0, (k - at + wide) / (wide * 2))); o.look.surface(p > 0 && p < 1 ? (wet ? 'water' : 'glass') : null, kind === 'water-up' ? 1 - p : p, o.colour || (wet ? '#6fb4d6' : '#cfe9f6')); }
      if (o.during) o.during(e, swapped); });
    if (o.look) o.look.surface(null); }); }
