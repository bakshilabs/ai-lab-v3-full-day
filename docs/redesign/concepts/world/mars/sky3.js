// Space Station's place in the sky of the map of Earth (../../mars-chapter/AGREEMENT.md, section 4.3). The map of Earth itself is unchanged: this file is only added to a page that
// has built it as for chapter 2 (MAP2, buildWorld, chapter2Towns, arrive), and works on the kit scene s.
//   const k = sky3({ s, plate, view, state, map, words, onStation, onMars, wait });
//     state      worldState3('station') in the opening, worldState3() on the world map screen;   map   true on the world map screen
//     wait       true: the sky is as always until begin() (the opening calls it when the towns are uncovered); false: the sky is there at once
//     words      { done, started, next } from ../words.js
//   k.begin()    the camera tips up 8 degrees in 1.2 seconds, the top fifth of the sky turns deep blue, six stars come out, the bright point crosses, and the sign pops last
//   k.view(V)    the page's camera view { eye, at, fov } tipped up as far as it is now: the page gives this to the scene in place of V
//   k.tick(t, dt, w, h)   every frame, after the page has set the camera;  k.sign, k.mars (the round sign beside the red disc, or null);  k.over
import { THREE } from '../../level-kit/blocks.js';
import { cam } from '../../level-kit/stage.js';
import { NAMES3, chapter3Reached } from './state3.js';
export const TIP = 8, TIPTIME = 1.2, STATION_AT = [0.62, 0.14], MARS_AT = [0.84, 0.12];
const clamp = (v) => Math.max(0, Math.min(1, v)), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export function sky3({ s, plate, view, state, map = false, words, onStation = () => {}, onMars = () => {}, wait = false }) {
  let T = wait ? -1 : TIPTIME, over = false, held = false; const g = new THREE.Group(); s.g.add(g);
  // the sky: the map's own blue, with a deep blue laid into its top fifth
  const c = document.createElement('canvas'); c.width = 8; c.height = 256; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; let drawn = -1; const A = ['#7fbff0', '#afd8f3', '#dff1f7'].map((h) => new THREE.Color(h)), deep = new THREE.Color('#16265c'), mid = new THREE.Color('#5f86c4'), q = new THREE.Color();
  const paint = (k) => { if (Math.abs(k - drawn) < 0.004) return; drawn = k; const hex = (a, b) => '#' + q.copy(a).lerp(b, k).getHexString(), G = x.createLinearGradient(0, 0, 0, 256); G.addColorStop(0, hex(A[0], deep)); G.addColorStop(0.13, hex(A[0], deep)); G.addColorStop(0.21, hex(A[0], mid)); G.addColorStop(0.32, hex(A[1], A[1])); G.addColorStop(0.7, hex(A[2], A[2])); x.fillStyle = G; x.fillRect(0, 0, 8, 256); tex.needsUpdate = true; };
  const dot = (w, hex) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, w, w * 0.3), new THREE.MeshBasicMaterial({ color: hex, fog: false, transparent: true, opacity: 0, depthTest: false })); m.renderOrder = 5; g.add(m); return m; };
  const STARS = [[0.17, 0.06, 4], [0.29, 0.13, 3], [0.41, 0.05, 4], [0.49, 0.12, 3], [0.76, 0.05, 3], [0.93, 0.15, 4]].map(([px, py, w]) => ({ px, py, m: dot(w, '#ffffff') })), point = dot(8, '#ffffff'), halo = dot(16, '#bfe0ff');
  const disc = map && chapter3Reached() || (map && new URLSearchParams(location.search).get('chapter') === '3') ? [dot(30, '#c2502f'), dot(20, '#c2502f'), dot(12, '#8f3a26')] : null; if (disc) { disc[0].geometry = new THREE.BoxGeometry(30, 18, 5); const e = dot(1, '#c2502f'); e.geometry = new THREE.BoxGeometry(18, 30, 5); disc[1].geometry = new THREE.BoxGeometry(25, 25, 5); disc.push(e); }
  const [n, name] = NAMES3.station, done = state.done.includes('station'), begun = state.started.includes('station'), next = state.next === 'station', word = done ? words.done : begun ? words.started : next ? words.next : '';
  const sign = plate(s, '', [0, 0, 0], map ? `town wsign ch2 tap${done ? ' done' : ''}${next ? ' next' : ''}` : 'town nexttown'); sign.el.innerHTML = `<b>${n}</b> <span>${name}</span> ${word ? `<em${done ? ' class="fin"' : ''}>${word}</em>` : ''}`; sign.hide = true; sign.el.onclick = () => onStation(); if (map) sign.el.setAttribute('role', 'button');
  let mars = null; if (disc) { mars = plate(s, '', [0, 0, 0], 'wround tick tap'); mars.el.innerHTML = '<i class="wr-mark" aria-hidden="true">›</i><span class="wr-name"></span>'; mars.el.dataset.pressShine = 'no'; mars.el.setAttribute('role', 'button'); mars.el.onclick = () => onMars(); mars.hide = true; }
  const v = new THREE.Vector3(), f = new THREE.Vector3(), at = (px, py, w, h, dist = 300) => { v.set((px / w) * 2 - 1, 1 - (py / h) * 2, 0.5).unproject(cam).sub(cam.position).normalize(); cam.getWorldDirection(f); return v.multiplyScalar(dist / v.dot(f)).add(cam.position); };
  const put = (m, px, py, w, h, u, o) => { m.position.copy(at(px, py, w, h)); m.quaternion.copy(cam.quaternion); m.scale.setScalar(u); m.material.opacity = o; };
  const api = { sign, mars, get over() { return over; }, get T() { return T; }, begin() { if (T < 0) T = 0; }, hold(t) { T = t; held = true; over = false; },
    view(V) { const k = smooth(T / TIPTIME); if (k <= 0) return V; const d = new THREE.Vector3().subVectors(new THREE.Vector3(...V.at), new THREE.Vector3(...V.eye)), L = d.length(), axis = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(); d.applyAxisAngle(axis, (TIP * k * Math.PI) / 180); return { eye: V.eye, at: [V.eye[0] + d.x, V.eye[1] + d.y, V.eye[2] + d.z], fov: V.fov }; },
    tick(t, dt, w, h) { if (T >= 0 && !held) T += Math.min(0.25, dt || 0); const k = smooth(T / TIPTIME); paint(k); if (k > 0) s.scene.background = tex; const u = (2 * 300 * Math.tan((cam.fov * Math.PI) / 360)) / h, late = clamp((T - 0.6) / 0.6);
      STARS.forEach((e, i) => put(e.m, e.px * w, e.py * h, w, h, u, late * (0.75 + 0.25 * Math.sin(t * 1.3 + i * 2)))); const m = (t * 0.018 + 0.3) % 1, px = (0.1 + 0.86 * m) * w, py = (0.035 + 0.02 * Math.sin(m * 3.1)) * h; put(point, px, py, w, h, u, late); put(halo, px, py, w, h, u, late * 0.35);
      if (disc) for (const m2 of disc) put(m2, MARS_AT[0] * w, MARS_AT[1] * h, w, h, u, late);
      sign.pos.copy(at(STATION_AT[0] * w, STATION_AT[1] * h + (sign.el.offsetHeight || 44) / 2, w, h, 200)); if (mars) mars.pos.copy(at(MARS_AT[0] * w - 46, MARS_AT[1] * h + (mars.el.offsetHeight || 62) - 19, w, h, 200));
      if (T >= TIPTIME && !over) { over = true; sign.hide = false; sign.el.classList.add('world-pop'); if (mars) mars.hide = false; if (!map) sign.el.classList.add('tap'); api.onOver && api.onOver(); } } };
  return api; }
