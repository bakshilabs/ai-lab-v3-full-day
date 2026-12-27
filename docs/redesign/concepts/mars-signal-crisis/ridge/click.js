// Mars Signal Crisis: what can be pressed, for every level, on the shared pressable code (docs/redesign/concepts/pressable/, not changed here).
// The rules it carries out (docs/redesign/CLICKABLE-AND-CLUTTER.md, last section): yellow fill only on things that can be pressed; the one
// most likely next press has the turning outline and every other pressable thing stays still; things that only tell have no outline,
// pill, box or shadow; mouse only.
//   import { pressables } from '../../ridge/click.js';
//   const P = pressables(root, { off: (el) => instructionsOpen });
//   P.next(el)       makes el the one next press (any earlier next press goes back to waiting)
//   P.none()         no next press (while a test runs or Florence speaks)
//   P.stop()
// While the shared instructions (Next and Back) are open, nothing behind them is pressable: pass off() that is true then, which is the
// "instructOff" rule. A level gives its buttons the class 'press' (or any selector in `press`); signs over the map use the same call.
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
// The yellow ring that says a thing of the picture can be clicked: a button laid over it, whose middle is the thing's middle. at: [x, y] in pixels of the picture; size: its width in pixels (or [w, h]); label: the writer's words, for a screen reader.
// flat: true draws it as a ring lying on the ground at the foot of a place on the table or the plain: the same width, less tall, with the whole size still pressable.
// It gives the button; the level moves it with place(x, y) when its thing moves, and hands it to P.next() when it is the one next press
export function ring(into, { at = [0, 0], size = 56, label = '', onPress = () => {}, square = false, flat = false } = {}) { if (!document.getElementById('ridge-ring-css')) { const st = document.createElement('style'); st.id = 'ridge-ring-css'; st.textContent = '.ridge-ring{position:absolute;transform:translate(-50%,-50%);background:transparent;border:5px solid #ffcf3d;border-radius:50%;padding:0;margin:0;cursor:pointer;box-shadow:0 3px 0 #b27d12;z-index:4}.ridge-ring.square{border-radius:16px}.ridge-ring.flat{border:0;box-shadow:none;border-radius:0}.ridge-ring.flat::before{content:"";position:absolute;left:0;right:0;top:22%;bottom:22%;border:5px solid #ffcf3d;border-radius:50%;filter:drop-shadow(0 3px 0 #b27d12)}.ridge-ring.flat:hover::before{border-color:#ffe27a}.ridge-ring:hover{border-color:#ffe27a}.ridge-ring.takes:not(.held):not(:hover){opacity:.6;box-shadow:none}.ridge-ring.takes:not(.held)::before,.ridge-ring.takes:not(.held):not(.flat){border-width:3px;filter:none}.ridge-ring.takes.held::before,.ridge-ring.takes.held:not(.flat){border-width:7px}.ridge-ring.takes.held{transform:translate(-50%,-58%)}.ridge-ring:active{transform:translate(-50%,-46%);box-shadow:0 1px 0 #b27d12}'; document.head.append(st); }
  const b = document.createElement('button'); b.type = 'button'; b.className = `ridge-ring press${square ? ' square' : ''}${flat ? ' flat' : ''}`; b.setAttribute('aria-label', label); const [w, h] = Array.isArray(size) ? size : [size, size]; Object.assign(b.style, { width: `${w}px`, height: `${h}px` }); b.place = (x, y) => { b.style.left = `${x}px`; b.style.top = `${y}px`; return b; }; b.place(...at); b.addEventListener('click', onPress); into.append(b); return b; }
// The rings of a step. A ring is on the screen only while its thing answers a press: step([...]) takes every earlier ring away in the same frame and lays the new ones; step([]) leaves none.
//   const R = rings(view);  R.step([{ at, label, onPress, takes: true }]);   takes: this place takes a thing (a dish, a flag, a pin): its ring is thin and dim until R.held(true), and thin and dim again after R.held(false)
export function rings(into) { let on = []; const R = { step(list = []) { for (const b of on) b.remove(); on = list.map((o) => { const b = ring(into, o); if (o.takes) b.classList.add('takes'); return b; }); return on; }, held(v = true) { for (const b of on) b.classList.toggle('held', v); return R; }, list: () => on }; return R; }
