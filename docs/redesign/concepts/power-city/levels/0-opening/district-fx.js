// The level's own light in the fixed picture of the square: the orange band of the evening sky, and for each of the six districts one large change
// that the child sees from the square even when the district itself lies behind the camera or behind the halls (BRIEF.md, risk 1).
//   homes        warm window light pours in from the left, over Amara, the cart and the left of the square, and the sky over the homes glows
//   shops        pink and teal shop-sign light washes the square floor from behind the camera
//   trams        the resting tram's headlight sweeps across the square (its spot light is in level.js)
//   glasshouses  a pink glow rises beyond the Big Wheel and lights its frame from behind
//   stadium      three floodlight beams rise over the Jar Hall's roof into the sky
//   wheel        the wheel's own lights (the shared city) and a warm glow round its hub
// Nothing here is in the shared city. None of it is yellow.
import { THREE } from '../../../level-kit/stage.js';
import { glowSprite } from './props.js';

// a soft fade from the bottom of a texture to its top, used by the sky band and the beams
const fade = (stops) => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), g = x.createLinearGradient(0, 256, 0, 0);
  for (const [k, col] of stops) g.addColorStop(k, col); x.fillStyle = g; x.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

// ---- the orange band of the evening sky: a wide curtain far beyond the city, low over the northern horizon --------------------------------------
export function duskBand(parent, eye) {
  // the halls and towers round the square hide the sky below about 25 degrees, so the band glows from low down up to about 35 degrees
  // (proud plan round 2, item 3) orange low down, through rose and violet into the evening blue above
  const tex = fade([[0, 'rgba(255,150,70,0)'], [0.25, 'rgba(255,140,64,0.55)'], [0.42, 'rgba(255,146,66,0.95)'], [0.58, 'rgba(255,150,80,0.95)'], [0.62, 'rgba(226,112,120,0.9)'], [0.70, 'rgba(96,78,150,0.9)'], [0.78, 'rgba(42,61,134,0.95)'], [0.9, 'rgba(42,61,134,0.95)'], [1, 'rgba(42,61,134,0)']]);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, side: THREE.BackSide });
  // a slice of a cylinder round the square's camera, from west through north to east, 240 away and from 22 below the eye to 218 above it
  const m = new THREE.Mesh(new THREE.CylinderGeometry(240, 240, 240, 64, 1, true, Math.PI * 0.45, Math.PI * 1.1), mat);
  m.position.set(eye[0], eye[1] + 98, eye[2]); m.renderOrder = -1; parent.add(m);
  const base = new THREE.Color('#ffffff'), grey = new THREE.Color('#8a8279');
  // k is how far the pollution covers the band: the band turns dull and grey-brown under it
  return { mesh: m, dim(k) { mat.color.copy(base).lerp(grey, k * 0.3); mat.opacity = 1 - k * 0.15; } };
}

// ---- the district changes ---------------------------------------------------------------------------------------------------------------------------
export function districtFx(parent, P) {
  const fx = {}, up = (o, k) => { o.k = k; };
  // homes: a warm light from the homes behind the camera to the left, and a glow over their roofs at the left of the sky
  { const L = new THREE.SpotLight('#ffb36b', 0, 60, 0.9, 0.7, 1.2); L.position.set(-14, 9, 26); L.target.position.set(10, 0, 4); parent.add(L, L.target);
    const glow = glowSprite('#ffb36b', 44, 0); glow.position.set(-40, 26, 18); parent.add(glow);
    fx.homes = { k: 0, want: 0, apply(k, hex) { L.intensity = 150 * k; L.color.set('#ffb36b').lerp(new THREE.Color(hex), 0.25); glow.material.opacity = 0.3 * k; } }; }
  // shops: pink and teal light from the shop signs behind the camera, on the square floor in front
  { const A = new THREE.SpotLight('#ff5fa8', 0, 50, 0.6, 0.8, 1.3), B = new THREE.SpotLight('#43e0d0', 0, 50, 0.6, 0.8, 1.3);
    A.position.set(5, 7, 30); A.target.position.set(8, 0, 6); B.position.set(18, 7, 30); B.target.position.set(17, 0, 6); parent.add(A, A.target, B, B.target);
    fx.shops = { k: 0, want: 0, apply(k) { A.intensity = 85 * k; B.intensity = 85 * k; } }; }
  // trams: handled in level.js with the resting tram's spot light; this keeps a glow on the square's floor where it lands
  { const glow = glowSprite('#ffc98a', 30, 0); glow.position.set(15, 0.6, 7); parent.add(glow);
    fx.trams = { k: 0, want: 0, apply(k) { glow.material.opacity = 0.5 * k; } }; }
  // glasshouses: the pink of the growing lights beyond the Big Wheel
  { const glow = glowSprite('#ff6fb5', 46, 0), glow2 = glowSprite('#ff9ad0', 22, 0); glow.position.set(P.glasshouses.x - 4, 8, P.glasshouses.z - 2); glow2.position.set(P.glasshouses.x - 12, 4, P.glasshouses.z - 1);
    const L = new THREE.PointLight('#ff5fae', 0, 46, 1.4); L.position.set(P.bigWheel.x + 7, 7, P.bigWheel.z + 1); parent.add(glow, glow2, L);
    fx.glasshouses = { k: 0, want: 0, apply(k) { glow.material.opacity = 0.42 * k; glow2.material.opacity = 0.34 * k; L.intensity = 95 * k; } }; }
  // stadium: three floodlight beams that rise from the masts beyond the Jar Hall and lean out over the city
  { const tex = fade([[0, 'rgba(255,255,255,0.9)'], [0.4, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]), beams = [];
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: '#e8f1ff', transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const heads = [[P.stadium.x1 + 2, P.stadium.z1 + 2, -0.32], [P.stadium.x2 - 2, P.stadium.z1 + 2, 0.12], [P.stadium.x - 1, P.stadium.z2 - 1, -0.12]];
    for (const [x, z, lean] of heads) { const g = new THREE.Mesh(new THREE.CylinderGeometry(7, 0.9, 90, 18, 1, true), mat); g.geometry.translate(0, 45, 0); g.position.set(x, 16, z); g.rotation.set(-0.16, 0, lean); parent.add(g); beams.push(g); }
    const glow = glowSprite('#e8f1ff', 40, 0); glow.position.set(P.stadium.x, 22, P.stadium.z); parent.add(glow);
    fx.stadium = { k: 0, want: 0, beams, apply(k, hex, t) { mat.opacity = 0.26 * k; glow.material.opacity = 0.22 * k; beams.forEach((b, i) => { b.rotation.z = heads[i][2] + Math.sin(t * 0.4 + i * 2) * 0.05; }); } }; }
  // wheel: a warm glow round the hub (the wheel's lights themselves are the shared city's)
  { const glow = glowSprite('#ffd39a', 16, 0); glow.position.set(P.bigWheel.x, 9, P.bigWheel.z); parent.add(glow);
    const L = new THREE.PointLight('#ffd39a', 0, 22, 1.4); L.position.set(P.bigWheel.x - 2, 7, P.bigWheel.z + 3); parent.add(L);
    fx.wheel = { k: 0, want: 0, apply(k) { glow.material.opacity = 0.3 * k; L.intensity = 50 * k; } }; }
  let colour = '#ffffff';
  return {
    fx,
    // switch a district's own change on over 1.5 seconds; dim is for the Old Engine, which lights it weakly and makes it flicker
    on(kind, hex, dim = false) { const f = fx[kind]; if (!f) return; f.want = dim ? 0.42 : 1; f.dim = dim; colour = hex; },
    colour(hex) { colour = hex; },
    tick(t, dt) { for (const f of Object.values(fx)) { f.k += (f.want - f.k) * Math.min(1, dt / 0.5); let k = f.k; if (f.dim) k *= 0.75 + 0.25 * Math.abs(Math.sin(t * 7.1) * Math.sin(t * 2.9 + 1)); f.apply(k, colour, t); } },
  };
}
