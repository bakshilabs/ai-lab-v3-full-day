// Mars Signal Crisis: a card of the page in the child's hand, with a little weight (docs/redesign/engagement/BUILD-PLAN.md, MS-7; ../../engage/carry.js does the work).
//   const c = carried(el, { weight, material, places, pullWithin })      el stands where the page puts it. places are the middles of all the places that take it, right and wrong, on the page
//   c.move(x, y)            the pointer, on the page
//   c.land(lay, taken)      the hand has let go. lay() is the level's own drawing, which puts the card at its new place at once; its picture then comes down there from where it was. taken false: it glides home with a soft sound
// Where a card lands is decided by the level, from the pointer, before land() is called; nothing waits for the landing
import { carryDom } from '../../engage/carry.js';
const middle = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, busy = new WeakMap();
export const settled = (el) => { const q = busy.get(el); if (q) q(); };   // a card that is still coming down is put down at once
export function carried(el, { weight = 'light', material = 'card', places = [], pullWithin = 60 } = {}) { settled(el); el.style.transition = 'none'; const c = carryDom(el, { weight, material, places, pullWithin }); let on = true, last = performance.now();
  const loop = () => { if (!on) return; const n = performance.now(); c.tick((n - last) / 1000); last = n; requestAnimationFrame(loop); }; requestAnimationFrame(loop);
  return { move(x, y) { c.to([x, y]); }, async land(lay, taken = true) { on = false; const from = middle(el); c.stop(); lay(); el.style.transition = 'none'; const to = middle(el), d = carryDom(el, { weight, material }); let over = false; const end = () => { if (over) return; over = true; d.stop(); if (busy.get(el) === end) busy.delete(el); el.style.transition = ''; }; busy.set(el, end);
      d.to(from); d.tick(9); await (taken ? d.drop(to) : d.miss()); requestAnimationFrame(end); } }; }
