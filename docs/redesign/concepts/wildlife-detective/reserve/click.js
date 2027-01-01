// Wildlife Detective: what can be pressed, and less clutter, in every level (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026, and the
// owner's revision of 8 Dec 2026 in its last section, which wins). Each level's index.html loads this file after its level.js. It uses the shared
// effects in ../../pressable/ and changes nothing in a level's steps, words or records. It
//   - marks every pressable thing of every level as "wait" (still, yellow, a quiet stripe of light now and then), and at most ONE thing on the screen as
//     "next": that one gets the shared turning outline. The next press is chosen in a fixed order (NEXT_ORDER below); where the first kind in the order
//     that is on show has several equal things (three answers, six places), none is marked, so that the game never leans the child towards one;
//   - gives every thing that can be tapped in the 3D picture (the level's hit boxes) a lure: a pulsing yellow ring on the ground, with no beam;
//   - shows the level's title as plain words for three seconds when the level opens (the chip and the step pill are hidden by click.css).
// CLICK-AUDIT.md in the game's folder lists every kind of thing and what it became.
import { watchPressable, markPressable, showTitle, makeLures } from '../../pressable/pressable.js';
import * as stage from '../../level-kit/stage.js';

// everything that can be pressed in any of the eight levels (the audit names each one)
export const PRESS = ['button', '.plate.tap', '.plate.nb', '.photo .pt', '.pp.on', '.handleT', '.ring', '.grip', '.tlabel', '.loop', '.trythumb', '.ptag', '.arrowp',
  '.ringplate', '.datep', '.pcask', '.cmp', '.lay', '.tool', '.dpin', '.ecard', '#book .slip', '#book .card', '#book .space.open', '#book.full .glued',
  '.rslip', '.rplace.target', '.tcard.target', '.strip.target', '.ctray.target', '.theory .slip.target', '#ringsvg .handle', '#ringsvg .grip', '.gap', '.word', '.tok', '.sw'].join(', ');
// the order in which the one next press is chosen: the yellow button that moves the story on first, then a thing to drag, then a place to press
export const NEXT_ORDER = ['.btn.sun, .btn.big, .dq-btn.dq-sun', '.handleT', '.ringplate', '.grip', '.loop.due', '.loop', '.ring', '.pp.due', '.plate.tap, .plate.nb', '.photo .pt', '.arrowp.said', '.arrowp', '.datep'];   // .arrowp.said: The Whole Picture's arrow that Florence last spoke of (plan round 1, item 4)
// things that match but cannot be pressed now: done, used, set aside, faded out or not taking the pointer
const OFF = '.done, .used, .done-check, .seen.done, .is-empty, .placed, [aria-disabled="true"]';
const gone = (el) => !!el.closest('[hidden], .away, .gone-soft, .out, [data-told]');
// shared instruction pages (concepts/instruct/): nothing in the picture can be pressed while pages show; on a tryIt page only the practice thing
const instructOff = (el) => { const m = document.body.dataset.instruct; if (!m || el.closest('.band, .press-corner')) return false;
  return m === 'on' || (m === 'try' && !el.closest('[data-instruct-try]')); };
export const offNow = (el) => el.matches(OFF) || gone(el) || getComputedStyle(el).pointerEvents === 'none' || instructOff(el);

// a thing whose own ::after draws something (a tick, a dotted edge, a tail) keeps it: the shine is left off it
const OWN_AFTER = '.btn.check, .btn.done-check, .pp, #ov .ring, .handleT, .plate.speech, #trk, .lay';
// a thing whose own ::before draws something (the colour dot of a lantern plate), or that is drawn in SVG (where ::before cannot be drawn), gets the
// shared plain outline instead of the turning one when it is the next press
const OWN_BEFORE = '.plate.nb, #ringsvg .handle, #ringsvg .grip';
function keepOwn() { for (const el of document.querySelectorAll(OWN_AFTER)) if (el.dataset.pressShine !== 'no') el.dataset.pressShine = 'no';
  for (const el of document.querySelectorAll(OWN_BEFORE)) if (el.dataset.pressRing !== 'no') el.dataset.pressRing = 'no'; }

function visibleNow(el) { if (el.disabled || el.getAttribute('aria-disabled') === 'true') return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
  const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'; }

// ---- the one next press -----------------------------------------------------------------------------------------------------------------------
// The chosen thing is marked "next" with data-press-own, so that the shared watcher (which marks only "wait" and "off" here) leaves it alone; when it is
// no longer chosen it is handed back to the watcher.
let chosen = null;
export function nextNow() { const can = (el) => (el === chosen || el.dataset.press === 'wait') && el.dataset.press !== 'quiet' && visibleNow(el) && !offNow(el);
  for (const sel of NEXT_ORDER) { const list = [...document.querySelectorAll(sel)].filter(can); if (!list.length) continue; return list.length === 1 ? list[0] : null; }
  return null; }
function chooseNext() { const el = nextNow(); if (el === chosen) { if (el && el.dataset.press !== 'next') markPressable(el, 'next'); return; }
  if (chosen) { const old = chosen; old.removeAttribute('data-press-own'); markPressable(old, visibleNow(old) && !offNow(old) ? 'wait' : 'off'); }
  chosen = el; if (el) { el.setAttribute('data-press-own', ''); markPressable(el, 'next'); } }

export function pressable() {
  const w = watchPressable({ press: PRESS, next: '', off: offNow, sparkles: false });
  let queued = false; const again = () => { keepOwn(); if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; chooseNext(); }); };
  new MutationObserver(again).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'hidden', 'style'] });
  keepOwn(); chooseNext(); setInterval(chooseNext, 260);
  return w; }

// ---- the 3D picture: a lure under every hit box the level can be tapped on now ----------------------------------------------------------------
// A hit box is { mesh, can, on } in the scene's picks (level-kit/stage.js hitBox). The lure stands on the ground under the box, as wide as the box, and
// is shown only while the box can be tapped (can()), in the scene on show. It has the ring only: no beam (owner, 8 Dec 2026). The game's own clicks are left as they are.
export function lures() {
  const { THREE } = stage, L = makeLures(THREE, stage.cam, stage.canvas), made = new Map(), b = new THREE.Box3(), c = new THREE.Vector3(), z = new THREE.Vector3();
  const loop = (now) => { const s = stage.cur;
    if (s && Array.isArray(s.picks)) for (const p of s.picks) { if (!p || !p.mesh) continue; let q = made.get(p);
      if (!q) { p.mesh.updateWorldMatrix(true, false); b.setFromObject(p.mesh); b.getSize(z); const r = Math.max(0.5, Math.min(3, Math.max(z.x, z.z) * 0.5 + 0.1)), S = s;
        q = L.add(S.scene, { r, beam: 0, can: () => stage.cur === S && !!safe(p.can) && document.body.dataset.instruct !== 'on' }); made.set(p, q); }
      if (q.g.visible || safe(p.can)) { p.mesh.updateWorldMatrix(true, false); b.setFromObject(p.mesh); b.getCenter(c); q.g.position.set(c.x, b.min.y + 0.1, c.z); } }
    L.tick(now / 1000, null); requestAnimationFrame(loop); };
  requestAnimationFrame(loop); return L; }
const safe = (f) => { try { return f(); } catch (e) { return false; } };

// ---- the title: the town and the level as plain words for three seconds when the level opens ------------------------------------------------
// It shows only when the level opens at its beginning (not when a check address jumps into the middle with ?at=), once, and never comes back: it goes
// after three seconds, at the child's first press, or at the latest five seconds after it appeared, whichever is first, so that it can never sit on top
// of a later screen such as the Mission Debrief or Florence's questions.
export function title() { if (new URLSearchParams(location.search).has('at')) return; let el = null, shown = false;
  const hide = () => { if (el) el.classList.add('gone'); };
  // (8 Dec 2026) the title waits until the level is ready; over the world map of the opening it is not shown at all, because there it lay on top of
  // the map's own names ("Sky Routes, Finished"), and the map already names the game
  const go = () => { if (shown) return true; const t = (document.getElementById('chipT') || {}).textContent || '', l = (document.getElementById('chipL') || {}).textContent || '';
    if (!l.trim()) return false; const w = window.wild; if (w && !w.ready) return false; if (w && w.step === 'map') { shown = true; return true; } shown = true; el = showTitle(stage.view, t.trim().replace(/[,:]\s*$/, ''), l.trim()); setTimeout(hide, 5000); holdSpeech(el); return true; };
  addEventListener('pointerdown', () => { shown = true; hide(); }, { capture: true, once: true });
  if (!go()) { let n = 0; const iv = setInterval(() => { if (go() || ++n > 600) clearInterval(iv); }, 100); } }

// (plan round 1, item 12) the title never lies over a person's words: while the title shows, and until 0.3 seconds after its fade (0.9 seconds,
// pressable.css) has ended, the speech boxes over the picture are held back; they appear when the title has gone. The speech boxes are the ranger's
// box in The Rescue Plan (.rsay), the ranger's words in The Whole Picture (.speech) and the speech plates (.plate.speech).
const SPEECH = '.rsay, .view > .speech, #view > .speech, .plate.speech';
function holdSpeech(el) { if (!el) return; const root = document.documentElement, st = document.createElement('style');
  st.textContent = `html.wd-title-on :is(${SPEECH}) { visibility: hidden !important; }`; document.head.append(st); root.classList.add('wd-title-on');
  let done = false; const free = () => { if (done) return; done = true; root.classList.remove('wd-title-on'); };
  const after = () => setTimeout(free, 1200);
  if (el.classList.contains('gone')) after(); else { const mo = new MutationObserver(() => { if (el.classList.contains('gone')) { mo.disconnect(); after(); } }); mo.observe(el, { attributes: true, attributeFilter: ['class'] }); }
  setTimeout(free, 7000); }

// ---- quiet buttons: a level's "quiet" button that stands beside the way forward ("Skip the questions", "Paddle again", "Look again") ------------
// can be pressed but is not the point now. The shared watcher is told to leave it alone (data-press-own), and it is marked "quiet" here (click.css):
// a still yellow button, a little smaller, with no glow and no shine.
const QUIET = '.btn.quiet';
function quiet() { for (const el of document.querySelectorAll(QUIET)) { if (!el.hasAttribute('data-press-own')) el.setAttribute('data-press-own', '');
  el.dataset.pressShine = 'no'; const v = visibleNow(el) && !offNow(el) ? 'quiet' : 'off'; if (el.dataset.press !== v) el.dataset.press = v; } }
function quietButtons() { new MutationObserver(quiet).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'hidden', 'style'] });
  quiet(); setInterval(quiet, 260); }

// ---- (backlog plan 12.4, words X1 from game/WORDS-BACKLOG.md) a click that does nothing useful: the soft note and one sentence ------------------
// A click on something that only tells (Florence's words, a card of paper, a label, an empty part of the band) plays the toy's soft note and, the first
// time in a visit to the level, adds the level's one sentence under Florence's words, saying what can be clicked now. The sentence goes again at the
// next change of her words. A click in the 3D picture is left alone: every click there already answers as a toy (reserve/alive.js).
const X1 = { '0-the-quiet-river': 'There is nothing to press there. Click a yellow thing in the picture, or the yellow button.',
  '1-night-cameras': 'There is nothing to press there. Click a photograph, or a yellow button.',
  '2-follow-ripple': 'There is nothing to press there. Click a yellow arrow on the water, or a yellow ring.',
  '3-rain-on-the-river': 'There is nothing to press there. Click a yellow ring on the river, or a yellow thing on the bench.',
  '4-the-whole-picture': 'There is nothing to press there. Click a yellow button, or the ring and its round handles.',
  '5-the-case-board': 'There is nothing to press there. Click a card, a strip, or a yellow button.',
  '6-the-rescue-plan': 'There is nothing to press there. Click a yellow rope on a raft, or a yellow button.',
  '7-the-river-at-dawn': 'There is nothing to press there. Click a yellow thing in the picture.' };
const X1_FREE = `${PRESS}, canvas, a, input, label, select, textarea, [data-toy], [data-instruct], [data-instruct-free], .press-corner, [class^="dg-"], [class*=" dg-"], #mapbar, .world-start, .note, .dq-ans, .slip, .str, [data-drop], [data-slip], [data-card], .tcard, .dpin, .tool, #ringsvg .rimhit, #ringsvg .grip, #ringsvg .handle, [role="button"], .ringplate, .datep, .arrowp, .ring, .grip, .trydemo, .plancard, .trythumb`;   // (second builder) the levels' own pressable things, so a press on them never says "nothing to press"
function uselessClicks() { const id = (location.pathname.match(/levels\/([^/]+)\//) || [])[1], words = X1[id]; if (!words) return; let said = false, line = null;
  const soft = () => import('../../level-kit/sound.js').then((k) => { try { k.beep && k.beep(560, 0.09); } catch (e) { /* no sound */ } }).catch(() => {});
  // the browser also reports a click when a thing has been pulled and let go somewhere else: that was a pull and not a missed click
  let downAt = null; addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; }, true);
  addEventListener('click', (e) => { const t = e.target; if (!(t instanceof Element) || document.body.dataset.instruct) return; if (e.detail && downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 8) return;
    if (!t.closest('.band, #view, .view')) return; if (t.closest(X1_FREE)) return;
    soft(); if (said) return; const say = document.getElementById('say'); if (!say) return; said = true;
    line = document.createElement('p'); line.className = 'x1'; line.textContent = words; say.append(line);
    const mo = new MutationObserver(() => { if (!line || !line.isConnected) { mo.disconnect(); return; } if ([...say.childNodes].some((n) => n !== line && n.nodeType === 1 && !n.dataset.x1seen)) { line.remove(); line = null; mo.disconnect(); } });
    for (const n of say.children) if (n !== line) n.dataset.x1seen = '1';
    mo.observe(say, { childList: true }); }, true); }

quietButtons(); pressable(); lures(); title(); uselessClicks();
