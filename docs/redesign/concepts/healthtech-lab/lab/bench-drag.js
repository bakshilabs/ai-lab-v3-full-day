// The two feels of the Signal Bench (levels/1-signal-studio/BRIEF.md): a pad that slides along the band, and a strap that is pulled tight by three clicks.
// The hand itself (press and drag, or click and click) is the shell's grip(); what is here is only the weight of these two things.
//   padDrag(stage, { at(place), places: 8, get, set, busy(place), can, onSeat, onHold })
//   strapPull(stage, { at(), step(), pull(k), click(step), can, onHold })
import { grip, every } from '../../careers-chapter/shell/feel.js';
import * as S from '../../careers-chapter/shell/sound.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const PULLS = [22, 52, 90];                              // how far the tab is pulled for each click, in pixels of a picture 1280 wide
export const REACH = 12, FASTEST = 400;                         // a place draws the pad from 12 pixels, and a pad never slides faster than 400 pixels a second
const page = (st, p) => { const r = st.canvas.getBoundingClientRect(), [x, y] = st.project(...p, r); return { x, y, k: r.width / 1280 }; };

export function padDrag(st, o) { const N = o.places ?? 8; let held = false, base = 0, want = o.get(), v = o.get(), speed = 0, voice = null, off = null, seat = null, was = 0;
  const share = (p) => { const a = page(st, o.at(1)), b = page(st, o.at(N)), x = b.x - a.x, y = b.y - a.y; return 1 + (N - 1) * ((p.x - a.x) * x + (p.y - a.y) * y) / Math.max(1, x * x + y * y); }, step1 = () => { const a = page(st, o.at(1)), b = page(st, o.at(N)); return Math.hypot(b.x - a.x, b.y - a.y) / (N - 1) / a.k; };
  const nearest = (x) => { let best = 1, d = 99; for (let i = 1; i <= N; i++) if (!o.busy(i) && Math.abs(i - x) < d) { d = Math.abs(i - x); best = i; } return best; };
  // where the pad would seat if the child let go now
  const goal = () => nearest(Math.abs(want - v) * per < 40 ? clamp(want, 1, N) : v);
  let per = 50; const run = (d) => { let to = held ? clamp(want, 1, N) : seat; const n = nearest(to), gap = Math.abs(to - n) * per; if (held && gap < REACH) to += (n - to) * (1 - gap / REACH) * 0.9; const most = FASTEST / per * d, go = clamp((to - v) * (1 - Math.exp(-d * (held ? 20 : 26))), -most, most); v += go; speed += (Math.abs(go) / d - speed) * 0.2; const at = Math.round(v);
    if (held && at !== was && Math.abs(v - at) < 0.12 && !o.busy(at)) { was = at; S.play('notch', { i: at, of: N, pitch: 1 }); }
    if (!held && Math.abs(v - seat) < 0.012) { v = seat; if (off) off(); off = null; if (voice) voice.stop(); voice = null; S.play('snap', { material: 'plastic' }); o.set(v); if (o.onSeat) o.onSeat(v); } };
  run.after = () => { o.set(v); if (voice) voice.set(clamp(speed * per / FASTEST, 0, 1), speed); }; const go = () => { if (!off) off = every(run); };
  const g = { name: 'pad', can: () => !o.can || o.can(), over: (p) => { const c = page(st, o.at(o.get())); return Math.hypot(c.x - p.x, c.y - p.y) < 31 * Math.max(1, c.k); }, hover: (h) => o.onHover && o.onHover(!!h),
    take(p) { per = step1(); held = true; v = o.get(); was = Math.round(v); base = v - share(p); want = v; voice = voice || S.voice('slide', { material: 'cloth' }); S.play('grab', { material: 'plastic' }); if (o.onHold) o.onHold(true); go(); }, move(p) { want = share(p) + base; }, drop() { held = false; seat = goal(); if (o.onHold) o.onHold(false); go(); } };
  const a = grip(g); return { get held() { return held; }, get aim() { return held ? goal() : 0; }, remove() { a.remove(); if (off) off(); } }; }

export function strapPull(st, o) { let held = false, px = 0, back = 0, base = 0, off = null, voice = null; const need = () => (o.step() >= 3 ? 1 : PULLS[o.step()] - (o.step() ? PULLS[o.step() - 1] : 0));
  // each click first resists and then gives; the strap never slips back past the last click
  const run = (d) => { if (!held) { back *= Math.exp(-d * 14); if (back < 0.004) { back = 0; if (off) off(); off = null; } } }; run.after = () => o.pull(back); const go = () => { if (!off) off = every(run); };
  const g = { name: 'strap', can: () => (!o.can || o.can()) && o.step() < 3, over: (p) => { const c = page(st, o.at()); return Math.hypot(c.x - p.x, c.y - p.y) < 30 * Math.max(1, c.k); }, hover: (h) => o.onHover && o.onHover(!!h),
    take() { held = true; px = 0; base = 0; voice = S.voice('slide', { material: 'cloth' }); S.play('grab', { material: 'cloth' }); if (o.onHold) o.onHold(true); go(); },
    move(p) { const k = page(st, o.at()).k; px = Math.max(0, Math.hypot(p.dx, Math.min(0, p.dy)) * (p.dy <= 4 ? 1 : 0)) / k; while (o.step() < 3 && px - base >= need()) { base += need(); o.click(o.step() + 1); S.play('ratchet', { i: o.step(), of: 3 }); } const k2 = o.step() >= 3 ? 0 : clamp((px - base) / need(), 0, 1); back = k2 * k2 * 0.55 + k2 * 0.3; if (voice) voice.set(clamp(p.speed / 900, 0, 0.7), p.speed); },
    drop() { held = false; if (voice) voice.stop(); voice = null; if (o.onHold) o.onHold(false); go(); } };
  const a = grip(g); return { get held() { return held; }, remove() { a.remove(); if (off) off(); } }; }
