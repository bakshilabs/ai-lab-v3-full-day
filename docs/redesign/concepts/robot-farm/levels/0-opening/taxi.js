// The air taxi that brings the child from Sky Routes to the farm (DIRECTION.md section 6, BRIEF.md "the journey" and "landing").
// The shared farm has no taxi, so this level builds one here, in the farm's own materials, so that it looks right both over the world map
// and in the farmyard. It could move into farm/ later (see NOTES.md). It is drawn in the child's own fleet colour from Sky Routes.
//
//   const t = airTaxi(parent, { colour })   colour: '#rrggbb'
//     t.group          the taxi (its nose looks along +z before it is turned; its door is on its +x side)
//     t.door(k)        0 shut, 1 open (the door swings out towards the camera on its front hinge)
//     t.spin(k)        how fast the rotors turn, from 0 (still) to 1 (flying)
//     t.light(k)       the coloured light on top, from 0 to 1
//     t.tick(t, dt)
import { THREE, mat, box, cyl, ball, rbox as rbox0, group } from '../../farm/mats.js';
// the farm's rbox grows by its edge radius on every side; this one keeps the size asked for, with its bottom at y
const rbox = (p, x, y, z, w, h, d, r, m, o) => rbox0(p, x, y + r, z, Math.max(0.01, w - 2 * r), Math.max(0.01, h - 2 * r), d, r, m, o);

// the fleet colours of Sky Routes (sky-routes/district/craft.js), read from the Sky Routes record; orange when there is none
export const FLEET = { orange: '#ff8a2a', teal: '#19b5a5', pink: '#f0509b', purple: '#8a63e6' };
export function fleetColour() { try { const r = JSON.parse(localStorage.getItem('skyroutes.v1') || '{}'); return FLEET[r && r.colour] || FLEET.orange; } catch (e) { return FLEET.orange; } }

export function airTaxi(parent, o = {}) {
  const col = o.colour || FLEET.orange, g = group(parent), body = group(g, 0, 0.42, 0); g.name = 'taxi';
  const ENAMEL = mat('#f7f4ee', { clear: true, rough: 0.22 }), TRIM = mat(col, { clear: true, rough: 0.28 }), DARK = mat('#2c3038', { rough: 0.45, metal: 0.4 }),
    GLASS = new THREE.MeshPhysicalMaterial({ color: '#9fd6ea', roughness: 0.05, metalness: 0.1, transmission: 0, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 1.6 }),
    SEAT = mat('#3a4a66', { rough: 0.8 });
  // the pod: a rounded cabin 2.7 long, 1.7 wide and 1.5 high, with a band of the fleet's colour round its waist
  rbox(body, 0, 0, -0.2, 1.7, 1.25, 2.3, 0.42, ENAMEL);
  rbox(body, 0, 0.42, 0.9, 1.6, 0.8, 0.9, 0.36, GLASS);                   // the glass nose
  box(body, 0, 0.36, -0.2, 1.74, 0.12, 2.34, TRIM, { cast: false });       // the waist band
  rbox(body, 0, 1.15, -0.45, 1.3, 0.22, 1.5, 0.1, ENAMEL);                 // the roof hump that carries the rotors
  for (const s of [-1, 1]) box(body, s * 0.45, 0.15, 0.5, 0.42, 0.42, 0.5, SEAT, { cast: false });   // two seats behind the glass
  // the door on the +x side, hinged at its front edge
  const hinge = group(body, 0.86, 0.06, 0.55); const door = rbox(hinge, 0.02, 0, -0.62, 0.08, 1.02, 1.2, 0.06, ENAMEL); box(hinge, 0.06, 0.32, -0.62, 0.02, 0.1, 1.2, TRIM, { cast: false });
  const win = rbox(hinge, 0.07, 0.62, -0.62, 0.02, 0.34, 0.8, 0.05, GLASS); void door; void win;
  // the booms and four rotors, 4.4 units across
  for (const z of [-0.85, 0.45]) box(body, 0, 1.2, z, 4.4, 0.12, 0.16, DARK);
  const rotors = [];
  for (const [x, z] of [[-2.05, -0.85], [2.05, -0.85], [-2.05, 0.45], [2.05, 0.45]]) { const r = group(body, x, 1.32, z); cyl(r, 0, -0.08, 0, 0.12, 0.16, TRIM);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.1; r.add(disc);
    const blades = group(r, 0, 0.1, 0); for (const a of [0, Math.PI]) { const b = box(blades, 0, 0, 0, 0.16, 0.03, 0.8, DARK, { cast: false }); b.geometry.translate(0, 0, 0.4); b.rotation.y = a; }
    rotors.push({ r, disc, blades, ph: x * z }); }
  // skids
  for (const s of [-1, 1]) { box(g, s * 0.62, 0.02, -0.2, 0.1, 0.06, 2.4, DARK); for (const z of [-0.9, 0.5]) box(g, s * 0.62, 0.02, z, 0.06, 0.42, 0.06, DARK); }
  // the coloured light on top: a lamp that glows in the fleet's colour, and a soft halo round it
  const lampM = new THREE.MeshStandardMaterial({ color: col, emissive: new THREE.Color(col), emissiveIntensity: 2.2, roughness: 0.3 });
  const lamp = ball(body, 0, 1.36, -0.45, 0.13, lampM, { seg: 16, seg2: 10 });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: new THREE.Color(col), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.9 }));
  halo.scale.setScalar(1.6); halo.position.copy(lamp.position); body.add(halo);
  // the nose and tail lights
  ball(body, 0, 0.2, 1.33, 0.06, new THREE.MeshStandardMaterial({ color: '#3ddc84', emissive: '#3ddc84', emissiveIntensity: 2 }), { seg: 10, seg2: 8 });
  ball(body, 0, 0.6, -1.36, 0.06, new THREE.MeshStandardMaterial({ color: '#ff4d4d', emissive: '#ff4d4d', emissiveIntensity: 2 }), { seg: 10, seg2: 8 });
  g.traverse((m) => { if (m.isMesh && m.material !== GLASS && !m.material.transparent) m.castShadow = true; });
  let spinK = 0, ang = 0, lightK = 1;
  const api = { group: g, body,
    door(k) { hinge.rotation.y = Math.max(0, Math.min(1, k)) * 1.45; },
    spin(k) { spinK = k; },
    light(k) { lightK = k; lampM.emissiveIntensity = 0.3 + 2.2 * k; halo.material.opacity = 0.9 * k; },
    tick(t, dt) { ang += dt * (2 + 60 * spinK); for (const q of rotors) { q.blades.rotation.y = ang + q.ph; q.blades.visible = spinK < 0.75; q.disc.material.opacity = Math.min(0.42, spinK * 0.6); }
      body.position.y = 0.42 + (spinK > 0.5 ? Math.sin(t * 3.1) * 0.03 : 0); halo.scale.setScalar(1.5 + Math.sin(t * 4) * 0.08 * lightK); } };
  api.door(0); api.light(1); return api;
}

let HT = null;
function haloTex() { if (HT) return HT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  HT = new THREE.CanvasTexture(c); HT.colorSpace = THREE.SRGBColorSpace; return HT; }
