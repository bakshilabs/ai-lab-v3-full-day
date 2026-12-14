// Rocket Base: what can be pressed, for every level, on the shared pressable code (docs/redesign/concepts/pressable/, not changed here).
// The rules it carries out (docs/redesign/CLICKABLE-AND-CLUTTER.md, last section): yellow fill only on things that can be pressed; the one
// most likely next press has the turning outline and every other pressable thing stays still; things that only tell have no outline,
// pill, box or shadow; mouse only.
//   import { pressables } from '../../base/click.js';
//   const P = pressables(root, { off: (el) => instructionsOpen });
//   P.next(el)       makes el the one next press (any earlier next press goes back to waiting)
//   P.none()         no next press (while a test runs or Florence speaks)
//   P.stop()
// While the shared instructions (Next and Back) are open, nothing behind them is pressable: pass off() that is true then, which is the
// "instructOff" rule. A level gives its buttons the class 'press' (or any selector in `press`); signs over the base map use the same call.
import { markPressable, watchPressable } from '../../pressable/pressable.js';
export function pressables(root = document, { press = 'button, .press, [data-pressable]', off = () => false } = {}) {
  let nextEl = null;
  const W = watchPressable({ press, root, sparkles: false, off: (el) => off(el) || el.closest('[data-busy]') !== null });   // sparkles off: the owner chose the turning outline alone (8 Dec 2026)
  const mark = () => { for (const el of root.querySelectorAll('[data-press="next"]')) if (el !== nextEl) markPressable(el, 'wait'); if (nextEl && nextEl.isConnected && !off(nextEl)) { el(nextEl); } };
  const el = (e) => { e.setAttribute('data-press-own', ''); markPressable(e, 'next'); };
  const iv = setInterval(mark, 300);
  return {
    next(e) { if (nextEl && nextEl !== e) { nextEl.removeAttribute('data-press-own'); markPressable(nextEl, 'wait'); } nextEl = e || null; mark(); W.update(); return this; },
    none() { return this.next(null); },
    update() { W.update(); mark(); return this; },
    stop() { clearInterval(iv); W.stop(); if (nextEl) nextEl.removeAttribute('data-press-own'); },
  };
}
// One signboard of the base map as a pressable button laid over its 3D face (demo.js shows how): open levels are buttons, closed ones are
// not buttons at all and answer like toys through alive.js.
export function signButton(into, { label, open, onPress }) {
  if (!open) return null; const b = document.createElement('button'); b.className = 'sign-face press'; b.type = 'button'; b.textContent = label; b.addEventListener('click', onPress); into.append(b); return b;
}
