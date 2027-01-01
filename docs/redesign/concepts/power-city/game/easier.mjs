// For the play scripts of the levels on a slow machine without a graphics card (the same two helps as --gap and --plain in play.mjs of this folder).
//   GAP=600   leaves that many milliseconds free between two drawings, so that presses of the mouse are not held back
//   PLAIN=1   leaves the glow out
// Without them nothing changes. Called once for each new page, before it opens its address.
const GAP = +process.env.GAP || 0, PLAIN = !!process.env.PLAIN;
export async function easier(p) {
  if (GAP) await p.addInitScript((gap) => { const raf = window.requestAnimationFrame.bind(window); let list = [], on = false, n = 0; const run = (t) => { const l = list; list = []; on = false; for (const [, cb] of l) cb(t); if (list.length) go(); }, go = () => { if (on) return; on = true; setTimeout(() => raf(run), gap); };
    window.requestAnimationFrame = (cb) => { list.push([++n, cb]); go(); return n; }; window.cancelAnimationFrame = (id) => { list = list.filter((q) => q[0] !== id); }; }, GAP);
  if (PLAIN) { const open = p.goto.bind(p); p.goto = (u, o) => open(`${u.replace(/fx=on&?/, '')}${u.includes('?') ? '&' : '?'}plain=1`.replace('?&', '?'), o); } }
