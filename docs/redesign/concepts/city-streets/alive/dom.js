// The toys of the page around the picture (ALIVE-PLAN.md, section 6, step 4): the labels and signs over the picture, the panels in the band, and Florence.
// The signs over the picture ignore the mouse on purpose, so that clicks reach the picture beneath them; this file therefore finds the page's toys
// by their rectangles. A part adds its own page elements with the attribute data-alive="panel" (or "label").
// A page toy moves only by rotate and translate, played as a short Web Animation that ends at rest and leaves nothing behind (see QUESTIONS.md, 1).
const LIST = [['.plate:not(.tap)', 'label'], ['.chip', 'label'], ['.step', 'label'], ['.trial', 'label'], ['.first', 'panel'], ['.over .card', 'panel'], ['.say', 'panel'], ['.mbar', 'panel'], ['.meterbox', 'panel'], ['.flo', 'florence'], ['[data-alive]', null]];
const SEL = LIST.map(([s]) => s).join(',');
const kindOf = (el) => { if (el.dataset && el.dataset.alive) return el.dataset.alive; for (const [s, k] of LIST) if (k && el.matches(s)) return k; return null; };
const shown = (el) => { if (!el.isConnected) return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { if (e.hidden) return false; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false; } return true; };
// every page toy on show now, with its kind
export const domToys = () => [...document.querySelectorAll(SEL)].filter(shown).map((el) => ({ el, kind: kindOf(el) })).filter((t) => t.kind);
// the page toy at a point: the smallest one whose rectangle holds the point. `under` is the element at the point, which wins when it is inside a toy
export function domToyAt(x, y, under) { const own = under && under.closest && under.closest(SEL); if (own && kindOf(own) && shown(own)) return { el: own, kind: kindOf(own) };
  let best = null, area = Infinity; for (const t of domToys()) { const r = t.el.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue; const a = r.width * r.height; if (a < area) { area = a; best = t; } } return best; }

// ---- the movements of page toys ------------------------------------------------------------------------------------------------------------
const K = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.5 : 1);
const deg = (d) => `${(d * K()).toFixed(2)}deg`, px = (p) => `0px ${(p * K()).toFixed(2)}px`;
const FRAMES = {
  'label-h': () => [[{ rotate: '0deg', translate: '0px 0px' }, { rotate: deg(3), translate: '0px -3px', offset: 0.4 }, { rotate: '0deg', translate: '0px 0px' }], 300],
  'label-c': () => [[{ rotate: '0deg', translate: '0px 0px' }, { rotate: deg(7), translate: '0px -7px', offset: 0.25 }, { rotate: deg(-5), translate: '0px -2px', offset: 0.6 }, { rotate: deg(2), offset: 0.82 }, { rotate: '0deg', translate: '0px 0px' }], 520],
  'panel-h': () => [[{ translate: '0px 0px' }, { translate: px(-5), offset: 0.35 }, { translate: '0px 0px' }], 300],
  'panel-c': () => [[{ rotate: '0deg', translate: '0px 0px' }, { rotate: deg(2.2), translate: px(-8), offset: 0.25 }, { rotate: deg(-1.6), translate: px(-2), offset: 0.62 }, { rotate: '0deg', translate: '0px 0px' }], 480],
  'flo-h': () => [[{ translate: '0px 0px' }, { translate: px(-6), offset: 0.4 }, { translate: '0px 0px' }], 300],
  'flo-c': () => [[{ translate: '0px 0px', rotate: '0deg' }, { translate: px(-14), rotate: deg(-5), offset: 0.3 }, { translate: px(-6), rotate: deg(5), offset: 0.6 }, { translate: '0px 0px', rotate: '0deg' }], 520],
  'flo-spin': () => [[{ translate: '0px 0px', rotate: 'y 0deg' }, { translate: px(-14), rotate: 'y 180deg', offset: 0.5 }, { translate: '0px 0px', rotate: 'y 360deg' }], 700],
};
const running = new Map();
// moves a page toy; gives back the animation (or null if the toy is already moving and this is a hover)
export function domMove(el, name, click) { const old = running.get(el); if (old) { if (!click || old.click) return null; old.anim.cancel(); }
  const [frames, ms] = FRAMES[name](); let anim; try { anim = el.animate(frames, { duration: ms, easing: 'ease-in-out' }); } catch (e) { return null; }
  const rec = { anim, click }; running.set(el, rec); const done = () => { if (running.get(el) === rec) running.delete(el); }; anim.onfinish = done; anim.oncancel = done; return anim; }
export const domSettle = () => { for (const r of running.values()) r.anim.cancel(); running.clear(); };
export const domBusy = () => running.size;

// ---- a tap on plain paper, and a puff in the sky -----------------------------------------------------------------------------------------------
function blip(cls, x, y, ms) { const d = document.createElement('i'); d.className = cls; d.style.left = `${x}px`; d.style.top = `${y}px`; document.body.append(d);
  // it goes when its animation ends; the timer is a fallback, and waits while scan.mjs holds the animation still for a picture
  d.onanimationend = () => d.remove(); const gone = () => { if (!d.isConnected) return; if (d.getAnimations().some((a) => a.playState === 'paused')) { setTimeout(gone, ms); return; } d.remove(); }; setTimeout(gone, ms); return d; }
export const paperRing = (x, y) => blip('alive-ring', x, y, 420);
export const puff = (x, y) => blip('alive-puff', x, y, 560);

// ---- the wordless nod of the things that move the game on ----------------------------------------------------------------------------------------
export function nod() { const els = [...document.querySelectorAll('.btn.sun:not(:disabled), .plate.tap')].filter(shown); for (const el of els) { el.classList.remove('alive-look'); void el.offsetWidth; el.classList.add('alive-look'); setTimeout(() => el.classList.remove('alive-look'), 650); } return els.length; }

// the stylesheet of this module is added once, beside this file
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./alive.css', import.meta.url).href; document.head.append(l); }
