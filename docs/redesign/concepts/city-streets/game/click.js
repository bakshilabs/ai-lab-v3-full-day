// City Streets: what can be pressed pops out of the screen, and what only tells is plain words (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026).
// Every page of City Streets loads this file: the journey, the six playable parts, the closing and the page of the whole game. The audit is ../CLICK-AUDIT.md.
//
// Most of the work is done by the shared kit, which every part already uses (../../level-kit/shell.js and kit.css, changed for all games on 7 Dec 2026):
// it loads the shared effects (../../pressable/), marks every <button> and every tappable sign (.plate.tap) as pressable, makes the kit's buttons yellow,
// hides the corner chip and the title of each step, and makes Florence's words, the signs over the picture, the cards and the meters plain.
// This file adds what only City Streets has:
//   - click.css, the plain look of each part's own told-only pieces (clocks, counters, tallies, tags) and the yellow look of its own pressable pieces;
//   - the level's title as plain words for about three seconds when a part opens (the parts do not use the kit's flow, which does this for Eco Town);
//   - the waiting effects for pressable things that are not buttons (a photograph that can be chosen, for example);
//   - a lure (a pulsing yellow ring on the ground; since 8 Dec 2026 without the beam and the sparkles, owner) for every place in the 3D picture that can be tapped. It is made by itself
//     from the kit's tappable boxes (hitBox in ../../level-kit/stage.js), and shown only while the box can be tapped. A part can shape one lure by giving
//     its box a "lure" object ({ r, x, y, z, beam, vertical, small }), or leave it out with lure: false. A part with places of its own uses addLure().
// It changes no words, no step, no record and no message between a part and the game.
import { watchPressable, makeLures } from '../../pressable/pressable.js';
import { showTitle } from '../../level-kit/shell.js';
import { cur, hover, cam, canvas, THREE } from '../../level-kit/stage.js';

// the look of City Streets' own pieces, added after every style sheet of the page so that it wins over the part's own rules
{ const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('click.css', import.meta.url).href; document.head.append(l); }

const resting = () => document.documentElement.classList.contains('cs-rest');   // the three seconds after a great moment (engage-round.js)
const visibleChain = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
const own = [];   // lures that a part adds by itself: { parent, at() => [x, y, z], r, beam, small, can }

// addLure(parent, { at, r, beam, small, can }) puts a lure on a pressable thing that is not one of the kit's tappable boxes. at() gives its place in parent
export function addLure(parent, o) { const q = { parent, ...o }; own.push(q); return q; }

function lureLoop() { let scene = null, set = null;
  const frame = (now) => { requestAnimationFrame(frame); const s = cur; if (!s || !s.scene) return;
    if (s !== scene) { scene = s; set = s._csLures || (s._csLures = { L: makeLures(THREE, cam, canvas), map: new Map() }); }
    const { L, map } = set;
    for (const p of s.picks || []) {
      // the kit gives every tappable box a ring on the ground at the place where the box was made (stage.js, 7 Dec 2026). City Streets moves some boxes after
      // they are made and has many upright ones (signs on a board, standing people), so this file draws the ring itself and takes the kit's away
      if (p.lure && p.lure.g) { if (s.lures) s.lures.remove(p.lure); p.lure = undefined; }
      if (p.lure === false || !p.mesh || !p.mesh.parent) continue; let q = map.get(p);
      const prm = p.mesh.geometry.parameters || { width: 1, height: 1, depth: 1 }, sc = p.mesh.scale, o = p.lure || {}, w = prm.width * sc.x, h = prm.height * sc.y, d = prm.depth * sc.z;
      const vertical = o.vertical ?? (Math.min(w, d) < 0.6 * Math.max(w, d) && h > 1.3 * Math.min(w, d) && Math.min(w, d) < 1.6);
      if (!q || q.vertical !== vertical || q.parent !== p.mesh.parent) { if (q) L.remove(q); q = L.add(p.mesh.parent, { r: 1, beam: 0, small: !!o.small, can: () => !resting() && !p._csBig && p.can() && visibleChain(p.mesh) });
        q.vertical = vertical; q.parent = p.mesh.parent; if (vertical) { if (w < d) q.g.rotation.z = Math.PI / 2; else q.g.rotation.x = Math.PI / 2; } map.set(p, q); }
      // a large upright thing (the side of a bus, a whole board) already shows the part's own yellow frame, and a ring over it would cover the people in it
      p._csBig = vertical && o.r === undefined && Math.max(h, w, d) > 4;
      const pos = p.mesh.position, r = o.r ?? (vertical ? Math.min(2.6, Math.max(0.7, Math.max(h, Math.max(w, d)) * 0.47)) : Math.min(4.2, Math.max(0.7, Math.max(w, d) * 0.5)));
      q.g.position.set(o.x ?? pos.x, (o.y ?? (vertical ? pos.y : pos.y - h / 2)) + 0.08, o.z ?? pos.z); q.g.scale.setScalar(r); q.r = r; q.beam = 0; }
    for (const p of [...map.keys()]) if (!(s.picks || []).includes(p)) { L.remove(map.get(p)); map.delete(p); }
    for (const c of own) { let root = c.parent; while (root && root.parent) root = root.parent; if (root !== s.scene) continue;   // a lure belongs to the scene its thing is in
      if (!c.q) c.q = L.add(c.parent, { r: 1, beam: 0, small: !!c.small, can: () => !resting() && c.can() });
      const a = c.at(), r = typeof c.r === 'function' ? c.r() : c.r || 1; c.q.g.position.set(a[0], a[1] + 0.08, a[2]); c.q.g.scale.setScalar(r); c.q.r = r; c.q.beam = 0; }
    for (const q of L.list) q.next = Infinity;   // 8 Dec 2026 (owner): the ring stays, with no sparkles round it and no beam of light above it
    L.tick(now / 1000, map.get(hover) || own.find((c) => c.q && c.hover && c.hover())?.q || null); };
  requestAnimationFrame(frame); }

// clickPart({ press, next, off, title }) is called once by each part's page, after the part has set itself up.
//   press  a CSS selector for the part's pressable things that are not buttons (buttons are marked by the kit)
//   next   which of those is the most likely next press
//   off    (el) => true when such a thing cannot be pressed now
//   title  false leaves out the opening title (the journey has its own words at the start)
export function clickPart({ press = '', next = '', off = () => false, title = true } = {}) {
  document.documentElement.classList.add('cs-click');
  if (title) showTitle();
  if (press) watchPressable({ press, next, off, sparkles: false });
  oneNext(); lureLoop(); }

// ---- one next press on a screen (owner, 8 Dec 2026) ------------------------------------------------------------------------------------------------------
// The turning outline marks the ONE most likely next press; everything else that can be pressed stays still. The kit (../../level-kit/shell.js, 8 Dec 2026) already
// marks at most one of its own; a part may mark its own as well. When more than one thing that can be seen is marked "next", none of them is the obvious next press,
// so all of them are made "wait" (the kit's own rule for several equal choices). This runs straight after they are marked, before the page is drawn, so nothing
// flickers. Where the one "next" thing draws its own ::before, or a box round it would cut its outline off, it gets the plain outline instead (data-press-ring="no").
// window.csNext keeps a note of both, for the check scripts
const shown = (el) => { const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || cs.opacity === '0' || el.closest('[hidden]')) return false;
  // a thing under something else (the start screen's band while a part is played over it) is not shown: the topmost thing at its middle must be it or inside it
  const x = r.left + r.width / 2, y = r.top + r.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false; const top = document.elementFromPoint(x, y); return !top || el.contains(top) || top.contains(el); };
const clipped = (el) => { const r = el.getBoundingClientRect(); for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (/(hidden|clip|auto|scroll)/.test(cs.overflow + cs.overflowX + cs.overflowY)) { const b = a.getBoundingClientRect(); if (r.left - 9 < b.left || r.top - 9 < b.top || r.right + 9 > b.right || r.bottom + 9 > b.bottom) return a; } } return null; };
export function oneNext(doc = document) { const note = (window.csNext = window.csNext || { demoted: [], plain: [] });
  const fix = () => { const all = [...doc.querySelectorAll('[data-press="next"]')].filter(shown); for (const el of all.length > 1 ? all : []) { el.dataset.press = 'wait'; const n = `${(el.textContent || el.className).trim().slice(0, 30)} (one of ${all.length})`; if (!note.demoted.includes(n) && note.demoted.length < 60) note.demoted.push(n); }
    const keep = all.length === 1 ? all[0] : null; if (!keep) return;
    // looked at again every time, because the page's last style sheets (click.css) may arrive after the first look; only a plain outline set here is ever taken back
    const mine = keep.dataset.csPlain === '1'; if (mine) delete keep.dataset.pressRing;
    const own = getComputedStyle(keep, '::before').backgroundImage.indexOf('conic-gradient') < 0 && getComputedStyle(keep, '::before').content !== 'none', box = clipped(keep);
    if ((own || box) && (mine || keep.dataset.pressRing !== 'no')) { keep.dataset.pressRing = 'no'; keep.dataset.csPlain = '1'; const n = `${(keep.textContent || keep.className).trim().slice(0, 40)}: ${own ? 'its own ::before' : `cut off by ${box.className || box.tagName}`}`; if (!note.plain.includes(n)) note.plain.push(n); }
    else if (mine) delete keep.dataset.csPlain; };
  new MutationObserver(fix).observe(doc.documentElement, { subtree: true, attributes: true, attributeFilter: ['data-press'] }); setInterval(fix, 300); fix(); }
