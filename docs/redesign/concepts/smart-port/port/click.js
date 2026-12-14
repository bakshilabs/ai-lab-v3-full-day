// click.js: Smart Port's use of the shared pressable effects (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026; the effects are in
// ../../pressable/, which this file only uses). It is Robot Farm's farm/click.js with the names changed (sp-next, data-sp, "Smart Port"), so that
// the two games mark the next press in the same way; the comments below about rows of plants come from Robot Farm and are kept as its reasons.
// It carries the instructOff rule of concepts/instruct/README.md. Every level and the port map load it. It does four things, and decides nothing about a level's story:
//   1. loads pressable.css and click.css (the plain look of everything that only tells),
//   2. marks every pressable thing on the page so that it has the waiting effects (watchPressable), and the most likely next press as "next",
//   3. gives every place in the 3D picture that can be pressed now (every hitBox of the level kit's stage whose can() is true) a lure:
//      a pulsing yellow ring on the ground (no beam and no sparkles since the owner's revision of 8 Dec 2026); the lure goes the moment can() turns false,
//   4. shows the level's title as plain words for about three seconds (showTitle), in place of the title pill that always showed.
// A level calls clickSetup({ press, next, off, title, lureSkip, lureSmall }) once. press and next are CSS selectors added to the defaults.
import { watchPressable, showTitle, makeLures } from '../../pressable/pressable.js';
import * as stage from '../../level-kit/stage.js';

const sheet = (href) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL(href, import.meta.url).href; document.head.append(l); };
sheet('../../pressable/pressable.css'); sheet('./click.css');

// buttons, and the kit's plates that can be tapped, are pressable everywhere; the yellow buttons are the most likely next press
const PRESS = 'button, .plate.tap', NEXT = '.btn.sun';
// shared instruction pages (concepts/instruct/): nothing in the picture can be pressed while pages show; on a tryIt page only the practice thing
const instructOff = (el) => { const m = document.body.dataset.instruct; if (!m || el.closest('.band, .press-corner')) return false;
  return m === 'on' || (m === 'try' && !el.closest('[data-instruct-try]')); };
const quiet = (el) => !!el.closest('[hidden], .press-corner-menu') || el.classList.contains('used') || el.getAttribute('aria-hidden') === 'true' || instructOff(el);

// noNext: a selector for buttons that are never the "next" press although they are yellow (a question with equal answers: owner, 8 Dec 2026)
export function clickSetup({ level = '', press = '', next = '', noNext = '', off = null, noShine = '', title = null, small = 'Smart Port', lureSkip = null, lureSmall = null, lures = true, titleMs = 3000, titleWhen = null, lureY = null } = {}) {
  if (level) document.body.dataset.sp = level;   // click.css keeps each level's own plain looks apart by this
  const P = [PRESS, press].filter(Boolean).join(', '), N0 = [NEXT, next].filter(Boolean).join(', '), N = noNext ? `:is(${N0}):not(${noNext})` : N0;
  // Owner, 8 Dec 2026: only ONE thing on a screen is the next press (it has the turning outline). Of the yellow candidates that can be pressed now,
  // the one in Florence's band wins (it moves the story on: "Go on", "Finish"; a "change" or "try again" button elsewhere stays still). Where several
  // equal choices remain (three plans, or three open signs on the map), none is marked, so that the game never leans the child towards one
  const isOff = (el) => quiet(el) || (off ? !!off(el) : false);
  const canPress = (el) => { if (el.disabled || el.getAttribute('aria-disabled') === 'true' || isOff(el)) return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0' && el.matches(P); };
  const pickNext = () => { let c = [...document.querySelectorAll(N)].filter(canPress); if (c.length > 1) { const band = c.filter((el) => el.closest('.tray, .band')); if (band.length) c = band; } if (c.length !== 1) c = [];
    for (const el of document.querySelectorAll('.sp-next')) if (!c.includes(el)) el.classList.remove('sp-next'); for (const el of c) if (!el.classList.contains('sp-next')) el.classList.add('sp-next'); };
  pickNext(); setInterval(pickNext, 200);
  const w = watchPressable({ press: P, next: '.sp-next', off: isOff });
  // a thing that stops matching the pressable selector (a bubble that is no longer the one to click, say) loses its effects at once;
  // a thing that draws its own tick with ::after keeps it, so the shine is not drawn over it
  setInterval(() => { for (const el of document.querySelectorAll('[data-press="wait"], [data-press="next"]')) if (!el.hasAttribute('data-press-own') && !el.matches(P)) el.dataset.press = 'off';
    if (noShine) for (const el of document.querySelectorAll('[data-press]')) { const no = el.matches(noShine); if (no && el.dataset.pressShine !== 'no') el.dataset.pressShine = 'no'; else if (!no && el.dataset.pressShine === 'no') delete el.dataset.pressShine; } }, 250);
  // the words that only tell: Florence's sentence (the band is the speech area) and the placeholder label (plain small words)
  for (const id of ['say', 'label']) { const el = document.getElementById(id); if (el) el.dataset.told = id === 'label' ? 'picture' : ''; }
  const view = document.getElementById('view');
  const name = title !== null ? title : (document.title.split(': ').slice(1).join(': ') || document.title);
  // titleWhen: a level whose first picture carries its own words (the opening's world map, with the towns' names) shows the title only once
  // that picture has gone, so that the title never lies over those words
  if (view && name) { if (!titleWhen) showTitle(view, small, name, titleMs);
    else { const t = setInterval(() => { let ok = false; try { ok = !!titleWhen(); } catch (e) { ok = false; } if (ok) { clearInterval(t); showTitle(view, small, name, titleMs); } }, 200); } }
  if (lures && stage.canvas) lureLoop({ skip: lureSkip, small: lureSmall, lureY });
  return w;
}

// ---- lures on the pressable places of the 3D picture ------------------------------------------------------------------------------------
// Every hitBox of the stage is a place the child can press (the level kit's toys use their own picking, so they never get a lure). The lure stands
// on the ground under the box, as wide as the box, and follows it if it moves. It shows only while the box can be pressed and can be seen.
function lureLoop({ skip, small, lureY = null }) {
  const { THREE } = stage, L = makeLures(THREE, stage.cam, stage.canvas, { bright: 1.25 }),   /* a little below the shared brightness: the port's own glow (bloom) adds the rest */ byPick = new Map(), box = new THREE.Box3(), size = new THREE.Vector3(), mid = new THREE.Vector3();
  let scene = null;
  const seen = (o) => { let p = o; for (; p.parent; p = p.parent) if (!p.visible) return false; return !!p.isScene; };   // shown, and still in a scene
  const frame = (now) => { requestAnimationFrame(frame); const c = stage.cur; if (!c || !c.scene) return;
    if (c !== scene) { for (const q of byPick.values()) L.remove(q); byPick.clear(); scene = c; }
    for (const p of c.picks || []) { if (!p || !p.mesh || byPick.has(p) || (skip && skip(p))) continue;
      // the ring is about as wide as the box, but never wider than its narrow side allows, so that rings of neighbouring places do not run into
      // each other; where several places sit close together (a row of plants, a bed, a crate of tomatoes) the ring and the sparkles are the
      // effect and there is no beam, because the picture's glow made a row of beams into one yellow wall (seen in the first test pictures)
      // where many places sit side by side (24 plants in two rows) the ring is a thin ring about a third of the place's narrow side, and its pulse
      // (below) grows only a little, so that no ring touches its neighbour and the plants and soil stay in sight (main session, 7 Dec 2026)
      box.setFromObject(p.mesh); box.getSize(size); const many = (c.picks || []).length > 3;
      const r = many ? Math.max(0.05, Math.min(size.x, size.z) * 0.32) : Math.max(0.06, Math.min(Math.max(size.x, size.z) * 0.55, Math.min(size.x, size.z) * 0.62));
      const beam = 0;   // owner, 8 Dec 2026: the ring on the ground stays, with no beam of light above it
      const q = L.add(c.scene, { r, beam, small: small ? !!small(p) : many, can: () => { try { return !!p.can() && seen(p.mesh) && document.body.dataset.instruct !== 'on'; } catch (e) { return false; } } }); q.pick = p; q.many = many; byPick.set(p, q);
      q.g.traverse((o) => { o.raycast = () => {}; });   // a lure never catches the pointer: the level's own picking and its toys see through it
    }
    // lureY: a level whose pick boxes reach down into the ground (Weed Hunt's) says where the ground is, so that the ring lies on the soil and
    // is not half buried
    for (const q of byPick.values()) { if (!q.g.visible && !q.can()) continue; box.setFromObject(q.pick.mesh); box.getCenter(mid); let y = box.min.y + Math.max(0.004, q.r * 0.04);
      if (lureY) { try { const v = lureY(q.pick, box); if (Number.isFinite(v)) y = v; } catch (e) { /* keep the bottom of the box */ } }
      q.g.position.set(mid.x, y, mid.z); }
    let hov = null; if (stage.hover) hov = byPick.get(stage.hover) || null;
    L.tick(now / 1000, hov);
    // the shared pulse grows a ring to 1.75 times its size; for close places it grows to about 1.3 times at most
    for (const q of byPick.values()) if (q.many && q.g.visible) { const k = q.ring.scale.x; q.ring.scale.setScalar(1 + (k - 1) * 0.4); } };
  requestAnimationFrame(frame);
  return L;
}
