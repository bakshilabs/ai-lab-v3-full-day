// Sky Routes: what can be pressed, and less clutter (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 December 2026).
// The one place where Sky Routes uses the effects shared by every game (../../pressable/pressable.js): the town map and every level call skyPress()
// once, and the levels with things to press in the 3D picture add lures with lure() or autoLures(). It changes no word and no step.
//
//   skyPress({ title, small, press, next, off })   marks every pressable thing on the page (the kit's buttons, plus the level's own selectors), and shows
//                                                  the level's title as plain words for about three seconds. Gives back the watcher { update, stop }
//   lure(parent, { x, y, z, r, beam, small, can, follow })   a pulsing yellow ring on the ground (since 8 Dec 2026 without beam or sparkles) for a pressable place in the
//                                                  3D picture. follow(), if given, is called every frame and gives back [x, y, z] in the parent's space
//   autoLures(scene, { skip, beam })               a lure for every tappable box the level kit's hitBox() made in a scene, except those with .toy or .noLure
//                                                  set, or for which skip(pick) is true. A lure shows only while its box can be tapped
import { watchPressable, markPressable, sparkle, showTitle, cornerButton, makeLures } from '../../pressable/pressable.js';
import { THREE, cam, canvas, view } from '../../level-kit/stage.js';
import * as stage from '../../level-kit/stage.js';
export { watchPressable, markPressable, sparkle, showTitle, cornerButton };

// everything of the level kit that can be pressed. A level adds its own selectors with press: and next:
export const KIT_PRESS = '.btn, button.word, button.tok, button.sw, .gap, .plate.tap, [data-pressable]';
export const KIT_NEXT = '.btn.sun, .btn.big';

// Owner, 8 Dec 2026: only ONE thing on a screen moves all the time, the most likely next press, with the shared turning outline. Of the things that
// match the next selectors, the level's own next selector is asked first, then the kit's; the first one in the page that can be pressed now is
// chosen and carries data-sky-next, which is the only thing the shared watcher marks "next". If its outline would be cut off by a parent that clips
// (overflow), or the thing already draws its own ::before, it gets data-press-ring="no" (the shared plain outline that steps outward).
// window.skyNext() says what was chosen and why, for the check scripts.
// The outline reaches 9 pixels past the button and 1 more is kept free. Under the pointer the button has grown a little (pressable.css), and that 1 pixel is not asked for:
// without this, "Keep the postcard" lost its outline exactly while the pointer rested on it
const clips = (el) => { const r = el.getBoundingClientRect(), d = el.matches(':hover') ? 9 : 10; for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a);
  if (cs.overflow === 'visible' && cs.overflowX === 'visible' && cs.overflowY === 'visible') continue; const q = a.getBoundingClientRect();
  if (r.left - d < q.left || r.top - d < q.top || r.right + d > q.right || r.bottom + d > q.bottom) return true; } return getComputedStyle(el).overflow !== 'visible'; };
const ownBefore = (el) => { if (el.dataset.press === 'next') return el.dataset.skyOwnBefore === '1'; const c = getComputedStyle(el, '::before').content; const own = !!c && c !== 'none' && c !== 'normal'; el.dataset.skyOwnBefore = own ? '1' : '0'; return own; };
function canPressNow(el, off) { if (el.disabled || el.getAttribute('aria-disabled') === 'true' || el.hasAttribute('data-press-own') || off(el)) return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
  if (r.bottom < 0 || r.right < 0 || r.top > innerHeight || r.left > innerWidth) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'; }
export function skyPress({ title = '', small = 'Sky Routes', press = '', next = '', off = null, into = view, titleMs = 3000, kitNext = true } = {}) {
  const sel = press ? `${KIT_PRESS}, ${press}` : KIT_PRESS, lists = [next, kitNext ? KIT_NEXT : ''].filter(Boolean);
  const offF = (el) => el.classList.contains('used') || (off ? off(el) : false);
  const w = watchPressable({ press: `${sel}, [data-sky-next]`, next: '[data-sky-next]', off: offF });
  let chosen = null, info = { chosen: null, candidates: 0, plain: false, why: '' };
  const choose = () => { let pick = null, n = 0; for (const s of lists) { for (const el of document.querySelectorAll(s)) { if (!canPressNow(el, offF)) continue; n++; if (!pick) pick = el; } if (pick) break; }
    if (pick !== chosen) { if (chosen) chosen.removeAttribute('data-sky-next'); chosen = pick; if (pick) pick.setAttribute('data-sky-next', ''); }
    if (pick) { const own = ownBefore(pick), cl = clips(pick), plain = own || cl; if (plain && pick.dataset.pressRing !== 'no') { pick.dataset.pressRing = 'no'; pick.dataset.skyRingSet = '1'; }
      else if (!plain && pick.dataset.skyRingSet) { delete pick.dataset.pressRing; delete pick.dataset.skyRingSet; }
      info = { chosen: (pick.textContent || pick.getAttribute('aria-label') || pick.className || '').trim().replace(/\s+/g, ' ').slice(0, 60), candidates: n, plain, why: own ? 'own ::before' : cl ? 'clipped by a parent' : '' }; }
    else info = { chosen: null, candidates: 0, plain: false, why: '' };
    w.update(); };
  choose(); setInterval(choose, 250);
  window.skyNext = () => ({ ...info, marked: document.querySelectorAll('[data-press="next"]').length });
  if (title && into) showTitle(into, small, title, titleMs);
  // things marked by hand (the corner buttons) lose their effects while they cannot be seen, so that no sparkle is drawn at the corner of the page
  // for a button inside a hidden part, and get them back when they can be seen again
  setInterval(() => { for (const el of document.querySelectorAll('[data-press-own]')) { const r = el.getBoundingClientRect(), seen = r.width > 1 && r.height > 1;
    if (!seen && (el.dataset.press === 'wait' || el.dataset.press === 'next')) { el.dataset.pressHid = el.dataset.press; el.dataset.press = 'off'; }
    else if (seen && el.dataset.pressHid) { if (el.dataset.press === 'off' && el.getAttribute('aria-expanded') !== 'true') el.dataset.press = el.dataset.pressHid; delete el.dataset.pressHid; } } }, 200);
  return w;
}

// ---- lures in the 3D picture -----------------------------------------------------------------------------------------------------------------
let L = null; const autos = new Set(), autoScenes = [];
// a lure is drawn only while the scene it belongs to is the one on the stage, so that no sparkle rises from a scene that is not shown
const rootOf = (o) => { while (o.parent) o = o.parent; return o; };
const onStage = (q) => stage.cur && rootOf(q.g) === stage.cur.scene;
function loop() { requestAnimationFrame(loop);
  for (const sc of autoScenes) for (const p of sc.scene.picks || []) { if (autos.has(p) || p.toy || p.noLure || (sc.skip && sc.skip(p))) continue; autos.add(p); addAuto(p, sc); }
  for (const q of L.list) if (q.follow) { const p = q.follow(); if (p) q.g.position.set(p[0], p[1] + 0.08, p[2]); }
  const hov = stage.hover ? L.list.find((q) => q.pick === stage.hover) || null : null;
  L.tick(performance.now() / 1000, hov); }
function lures() { if (!L) { L = makeLures(THREE, cam, canvas); requestAnimationFrame(loop); } return L; }
// Owner, 8 Dec 2026: the pulsing yellow ground ring stays, but with no beam of light above it and no sparkles round it (q.next is the time of the
// shared lure's next sparkle, so a lure whose next sparkle never comes draws none)
export function lure(parent, o = {}) { const LL = lures(), can = o.can || (() => true); let q = null;
  q = LL.add(parent, { ...o, beam: 0, can: () => !!q && onStage(q) && can() }); q.next = Infinity; if (o.follow) q.follow = o.follow; if (o.pick) q.pick = o.pick; return q; }
export function unlure(q) { if (L && q) L.remove(q); }
function addAuto(p, sc) { const m = p.mesh, g = m.geometry.parameters || { width: 2, height: 2, depth: 2 }, r = sc.r ? sc.r(p) : Math.max(1, Math.max(g.width, g.depth) * 0.55);
  lure(m.parent, { r, beam: sc.beam === undefined ? Math.min(4, g.height * 1.1) : typeof sc.beam === 'function' ? sc.beam(p) : sc.beam, small: sc.small ? sc.small(p) : false, pick: p, can: () => !!p.can(),
    follow: () => [m.position.x, m.position.y - g.height / 2, m.position.z] }); }
export function autoLures(scene, { skip = null, beam, r = null, small = null } = {}) { lures(); autoScenes.push({ scene, skip, beam, r, small }); }
