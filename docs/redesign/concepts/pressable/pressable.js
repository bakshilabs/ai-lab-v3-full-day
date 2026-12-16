// pressable.js: the helpers that go with pressable.css (docs/redesign/CLICKABLE-AND-CLUTTER.md, owner 7 Dec 2026). It depends on nothing else:
// no game kit, no library. A game loads pressable.css and imports what it needs from this file. README.md says how.
//
//   watchPressable({ press, next, off })   marks the game's pressable things by itself, now and whenever the page changes, and keeps the marks up to date
//   markPressable(el, kind)                marks one thing by hand: kind is 'wait', 'next' or 'off'
//   sparkle(x, y, big)                     one star at a point on the page (page pixels, as from getBoundingClientRect)
//   showTitle(into, small, big, ms)        the level's title as plain words for about three seconds, then it fades away
//   cornerButton({ into, where, items })   the small controls folded into one round button in a corner
//   makeLures(THREE, camera, canvas)       pressable things in a three.js picture: a pulsing yellow ground ring, a soft beam of light above, sparkles

const DELAYS = [2, 3.4, 3.8];   // the lengths of the glow, the shine and the hop, so that each thing starts at its own place in each one
function stagger(el) { if (el.dataset.pressStaggered) return; el.dataset.pressStaggered = '1'; DELAYS.forEach((d, k) => el.style.setProperty(`--press-d${k + 1}`, `${(-Math.random() * d).toFixed(2)}s`)); }
function ensurePosition(el) { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; }

// Marks one thing. 'wait' and 'next' turn the effects on; 'off' turns them off at once
export function markPressable(el, kind = 'wait') { if (!el) return; if (kind === 'off') { el.dataset.press = 'off'; return; } stagger(el); ensurePosition(el); if (el.dataset.press !== kind) el.dataset.press = kind; }

// A thing can be pressed only if it is there, can be seen, and is not disabled
function visible(el) { if (el.disabled || el.getAttribute('aria-disabled') === 'true') return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false; const cs = getComputedStyle(el); return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0'; }

// Marks the game's pressable things by itself. A thing with data-press-own is left to whoever marks it (the corner button does). press: a CSS selector for everything that can be pressed. next: a selector for the most likely next press
// (one or a few). off(el): optional, true when a thing that matches press cannot be pressed now (a chosen tool, a part that is all used). Things that are
// disabled or hidden are off without being named. It looks again whenever the page changes and four times a second, so the effects stop the moment a
// thing can no longer be pressed. It also draws the sparkles. Gives back stop()
export function watchPressable({ press, next = '', off = () => false, root = document, sparkles = true } = {}) {
  const update = () => { for (const el of root.querySelectorAll(press)) { if (el.hasAttribute('data-press-own')) continue; const ok = visible(el) && !el.disabled && !off(el); markPressable(el, !ok ? 'off' : next && el.matches(next) ? 'next' : 'wait'); } };
  let queued = false; const mo = new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; update(); }); });
  mo.observe(root === document ? document.body : root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'hidden', 'style'] });
  update(); const iv = setInterval(() => { update(); if (sparkles) sparkleRound(); }, 260);
  return { update, stop() { mo.disconnect(); clearInterval(iv); } };
}

// ---- sparkles -------------------------------------------------------------------------------------------------------------------------
let layer = null; const getLayer = () => { if (!layer || !layer.isConnected) { layer = document.createElement('div'); layer.className = 'press-sparks'; layer.setAttribute('aria-hidden', 'true'); document.body.append(layer); } return layer; };
export function sparkle(x, y, big = false) { const L = getLayer(); if (L.childElementCount > 70) return; const e = document.createElement('i'); e.className = `press-spark${big ? ' big' : ''}`; e.style.left = `${x}px`; e.style.top = `${y}px`; L.append(e); setTimeout(() => e.remove(), 950); }
// a few stars each second round each pressable thing, more round the next press
function sparkleRound() { return;   // owner, 8 Dec 2026: no sparkles round waiting buttons (a cleaner look); sparkle() still works for a press
  if (document.hidden) return; for (const el of document.querySelectorAll('[data-press="wait"], [data-press="next"]')) { const next = el.dataset.press === 'next'; if (Math.random() > (next ? 0.55 : 0.22)) continue;
  const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; const side = Math.floor(Math.random() * 4), t = Math.random(), o = 3;
  const [x, y] = side === 0 ? [r.left + t * r.width, r.top - o] : side === 1 ? [r.right + o, r.top + t * r.height] : side === 2 ? [r.left + t * r.width, r.bottom + o] : [r.left - o, r.top + t * r.height]; sparkle(x, y, next); } }

// ---- the opening title --------------------------------------------------------------------------------------------------------------
// into is the element that holds the picture (it needs position: relative or absolute). small is the line above (the town), big the title (the level)
let titleEl = null, titleT = 0, titleN = 0;
export function showTitle(into, small, big, ms = 3000) { if (!titleEl || titleEl.parentNode !== into) { titleEl = document.createElement('div'); titleEl.className = 'press-title gone'; titleEl.setAttribute('aria-hidden', 'true'); into.append(titleEl); }
  titleEl.replaceChildren(); if (small) { const s = document.createElement('small'); s.textContent = small; titleEl.append(s); } const b = document.createElement('b'); b.textContent = big || ''; titleEl.append(b);
  titleEl.classList.remove('gone'); clearTimeout(titleT);
  // the three seconds count from when the page has loaded and drawn twice, so that a slow first load does not eat them
  const me = ++titleN, go = () => requestAnimationFrame(() => requestAnimationFrame(() => { if (me === titleN) titleT = setTimeout(() => titleEl.classList.add('gone'), ms); }));
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true }); return titleEl; }

// ---- the corner button ----------------------------------------------------------------------------------------------------------------
// into: the element to put it in. where: optional plain words beside the controls, as [big, small]. items: a list of controls, each
// { text: () => words, press: () => {} } (text is a function so that "Music on" can become "Music off"). buttonClass: the game's own class for a
// yellow button, so the controls look like the game's other buttons. It opens on a click and closes by itself after closeAfter milliseconds
// without the pointer on it, or at once on a click anywhere else. Gives back { el, open, close }
// Owner, 8 Dec 2026: a drop-down list belongs on a website, not in a game. Give `map: () => {}` and the corner holds ONE round button with a
// picture of a map: one press goes back to the game's map, and there is no list. A game's other controls (start a new game, the way out to the
// AI Lab start page, music) then sit on the map screen itself as ordinary buttons. Without `map` the old list still works, so that nothing
// breaks before a game is changed over.
const MAP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg>';
// Owner, 12 Dec 2026 (BACKLOG-4-6-SHARED-PLAN.md, section 3.3): the round button always means "up one map". icon: 'map' (in a level: back to the game's map),
// 'world' (on a game's map: to the world map) or 'home' (on the world map: to the AI Lab start page). says: the words that appear to the button's right
// under the pointer, white with a dark edge and no box. A call without icon or says behaves as before.
const GLOBE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/></svg>';
const HOUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/></svg>';
const ICONS = { map: MAP_ICON, world: GLOBE_ICON, home: HOUSE_ICON };
export function cornerButton({ into, where = null, items = [], buttonClass = '', label = 'Menu', closeAfter = 5000, map = null, icon = 'map', says = null }) {
  if (map) { const box = document.createElement('div'); box.className = 'press-corner'; const b = document.createElement('button'); b.type = 'button'; b.className = `press-corner-btn ${buttonClass}`; b.setAttribute('aria-label', label); b.dataset.pressOwn = ''; b.innerHTML = ICONS[icon] || MAP_ICON; b.onclick = () => map(); box.append(b);
    if (says) { const w = document.createElement('span'); w.className = 'press-says'; w.dataset.told = 'picture'; w.textContent = says; box.append(w); }
    into.append(box); markPressable(b, 'wait'); return { el: box, open() {}, close() {} }; }
  const box = document.createElement('div'); box.className = 'press-corner';
  const b = document.createElement('button'); b.type = 'button'; b.className = `press-corner-btn ${buttonClass}`; b.setAttribute('aria-label', label); b.setAttribute('aria-expanded', 'false'); b.dataset.pressOwn = '';   // watchPressable leaves it alone: it is off while open
  b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
  const menu = document.createElement('div'); menu.className = 'press-corner-menu'; box.append(b, menu); into.append(box); markPressable(b, 'wait');
  let t = 0; const close = () => { clearTimeout(t); box.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); markPressable(b, 'wait'); };
  const arm = () => { clearTimeout(t); t = setTimeout(() => (box.matches(':hover') ? arm() : close()), closeAfter); };
  const draw = () => { menu.replaceChildren(); if (where) { const w = document.createElement('div'); w.className = 'press-where'; w.dataset.told = ''; const big = document.createElement('b'); big.textContent = where[0]; w.append(big, document.createTextNode(where[1] || '')); menu.append(w); }
    for (const it of items) { const x = document.createElement('button'); x.type = 'button'; x.className = buttonClass; x.textContent = it.text(); x.onclick = () => { it.press(); draw(); arm(); }; menu.append(x); markPressable(x, 'wait'); } };
  const open = () => { draw(); box.classList.add('open'); b.setAttribute('aria-expanded', 'true'); markPressable(b, 'off'); arm(); };
  b.onclick = () => (box.classList.contains('open') ? close() : open());
  box.addEventListener('pointerleave', arm); document.addEventListener('pointerdown', (e) => { if (!box.contains(e.target)) close(); }, true);
  return { el: box, open, close }; }

// ---- pressable things in a three.js picture --------------------------------------------------------------------------------------------
// const lures = makeLures(THREE, camera, canvas);
// const l = lures.add(parent, { x, y, z, r, beam, small, can });   r: the radius of the ring, beam: the height of the beam (0 for none), can(): true while it can be pressed
// every frame: lures.tick(seconds, hovered)   hovered: the lure under the pointer, or null (it grows a little)
// A lure is a yellow ring on the ground that pulses outward and fades, a steady ring that breathes, a soft beam of light above that breathes, and sparkles.
// It is shown only while can() is true. It adds no click handling: the game keeps its own way of tapping things
export function makeLures(THREE, camera, canvas, { colour = '#ffd84a', bright = 1.6 } = {}) {
  const list = [], col = new THREE.Color(colour).multiplyScalar(bright), beamCol = new THREE.Color('#fff1b0'), v = new THREE.Vector3();
  const toPage = (x, y, z) => { v.set(x, y, z).project(camera); const r = canvas.getBoundingClientRect(); return v.z > 1 ? null : [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; };
  function add(parent, { x = 0, y = 0, z = 0, r = 1, beam = 2.5, small = false, can = () => true } = {}) {
    const g = new THREE.Group(); g.position.set(x, y + 0.08, z); parent.add(g);
    const mat = (o) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide });
    const ringM = mat(0.9), steadyM = mat(0.85), ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.9, r, 48), ringM), steady = new THREE.Mesh(new THREE.RingGeometry(r * 0.86, r, 48), steadyM);
    ring.rotation.x = steady.rotation.x = -Math.PI / 2; steady.position.y = 0.01; g.add(ring, steady);
    let beamM = null; if (beam > 0) { beamM = new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }); const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.55, r * 0.85, beam, 24, 1, true), beamM); m.position.y = beam / 2; g.add(m); }
    // where the lure is in the world, for the sparkles: kept up to date from its parent
    const q = { g, ring, steady, ringM, steadyM, beamM, r, beam, small, can, ph: Math.random() * 6.28, next: 0 }; list.push(q); return q; }
  const w = new THREE.Vector3();
  function tick(t, hovered = null) { for (const q of list) { const on = !!q.can(); q.g.visible = on; if (!on) continue; const hov = hovered === q, grow = hov ? 1.25 : 1, k = (t * 0.7 + q.ph / 6.28) % 1, br = Math.sin(t * Math.PI + q.ph) * 0.5 + 0.5;
      q.ring.scale.setScalar((1 + k * 0.75) * grow); q.ringM.opacity = (1 - k) * 0.95; q.steady.scale.setScalar(grow * (1 + br * 0.08)); q.steadyM.opacity = 0.6 + br * 0.4;
      if (q.beamM) q.beamM.opacity = (q.small ? 0.03 : 0.05) + br * (q.small ? 0.04 : 0.08) + (hov ? 0.1 : 0);   // soft: a field of strong beams would hide the ground the child has to judge
      if (false && t > q.next) {   // owner, 8 Dec 2026: no sparkles round a lure either
        q.next = t + (q.small ? 0.7 : 0.35) + Math.random() * 0.4; q.g.getWorldPosition(w); const a = Math.random() * 6.28, h = Math.random() * Math.max(0.6, q.beam * 0.85); const p = toPage(w.x + Math.cos(a) * q.r, w.y + 0.2 + h, w.z + Math.sin(a) * q.r); if (p) sparkle(p[0], p[1], !q.small); } } }
  return { add, tick, list, remove(q) { const i = list.indexOf(q); if (i >= 0) list.splice(i, 1); if (q.g.parent) q.g.parent.remove(q.g); } };
}
