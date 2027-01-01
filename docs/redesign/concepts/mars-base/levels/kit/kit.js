// What every level of Mars Base shares, taken out of Sensor Hunt: the layer of rings, labels, bubbles and papers over the picture, the tray's buttons, the waits, the
// discoveries, the record and the list of targets for the mouse script. It draws no room and writes no sentence. A level gives it its own scene.
//   import { makeKit } from '../kit/kit.js';   const K = makeKit({ port, field: 'pipes', level: 2, part: 'pipes' });
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { QS, SPEED, cam, canvas, view, tw, ease } from '../../../level-kit/stage.js';
import { runKey } from '../../../mars-chapter/shell/attempt.js';
import { hold, ghost, point, pages } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle, cornerButton } from '../../../pressable/pressable.js';
import { gameRecord } from '../../../mars-chapter/shell/attempt.js';
import { pauseButton } from '../../../mars-chapter/shell/figures.js';
import { DISCOVERIES } from '../../hab/discoveries.js';
import { THREE } from '../../hab/mats.js';
import { ring as ring0 } from '../../hab/click.js';
import { sfx as sfx0, chord } from '../../hab/hab-sound.js';
import * as REC from '../../hab/record.js';
import { carried } from './hand.js';
export { THREE, QS, SPEED, cam, canvas, view, tw, ease, says, setTray, btn, ghost, point, pages, REC, DISCOVERIES, chord, showTitle, found };
export const AT = QS.get('at') || '';
export const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };
export const el = (tag, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
export const fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => (o[k] === undefined ? m : String(o[k])));
export const k0 = () => view.clientHeight / 570, sleep = (s) => tw(s, () => {});
export const wpos = (o) => { o.updateWorldMatrix(true, false); return new THREE.Vector3().setFromMatrixPosition(o.matrixWorld); };
const pv = new THREE.Vector3(); export function scr(v) { pv.copy(v).project(cam); return [(pv.x + 1) / 2 * view.clientWidth, (1 - pv.y) / 2 * view.clientHeight]; }
const ray = new THREE.Vector3(), fwd = new THREE.Vector3(); export function under(x, y, d) { ray.set(x / view.clientWidth * 2 - 1, 1 - y / view.clientHeight * 2, 0.5).unproject(cam).sub(cam.position).normalize(); cam.getWorldDirection(fwd); return ray.multiplyScalar(d / ray.dot(fwd)).add(cam.position).clone(); }
export const px = (x, y) => () => { const k = k0(); return [view.clientWidth / 2 + (x - 640) * k, y * k]; };   // the brief's pixels on this window
export const drawn = async (n = 4) => { for (let i = 0; i < n; i++) await new Promise((ok) => requestAnimationFrame(ok)); };
// a camera of layout.js as a view of the kit's scene; a place of the picture in the brief's pixels at depth z; and how many pixels one metre has there
export const pxPer = (C, z) => 285 / (Math.tan(C.fov * Math.PI / 360) * (C.eye[2] - z));
export function pt(C, [x, y], z) { const e = new THREE.Vector3(...C.eye), f = new THREE.Vector3(...C.at).sub(e).normalize(), r = f.clone().cross(new THREE.Vector3(0, 1, 0)).normalize(), u = r.clone().cross(f), k = Math.tan(C.fov * Math.PI / 360) / 285, d = f.addScaledVector(r, (x - 640) * k).addScaledVector(u, (285 - y) * k); return d.multiplyScalar((z - e.z) / d.z).add(e); }
// a person walks along the floor, swinging arms and legs, from where he stands to a place
export async function walkTo(p, b, sec = 1.2) { const a = p.root.position.clone(); p.pose('stand').face(Math.atan2(b.x - a.x, b.z - a.z)); await tw(sec, (k) => { p.root.position.set(a.x + (b.x - a.x) * k, a.y, a.z + (b.z - a.z) * k); const w = Math.sin(k * sec * 9) * 0.5 * Math.min(1, (1 - k) * 6); p.L.rotation.x = w; p.R.rotation.x = -w; p.LA.rotation.x = -w; p.RA.rotation.x = w; }); p.pose('stand'); }

// the page links kit.css itself, before the level's own sheet, so that a level can set its own sizes
if (!document.querySelector('link[href$="kit/kit.css"]')) { const link = el('link'); link.rel = 'stylesheet'; link.href = new URL('./kit.css', import.meta.url).href; document.head.append(link); }

export function makeKit(o) {
  const layer = el('div', 'mb-layer'); view.append(layer); const live = { busy: false }, C = { nexts: 0, moveOn: 0, decisions: 0, tests: 0 }, T0 = performance.now(); let firstAction = 0, longest = 0, step = ''; const steps = [], K = { layer, live, C };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const q = b.dataset.instruct; if (q === 'next' || q === 'last' || q === 'hold') C.nexts++; if (b.dataset.sh === 'go') C.moveOn++; }, true);
  K.act = () => { if (!firstAction) firstAction = (performance.now() - T0) / 1000; };
  K.setStep = (n) => { step = n; steps.push(n); }; Object.defineProperty(K, 'step', { get: () => step });
  K.say = (...a) => says(a.flat().filter(Boolean));
  K.refresh = () => {};
  K.busy = async (f) => { live.busy = true; layer.classList.add('busy'); K.sync(); const t = performance.now(); try { return await f(); } finally { live.busy = false; layer.classList.remove('busy'); longest = Math.max(longest, (performance.now() - t) / 1000 * SPEED); K.refresh(); K.sync(); } };
  // a film that the child may pause: "Pause" stands at the left of the band while it plays. f(film) plays it with film.tw(sec, fn), which stands still while it is paused
  K.film = async (f, { pause = true } = {}) => K.busy(async () => { let off = false, b = null; const F = { tw: (sec, fn) => new Promise((ok) => { let was = performance.now(), t = 0; const D = sec * 1000 / SPEED; const go = () => { const now = performance.now(); if (!off) t += now - was; was = now; const k = Math.min(1, D ? t / D : 1); fn(k); if (k >= 1) ok(); else requestAnimationFrame(go); }; requestAnimationFrame(go); }) }; F.wait = (s) => F.tw(s, () => {}); setTray([]); if (pause) { b = pauseButton({ view, onPause: () => { off = true; K.paused = true; }, onResume: () => { off = false; K.paused = false; } }); b.el.dataset.sh = 'pause'; const tray = document.getElementById('tray'); tray.prepend(b.el); } try { return await f(F); } finally { if (b) b.remove(); K.paused = false; } });
  // ---- buttons
  K.still = (label, id, fn) => { const b = btn(label, 'sh-still', fn); b.type = 'button'; b.dataset.sh = id; b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; return b; };
  K.story = (label, id, fn) => { const b = btn(label, 'sun', fn); b.type = 'button'; b.dataset.sh = id; return b; };
  K.once = (f) => { let gone = false; const t0 = performance.now(); return (...a) => { if (gone || live.busy || performance.now() - t0 < 500) return; gone = true; f(...a); }; };
  // tray([[label, id, 'next' | 'still', fn], ...]) puts buttons in the band; one press of one of them empties it, unless the entry ends with 'stay'
  K.tray = (list) => { let gone = false; const t0 = performance.now(); setTray(list.filter(Boolean).map((q) => (q instanceof Element ? q : ((label, id, kind, fn, stay) => (kind === 'next' ? K.story : K.still)(label, id, () => { if (gone || live.busy || performance.now() - t0 < 500) return; K.act(); if (!stay) { gone = true; setTray([]); } fn(id); }))(...q)))); };
  K.ask = (list) => new Promise((ok) => K.tray(list.map(([label, id, kind]) => [label, id, kind, ok])));
  K.hold = async (words) => { layer.classList.add('held'); K.sync(); await hold([].concat(words), { say: says, tray: setTray, button: btn }); layer.classList.remove('held'); K.sync(); };
  K.setNext = (id) => { for (const e of layer.querySelectorAll('.next')) e.classList.remove('next'); const e = id && layer.querySelector(`[data-sh="${id}"]`); if (e) e.classList.add('next'); };
  // ---- what stands over the picture
  const tracks = new Set(), put = (t) => { const q = t.at(); if (q) { t.e.style.left = `${q[0]}px`; t.e.style.top = `${q[1]}px`; } };
  K.track = (e, at) => { const t = { e, at }; tracks.add(t); if (!e.isConnected) layer.append(e); put(t); return e; }; K.untrack = (e) => { for (const t of tracks) if (t.e === e) tracks.delete(t); if (e) e.remove(); };
  const rings = K.rings = {}; K.ring = (id, at, size, label, onPress, square) => { if (rings[id]) K.ringOff(id); const now = () => [].concat(size).map((v) => (typeof v === 'function' ? v() : v)), live0 = [].concat(size).some((v) => typeof v === 'function'), b = ring0(layer, { size: Array.isArray(size) ? now() : now()[0], label, onPress: () => { if (!live.busy) { K.act(); onPress(); } }, square }); b.dataset.sh = id; if (label) b.setAttribute('aria-label', label); K.track(b, live0 ? () => { const [w, h = w] = now(); b.style.width = `${w}px`; b.style.height = `${h}px`; return at(); } : at); rings[id] = b; return b; };
  K.ringOff = (id) => { if (id === undefined) { for (const n in rings) K.ringOff(n); return; } if (rings[id]) { K.untrack(rings[id]); delete rings[id]; } };
  const tells = []; K.tell = (cls, html, at) => { const e = el('div', `sh-tell ${cls}`); e.innerHTML = html; K.track(e, at); tells.push(e); return e; }; K.tellsOff = () => { while (tells.length) K.untrack(tells.pop()); };
  // speech bubbles: white paper with the person's name; one stands at a time, and it waits while a slip is there
  let bub = null; K.bubble = (name, text, at0, q = {}) => { K.bubbleOff(); const e = el('div', `sh-bubble${q.plain ? ' plain' : ''}`); e.dataset.sh = 'bubble'; e.append(el('span', 'who', name), document.createTextNode(text)); bub = e; layer.append(e); K.track(e, () => { const p = at0(), left = q.left ?? 232, right = view.clientWidth - (q.right ?? 16); e.style.maxWidth = `${q.wide || 330}px`; e.style.visibility = document.querySelector('.disc-slip') ? 'hidden' : ''; const w = e.offsetWidth, h = e.offsetHeight, x = Math.max(w / 2 + left, Math.min(right - w / 2, p[0])), y = Math.max(h + 12, p[1]); e.style.setProperty('--tail', `${Math.max(20, Math.min(w - 20, w / 2 + p[0] - x))}px`); return [x, y]; }); return e; }; K.bubbleOff = () => { if (bub) K.untrack(bub); bub = null; };
  K.headOf = (p, up = 0.62) => () => { const q = scr(wpos(p.head).add(new THREE.Vector3(0, up, 0))); return [q[0], q[1] - 12]; };
  const place = () => { for (const t of tracks) put(t); requestAnimationFrame(place); }; requestAnimationFrame(place);
  // a thing the child can drag, or click and then click its target. q: start(), move(x, y), drop(x, y), pick(), and hand() which gives [the thing, its places] for its weight in the hand (./hand.js), or nothing
  K.draggable = (b, q) => { let from = null, held = false, h = null; const xy = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    b.addEventListener('pointerdown', (e) => { if (e.button || live.busy) return; e.preventDefault(); K.act(); from = xy(e); held = false; const r = b.getBoundingClientRect(), v = view.getBoundingClientRect(), c = [r.left + r.width / 2 - v.left, r.top + r.height / 2 - v.top]; b.off0 = [from[0] - c[0], from[1] - c[1]]; try { b.setPointerCapture(e.pointerId); } catch (x) { /* the mouse is followed anyway */ } });
    b.addEventListener('pointermove', (e) => { if (!from) return; const p = xy(e); if (!held && Math.hypot(p[0] - from[0], p[1] - from[1]) > 6) { held = true; b.classList.add('held'); q.start(); const t = q.hand && q.hand(); h = t ? carried(t[0], { places: t[1] }) : null; } const go = () => q.move(p[0] - b.off0[0], p[1] - b.off0[1]); if (held) h ? h.move(go) : go(); });
    const end = (e) => { if (!from) return; const p = xy(e), was = held; from = null; held = false; b.classList.remove('held'); if (h) h.end(); h = null; if (was) q.drop(p[0] - b.off0[0], p[1] - b.off0[1]); else q.pick(); }; b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('click', (e) => e.stopPropagation()); return b; };
  // papers and boards laid out in the brief's pixels at 1280 by 570 and scaled as one thing: B.put(element, x, y)
  K.bench = () => { const e = el('div', 'mb-bench'), B = { el: e, put(q, x, y) { q.style.left = `${x}px`; q.style.top = `${y}px`; e.append(q); return q; } }; layer.append(e); const f = () => { const k = k0(); e.style.transform = `translate(${view.clientWidth / 2 - 640 * k}px, 0) scale(${k})`; requestAnimationFrame(f); }; f(); return B; };
  // a button that is a picture, for the band or the bench: still and yellow
  K.picBtn = (svg, id, label, fn, cls = '') => { const b = K.still('', id, fn); b.className += ` pic ${cls}`; b.innerHTML = svg; b.setAttribute('aria-label', label); return b; };
  // ---- discoveries, the record, the end
  glass(DISCOVERIES, { slip: 'top' });
  K.award = (id, at) => { if (AT && !QS.get('slip')) return; const p = typeof at === 'function' ? at() : at, b = view.getBoundingClientRect(); found(DISCOVERIES, id, { at: [b.left + p[0], b.top + p[1]], slip: 'top' }); };
  let saved = false; K.save = (value, field = o.field, tries = `${o.field}Tries`) => { if (AT || QS.get('record')) return; try { if (!saved && REC.read()[field] === undefined) { REC.putFirst(field, value); saved = true; } else if (saved) REC.put(field, value); else { REC.add(tries, value); saved = null; } } catch (e) { /* the device keeps nothing */ } };
  K.finish = () => { try { gameRecord('marsbase').finish(o.level); } catch (e) { /* the device keeps nothing */ } };
  K.end = () => { K.setStep('end'); try { parent.postMessage({ marsBase: 'end', part: o.part }, '*'); } catch (e) { /* alone */ } if (parent === window && !QS.has('corner')) location.href = location.pathname; /* a script that plays the level reads its last picture */ };
  K.corner = () => { if (QS.get('corner')) cornerButton({ into: view, buttonClass: 'btn sun', map: () => { try { parent.postMessage({ marsBase: 'map' }, '*'); } catch (e) { /* alone */ } } }); };
  // ---- where a press goes, for the mouse script only
  const targets = () => { const out = {}; for (const e of document.querySelectorAll('[data-sh], [data-instruct]')) { if ((e.tagName !== 'BUTTON' && !e.classList.contains('can')) || (live.busy && !K.liveTargets && e.dataset.sh !== 'pause')) continue; const b = e.getBoundingClientRect(), cs = getComputedStyle(e); if (!b.width || cs.visibility === 'hidden' || cs.pointerEvents === 'none' || cs.display === 'none') continue; out[e.dataset.sh || `instruct-${e.dataset.instruct}`] = [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)]; } return out; };
  // the second click of a double click never presses a button that has only just taken the place of the first one
  let lastHit = null; document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (e.detail > 1 && b !== lastHit) { e.stopImmediatePropagation(); e.preventDefault(); return; } lastHit = b; }, true);
  let pokes = 0, H = null; K.toysOf = (h) => { H = h; for (const t of h.things) if (t.poke) { const f = t.poke; t.poke = (...a) => { pokes++; return f(...a); }; } };
  window.hab = { get pokes() { return pokes; }, get step() { return step; }, get targets() { return targets(); }, get busy() { return live.busy; }, get counts() { return { ...C, firstAction, longest, seconds: (performance.now() - T0) / 1000 }; }, record: () => (K.record ? K.record() : {}), get steps() { return steps; }, state: () => ({ ...(K.state ? K.state() : {}), paused: !!K.paused }), people: () => (K.people ? Object.fromEntries(Object.entries(K.people()).filter(([, p]) => p && p.root.visible).map(([n, p]) => { const a = scr(wpos(p.root)), b = scr(wpos(p.head).add(new THREE.Vector3(0, 0.55, 0))); return [n, { x: Math.round(a[0]), top: Math.round(b[1]), tall: Math.round(a[1] - b[1]) }]; })) : {}),
    toys: () => (K.toys ? K.toys() : H ? H.things.filter((t) => { for (let q = t.hit; q; q = q.parent) if (q !== t.hit && q.visible === false) return false; return !!t.hit; }).map((t) => ({ kind: t.kind, at: scr(t.kind === 'person' ? wpos(t.hit).setY(wpos(t.hit).y + 0.55) : wpos(t.hit)) })) : []), pose: (kind) => (H ? H.things.filter((t) => t.kind === kind).map((t) => t.root.position.y.toFixed(3)).join() : '') };
  K.sync = () => {};
  // the pages, in the form of the shared instruct module: K.told(PAGES, from)
  K.told = async (list, from = 0, key = 'told') => { const run = pages(list, { say: says, tray: setTray, button: btn, seen: runKey('marsbase', `marsbase.${o.part}.${key}`) }); for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); } await run; point(null); };
  K.ready = () => { let n = 0; const f = () => { if (++n > 5) window.ready = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
  return K;
}

// a small live picture of a room of a second base H2: see(room, camera) looks, hold() keeps the last picture; tick(t) from the level's tick draws it at most ten times a second
import { renderer } from '../../../level-kit/stage.js';
export function liveWindow(H2, w = 640, h = 520) { const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }), c = new THREE.PerspectiveCamera(30, w / h, 0.3, 420), L = { texture: rt.texture, on: false, at: -1, room: '', see(room, K) { H2.view(room); c.fov = K.fov; c.position.set(...K.eye); c.lookAt(...K.at); c.updateProjectionMatrix(); L.on = true; L.at = -1; L.room = room; }, hold() { L.once = true; }, tick(t) { if (!L.on || (L.at >= 0 && t - L.at < 0.1)) return; L.at = t; const was = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(H2.scene, c); renderer.setRenderTarget(was); if (L.once) { L.once = false; L.on = false; } } }; return L; }
