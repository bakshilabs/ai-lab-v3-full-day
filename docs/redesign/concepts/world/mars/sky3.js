// Space Station's place in the sky of the map of Earth (../../mars-chapter/AGREEMENT.md, section 4.3). The map of Earth itself is unchanged: this file is only added to a page that
// has built it as for chapter 2 (MAP2, buildWorld, chapter2Towns, arrive), and works on the kit scene s.
//   const k = sky3({ s, plate, view, state, map, words, onStation, onMars, wait });
//     state      worldState3('station') in the opening, worldState3() on the world map screen;   map   true on the world map screen
//     wait       true: the sky is as always until begin() (the opening calls it when the towns are uncovered); false: the sky is there at once
//     marsAt     where the red disc stands, as shares of the picture (default MARS_AT); only the badge's picture gives its own
//     words      { done, started, next } from ../words.js
//   k.begin()    the camera tips up 2.5 degrees and its view widens by 6 in 1.2 seconds, the top fifth of the sky turns deep blue, six stars come out, the bright point crosses, and the sign pops last
//   k.view(V)    the page's camera view { eye, at, fov } tipped up as far as it is now: the page gives this to the scene in place of V
//   k.tick(t, dt, w, h)   every frame, after the page has set the camera;  k.sign, k.mars (the round sign beside the red disc, or null);  k.over
import { THREE } from '../../level-kit/blocks.js';
import { cam, fit } from '../../level-kit/stage.js';
import { NAMES3, chapter3Reached } from './state3.js';
import { WORDS3 as W3 } from './words3.js';
// Two of the twelve small ticks stand somewhere else in chapter 3 than in signs2.js, as [square, height, square]. Rocket Base's stands at its own foot: signs2.js puts it over
// the water to the east, where the large sign of game 12 needed the room. Wildlife Detective's stands at the north of its town, so that it is whole when the camera has tipped up
export const TICKS3 = { rock: [29.5, 10, -25.5], wild: [-2, 10, 13] };
export const TIP = 2.5, WIDER = 6, TIPTIME = 1.2, STATION_AT = [0.62, 0.14], MOVED = [0, -40], MARS_AT = [0.84, 0.12], DISC = 44, BESIDE = 52;
const clamp = (v) => Math.max(0, Math.min(1, v)), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export function sky3({ s, plate, view, state, map = false, words, marsAt = MARS_AT, onStation = () => {}, onMars = () => {}, wait = false }) {
  let T = wait ? -1 : TIPTIME, over = false, held = false; const g = new THREE.Group(); s.g.add(g);
  // the sky: a deep blue laid over the top fifth of the picture. It is a sheet right in front of the camera and not the scene's background, because the map's pale ground reaches the picture's top
  const c = document.createElement('canvas'); c.width = 8; c.height = 256; { const x = c.getContext('2d'), G = x.createLinearGradient(0, 0, 0, 256); for (const [p, col] of [[0, 'rgba(18,32,84,1)'], [0.45, 'rgba(26,46,110,1)'], [0.68, 'rgba(58,92,164,.86)'], [0.86, 'rgba(104,150,208,.42)'], [1, 'rgba(150,196,226,0)']]) G.addColorStop(p, col); x.fillStyle = G; x.fillRect(0, 0, 8, 256); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); sheet.renderOrder = 4; g.add(sheet); const DEEP = 0.3;   // the sheet's height as a share of the picture: solid for the top fifth, then it thins away
  const dot = (w, hex) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, w, w * 0.3), new THREE.MeshBasicMaterial({ color: hex, fog: false, transparent: true, opacity: 0, depthTest: false })); m.renderOrder = 5; g.add(m); return m; };
  const STARS = [[0.17, 0.06, 4], [0.29, 0.13, 3], [0.41, 0.05, 4], [0.49, 0.12, 3], [0.76, 0.05, 3], [0.93, 0.15, 4]].map(([px, py, w]) => ({ px, py, m: dot(w, '#ffffff') })), point = dot(6, '#ffffff'), rays = [[18, 2], [2, 18]].map(([a, b]) => { const m = dot(1, '#ffffff'); m.geometry = new THREE.BoxGeometry(a, b, 1); return m; });
  const disc = map && chapter3Reached() || (map && new URLSearchParams(location.search).get('chapter') === '3') ? [dot(30, '#c2502f'), dot(20, '#c2502f'), dot(18, '#8f3a26')] : null; if (disc) { disc[0].geometry = new THREE.BoxGeometry(DISC, DISC * 0.6, 5); const e = dot(1, '#c2502f'); e.geometry = new THREE.BoxGeometry(DISC * 0.6, DISC, 5); disc[1].geometry = new THREE.BoxGeometry(DISC * 0.83, DISC * 0.83, 5); disc.push(e); }
  const [n, name] = NAMES3.station, done = state.done.includes('station'), begun = state.started.includes('station'), next = state.next === 'station', word = done ? words.done : begun ? words.started : next ? words.next : '';
  const sign = plate(s, '', [0, 0, 0], map ? `town wsign ch2 tap${done ? ' done' : ''}${next ? ' next' : ''}` : 'town nexttown wsign'); sign.el.innerHTML = `<b>${n}</b> <span>${name}</span> ${word ? `<em${done ? ' class="fin"' : ''}>${word}</em>` : ''}`; sign.hide = true; sign.el.onclick = () => onStation(); if (map) sign.el.setAttribute('role', 'button');
  const on = done && ['mland', 'mbase', 'mfarm', 'signal', 'mayor'].includes(state.next);   // Space Station is finished and a game on Mars is next: this round sign has the turning outline
  let mars = null; if (disc) { mars = plate(s, '', [0, 0, 0], `wround tick tap${on ? ' next' : ''}`); mars.el.innerHTML = '<i class="wr-mark" aria-hidden="true">›</i><span class="wr-name"></span>'; mars.el.lastChild.textContent = W3.toMars; mars.el.setAttribute('aria-label', W3.toMars); mars.el.dataset.pressShine = 'no'; mars.el.setAttribute('role', 'button'); mars.el.onclick = () => onMars(); mars.hide = true; }
  // the turning outline goes round the round mark and not round the name below it. Written here because the page of the map of Earth does not load mars.css
  if (on && disc && !document.getElementById('sky3-ring')) { const st = document.createElement('style'); st.id = 'sky3-ring'; st.textContent = '.plates .plate.wround.next[data-press="next"]::before { inset: auto; top: -9px; left: 50%; width: 56px; height: 56px; margin-left: -28px; box-sizing: border-box; border-radius: 50%; }'; document.head.append(st); }
  const v = new THREE.Vector3(), f = new THREE.Vector3(), at = (px, py, w, h, dist = 300) => { v.set((px / w) * 2 - 1, 1 - (py / h) * 2, 0.5).unproject(cam).sub(cam.position).normalize(); cam.getWorldDirection(f); return v.multiplyScalar(dist / v.dot(f)).add(cam.position); };
  const put = (m, px, py, w, h, u, o) => { m.position.copy(at(px, py, w, h)); m.quaternion.copy(cam.quaternion); m.scale.setScalar(u); m.material.opacity = o; };
  const api = { sign, mars, get over() { return over; }, get T() { return T; }, begin() { if (T < 0) T = 0; }, hold(t) { T = t; held = true; over = false; },
    view(V) { const k = smooth(T / TIPTIME); if (k <= 0) return V; const d = new THREE.Vector3().subVectors(new THREE.Vector3(...V.at), new THREE.Vector3(...V.eye)), L = d.length(), axis = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize(); d.applyAxisAngle(axis, (TIP * k * Math.PI) / 180); return { eye: V.eye, at: [V.eye[0] + d.x, V.eye[1] + d.y, V.eye[2] + d.z], fov: V.fov + WIDER * k }; },
    tick(t, dt, w, h) { if (T >= 0 && !held) T += Math.min(0.25, dt || 0); fit();   // the page has just set the scene's view: the camera takes it now, so that nothing in the sky lags behind it
      const k = smooth(T / TIPTIME), u = (2 * 300 * Math.tan((cam.fov * Math.PI) / 360)) / h, late = clamp((T - 0.6) / 0.6);
      put(sheet, w / 2, (h * DEEP) / 2, w, h, u, k); sheet.scale.set(w * u * 1.02, h * DEEP * u * 1.02, 1);
      STARS.forEach((e, i) => put(e.m, e.px * w, e.py * h, w, h, u, late * (0.75 + 0.25 * Math.sin(t * 1.3 + i * 2)))); const m = (t * 0.018 + 0.3) % 1, px = (0.1 + 0.86 * m) * w, py = (0.035 + 0.02 * Math.sin(m * 3.1)) * h; put(point, px, py, w, h, u, late); for (const r of rays) put(r, px, py, w, h, u, late * 0.6);
      if (disc) for (const m2 of disc) put(m2, marsAt[0] * w, marsAt[1] * h, w, h, u, late);
      sign.pos.copy(at(STATION_AT[0] * w, STATION_AT[1] * h + MOVED[1] + (sign.el.offsetHeight || 44) / 2, w, h, 200)); if (mars) mars.pos.copy(at(marsAt[0] * w - BESIDE, marsAt[1] * h + (mars.el.offsetHeight || 62) - 19, w, h, 200));
      if (T >= TIPTIME && !over) { over = true; sign.hide = false; sign.el.classList.add('world-pop'); if (mars) mars.hide = false; if (!map) sign.el.classList.add('tap'); api.onOver && api.onOver(); } } };
  return api; }
