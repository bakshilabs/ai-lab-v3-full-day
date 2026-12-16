// The Prize-Giving's small pictures (BRIEF.md, "The Mission Debrief" and "Florence's questions"): each evidence card and each question's evidence is a
// picture made from the record with the yard's own models, drawn on a small renderer of its own, so that the big picture is never disturbed.
//   shot(build, o)       a still picture: build(group) puts models in an empty scene; the picture is framed round them. It gives back a canvas
//   url(canvas)          the canvas as a JPEG data address
//   rainy(canvas)        the same canvas with rain drawn across it (the photograph of the first rain test)
//   live(id, o)          question 1's moving picture: a sample of Crazy Brief on its small stairs with the toy Pickle, doing its one move again and again
// Every model comes from ../../yard/ unchanged.
import { THREE } from '../../../level-kit/stage.js';
import { group } from '../../yard/mats.js';
import { invention, toyStairs, part as makePart } from '../../yard/parts.js';
import { person, FOLK, pickle as makePickle, tinPickle } from '../../yard/folk.js';
import { ideaModel, IDEA, SAMPLES } from '../../yard/popper.js';
import { PARTS } from '../../yard/judge.js';

let R = null;
function renderer(w, h) { if (!R) { R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.outputColorSpace = THREE.SRGBColorSpace; R.setPixelRatio(1); R.shadowMap.enabled = false; }
  R.setSize(w, h, false); return R; }
const lights = (sc, night) => { sc.add(new THREE.HemisphereLight(night ? '#c8d4ff' : '#fff4e0', night ? '#4a4660' : '#8a6a48', night ? 2.0 : 2.2)); const sun = new THREE.DirectionalLight(night ? '#ffe6c8' : '#ffffff', 2.4); sun.position.set(2, 4, 5); sc.add(sun);
  const back = new THREE.DirectionalLight('#ffffff', 0.8); back.position.set(-3, 2, -4); sc.add(back); };
// frames the group from the front, turned by yaw, so that it fills the picture with a small edge
function frame(sc, outer, w, h, o) { outer.rotation.y = o.yaw ?? -0.45; outer.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(outer), sz = new THREE.Vector3(), mid = new THREE.Vector3(); bb.getSize(sz); bb.getCenter(mid);
  outer.position.sub(mid); const fov = o.fov || 26, a = w / h, t = Math.tan(fov * Math.PI / 360); const dist = Math.max(sz.y / (2 * t), sz.x / (2 * t * a)) * (o.pad || 1.12) + sz.z / 2;
  const pc = new THREE.PerspectiveCamera(fov, a, 0.05, 200); const p = o.pitch ?? 0.12; pc.position.set(0, Math.sin(p) * dist + (o.lift || 0) * sz.y, Math.cos(p) * dist); pc.lookAt(0, (o.lift || 0) * sz.y, 0); return pc; }
export function shot(build, o = {}) { const w = o.w || 360, h = o.h || 270, r = renderer(w, h), sc = new THREE.Scene(); if (o.bg) sc.background = new THREE.Color(o.bg); lights(sc, o.night);
  const outer = group(sc), inner = group(outer); build(inner); const pc = frame(sc, outer, w, h, o); r.setClearColor(0x000000, 0); r.render(sc, pc);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); if (o.bg) { x.fillStyle = o.bg; x.fillRect(0, 0, w, h); } x.drawImage(r.domElement, 0, 0);
  sc.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); return c; }
export const url = (c, q = 0.86) => c.toDataURL('image/jpeg', q);
export const img = (src, cls = '') => `<img class="${cls}" alt="" src="${src}">`;
// rain across a picture, and a darker sky behind it
export function rainy(c) { const x = c.getContext('2d'), w = c.width, h = c.height; x.fillStyle = 'rgba(40,60,96,.18)'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(225,238,252,.75)'; x.lineWidth = 2; x.lineCap = 'round';
  let s = 7; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = 0; i < 120; i++) { const px = rnd() * w, py = rnd() * h, l = 10 + rnd() * 14; x.beginPath(); x.moveTo(px, py); x.lineTo(px - l * 0.25, py + l); x.stroke(); } return c; }

// ---- the models the cards and the questions show -----------------------------------------------------------------------------------------------
// an invention with its rider in the seat: Pickle, or Tin Pickle
export function inventionWith(g, parts, rider = 'pickle') { const inv = invention(g, { wayUp: parts.wayUp, seat: parts.seat || null, extras: [...(parts.extras || [])] }, { bare: false });
  const r = rider === 'tin' ? tinPickle(inv.carrier) : makePickle(inv.carrier); r.root.position.copy(inv.seatAt); r.root.rotation.y = Math.PI / 2; if (r.sit) r.sit(true); return inv; }
// an idea of Popper's as its model, with the small stairs
export function ideaWith(g, id) { if (IDEA[id]) return ideaModel(g, id); const p = SAMPLES[id] && SAMPLES[id].parts; if (p) return { inv: invention(g, p, { scale: 0.42 }) }; return null; }
// people's heads and shoulders, side by side
export function folks(g, keys, gap = 0.95) { keys.forEach((k, i) => { const p = person(g, FOLK[k]); p.at((i - (keys.length - 1) / 2) * gap, 0, 0).face(0); p.smile(99); p.tick(0, 0.016); }); }
export function dog(g) { const p = makePickle(g); p.at(0, 0, 0).face(Math.PI / 2); p.tick(0, 0.016); return p; }
// a person's head with the part they ask for beside it, for question 3's picture answers
export function askerWith(g, who, partId) { const key = who === 'nan' ? 'nanDot' : who; const p = person(g, FOLK[key]); p.at(-0.55, 0, 0).face(0.35); p.smile(99); p.tick(0, 0.016);
  if (partId) { const holder = group(g, 0.75, 0.95, 0.2); const q = makePart(partId, holder); const bb = new THREE.Box3().setFromObject(q), sz = new THREE.Vector3(); bb.getSize(sz); holder.scale.setScalar(0.95 / Math.max(sz.x, sz.y, 0.3)); }
  return p; }

// ---- question 1's moving picture ------------------------------------------------------------------------------------------------------------
// The sample's model on its small stairs with the toy Pickle, doing its one move every 2.6 seconds, with the name of each part beside it. It gives back
// { el, stop() }; el holds the canvas and the part names, and keeps its natural size (w by h)
export function live(id, o = {}) { const w = o.w || 400, h = o.h || 300; const parts = (IDEA[id] && IDEA[id].parts) || (SAMPLES[id] && SAMPLES[id].parts); if (!parts) return null;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.outputColorSpace = THREE.SRGBColorSpace; r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.setSize(w, h, false);
  const sc = new THREE.Scene(); lights(sc); const outer = group(sc), inner = group(outer);
  const st = toyStairs(inner); st.root.scale.setScalar(0.72); st.root.position.set(0.06, 0, -0.22);
  const inv = invention(inner, parts, { scale: 0.42 }); inv.root.position.set(-0.22, 0, 0.05); const tp = makePickle(inv.carrier); tp.at(0, inv.seatAt.y, 0).face(Math.PI / 2); tp.sit(true);
  const pc = frame(sc, outer, w, h, { yaw: -0.5, pitch: 0.2, pad: 1.5, fov: 30 });
  const box = document.createElement('div'); box.className = 'pg-live'; box.style.width = `${w}px`; box.style.height = `${h}px`; const cv = r.domElement; cv.className = 'pg-live-c'; box.append(cv);
  // the names of the parts, in small plain words beside each part; placed once the model stands still at its foot
  const ids = [parts.wayUp, parts.seat, ...(parts.extras || [])].filter((p) => p && inv.parts[p]);
  const tags = ids.map((pid) => { const t = document.createElement('span'); t.className = 'pg-pname'; t.textContent = PARTS[pid].name; box.append(t); return { pid, t }; });
  const way = parts.wayUp, ease = (k) => k * k * (3 - 2 * k);
  const placeTags = () => { const v = new THREE.Vector3(), used = []; outer.updateMatrixWorld(true);
    for (const { pid, t } of tags) { const bb = new THREE.Box3().setFromObject(inv.parts[pid]); bb.getCenter(v); v.project(pc); let x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      const right = x > w * 0.42; t.classList.toggle('r', right); let top = Math.max(4, Math.min(h - 26, y - 11)); while (used.some((u) => Math.abs(u - top) < 26)) top += 26; used.push(top);
      t.style.top = `${top}px`; if (right) { t.style.left = 'auto'; t.style.right = '6px'; } else { t.style.right = 'auto'; t.style.left = '6px'; } } };
  let raf = 0, t0 = performance.now(), last = t0, stopped = false; placeTags();
  const loop = (now) => { if (stopped) return; const t = (now - t0) / 1000, dt = Math.min(0.1, (now - last) / 1000); last = now; const c = t % 2.6;
    // the one move of the way up, as on the shelf in Crazy Brief
    if (way === 'rockets') { if (c < 0.05) inv.trick('rockets'); inv.lift(c < 0.45 ? 0.34 * ease(c / 0.45) : c < 0.7 ? 0.34 : c < 1.3 ? 0.34 * (1 - ((c - 0.7) / 0.6) ** 2) : 0); }
    else if (way === 'spring') { if (c < 0.05) inv.trick('spring'); inv.lift(c < 0.3 ? 0.55 * Math.sin(c / 0.3 * Math.PI / 2) : c < 0.85 ? 0.55 * (1 - (c - 0.3) / 0.55) + Math.abs(Math.sin((c - 0.3) / 0.55 * 9)) * 0.04 * (1 - (c - 0.3) / 0.55) : 0); }
    else if (way === 'balloons') inv.lift(c < 1.4 ? 0.3 * Math.sin(c / 1.4 * Math.PI) : 0);
    else if (way === 'carpet') { if (c < 0.05) inv.trick('carpet'); const e = c < 1.4 ? Math.sin(c / 1.4 * Math.PI) : 0; inv.carrier.position.set(0, 0.06 + e * 0.9, 0.14 - e * 1.2); }
    else if (c < 0.05) inv.trick(way);
    // the bell rings, the horn honks, each once in every turn
    for (const x of ['bell', 'horn']) if (inv.parts[x] && c > 1.5 && c < 1.55) inv.trick(x);
    inv.tick(t, dt); tp.tick(t, dt); r.render(sc, pc); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return { el: box, stop() { stopped = true; cancelAnimationFrame(raf); r.dispose(); } }; }
