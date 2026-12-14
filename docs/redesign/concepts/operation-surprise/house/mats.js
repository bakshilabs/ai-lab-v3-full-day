// The materials of Florence's house (DIRECTION.md section 4, "The look"): warm white walls, slate-blue roof blocks with dark solar tiles,
// deep teal frames and doors, brick paths, pale boards, copper, brass and glass. Nothing that cannot be clicked is the button yellow.
import { THREE } from '../../level-kit/stage.js';
import { M, patTex, tone, wallMat } from '../../level-kit/blocks.js';
export { THREE, M };

export const C = {
  white: '#f5efe4', whiteShade: '#e7dccb', slate: '#5b6f93', slateDark: '#46597c', solar: '#1f2d4d', solarLine: '#5f7cb4',
  teal: '#11666a', tealLight: '#1d8a86', brick: '#b86a4e', brickPale: '#d89a7c', boards: '#d9b98f', copper: '#c8743e', brass: '#c9a24a',
  cream: '#f4ead2', ink: '#1f2a44', glass: '#cfe8f2', iron: '#f2f2ee', stone: '#cbc4b6', hedge: '#3f7d45', grass: '#7cbf5a', lawn: '#86c95f',
  path: '#b36e52', paving: '#d8cfbf', lane: '#8d8a86', water: '#4f9fcf', pink: '#ff6fae', cyan: '#9feff4', yellow: '#ffdf3d',
};

// a lit material whose small picture repeats across a box of any size (for texBox): its own copy, so that its colour and its fading are its own
const TM = new Map();
export function texMat(kind, hex, key = '') { const k = kind + hex + key; if (TM.has(k)) return TM.get(k); const src = kind === 'brick' ? ((w) => (w.isTexture ? w : w.map))(wallMat('brick')) : patTex(kind); const t = src.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true;
  const m = new THREE.MeshLambertMaterial({ color: tone(hex), map: t }); TM.set(k, m); return m; }

// Fading: every material that belongs to a part of the house that can be faded (a side wall, a floor, the roof) is made through fadeMat(), with
// the name of the part. fade(part, k) then sets the opacity of all of them at once: 1 is solid, 0 is gone.
const PARTS = new Map();
export function fadeMat(part, base) { const key = part + '|' + base.uuid; let set = PARTS.get(part); if (!set) PARTS.set(part, (set = new Map())); if (set.has(key)) return set.get(key);
  const m = base.clone(); m.userData.part = part; set.set(key, m); return m; }
export function fade(part, k, meshes) { const set = PARTS.get(part); if (!set) return; for (const m of set.values()) { const solid = k > 0.995; m.transparent = !solid; m.opacity = k; m.depthWrite = solid || k > 0.6; m.visible = k > 0.01; m.needsUpdate = true; } }

// glass that is see-through and catches a little light, and glass that glows (the tower's lantern, a lit window at night)
export const glassMat = (tint = C.glass, op = 0.28) => new THREE.MeshLambertMaterial({ color: tint, transparent: true, opacity: op, depthWrite: false, emissive: '#ffffff', emissiveIntensity: 0.06 });
export const glowMat = (hex, k = 1.4) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
// things that must keep their exact colour whatever the light (the yellow rings, the pink threads, the pale cyan shapes)
export const flat = (hex, op = 1) => new THREE.MeshBasicMaterial({ color: hex, transparent: op < 1, opacity: op, depthWrite: op >= 1, toneMapped: false, fog: false });
// a soft see-through light, for shafts of sun, mist and the glow round a lamp
export const airMat = (hex, op) => new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
