// Everything a child sees responds (ALIVE-PLAN.md). This is the heart of the module: tagging, finding what is under the pointer, deciding who owns
// the pointer, the limits, and starting and ending reactions. It knows nothing about City Streets, so that later games can use it too.
//
//   tag(object, kind, options)   marks a group or a block as a toy of one of the kinds in kinds.js and gives the object back.
//                                options: when (a function: may it react now?), size ('child' or 'grown'), voice ('van', 'ambulance'), turns (the part that spins) and axis ('x', 'y' or 'z', the axis it spins about; z unless the tag says otherwise),
//                                amp (how large its movements are; a thing taller than 12 units uses 0.7 by itself), hang (it hangs: it swings about its top), cone, low (a large piece of furniture),
//                                members (for the family: a function that gives the three of them), box (a THREE.Box3 in the thing's own space, for an empty group), name
//   settle()                     ends every running reaction at once and puts everything back (a part calls it before it throws its town away)
//   claim(fn)                    fn(x, y) says whether the part's own handling owns the pointer at that point of the page
// "?alive=off" turns the whole module off. "?alive=scan" keeps the record that scan.mjs reads, at window.aliveScan.
// The module never stops or changes an event, never writes to the record, never calls a part's functions and never changes a shared material.
import { cur, cam, canvas, view, THREE } from '../../level-kit/stage.js';
import { KINDS, CONE } from './kinds.js';
import { stateAt, endOf, stepPieces, clearPieces, piecesAlive, glint, leaves, bird, ring, flash } from './moves.js';
import { play, onSoundAsked } from './sounds.js';
import { domToyAt, domToys, domMove, domSettle, domBusy, paperRing, puff, nod } from './dom.js';

const QS = new URLSearchParams(location.search), MODE = QS.get('alive') || 'on', OFF = MODE === 'off', SCAN = MODE === 'scan';
export const tag = (o, kind, options = {}) => { if (o) o.userData.alive = { kind, ...options }; return o; };
const claims = []; export const claim = (fn) => { claims.push(fn); };
let settleAll = () => {};
export const settle = () => settleAll();
// for the engagement round (../../engage/): hopThings(want) gives every thing of the scene that can be seen as { o, at, on }, in the form that wave() takes, and on() makes it hop once with the district's own hop;
// flyBird(point, away, size) lets one of the district's birds fly up. Both do nothing while the district's life is switched off (?alive=off)
let hopList = () => [], birdUp = () => {};
export const hopThings = (want) => hopList(want);
export const flyBird = (point, away, size) => birdUp(point, away, size);
// a real control in the page owns the pointer (section 6, step 1)
const CONTROL = 'button, a, input, select, textarea, label[for], .btn, .word, .gap, .tok, .sw, .pinb, .plate.tap, .card.photo, [data-plan]';

if (!OFF) {
  const RM = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.5 : 1);
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), inv = new THREE.Matrix4(), lray = new THREE.Ray(), hit = new THREE.Vector3(), hit2 = new THREE.Vector3(), tmpB = new THREE.Box3(), tmpM = new THREE.Matrix4(), tv = new THREE.Vector3();
  const scan = SCAN ? { reactions: [], looks: [], asked: [] } : null;
  if (scan) onSoundAsked((name, o) => scan.asked.push({ name, hover: !!o.hover, t: performance.now() }));

  // ---- the toys of the scene on show ---------------------------------------------------------------------------------------------------------
  let toys = [], toysFor = null, toysAt = 0, n = 0;
  const visibleChain = (o, root) => { for (let e = o; e; e = e.parent) { if (!e.visible) return false; if (e === root) return true; } return false; };
  // the box of a thing in its own space: given by its tag, or worked out from its blocks (the unseen boxes that can be tapped are left out)
  function boxOf(o) { const a = o.userData.alive; if (a.box) return a.box; o.updateMatrixWorld(true); inv.copy(o.matrixWorld).invert(); const b = new THREE.Box3();
    o.traverse((m) => { if (!m.isMesh || !m.geometry || m.userData.alivePiece) return; if (m.material && m.material.visible === false) return; if (!visibleChain(m, o)) return; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); tmpB.copy(m.geometry.boundingBox).applyMatrix4(tmpM.multiplyMatrices(inv, m.matrixWorld)); b.union(tmpB); });
    return b.isEmpty() ? null : b; }
  function findToys(force) { const now = performance.now(); if (!cur) { toys = []; return toys; } if (!force && toysFor === cur && now - toysAt < 2000) return toys; toysFor = cur; toysAt = now; const list = []; let fresh = 0;   // a few boxes are worked out again each time, so that a thing that changes shape is followed without a pause
    cur.scene.traverse((o) => { const a = o.userData.alive; if (!a || !KINDS[a.kind] || KINDS[a.kind].dom) return; if (!a.id) a.id = ++n;
      if (!reacting.has(o) && (!a.lbox || (fresh < 24 && (!a.boxAt || now - a.boxAt > 6000)))) { if (a.lbox) fresh++; a.lbox = boxOf(o); a.boxAt = now; a.lsph = a.lbox ? a.lbox.getBoundingSphere(new THREE.Sphere()) : null; } if (a.lbox) list.push(o); });
    toys = list; return toys; }
  const isLive = (o) => cur && visibleChain(o, cur.scene) && (!o.userData.alive.when || o.userData.alive.when());
  const nameOf = (o) => { const a = o.userData.alive; return a.name || `${a.kind} ${a.id}`; };

  // ---- the pointer's ray, and what it meets ----------------------------------------------------------------------------------------------------
  const rayAt = (x, y) => { const r = canvas.getBoundingClientRect(); v2.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); return ray; };
  // the nearest box first; then, among the boxes the ray enters before it leaves the nearest one, the smallest wins
  function meshHit(rr, o) { for (const h of rr.intersectObject(o, true)) { const m = h.object; if (!m.isMesh || m.userData.alivePiece || (m.material && m.material.visible === false) || !visibleChain(m, o)) continue; return h; } return null; }
  const wsph = new THREE.Sphere(), sv = new THREE.Vector3(), back = new THREE.Ray(), p2 = new THREE.Vector3();
  function toyOnRay(rr) { const hits = []; for (const o of findToys()) { const a = o.userData.alive; if (!a.lsph) a.lsph = a.lbox.getBoundingSphere(new THREE.Sphere());
      // a quick test against the thing's round outline first; only the things the ray comes near are tested exactly
      wsph.center.copy(a.lsph.center).applyMatrix4(o.matrixWorld); sv.setFromMatrixScale(o.matrixWorld); wsph.radius = a.lsph.radius * Math.max(Math.abs(sv.x), Math.abs(sv.y), Math.abs(sv.z));
      if (!rr.ray.intersectsSphere(wsph) || !isLive(o)) continue; inv.copy(o.matrixWorld).invert(); lray.copy(rr.ray).applyMatrix4(inv);
      if (!lray.intersectBox(a.lbox, hit)) continue; let enter = hit2.copy(hit).applyMatrix4(o.matrixWorld).distanceTo(rr.ray.origin);
      // the camera stands inside this thing's box (under a shop's awning, say): the box says nothing, so only a real block of the thing under the pointer counts
      if (a.lbox.containsPoint(lray.origin)) { const m = meshHit(rr, o); if (!m) continue; enter = m.distance; hit.copy(m.point).applyMatrix4(inv); hits.push({ o, enter, leave: enter, vol: 1e9, local: hit.clone() }); continue; }
      // the far side of the box: from a point beyond the box, back along the ray
      lray.at(1e4, back.origin); back.direction.copy(lray.direction).negate(); back.intersectBox(a.lbox, p2); const leave = p2.applyMatrix4(o.matrixWorld).distanceTo(rr.ray.origin);
      const s = a.lbox.getSize(tv).multiply(sv); hits.push({ o, enter, leave, vol: Math.abs(s.x * s.y * s.z) + 1e-6, local: hit.clone() }); }
    if (!hits.length) return null; hits.sort((p, q) => p.enter - q.enter); if (scan) hits.dbg = hits.map((h) => [nameOf(h.o), +h.enter.toFixed(2), +h.leave.toFixed(2), +h.vol.toFixed(1)]); const first = hits[0]; let best = first; for (const h of hits) if (h.enter <= first.leave && h.vol < best.vol) best = h; if (hits.dbg) best.dbg = hits.dbg; return best; }
  const taskOnRay = (rr) => { if (!cur || !cur.picks) return false; for (const p of cur.picks) { try { if (p.can() && rr.intersectObject(p.mesh, false).length) return true; } catch (e) { /* a broken pick is not ours */ } } return false; };
  const groundY = () => (cur && cur.aliveGround !== undefined ? cur.aliveGround : 0.1);

  // ---- who owns the pointer (section 6) ----------------------------------------------------------------------------------------------------
  let dragging = false, lastClass = false;
  function ownerAt(x, y, live = false) { const t0 = performance.now(); const el = document.elementFromPoint(x, y); let res;
    if (!el) res = { type: 'none' };
    else if (el.closest(CONTROL)) res = { type: 'control', el: el.closest(CONTROL) };
    else if (claims.some((fn) => { try { return fn(x, y); } catch (e) { return false; } }) || (live && dragging)) res = { type: 'claim' };
    else { const inView = view.contains(el), rr = inView ? rayAt(x, y) : null;
      if (inView && (taskOnRay(rr) || (live && lastClass))) res = { type: 'task' };
      else { const d = domToyAt(x, y, el);
        if (d) res = { type: 'dom', el: d.el, kind: d.kind, key: d.el };
        else if (inView) { const h = toyOnRay(rr); if (h) res = { type: 'toy', o: h.o, kind: h.o.userData.alive.kind, key: h.o, local: h.local };
          else { const t = (groundY() - rr.ray.origin.y) / rr.ray.direction.y; res = t > 0 && Number.isFinite(t) ? { type: 'ground', kind: 'ground', point: rr.ray.at(t, new THREE.Vector3()) } : { type: 'sky', kind: 'sky' }; } }
        else res = { type: 'paper', kind: 'paper' }; } }
    if (scan && live) scan.looks.push(performance.now() - t0); return res; }

  // ---- reactions in the picture -------------------------------------------------------------------------------------------------------------
  const reacting = new Map(); let raf = 0;
  // the empty group put between a thing and its contents for the length of a reaction (section 6). For a group: an inner group that takes its children.
  // For a single block, or for an empty tagged group whose blocks lie loose in its parent: a new group in the same parent that takes the blocks.
  function wrap(o, pivot) { const W = new THREE.Group(), I = new THREE.Group(); W.userData.aliveWrap = true; I.userData.aliveWrapI = true; W.add(I); const a = o.userData.alive; let moved, host, at;
    if (a.box && a.collect) { host = o.parent; const blocks = collect(o); moved = blocks.map((m) => ({ m, i: host.children.indexOf(m) })).filter((q) => q.i >= 0).sort((p, q) => p.i - q.i); W.position.copy(pivot).applyMatrix4(o.matrix); I.position.copy(W.position).negate(); }
    else if (o.isMesh) { host = o.parent; moved = [{ m: o, i: host.children.indexOf(o) }]; W.position.copy(pivot).applyMatrix4(o.matrix); I.position.copy(W.position).negate(); }
    else { host = o; moved = o.children.map((m, i) => ({ m, i })); W.position.copy(pivot); I.position.copy(pivot).negate(); }
    at = moved.length ? moved[0].i : host.children.length; for (const q of moved) I.add(q.m); host.children.splice(Math.min(at, host.children.length), 0, W); W.parent = host;
    return { W, I, host, moved, base: W.position.clone() }; }
  function unwrap(w) { const { W, I, host, moved } = w; const at = host.children.indexOf(W); if (at >= 0) host.children.splice(at, 1); W.parent = null;
    // the part took the wrapper away itself while the thing reacted (it built the thing again, as a person's set() does): what was inside is no longer the part's, so it is not put back
    if (at < 0) { for (const m of [...I.children]) I.remove(m); return; }
    const kids = [...I.children]; for (const m of kids) { I.remove(m); } const ordered = moved.map((q) => q.m).filter((m) => kids.includes(m)).concat(kids.filter((m) => !moved.some((q) => q.m === m)));
    let i = at; for (const m of ordered) { host.children.splice(Math.min(i, host.children.length), 0, m); m.parent = host; i++; } }
  // the blocks of an empty tagged group: every visible block in its parent whose middle is inside its box and which is no larger than the box plus 0.6 units
  const boxesOf = new WeakMap();
  function collect(o) { const a = o.userData.alive; if (a.blocks && a.blocks.every((m) => m.parent === o.parent || m.parent && m.parent.userData.aliveWrapI)) return a.blocks; const P = o.parent; let all = boxesOf.get(P);
    if (!all || all.n !== P.children.length) { P.updateMatrixWorld(true); const pinv = new THREE.Matrix4().copy(P.matrixWorld).invert(); all = { n: P.children.length, list: P.children.filter((m) => !m.userData.alive && !m.userData.aliveWrap).map((m) => { const b = new THREE.Box3().setFromObject(m).applyMatrix4(pinv); return { m, b }; }) }; boxesOf.set(P, all); }
    const own = a.box.clone().applyMatrix4(o.matrix), grown = own.clone().expandByScalar(0.6), c = new THREE.Vector3(), s = new THREE.Vector3(), gs = grown.getSize(new THREE.Vector3());
    a.blocks = all.list.filter(({ m, b }) => m.visible && !b.isEmpty() && own.containsPoint(b.getCenter(c)) && (b.getSize(s), s.x <= gs.x && s.y <= gs.y && s.z <= gs.z)).map(({ m }) => m); return a.blocks; }
  // how large a thing's movements are: a thing taller than 12 units uses 0.7 (so that its movement still shows in a still picture); the tag may say otherwise (the clock tower and the tall blocks use a third)
  function sizeOf(o) { const a = o.userData.alive, s = a.lbox.getSize(new THREE.Vector3()), sc = new THREE.Vector3().setFromMatrixScale(o.matrixWorld); return { h: s.y * sc.y, sy: sc.y, amp: (a.amp ?? (s.y * sc.y > 12 ? 0.7 : 1)) * RM() }; }
  function react(o, mode, local, extra = {}) { const a = o.userData.alive, K = KINDS[a.kind]; let list = mode === 'click' ? K.click : K.hover; if (a.cone) list = mode === 'click' ? CONE.click : CONE.hover; if (extra.list) list = extra.list; if (!list) return null;
    // a thing that does not move (the water) only shows its piece
    if (!list.length) { if (scan) scan.reactions.push({ name: nameOf(o), kind: a.kind, mode, moved: !!(KINDS[a.kind].piece || KINDS[a.kind].hoverPiece), sound: null, piece: true }); return null; }
    const old = reacting.get(o); if (old) { if (mode === 'hover' || old.mode === 'click') return null; end(old); }
    const { h, sy, amp } = sizeOf(o), lb = a.lbox, pivot = new THREE.Vector3((lb.min.x + lb.max.x) / 2, a.hang ? lb.max.y : lb.min.y, (lb.min.z + lb.max.z) / 2);
    const wp = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld), ppu = pxPer(wp), lift = Math.max(Math.min(1.2, Math.max(0.25, 0.3 * h)) * Math.min(2, sizeAt(wp)), ppu ? Math.min(1.5 * h, 14 / ppu) : 0) / sy;   /* a thing far from the camera hops higher (up to twice, and at least 14 pixels on the screen but never more than one and a half times its height), so that the hop still shows from a high view or the world map */ const r = { o, mode, list, t0: performance.now() + (extra.delay || 0), end: endOf(list), amp, lift, pivot, w: null, moved: 0, name: nameOf(o), kind: a.kind };
    reacting.set(o, r); if (scan) { r.rec = { name: r.name, kind: a.kind, mode, moved: false, sound: null }; scan.reactions.push(r.rec); apply(r, peakOf(r)); apply(r, 0); }   // scan: the middle of the reaction is applied once and put back at once, so that the record shows the thing really moves
    loop(); return r; }
  function apply(r, t) { if (!r.w) { if (!r.o.parent) return; r.w = wrap(r.o, r.pivot); } const s = stateAt(r.list, t, r.amp), W = r.w.W, D = Math.PI / 180;
    W.position.copy(r.w.base); W.position.y += s.dy * r.lift; W.rotation.set(s.rx * D, s.ry * D, s.rz * D); W.scale.set(1 + s.sx, 1 + s.sy, 1 + s.sx);
    if (r.o.userData.alive.turns && s.spin) { const p = r.o.userData.alive.turns; if (!r.tw && p.parent) { const T = new THREE.Group(); T.userData.aliveWrap = true; const kids = [...p.children]; for (const m of kids) T.add(m); p.add(T); r.tw = { T, p, kids }; }
      if (r.tw) { const ax = r.o.userData.alive.axis || 'z'; r.tw.T.rotation.set(0, 0, 0); r.tw.T.rotation[ax] = s.spin * D; } } r.dev = Math.max(r.dev || 0, Math.abs(s.sx) + Math.abs(s.sy) + Math.abs(s.rx) * D + Math.abs(s.ry) * D + Math.abs(s.rz) * D + Math.abs(s.dy) * 0.2 + Math.abs(s.spin) * D); if (r.rec && r.dev > 0.004 && r.w && r.w.W.parent) r.rec.moved = true; }
  // the moment of a reaction that is furthest from rest (scan.mjs holds it there for a picture, and the record checks it)
  function peakOf(r) { if (r.peak !== undefined) return r.peak; let best = 0, bt = r.end * 0.3; for (let i = 1; i < 40; i++) { const t = r.end * i / 40, s = stateAt(r.list, t, 1), D = Math.PI / 180, d = Math.abs(s.sx) + Math.abs(s.sy) + (Math.abs(s.rx) + Math.abs(s.ry) + Math.abs(s.rz)) * D + Math.abs(s.dy) * 0.3; if (d > best) { best = d; bt = t; } } r.peak = bt; return bt; }
  function end(r) { if (r.tw) { const { T, p, kids } = r.tw; T.removeFromParent(); for (const m of kids) if (m.parent === T) p.add(m); r.tw = null; } if (r.w) unwrap(r.w); r.w = null; reacting.delete(r.o); }
  function frame(now) { raf = 0; if (cur !== sceneSeen) { settleAll(); sceneSeen = cur; }
    const hold = scan && scan.hold != null ? scan.hold : null;   // scan.mjs can hold every reaction at one moment to take its picture
    for (const r of [...reacting.values()]) { const t = hold === null ? now - r.t0 : Math.min(now - r.t0, hold === 'peak' ? peakOf(r) : hold * r.end); if (t < 0) continue; if (!r.o.parent || (hold === null && t >= r.end)) { end(r); continue; } apply(r, t); }
    const more = stepPieces(now, hold === null ? undefined : hold === 'peak' ? 240 : hold * 400); if (reacting.size || more) raf = requestAnimationFrame(frame); }
  const loop = () => { if (!raf) raf = requestAnimationFrame(frame); };
  let sceneSeen = cur;
  hopList = (want = () => true) => findToys(true).filter((o) => isLive(o) && inPicture(o) && want(o)).map((o) => ({ o, at: o.userData.alive.lbox.getCenter(new THREE.Vector3()).applyMatrix4(o.matrixWorld), on: () => { react(o, 'click', null, { list: [['hop', 0]] }); } }));
  birdUp = (point, away, size) => { if (!cur) return; bird(cur.scene, point, away, size); loop(); };
  settleAll = () => { for (const r of [...reacting.values()]) end(r); clearPieces(); domSettle(); };

  // ---- what a reaction does, kind by kind -------------------------------------------------------------------------------------------------------
  let treeClicks = 0, floClicks = 0;
  const worldOf = (o, p) => p.clone().applyMatrix4(o.matrixWorld);
  const faceNormal = (box, p) => { const d = [[p.x - box.min.x, -1, 0, 0], [box.max.x - p.x, 1, 0, 0], [p.y - box.min.y, 0, -1, 0], [box.max.y - p.y, 0, 1, 0], [p.z - box.min.z, 0, 0, -1], [box.max.z - p.z, 0, 0, 1]].sort((u, v) => u[0] - v[0])[0]; return new THREE.Vector3(d[1], d[2], d[3]); };
  const sizeAt = (p) => Math.min(8, Math.max(1, cam.position.distanceTo(p) / 30));   /* flashes, rings, leaves and glints grow with distance, so that they still show from far away (the world map) */
  const pxPer = (p) => cam && cam.isPerspectiveCamera ? canvas.getBoundingClientRect().height / (2 * cam.position.distanceTo(p) * Math.tan(cam.fov * Math.PI / 360)) : 0;   /* pixels on the screen for one unit at that place */
  function doToy(owner, mode, x, y) { const o = owner.o, a = o.userData.alive, K = KINDS[a.kind], click = mode === 'click', sc = cur.scene, lb = a.lbox;
    const sound = { hover: !click, voice: a.voice, size: a.size, low: K.low || a.low, soft: K.soft, bird: a.bird };
    if (a.kind === 'family' && click && a.members) { const all = a.members().filter((m) => m && m.parent); all.sort((p, q) => (q.userData.alive.order === 0) - (p.userData.alive.order === 0)); all.forEach((m, i) => { if (!m.userData.alive.lbox) m.userData.alive.lbox = boxOf(m); if (m.userData.alive.lbox) react(m, 'click', null, { delay: i * 80 }); }); }
    else react(o, mode, owner.local);
    if (click) { const top = worldOf(o, new THREE.Vector3((lb.min.x + lb.max.x) / 2, lb.max.y, (lb.min.z + lb.max.z) / 2));
      if (K.piece === 'glint' && owner.local) { const nl = faceNormal(lb, owner.local), nw = nl.clone().transformDirection(o.matrixWorld); { const wp = worldOf(o, owner.local); glint(sc, wp, nw, Math.max(1, sizeAt(wp))); } }
      if (K.piece === 'leaves') { leaves(sc, top.clone().add(new THREE.Vector3(0, -0.6, 0)), sizeAt(top)); if (++treeClicks % 4 === 0) { bird(sc, top, top.clone().sub(cam.position), sizeAt(top)); play('chirp', sound); } }
      if (K.piece === 'flash') flash(sc, top.clone().add(new THREE.Vector3(0, -0.3, 0)), 0.9 * sizeAt(top));
      // a signal's lamps blink: two white flashes near the top of its head
      if (K.piece === 'lamps') { const k = sizeAt(top); for (const dy of [0.45, 1.05]) flash(sc, top.clone().add(new THREE.Vector3(0, -dy * Math.min(1, (lb.max.y - lb.min.y) / 4), 0)), 0.55 * k, 420); }
      // a car's or a bus's lamps blink: two white flashes at the end that faces the camera, when the tag does not say where its lamps are
      if (K.piece === 'headlamps' && !a.lamps) { const lx = lb.max.x - lb.min.x, lz = lb.max.z - lb.min.z, alongX = lx >= lz, c = lb.getCenter(new THREE.Vector3()), y = lb.min.y + (lb.max.y - lb.min.y) * 0.38;
        const ends = [-1, 1].map((e) => worldOf(o, new THREE.Vector3(alongX ? (e < 0 ? lb.min.x : lb.max.x) : c.x, y, alongX ? c.z : (e < 0 ? lb.min.z : lb.max.z)))); const near = ends[0].distanceTo(cam.position) < ends[1].distanceTo(cam.position) ? -1 : 1;
        for (const side of [-0.3, 0.3]) { const w = alongX ? lz : lx, p = new THREE.Vector3(alongX ? (near < 0 ? lb.min.x : lb.max.x) : c.x + side * w, y, alongX ? c.z + side * w : (near < 0 ? lb.min.z : lb.max.z)); flash(sc, worldOf(o, p), 0.5 * sizeAt(top), 420); } }
      if (K.piece === 'ripple' && owner.local) ring(sc, worldOf(o, owner.local), 2.5, 600, '#eaf6ff');
      if (K.piece === 'blink' && a.figures) blink(a.figures);
      if (K.bird) bird(sc, top, top.clone().sub(cam.position), sizeAt(top));
      if (K.piece === 'headlamps' && a.lamps) for (const p of a.lamps()) flash(sc, p, 0.7, 240); }
    else if (K.hoverPiece && owner.local) ring(sc, worldOf(o, owner.local), 1.2, 400, '#eaf6ff');
    play(K.sound, sound); if (click && a.kind === 'clock') setTimeout(() => play('tick', {}), 650); loop(); }
  // the clock's figures blink white twice within half a second and keep showing the same time
  function blink(m) { if (m.userData.aliveBlink) return; m.userData.aliveBlink = true; const c0 = m.color.clone(); const lit = c0.r + c0.g + c0.b > 2.4 ? c0.clone().multiplyScalar(2.6) : new THREE.Color('#ffffff');   /* figures drawn on a texture already have a white colour, so they are lit past white */ if (scan && scan.hold != null) { m.color.copy(lit); const back = () => { if (scan.hold != null) { setTimeout(back, 200); return; } m.color.copy(c0); m.userData.aliveBlink = false; }; setTimeout(back, 200); return; } [0, 260].forEach((t) => { setTimeout(() => m.color.copy(lit), t); setTimeout(() => m.color.copy(c0), t + 160); }); setTimeout(() => { m.color.copy(c0); m.userData.aliveBlink = false; }, 520); }
  function doDom(owner, mode) { const K = KINDS[owner.kind], click = mode === 'click'; let name = click ? K.click : K.hover, fifth = false;
    if (owner.kind === 'florence' && click) { floClicks++; if (floClicks % 5 === 0) { name = 'flo-spin'; fifth = true; } }
    const anim = domMove(owner.el, name, click); if (!anim && !click) return; if (scan) { const rec = { name: domName(owner.el), kind: owner.kind, mode, moved: false, sound: null }; scan.reactions.push(rec);
      if (anim) { const ct = anim.currentTime; anim.currentTime = anim.effect.getTiming().duration * 0.45; const cs = getComputedStyle(owner.el); if ((cs.rotate && cs.rotate !== 'none' && cs.rotate !== '0deg') || (cs.translate && cs.translate !== 'none' && cs.translate !== '0px' && cs.translate !== '0px 0px')) rec.moved = true; anim.currentTime = ct; } }
    play(K.sound, { hover: !click, low: K.low, fifth }); }
  function doOpen(owner, x, y) { if (owner.type === 'paper') { paperRing(x, y); play('tup', {}); if (scan) scan.reactions.push({ name: 'paper', kind: 'paper', mode: 'click', moved: true }); return; }
    if (owner.type === 'sky') { puff(x, y); play('whoosh', { soft: 0.5 }); if (scan) scan.reactions.push({ name: 'sky', kind: 'sky', mode: 'click', moved: true }); return; }
    // the ground: a ring where it was clicked, on the real surface when the click meets one that faces up (the hospital's rise, the table top)
    let p = owner.point; try { const hits = rayAt(x, y).intersectObject(cur.scene, true).filter((h) => h.object.isMesh && h.object.material && h.object.material.visible !== false && !h.object.userData.alivePiece && visibleChain(h.object, cur.scene) && !(h.object.material.transparent && h.object.material.opacity < 0.3));
      if (hits[0] && hits[0].face && hits[0].face.normal.clone().transformDirection(hits[0].object.matrixWorld).y > 0.6) p = hits[0].point; } catch (e) { /* the plain ground is used */ }
    ring(cur.scene, p, 2.6 * sizeAt(p), 600, '#d4e8ff'); play('tup', {}); loop(); if (scan) scan.reactions.push({ name: 'ground', kind: 'ground', mode: 'click', moved: true }); }

  // ---- the pointer ---------------------------------------------------------------------------------------------------------------------------
  // hover: a mouse only; it starts after the pointer has rested on a thing for 80 milliseconds without moving faster than 1200 pixels a second over it,
  // and the same thing does not give its hover again within 1.5 seconds (water: half a second)
  let px = -1, py = -1, pending = false, hov = null, timer = 0, down = null; const lastHover = new WeakMap(); let toyClicks = [], lastNod = -1e9;
  function look() { pending = false; if (!cur) return; const owner = ownerAt(px, py, true); const key = owner.key || null;
    if (!key || (owner.type === 'toy' && !KINDS[owner.kind].hover) || (owner.type === 'toy' && !isLive(owner.o))) { hov = null; clearTimeout(timer); return; }
    if (hov && hov.key === key) { hov.owner = owner; if (owner.kind === 'water' && hov.fired && performance.now() - hov.fired > 500 && Math.hypot(px - hov.fx, py - hov.fy) > 8) arm(); return; }
    hov = { key, owner, t0: performance.now(), x0: px, y0: py }; arm(); }
  function arm() { clearTimeout(timer); timer = setTimeout(() => { if (!hov) return; const now = performance.now(), dt = (now - hov.t0) / 1000, speed = Math.hypot(px - hov.x0, py - hov.y0) / Math.max(dt, 0.001);
      if (speed > 1200) { hov.t0 = now; hov.x0 = px; hov.y0 = py; arm(); return; } const water = hov.owner.kind === 'water', gap = water ? 500 : 1500, lh = lastHover.get(hov.key) || -1e9; if (now - lh < gap) return;
      lastHover.set(hov.key, now); hov.fired = now; hov.fx = px; hov.fy = py; if (hov.owner.type === 'dom') doDom(hov.owner, 'hover'); else { const o2 = ownerAt(px, py); if (o2.key === hov.key) doToy(o2, 'hover', px, py); } }, 80); }
  const opts = { capture: true, passive: true };
  document.addEventListener('pointermove', (e) => { lastClass = view.classList.contains('can'); if (down && e.buttons && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) dragging = true;
    if (e.pointerType !== 'mouse' || e.buttons) { hov = null; clearTimeout(timer); return; } px = e.clientX; py = e.clientY; if (!pending) { pending = true; requestAnimationFrame(look); } }, opts);
  document.addEventListener('pointerleave', () => { hov = null; clearTimeout(timer); }, opts);
  document.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; dragging = false; lastClass = view.classList.contains('can'); }, opts);
  document.addEventListener('pointerup', (e) => { const d = down; down = null; const wasDrag = dragging; dragging = false; if (!d || wasDrag) return; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 || performance.now() - d.t > 400) return;
    lastClass = view.classList.contains('can'); const owner = ownerAt(e.clientX, e.clientY, true); if (scan) scan.lastOwner = owner.type;
    if (owner.type === 'control' || owner.type === 'claim' || owner.type === 'task' || owner.type === 'none') { toyClicks = []; return; }
    hov = null; clearTimeout(timer);
    if (owner.type === 'dom') doDom(owner, 'click'); else if (owner.type === 'toy') { if (isLive(owner.o)) doToy(owner, 'click', e.clientX, e.clientY); } else doOpen(owner, e.clientX, e.clientY);
    // three clicks on toys within eight seconds, and no task: the things that move the game on nod once (at most every twelve seconds)
    const now = performance.now(); toyClicks = toyClicks.filter((t) => now - t < 8000); toyClicks.push(now); if (toyClicks.length >= 3 && now - lastNod > 12000) { lastNod = now; toyClicks = []; const k = nod(); if (scan) scan.nods = (scan.nods || 0) + (k ? 1 : 0); } }, opts);
  document.addEventListener('visibilitychange', () => { if (document.hidden) settleAll(); });

  // ---- the record for scan.mjs -------------------------------------------------------------------------------------------------------------------
  const domName = (el) => { const all = [...document.querySelectorAll(el.tagName)]; return `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}#${all.indexOf(el)}`; };
  function reach3d(o) { const r = canvas.getBoundingClientRect(), vr = view.getBoundingClientRect(), b = o.userData.alive.lbox; if (!b) return null; o.updateMatrixWorld(true);
    for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) for (const fy of [0.5, 0.3, 0.75, 0.9, 0.12]) for (const fz of [0.5, 0.2, 0.8]) { const w = new THREE.Vector3(b.min.x + (b.max.x - b.min.x) * fx, b.min.y + (b.max.y - b.min.y) * fy, b.min.z + (b.max.z - b.min.z) * fz).applyMatrix4(o.matrixWorld).project(cam);
      if (w.z > 1 || w.z < -1) continue; const x = r.left + (w.x + 1) / 2 * r.width, y = r.top + (1 - w.y) / 2 * r.height; if (x < vr.left + 2 || x > vr.right - 2 || y < vr.top + 2 || y > vr.bottom - 2) continue;
      const ow = ownerAt(x, y); if (ow.type === 'toy' && ow.o === o && ![[0, -12], [0, 12], [-12, 0], [12, 0]].some(([dx, dy]) => { const e = document.elementFromPoint(x + dx, y + dy); return e && e.closest(CONTROL); })) return [Math.round(x), Math.round(y)]; } return null; }   /* the scan keeps 12 pixels away from a real button, which may nod over the place */
  // whether any part of a thing's box is inside the picture and in front of the camera (a thing behind the camera or outside the frame is not on show)
  // how tall the thing stands in the picture, in pixels (the sample pictures choose the largest thing of each kind)
  function sizeOnScreen(o) { const b = o.userData.alive.lbox; if (!b) return 0; const r = canvas.getBoundingClientRect(); let y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity;
    for (const fx of [0, 1]) for (const fy of [0, 1]) for (const fz of [0, 1]) { const w = new THREE.Vector3(fx ? b.max.x : b.min.x, fy ? b.max.y : b.min.y, fz ? b.max.z : b.min.z).applyMatrix4(o.matrixWorld).project(cam); if (w.z > 1 || w.z < -1) return 0; const x = (w.x + 1) / 2 * r.width, y = (1 - w.y) / 2 * r.height; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    o.userData.aliveRect = [r.left + x0, r.top + y0, r.left + x1, r.top + y1].map(Math.round); return Math.round(Math.min(Math.max(x1 - x0, y1 - y0), r.height * 0.6)); }
  function inPicture(o) { const b = o.userData.alive.lbox; if (!b) return false; o.updateMatrixWorld(true); const box = b.clone().applyMatrix4(o.matrixWorld); const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); return fr.intersectsBox(box); }
  function reachDom(el) { const rc = el.getBoundingClientRect(); for (const [fx, fy] of [[0.5, 0.5], [0.5, 0.2], [0.15, 0.5], [0.85, 0.5], [0.5, 0.85]]) { const x = rc.left + rc.width * fx, y = rc.top + rc.height * fy; const ow = ownerAt(x, y); if (ow.type === 'dom' && ow.el === el) return [Math.round(x), Math.round(y)]; } return null; }
  if (scan) window.aliveScan = Object.assign(scan, {
    ownerAt: (x, y) => { const o = ownerAt(x, y); return { type: o.type, kind: o.kind || null, name: o.o ? nameOf(o.o) : o.el ? domName(o.el) : null }; },
    // every toy in the scene on show, with its kind and the pixel where it can be reached (or null if no point of it can be reached)
    toys() { const out = []; for (const o of findToys(true)) { if (!isLive(o)) continue; out.push({ name: nameOf(o), kind: o.userData.alive.kind, at: reach3d(o), seen: inPicture(o), px: sizeOnScreen(o), rect: o.userData.aliveRect || null }); }
      for (const t of domToys()) out.push({ name: domName(t.el), kind: t.kind, dom: true, at: reachDom(t.el) }); return out; },
    // where a toy can be reached now (things move), by its name
    reach(name) { const o = findToys().find((q) => nameOf(q) === name); if (o) return isLive(o) ? reach3d(o) : null; const t = domToys().find((q) => domName(q.el) === name); return t ? reachDom(t.el) : null; },
    // holds every reaction at a share of its length (0.5 is the middle), or lets them run again (null)
    freeze(share) { scan.hold = share; for (const el of document.querySelectorAll('*')) for (const a of el.getAnimations ? el.getAnimations() : []) { if (share === null) { a.play(); continue; } a.pause(); const d = a.effect.getTiming().duration || 0; if (share !== 'peak') { a.currentTime = d * share; continue; }
      /* the peak of a page movement: the moment of its largest turn or shift, found by trying twenty moments */ let best = 0.28, most = -1; for (let k = 1; k < 20; k++) { a.currentTime = d * k / 20; const cs = getComputedStyle(el), num = (v) => (String(v || '').match(/-?[\d.]+/g) || []).reduce((t, q) => t + Math.abs(+q), 0), m = num(cs.translate) + 3 * num(cs.rotate) + 40 * Math.abs(num(cs.scale) - (cs.scale && cs.scale !== 'none' ? 1 : 0)); if (m > most) { most = m; best = k / 20; } } a.currentTime = d * best; } loop(); },
    // true when no reaction is running and no thing is wrapped
    atRest() { let wraps = 0; if (cur) cur.scene.traverse((o) => { if (o.userData.aliveWrap) wraps++; }); return { reacting: reacting.size, wraps, pieces: piecesAlive(), dom: domBusy() }; },
    // every box the ray at a pixel meets, nearest first (to find out why a thing cannot be reached)
    hitsAt(x, y) { const rr = rayAt(x, y), out = []; for (const o of findToys(true)) { const a = o.userData.alive; inv.copy(o.matrixWorld).invert(); lray.copy(rr.ray).applyMatrix4(inv); if (!lray.intersectBox(a.lbox, hit)) continue; out.push({ name: nameOf(o), live: !!isLive(o), enter: +hit.clone().applyMatrix4(o.matrixWorld).distanceTo(rr.ray.origin).toFixed(2), size: a.lbox.getSize(new THREE.Vector3()).toArray().map((v) => +v.toFixed(1)) }); } const best = toyOnRay(rr); return { best: best ? nameOf(best.o) : null, all: out.sort((p, q) => p.enter - q.enter).slice(0, 8), dbg: best ? best.dbg : null }; },
    pointAt: (name) => { const t = findToys(true).find((o) => nameOf(o) === name); return t ? true : false; },
  });
}
