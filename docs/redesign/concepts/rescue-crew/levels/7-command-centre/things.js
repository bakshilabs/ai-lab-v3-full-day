// things.js: the ten things that can stand or hang in a room and the three that a machine can wear (../../game/PART-2-PLAN.md, section 8.3), in blocks and in
// world units, and the small pictures on their buttons. A thing stands with its middle at 0, 0, 0 and its front towards +z.
//   build(kind, look)    { g, inner, tick(t, dt, glow), use(on) }     look: { mat, emblem, white } the crew's colour as a shared material, and the emblem's picture
//   extra(kind, look)    the same for 'hat', 'flag' and 'lamp'
import { THREE } from '../../../level-kit/stage.js';
import { mat } from '../../valley/folk.js';

export const KINDS = ['rug', 'plant', 'armchair', 'shelf', 'lamp', 'bed', 'trolley', 'radio', 'lights', 'pennant'], WALL = ['lights', 'pennant'], EXTRAS = ['none', 'hat', 'flag', 'lamp'];
export const onWall = (k) => WALL.includes(k);
const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
const glowM = (hex, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const puff = (g, x, y, z, f) => { const list = []; for (let i = 0; i < 3; i++) { const m = f(i); m.visible = false; g.add(m); list.push(m); } let on = false, t0 = 0;
  return { set(v) { on = v; t0 = 0; }, tick(dt) { t0 += dt; list.forEach((m, i) => { const k = ((t0 / 1.6 + i / 3) % 1); m.visible = on && t0 > i * 0.5; m.position.set(x + Math.sin(k * 6 + i) * 0.08, y + k * 0.7, z); m.material.opacity = Math.sin(Math.PI * k) * 0.85; }); } }; };
const note = () => { const m = new THREE.MeshBasicMaterial({ color: '#1d2433', transparent: true, depthWrite: false }), a = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.03), m), b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.26, 0.03), m), c = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.03), m); b.position.set(0.045, 0.13, 0); c.position.set(0.08, 0.25, 0); a.add(b, c); return a; };

const BUILD = {
  rug(g, L) { box(g, 0, 0.02, 0, 1.6, 0.04, 1.1, '#f6f2e8'); box(g, 0, 0.03, 0, 1.36, 0.05, 0.86, null, L.mat); return {}; },
  plant(g) { box(g, 0, 0.175, 0, 0.4, 0.35, 0.4, '#b8683e'); box(g, 0, 0.35, 0, 0.46, 0.08, 0.46, '#a05830'); const tops = [box(g, 0, 0.6, 0, 0.56, 0.44, 0.5, '#3a8a4e'), box(g, 0.12, 0.86, 0.04, 0.38, 0.3, 0.36, '#4aa45e'), box(g, -0.12, 0.98, -0.03, 0.26, 0.24, 0.28, '#5cb86c')]; return { tick(t) { tops[2].position.x = -0.12 + Math.sin(t * 1.1) * 0.012; } }; },
  armchair(g, L) { const c = '#1f5a45', d = '#174a38'; box(g, 0, 0.25, 0, 0.8, 0.4, 0.8, c); box(g, 0, 0.56, -0.33, 0.8, 0.88, 0.16, c); for (const s of [-1, 1]) box(g, s * 0.42, 0.4, 0.02, 0.16, 0.56, 0.78, d); box(g, 0, 0.47, 0.06, 0.62, 0.1, 0.6, null, L.mat); box(g, 0, 0.72, -0.2, 0.42, 0.34, 0.12, null, L.mat); for (const s of [-1, 1]) box(g, s * 0.32, 0.03, 0.3, 0.08, 0.06, 0.08, '#4a2e1a'); return {}; },
  shelf(g) { const o = '#a8703e', d = '#7a4e2a'; box(g, 0, 0.85, -0.16, 1.0, 1.7, 0.03, d); for (const s of [-1, 1]) box(g, s * 0.48, 0.85, 0, 0.05, 1.7, 0.35, o); for (const y of [0.03, 0.57, 1.12, 1.68]) box(g, 0, y, 0, 1.0, 0.05, 0.35, o);
    const C = ['#c84a3a', '#3d78d8', '#3c9a4c', '#8a5cc8', '#e8e0cc']; for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const h = 0.3 + ((i * 7 + r * 5) % 4) * 0.035; if ((i + r * 3) % 11 === 9) continue; box(g, -0.39 + i * 0.108, [0.055, 0.595, 1.145][r] + h / 2, 0.03, 0.088, h, 0.22, C[(i * 2 + r) % 5]); } return {}; },
  lamp(g) { box(g, 0, 0.03, 0, 0.36, 0.06, 0.36, '#2a2e38'); box(g, 0, 0.7, 0, 0.05, 1.3, 0.05, '#2a2e38'); const m = glowM('#ffdca8'), s = box(g, 0, 1.44, 0, 0.46, 0.34, 0.46, null, m); s.castShadow = false; box(g, 0, 1.62, 0, 0.2, 0.03, 0.2, '#2a2e38'); return { tick(t, dt, k) { m.color.set('#ffdca8').multiplyScalar(k); } }; },
  // the plan gives the bed 0.9 by 0.7; it is built 1.4 by 1.0, because Maple is 1.1 long without her head and would hide a smaller one (NOTES.md)
  bed(g, L) { box(g, 0, 0.09, 0, 1.4, 0.18, 1.0, '#8a5a34'); box(g, 0, 0.2, 0, 1.2, 0.1, 0.8, null, L.mat); for (const [x, z, w, d] of [[0, -0.47, 1.4, 0.1], [-0.66, 0, 0.1, 1.0], [0.66, 0, 0.1, 1.0]]) box(g, x, 0.24, z, w, 0.16, d, '#a8703e'); return {}; },
  trolley(g) { const o = '#a8703e'; box(g, 0, 0.72, 0, 0.8, 0.05, 0.45, o); box(g, 0, 0.32, 0, 0.8, 0.05, 0.45, o); for (const x of [-0.36, 0.36]) for (const z of [-0.18, 0.18]) { box(g, x, 0.42, z, 0.04, 0.64, 0.04, '#7a4e2a'); box(g, x, 0.06, z, 0.05, 0.12, 0.12, '#2a2a33'); }
    box(g, -0.2, 0.87, 0, 0.26, 0.24, 0.24, '#c8ccd4'); box(g, -0.2, 1.01, 0, 0.14, 0.05, 0.14, '#3a3e48'); box(g, -0.04, 0.9, 0, 0.1, 0.05, 0.05, '#c8ccd4'); ['#c84a3a', '#f2ece0', '#3d78d8'].forEach((c, i) => box(g, 0.1 + i * 0.12, 0.81, 0.06 - (i % 2) * 0.14, 0.1, 0.12, 0.1, c)); box(g, 0.05, 0.4, 0, 0.34, 0.12, 0.28, '#f2ece0');
    const st = puff(g, -0.2, 1.08, 0, () => new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#f4f6fa', transparent: true, depthWrite: false }))); return { use: st.set, tick(t, dt) { st.tick(dt); } }; },
  radio(g) { box(g, 0, 0.56, 0, 0.5, 0.06, 0.5, '#a8703e'); for (const x of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) box(g, x, 0.27, z, 0.05, 0.54, 0.05, '#7a4e2a'); box(g, 0, 0.73, 0, 0.42, 0.28, 0.2, '#b8483a'); box(g, -0.09, 0.73, 0.105, 0.18, 0.18, 0.02, '#e8dcc4'); box(g, 0.11, 0.77, 0.105, 0.12, 0.06, 0.02, '#8fd0ff'); box(g, 0.11, 0.67, 0.11, 0.05, 0.05, 0.02, '#2a2a33'); const a = box(g, 0.17, 1.05, 0, 0.02, 0.4, 0.02, '#c8ccd4'); a.rotation.z = -0.3;
    const nt = puff(g, -0.05, 0.98, 0.1, note); return { use: nt.set, tick(t, dt) { nt.tick(dt); } }; },
  lights(g, L) { const N = 9, m = []; for (let i = 0; i < N; i++) { const f = i / (N - 1), x = -1.2 + f * 2.4, y = -0.34 * Math.sin(Math.PI * f); if (i < N - 1) { const f2 = (i + 1) / (N - 1), y2 = -0.34 * Math.sin(Math.PI * f2), w = box(g, x + 0.15, (y + y2) / 2 + 0.07, 0.03, Math.hypot(0.3, y2 - y), 0.02, 0.02, '#2a2e38'); w.rotation.z = Math.atan2(y2 - y, 0.3); w.castShadow = false; }
      const mm = glowM('#ffffff'); mm.userData.crew = i % 2 === 1; const b = box(g, x, y - 0.02, 0.05, 0.13, 0.16, 0.13, null, mm); b.castShadow = false; m.push(mm); }
    return { tick(t, dt, k) { m.forEach((q, i) => { q.color.copy(q.userData.crew ? L.mat.color : WHITE).multiplyScalar(k * (0.85 + 0.35 * Math.sin(t * 2.2 + i * 1.7))); }); } }; },
  pennant(g, L) { const sh = new THREE.Shape(); sh.moveTo(-0.35, 0.45); sh.lineTo(0.35, 0.45); sh.lineTo(0.35, -0.2); sh.lineTo(0, -0.45); sh.lineTo(-0.35, -0.2); sh.closePath(); const geo = new THREE.ShapeGeometry(sh), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.35) / 0.7, (p.getY(i) + 0.45) / 0.9);
    const c = new THREE.Mesh(geo, L.pennant); c.position.z = 0.04; c.castShadow = true; g.add(c); box(g, 0, 0.47, 0.03, 0.84, 0.05, 0.06, '#7a4e2a'); return { tick(t) { c.rotation.x = Math.sin(t * 1.3) * 0.03; } }; },
};
const WHITE = new THREE.Color('#fff6e4');
const EXTRA = {
  hat(g, L) { box(g, 0, 0.04, 0, 0.56, 0.08, 0.56, '#f6f2e8'); box(g, 0, 0.23, 0, 0.5, 0.3, 0.5, null, L.mat); const b = box(g, 0, 0.45, 0, 0.18, 0.18, 0.18, '#f6f2e8'); return { tick(t) { b.position.x = Math.sin(t * 2) * 0.01; } }; },
  flag(g, L) { box(g, 0, 0.45, 0, 0.04, 0.9, 0.04, '#2a2e38'); const p = new THREE.Group(); p.position.set(0.02, 0.73, 0); g.add(p); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), L.flag); f.position.x = 0.2; f.castShadow = true; p.add(f); return { tick(t) { p.rotation.y = Math.sin(t * 2.6) * 0.3; } }; },
  lamp(g) { box(g, 0, 0.05, 0, 0.26, 0.1, 0.26, '#2a2e38'); const m = glowM('#ffb24a', 1.5), b = box(g, 0, 0.2, 0, 0.2, 0.2, 0.2, null, m); b.castShadow = false; return { tick(t) { m.color.set('#ffb24a').multiplyScalar(1.3 + Math.sin(t * 1.4) * 0.8); } }; },
};
const make = (set) => (kind, look) => { const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner); const o = set[kind](inner, look); return { g, inner, kind, tick: o.tick || (() => {}), use: o.use || (() => {}) }; };
export const build = make(BUILD), extra = make(EXTRA);

// ---- the small pictures on the buttons ----
const K = '#1d2433', svg = (s, v = '0 0 48 40') => `<svg viewBox="${v}" aria-hidden="true"><g stroke="${K}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`, r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
export const THING = {
  rug: svg('<path d="M10 14 H44 L38 30 H4 Z" fill="#fff"/><path d="M14 18 H37 L33 26 H10 Z" fill="var(--crew)"/>'),
  plant: svg(`${r(17, 25, 14, 12, '#b8683e')}${r(13, 12, 22, 13, '#4aa45e')}${r(18, 3, 13, 10, '#6cc87c')}`),
  armchair: svg(`${r(12, 5, 24, 22, '#2a6a52')}${r(13, 21, 22, 8, 'var(--crew)')}${r(6, 16, 8, 18, '#1f5a45')}${r(34, 16, 8, 18, '#1f5a45')}`),
  shelf: svg(`${r(11, 3, 26, 34, '#a8703e')}<path d="M14 14 H34 M14 25 H34" fill="none"/><path d="M17 13 V7 M21 13 V6 M26 13 V8 M30 13 V7" stroke="#fff"/><path d="M18 24 V18 M23 24 V17 M28 24 V18 M31 24 V19" stroke="#bfe0ff"/>`),
  lamp: svg(`<path d="M17 4 H31 L36 17 H12 Z" fill="#ffe6b8"/><path d="M24 17 V34 M16 36 H32" fill="none"/>`),
  bed: svg(`<path d="M5 18 V34 H43 V18" fill="#a8703e"/><ellipse cx="24" cy="22" rx="16" ry="6" fill="var(--crew)"/><circle cx="24" cy="10" r="3" fill="${K}" stroke="none"/><circle cx="18.500" cy="7" r="1.800" fill="${K}" stroke="none"/><circle cx="24" cy="4.500" r="1.800" fill="${K}" stroke="none"/><circle cx="29.500" cy="7" r="1.800" fill="${K}" stroke="none"/>`),
  trolley: svg(`${r(8, 18, 32, 5, '#a8703e')}${r(8, 29, 32, 4, '#a8703e')}<path d="M10 23 V29 M38 23 V29" fill="none"/>${r(12, 7, 11, 11, '#c8ccd4')}${r(28, 11, 6, 7, '#c84a3a')}<circle cx="13" cy="36" r="2.200" fill="${K}"/><circle cx="35" cy="36" r="2.200" fill="${K}"/>`),
  radio: svg(`<path d="M34 12 L41 2" fill="none"/>${r(7, 12, 34, 23, '#c84a3a')}<circle cx="18" cy="23.500" r="6.500" fill="#f2ece0"/>${r(29, 17, 8, 5, '#bfe0ff')}<path d="M30 28 H36" fill="none"/>`),
  lights: svg(`<path d="M3 9 Q24 26 45 9" fill="none"/>${[[7, 13, '#fff'], [15.5, 18, 'var(--crew)'], [24, 20, '#fff'], [32.5, 18, 'var(--crew)'], [41, 13, '#fff']].map(([x, y, f]) => `<circle cx="${x}" cy="${y + 3}" r="4" fill="${f}"/>`).join('')}`),
  pennant: svg(`<path d="M12 5 H36 V27 L24 37 L12 27 Z" fill="var(--crew)"/><path d="M8 5 H40" fill="none"/><circle cx="24" cy="17" r="5" fill="#fff" stroke="none"/>`),
};
export const EXTRA_PIC = {
  none: svg('<circle cx="24" cy="20" r="13" fill="none"/><path d="M15 29 L33 11" fill="none"/>'), hat: svg(`<path d="M12 28 V20 Q12 9 24 9 Q36 9 36 20 V28 Z" fill="var(--crew)"/>${r(9, 26, 30, 8, '#fff')}<circle cx="24" cy="7" r="4.500" fill="#fff"/>`),
  flag: svg('<path d="M12 37 V4" fill="none"/><path d="M12 5 H38 L32 14 L38 23 H12 Z" fill="var(--crew)"/>'), lamp: svg(`${r(16, 8, 16, 18, '#ffb24a')}${r(12, 27, 24, 7, '#4a5266')}`),
};
export const TIME_PIC = {
  morning: svg('<circle cx="24" cy="26" r="8" fill="#fff"/><path d="M4 30 H44 M24 13 V9 M12 18 L9 15 M36 18 L39 15" fill="none"/><rect x="4" y="31" width="40" height="7" fill="#9fd0f2" stroke="none"/>'), afternoon: svg('<circle cx="24" cy="17" r="8" fill="#fff"/><path d="M24 5 V2 M24 32 V29 M12 17 H8 M40 17 H36 M15.500 8.500 L13 6 M32.500 8.500 L35 6 M15.500 25.500 L13 28 M32.500 25.500 L35 28" fill="none"/>'),
  dusk: svg('<rect x="4" y="26" width="40" height="11" fill="#6f80bd" stroke="none"/><path d="M14 26 A10 10 0 0 1 34 26 Z" fill="#ff9a5a"/><path d="M4 26 H44 M24 11 V5 M20 9 L24 13 L28 9" fill="none"/>'), night: svg('<path d="M30 6 A15 15 0 1 0 38 27 A12 12 0 0 1 30 6 Z" fill="#cfd8f4"/><path d="M38 10 V14 M36 12 H40" fill="none"/>'),
};
export const SNOW_PIC = svg('<g fill="none"><path d="M24 5 V35 M11 12.500 L37 27.500 M37 12.500 L11 27.500 M20 8 L24 12 L28 8 M20 32 L24 28 L28 32"/></g>');
