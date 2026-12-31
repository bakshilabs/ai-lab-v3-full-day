// The hand: hold, pull, turn and rub. docs/redesign/engagement/BUILD-PLAN.md, section E3. What the plan left open is in NOTES-B.md.
//   hold({ view, hit, sec, click, idle, onProgress(k, info), onFull(), onRelease(k) })
//   pull({ view, hit, from, to, enough, notches, click, onProgress(k, info), onDone(notch, index) })
//   turn({ view, hit, centre, stops, coast, turns, click, onAngle(degrees, info), onStop(stop, index) })
//   rub({ view, hit, cells, enough, onCell(i, j), onDone() })
// Each gives { auto(sec), stop(), k() }. auto() plays the whole action by itself, and gives a promise. hit(e) says whether the pointer is on the handle; for rub it may give { u, v }, the place in the area from 0 to 1.
// Every one also takes: idle (seconds without a press, after which auto() plays; 0 for never), autoSec (how long auto() takes), next() (true while the handle is the most likely next press), onHint(k) (the wordless hint: k is a share of the travel, up to 0.06), and sound (false when the level has its own sounds).
// info is { held, shake: [x, y] }: held is true while the child's own hand moves it, and shake is the tremble in pixels that the level adds to the handle's picture.
// Nothing is timed against the child, and how strongly, how far or how fast the child moves is never passed on as a result.
import { reduced, speed as rate } from './base.js';
import { sfx, hum } from './sound.js';
import { play, ease } from './carry.js';

const SHORT = 250, STILL = 6;   // a press shorter than this many milliseconds, or one that moves less than this many pixels, is a plain click
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), val = (v) => (typeof v === 'function' ? v() : v), xy = (p) => { p = val(p); return Array.isArray(p) ? p : [p.x, p.y]; };
const shake = (k, held) => (held && k > 0.7 && !reduced() ? [(Math.random() * 2 - 1) * 1.5, (Math.random() * 2 - 1) * 1.5] : [0, 0]);

// What the four share: the press and the release, the clock for the do-nothing path, the hint, the held tone, and stop()
function grip({ view, hit, idle = 0, next = () => true, onHint = null, anywhere = false }, { down, move, up, frame, auto }) {
  let held = null, over = false, quiet = performance.now(), hinted = quiet, tone = null, raf = 0, hint = null, last = performance.now(); const g = { anim: null, get held() { return held; }, get over() { return over; } };
  const at = (e) => [e.clientX, e.clientY];
  const press = (e) => { if (over || held || e.button || (e.buttons !== undefined && !(e.buttons & 1))) return; const h = hit(e); if (!h && !anywhere) return; if (g.busy) return; g.anim?.cancel(); g.anim = null; if (hint) { hint.cancel(); hint = null; onHint(0); }
    held = { p: at(e), p0: at(e), t0: e.timeStamp, id: e.pointerId, far: 0, hit: h }; down?.(held, e); };
  const drag = (e) => { if (!held || e.pointerId !== held.id) return; if (e.buttons === 0) { let_(e); return; } for (const c of (e.getCoalescedEvents?.() || []).concat(e)) { const p = at(c); if (p[0] === held.p[0] && p[1] === held.p[1]) continue; const was = held.p; held.p = p; held.far = Math.max(held.far, Math.hypot(p[0] - held.p0[0], p[1] - held.p0[1])); move?.(held, p, was, c, e); if (!held) return; } };
  // after a real drag or a long press the page would still send a click to the picture under the pointer; it is stopped, so that the level does not take the same action twice
  const eat = () => { const f = (e) => { e.stopPropagation(); e.preventDefault(); }; addEventListener('click', f, { capture: true, once: true }); setTimeout(() => removeEventListener('click', f, true), 50); };
  // the same, when the action ends while the button is still down
  const swallow = () => { if (held) { held = null; addEventListener('pointerup', eat, { capture: true, once: true }); } };
  const let_ = (e) => { if (!held || (e && e.pointerId !== undefined && e.pointerId !== held.id)) return; const h = held; held = null; quiet = hinted = performance.now(); g.hush(); if (over) return; h.sec = e?.timeStamp ? e.timeStamp - h.t0 : Infinity; h.lost = !e || e.type !== 'pointerup'; h.t1 = e?.timeStamp || performance.now(); h.rest = clamp((h.t1 - Math.max(last, h.t0)) / 1000, 0, 60) * rate();   // rest: the seconds since the last frame, so that a slow frame loses nothing of a hold
     if (e && e.type === 'pointerup' && up(h) === false) eat(); else if (h.lost) up(h); };
  const lose = () => let_(null);
  const plain = (e) => { if (held) e.preventDefault(); };   // the page must not start to select words or to drag a picture while the hand holds something
  view.addEventListener('pointerdown', press); addEventListener('selectstart', plain); addEventListener('dragstart', plain); addEventListener('pointermove', drag); addEventListener('pointerup', let_); addEventListener('pointercancel', let_); addEventListener('blur', lose);
  const loop = (t) => { if (over) return; raf = requestAnimationFrame(loop); const dt = Math.max(0, (t - last) / 1000) * rate(); last = t; if (held) { frame?.(Math.min(dt, Math.max(0, (t - held.t0) / 1000) * rate())); return; } if (g.anim || g.busy || !next()) { quiet = hinted = performance.now(); return; }
    const now = performance.now(); if (idle > 0 && now - quiet >= idle * 1000 / rate()) { quiet = now; auto(); return; }
    if (onHint && !reduced() && !hint && now - hinted >= 3000 / rate()) { hint = play(0.6, (k) => onHint(0.06 * Math.sin(k * Math.PI))); hint.done.then(() => { hint = null; hinted = performance.now(); }); } };
  raf = requestAnimationFrame(loop);
  Object.assign(g, { hum(k) { if (g.sound === false) return; if (!tone) tone = hum(); tone?.set(k); }, hush() { tone?.stop(); tone = null; },
    // the end of the action: nothing answers after it
    finish() { swallow(); g.stop(); }, letGo() { swallow(); g.hush(); },
    stop() { over = true; held = null; cancelAnimationFrame(raf); g.anim?.cancel(); g.anim = null; hint?.cancel(); g.hush(); view.removeEventListener('pointerdown', press); removeEventListener('pointermove', drag); removeEventListener('pointerup', let_); removeEventListener('pointercancel', let_); removeEventListener('blur', lose); removeEventListener('selectstart', plain); removeEventListener('dragstart', plain); } });
  return g; }

export function hold({ view, hit, sec = 1.2, click = true, idle = 0, autoSec = 0.6, next, onHint, sound = true, onProgress = () => {}, onFull = () => {}, onRelease = () => {} }) {
  let k = 0; const show = (byHand) => { onProgress(k, { held: byHand, shake: shake(k, byHand) }); }, full = () => { G.finish(); onFull(); };
  const auto = async (s = autoSec) => { if (G.over || G.busy) return; G.letGo(); G.busy = true; const k0 = k, a = G.anim = play(s, (q) => { k = k0 + (1 - k0) * q; G.hum(k); show(false); }); if (await a.done) { k = 1; full(); } };
  const G = grip({ view, hit, idle, next, onHint }, { auto,
    frame(dt) { k = Math.min(1, k + dt / sec); G.hum(k); show(true); if (k >= 1) full(); },
    up(h) { if (click && h.sec < SHORT) { show(false); auto(); return true; } k = Math.min(1, k + h.rest / sec); show(false); if (k >= 1) full(); else onRelease(k); return false; } });
  G.sound = sound; return { auto, stop: G.stop, k: () => k }; }

export function pull({ view, hit, from, to, enough = 0.5, notches = [], click = true, idle = 0, autoSec = 0.4, at = 0, stay = enough >= 1, next, onHint, sound = true, onProgress = () => {}, onDone = () => {} }) {
  let k = at, p = 0, tick = Math.floor(at * 10); const S = sound ? sfx : () => {}, END = 2 * Math.LN2;   // p is the pointer's own travel, in lengths of the line. The handle moves by it times (1 - 0.5 k), so that k = 2 (1 - e^(-p/2))
  const set = (q, byHand) => { k = clamp(q); const n = Math.floor(k * 10 + 1e-6); if (n !== tick) { tick = n; S('ratchet', { gain: 0.5, pitch: 1 + 0.3 * k }); } onProgress(k, { held: byHand, shake: shake(k, byHand) }); };
  const go = (to_, s, how = (q) => q) => { const k0 = k; const a = G.anim = play(s, (q) => set(k0 + (to_ - k0) * how(q), false)); return a.done.then((ok) => { if (G.anim === a) G.anim = null; return ok; }); };
  const done = () => { G.finish(); S('clunk'); onDone(); };
  // with notches the lever stays in use: it drops into the nearest one, and the child may move it again
  const drop = async (i, s) => { G.busy = true; const ok = await go(notches[i], s, ease); G.busy = false; if (ok) { S('clunk'); onDone(notches[i], i); } };
  const near = () => notches.reduce((b, n, i) => (Math.abs(n - k) < Math.abs(notches[b] - k) ? i : b), 0);
  const auto = async (s = autoSec) => { if (G.over || G.busy) return; G.anim?.cancel(); G.letGo(); if (notches.length) return drop((near() + 1) % notches.length, s); G.busy = true; const k0 = k, a = G.anim = play(s, (q) => { set(k0 + (1 - k0) * ease(q), false); G.hum(k); }); if (await a.done) done(); };
  const G = grip({ view, hit, idle, next, onHint }, { auto,
    down() { p = -2 * Math.log(1 - k / 2); G.hum(k); },
    move(h, q, was) { const a = xy(from), b = xy(to), l = [b[0] - a[0], b[1] - a[1]], L2 = l[0] * l[0] + l[1] * l[1] || 1; p = clamp(p + ((q[0] - was[0]) * l[0] + (q[1] - was[1]) * l[1]) / L2, 0, END); set(2 * (1 - Math.exp(-p / 2)), true); G.hum(k); if (!notches.length && p >= END - 1e-3) { h.far = 99; ended = true; } },
    frame() { if (ended) { set(1, false); done(); } else if (k > 0.7) onProgress(k, { held: true, shake: shake(k, true) }); },
    up(h) { set(k, false); if (ended) { set(1, false); done(); return false; } if (h.far < STILL && !h.lost) { if (click) auto(); else if (!stay && !notches.length) go(0, 0.2, ease); return !!click; }
      if (notches.length) drop(near(), 0.15); else if (k >= enough) { G.busy = true; go(1, 0.15).then((ok) => { if (ok) done(); }); } else if (!stay) { S('twang'); go(0, 0.2, (q) => 1 - (1 - q) ** 3); } return false; } });
  let ended = false; G.sound = sound; return { auto, stop: G.stop, k: () => k }; }

const wrap = (d) => ((d + 540) % 360 + 360) % 360 - 180;   // the short way round, from -180 to 180
export function turn({ view, hit, centre, stops = [], coast = 0, turns = 0, click = true, idle = 0, autoSec = 0, at = stops[0] || 0, next, onHint, sound = true, onAngle = () => {}, onStop = () => {} }) {
  // angles are in degrees, 0 at the top and growing clockwise, as on a dial
  let ang = at, tick = Math.floor(at / 30), way = 0, sum = 0, head = null, from = null, speeds = []; const S = sound ? sfx : () => {}, whole = turns * 360;
  const deg = (q) => { const c = xy(centre), x = q[0] - c[0], y = q[1] - c[1]; return Math.hypot(x, y) < STILL ? null : Math.atan2(x, -y) * 180 / Math.PI; };
  const share = () => (whole ? clamp(Math.abs(ang - at) / whole) : 0);
  const set = (a, byHand) => { ang = a; const n = Math.floor(ang / 30 + 1e-6); if (n !== tick) { tick = n; S('ratchet', { gain: 0.7 }); } onAngle(ang, { held: byHand, shake: shake(share(), byHand) }); };
  const go = (b, s) => { const a0 = ang, a = G.anim = play(s, (q) => set(a0 + (b - a0) * (1 - (1 - q) ** 3), false)); return a.done.then((ok) => { if (G.anim === a) G.anim = null; return ok; }); };
  const nearest = (a) => stops.reduce((b, n, i) => (Math.abs(wrap(n - a)) < Math.abs(wrap(stops[b] - a)) ? i : b), 0);
  const settle = async (i, s) => { G.busy = true; const ok = await go(ang + wrap(stops[i] - ang), s); G.busy = false; if (ok) onStop(stops[i], i); };
  const done = () => { G.finish(); onStop(); };
  const auto = async (s = autoSec) => { if (G.over || G.busy) return; G.anim?.cancel(); G.letGo();
    if (whole) { G.busy = true; const a0 = ang, b = at + (way || 1) * whole, a = G.anim = play(s || Math.max(0.4, 0.5 * turns), (q) => set(a0 + (b - a0) * q, false)); if (await a.done) done(); return; }
    if (stops.length) return settle((nearest(ang) + 1) % stops.length, s || 0.3); G.busy = true; const ok = await go(ang + 90, s || 0.4); G.busy = false; if (ok) onStop(ang); };
  const G = grip({ view, hit, idle, next, onHint }, { auto,
    down(h) { head = null; from = h.p; speeds = []; sum = Math.abs(ang - at); },
    move(h, q, was, e) { const a = deg(was), b = deg(q); let d = a === null || b === null ? 0 : wrap(b - a);
      if (whole) { // a small circle that is not drawn round the middle counts too: the turning of the hand's own direction is used when it is the greater. Going back in one press takes nothing away
        h.round = (h.round || 0) + d; h.own ||= 0; if (Math.hypot(q[0] - from[0], q[1] - from[1]) >= 4) { const n = Math.atan2(q[0] - from[0], from[1] - q[1]) * 180 / Math.PI, t = head === null ? 0 : wrap(n - head); head = n; from = q; if (Math.abs(t) < 100) h.own += t; }
        h.most = Math.max(h.most || 0, Math.abs(h.own), Math.abs(h.round)); if (!way) { const same = h.own * h.round > 0 && Math.min(Math.abs(h.own), Math.abs(h.round)) >= 8, big = Math.abs(h.own) > Math.abs(h.round) ? h.own : h.round; if (same || h.most >= 45) way = Math.sign(big); else return; }
        const a1 = at + way * Math.min(whole, sum + h.most); if (Math.abs(a1 - at) > Math.abs(ang - at)) set(a1, true); if (sum + h.most >= whole) h.full = true; return; }
      const t = e.timeStamp; speeds.push([t, d]); while (speeds.length && t - speeds[0][0] > 120) speeds.shift(); if (d) set(ang + d, true); },
    frame() { const h = G.held; if (h?.full) done(); else if (share() > 0.7) onAngle(ang, { held: true, shake: shake(share(), true) }); },
    up(h) { onAngle(ang, { held: false, shake: [0, 0] }); if (h.full) { done(); return false; } if (h.far < STILL && !h.lost) { if (!click) return true; const a = deg(h.p0), i = stops.length && a !== null ? nearest(a) : -1, gap = stops.length > 1 ? Math.min(...stops.map((s, n) => Math.min(...stops.filter((_, m) => m !== n).map((o) => Math.abs(wrap(o - s)) || 360)))) / 2 : 180;
        if (i >= 0 && i !== nearest(ang) && Math.abs(wrap(stops[i] - a)) <= gap) settle(i, 0.3); else auto(); return true; }
      if (whole) return false; speeds = speeds.filter((x) => h.t1 - x[0] < 120); const v = speeds.length > 1 ? speeds.reduce((s, x) => s + x[1], 0) / 0.12 : 0, on = coast && Math.abs(v) > 180 ? clamp(v * 0.25, -coast, coast) : 0;   // degrees a second over the last 0.12 seconds
      if (stops.length) { const i = nearest(ang + on); G.busy = true; const b = ang + on + wrap(stops[i] - ang - on); go(b, on ? 0.5 : 0.3).then((ok) => { G.busy = false; if (ok) onStop(stops[i], i); }); } else { G.busy = true; (on ? go(ang + on, 0.5) : Promise.resolve(true)).then((ok) => { G.busy = false; if (ok) onStop(ang); }); } return false; } });
  G.sound = sound; return { auto, stop: G.stop, k: () => (whole ? share() : ang) }; }

export function rub({ view, hit, cells = [8, 5], enough = 0.85, idle = 0, autoSec = 0.3, next, onHint, sound = 'squeak', onCell = () => {}, onDone = () => {} }) {
  const [nx, ny] = cells, all = nx * ny, on = new Set(); let third = 0; const name = sound === true ? 'squeak' : sound;
  const mark = (n) => { if (on.has(n)) return; on.add(n); onCell(n % nx, Math.floor(n / nx)); const t = Math.floor(on.size / all * 3 + 1e-6); if (t > third) { third = t; if (name) sfx(name); } };
  const place = (e) => { const h = hit(e); if (!h) return null; if (h.u !== undefined) return h.u < 0 || h.u > 1 || h.v < 0 || h.v > 1 ? null : [h.u, h.v]; const r = view.getBoundingClientRect(), u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height; return u < 0 || u > 1 || v < 0 || v > 1 ? null : [u, v]; };
  const cell = (q) => Math.min(nx - 1, Math.floor(q[0] * nx)) + nx * Math.min(ny - 1, Math.floor(q[1] * ny));
  const auto = async (s = autoSec) => { if (G.over || G.busy) return; G.busy = true; G.letGo(); const rest = [...Array(all).keys()].filter((n) => !on.has(n)); let i = 0; const a = G.anim = play(s, (q) => { while (i < Math.round(q * rest.length)) mark(rest[i++]); }); if (await a.done) { G.finish(); onDone(); } };
  const G = grip({ view, hit, idle, next, onHint, anywhere: true }, { auto,
    down(h, e) { h.last = h.first = place(e); },
    move(h, p, was, e) { const q = place(e); if (h.far < 4) { return; } if (q) { const a = h.last || q, n = Math.max(1, Math.ceil(Math.max(Math.abs(q[0] - a[0]) * nx, Math.abs(q[1] - a[1]) * ny) * 4)); for (let i = 0; i <= n; i++) mark(cell([a[0] + (q[0] - a[0]) * i / n, a[1] + (q[1] - a[1]) * i / n])); } h.last = q; if (on.size / all >= enough - 1e-9) { h.done = true; } },
    frame() { if (G.held?.done) auto(); },
    up(h) { if (h.done) { auto(); return false; } return h.far < 4; } });
  G.sound = !!sound; return { auto, stop: G.stop, k: () => on.size / all }; }
