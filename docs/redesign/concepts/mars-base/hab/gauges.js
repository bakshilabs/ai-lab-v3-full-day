// Mars Base: the three glass gauges at the top right of the picture (DIRECTION.md, section 13), from 1040 to 1250 across and 16 to 98 down at 1280 by 720, and as far from the right edge at any width. The drawing is the shared shell's gauge(), which is not changed.
//   const G = gauges(view, { air: 8, heat: 6, water: 3 });   G.set({ air: 7 });   G.el;   G.remove()
// Every gauge runs from 0 to 10, falls in whole steps, and shows danger at 4 and under: a red-orange figure with a small warning triangle.
import { gauge } from '../../mars-chapter/shell/figures.js';
export const DANGER_AT = 4, ORDER = ['air', 'heat', 'water'];
export function gauges(into, values = {}, o = {}) { const el = document.createElement('div'); el.className = 'hab-gauges'; el.setAttribute('role', 'group'); Object.assign(el.style, { position: 'absolute', right: '30px', top: '16px', width: '210px', height: `${o.height || 82}px`, display: 'flex', justifyContent: 'space-between', pointerEvents: 'none', zIndex: 5 }); into.append(el); const G = {};
  for (const k of o.order || ORDER) { const b = document.createElement('div'); Object.assign(b.style, { position: 'relative', width: '70px', height: '100%', display: 'flex', justifyContent: 'center' }); el.append(b); G[k] = gauge({ shape: k, value: values[k] ?? 10, danger: DANGER_AT, into: b, height: o.height || 82, count: 0 }); }
  return { el, parts: G, set(v) { for (const k in v) if (G[k]) G[k].set(v[k]); return this; }, remove() { for (const k in G) G[k].remove(); el.remove(); } }; }
