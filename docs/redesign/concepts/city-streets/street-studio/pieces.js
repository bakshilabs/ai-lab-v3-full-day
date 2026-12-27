// pieces.js: what the Street Studio adds to Cross Street: the six decorations, the signpost, the two walkers and the yellow places. Sizes are those of ../game/PART-2-PLAN.md, section 8.3.
import { B, group, fig, FAMILY, SKIN, HAIR, THREE } from '../../level-kit/blocks.js';
import { tag } from '../alive/alive.js';
const INK = '#22304d', loose = () => new THREE.Group();
// a decoration, in a group of its own whose front looks towards +z; the caller turns it. colour is the child's own colour
export function thing(kind, colour) { const p = loose();
  if (kind === 'bench') { for (const s of [-0.62, 0.62]) B(p, s, 0, 0.14, 0.46, 0, 0.42, INK, { raw: true }); for (const z of [-0.12, 0.14]) B(p, 0, z, 1.6, 0.22, 0.42, 0.1, colour); for (const s of [-0.62, 0.62]) B(p, s, -0.22, 0.12, 0.08, 0.42, 0.48, INK, { raw: true }); B(p, 0, -0.16, 1.6, 0.08, 0.64, 0.24, colour); return tag(p, 'furniture'); }
  if (kind === 'tub') { B(p, 0, 0, 0.9, 0.9, 0, 0.5, '#c2703f'); B(p, 0, 0, 0.74, 0.74, 0.5, 0.3, '#47a03f', { tex: 'leaf' }); [['#e0503a', -0.2, 0.14], ['#fffdf4', 0.2, 0.18], ['#ffd257', 0.02, -0.18]].forEach(([c, x, z]) => B(p, x, z, 0.24, 0.24, 0.8, 0.2, c, { raw: true })); return tag(p, 'tree'); }
  if (kind === 'lamp') { B(p, 0, 0, 0.36, 0.36, 0, 0.2, INK, { raw: true }); B(p, 0, 0, 0.16, 0.16, 0.2, 2.6, INK, { raw: true }); B(p, 0, 0, 0.46, 0.46, 2.8, 0.46, '#fff0c0', { mat: new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0c0').multiplyScalar(1.3) }), shadow: false }); B(p, 0, 0, 0.6, 0.6, 3.26, 0.14, INK, { raw: true }); return tag(p, 'lamp'); }
  if (kind === 'tree') { B(p, 0, 0, 0.24, 0.24, 0, 1.2, '#7a5230', { tex: 'bark' }); B(p, 0, 0, 1.2, 1.2, 1.1, 0.9, '#58b24a', { tex: 'leaf' }); B(p, 0.05, -0.05, 0.8, 0.8, 2.0, 0.6, '#7cc65c', { tex: 'leaf' }); return tag(p, 'tree'); }
  for (const x of [-0.55, 0, 0.55]) { for (const z of [-0.3, 0.3]) B(p, x, z, 0.09, 0.09, 0, 0.7, INK, { raw: true }); B(p, x, 0, 0.09, 0.69, 0.7, 0.09, INK, { raw: true }); }      // the bicycle stand, with one parked bicycle
  for (const z of [-0.6, 0.6]) { B(p, 0.27, z, 0.1, 0.72, 0, 0.72, '#1c2130', { raw: true }); B(p, 0.27, z, 0.14, 0.26, 0.23, 0.26, '#dfe4ea', { raw: true }); } B(p, 0.27, 0, 0.1, 1.2, 0.58, 0.11, colour); B(p, 0.27, -0.5, 0.5, 0.1, 0.98, 0.1, '#1c2130', { raw: true }); B(p, 0.27, 0.4, 0.2, 0.32, 0.86, 0.1, '#1c2130', { raw: true }); return tag(p, 'bicycle'); }
// bunting across the whole street, from shop front to shop front: a dark line with nine small triangles that alternate the child's colour and white
const TRI = (() => { const s = new THREE.Shape(); s.moveTo(-0.62, 0); s.lineTo(0.62, 0); s.lineTo(0, -1.15); s.closePath(); const g = new THREE.ShapeGeometry(s); g.rotateY(Math.PI / 2); return g; })(), triMat = (hex) => new THREE.MeshLambertMaterial({ color: hex, side: THREE.DoubleSide, emissive: hex, emissiveIntensity: 0.18 });
export const sagAt = (z) => 6.5 - 0.7 * (1 - (z / 9) ** 2);
export function bunting(colour) { const p = loose(), M = [triMat(colour), triMat('#ffffff')]; for (let k = 0; k < 18; k++) { const z = -8.5 + k; const m = B(p, 0, z, 0.08, 1.06, sagAt(z), 0.08, INK, { raw: true, shadow: false }); m.rotation.x = Math.atan2(-(sagAt(z + 0.5) - sagAt(z - 0.5)), 1); }
  for (let k = 0; k < 9; k++) { const z = -8 + k * 2, m = new THREE.Mesh(TRI, M[k % 2]); m.position.set(0, sagAt(z), z); m.castShadow = true; p.add(m); } return tag(p, 'sign', { hang: true }); }
// the signpost of the school: white letters on a dark board that looks west, towards the walkers and the high view
export function signpost(text) { const p = loose(), c = document.createElement('canvas'); c.width = 320; c.height = 128; const q = c.getContext('2d'); q.fillStyle = '#16707a'; q.fillRect(0, 0, 320, 128); q.fillStyle = '#ffffff'; q.font = '800 84px Bricolage, Inter, Arial, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, 160, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; B(p, 0, 0, 0.18, 0.18, 0, 3.4, INK, { raw: true }); B(p, 0, 0, 0.16, 2.5, 2.3, 1.04, INK, { raw: true }); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.34, 0.92), new THREE.MeshBasicMaterial({ map: t })); m.rotation.y = -Math.PI / 2; m.position.set(-0.1, 2.82, 0); p.add(m); return tag(p, 'sign'); }
// one person with several poses built once; pose(name) shows one of them
export function posed(parent, looks, options, size) { const g = group(parent, 0, 0, 0), all = {}; for (const [name, o] of Object.entries(looks)) { all[name] = tag(fig(g, 0, 0, 0, o), 'person', { size, ...options }); all[name].visible = false; } let now = null;
  return { g, get now() { return now; }, pose(name) { if (now === name) return; if (now) all[now].visible = false; now = name; all[name].visible = true; } }; }
// the child of the family with the yellow backpack, and the friend, as they are in Redesign the Street
const CHILD = { ...FAMILY[0], k: 1.18, pack: '#ffd257' }, FRIEND = { k: 1.3, shirt: '#e0a23a', legs: '#4a556e', skin: SKIN[1], hair: HAIR[3], hat: '#d2553a', bag: '#3f78b5' };
const five = (who, head) => ({ walk: { ...who, step: 0.16, head }, stand: { ...who, head: head * 1.4, arms: ['down', 'down'] }, worry: { ...who, step: 0.12, sad: true, head: head * 0.6 }, cheer: { ...who, arms: ['up', 'up'] } });
export const walkers = (parent) => [posed(parent, five(CHILD, 0.6), {}, 'child'), posed(parent, five(FRIEND, -0.6), {}, 'child')];
// a flat yellow place with a dark edge. clear: how much of what lies under it shows through
export function yellow(w, d, clear = 0.9) { const p = loose(), m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), new THREE.MeshBasicMaterial({ color: '#ffdf3d', transparent: true, opacity: clear, depthWrite: false })); p.add(m); p.userData.fill = m.material; const e = Math.min(0.2, w * 0.12), edge = new THREE.MeshBasicMaterial({ color: clear < 0.8 ? '#ffdf3d' : INK });
  for (const s of [-1, 1]) { B(p, 0, s * (d - e) / 2, w, e, 0, 0.06, INK, { mat: edge, shadow: false }); B(p, s * (w - e) / 2, 0, e, d, 0, 0.06, INK, { mat: edge, shadow: false }); } p.visible = false; return p; }
export function yellowLine() { const p = loose(), m = new THREE.MeshBasicMaterial({ color: '#ffdf3d', depthTest: false }); for (let k = 0; k < 18; k++) { const z = -8.5 + k, b = B(p, 0, z, 0.3, 1.04, sagAt(z), 0.3, INK, { mat: m, shadow: false }); b.renderOrder = 5; b.rotation.x = Math.atan2(-(sagAt(z + 0.5) - sagAt(z - 0.5)), 1); } p.visible = false; return p; }
// the small pictures on the tools
const S = (t) => `<svg viewBox="0 0 44 40" aria-hidden="true" stroke="#1f2a44" stroke-width="2" stroke-linejoin="round">${t}</svg>`;
export const ICON = {
  crossing: S('<rect x="2" y="5" width="40" height="30" rx="3" fill="#555a67"/><g fill="#fff" stroke="none"><rect x="6" y="9" width="5" height="22"/><rect x="15" y="9" width="5" height="22"/><rect x="24" y="9" width="5" height="22"/><rect x="33" y="9" width="5" height="22"/></g>'),
  shelter: (c) => S(`<rect x="7" y="12" width="30" height="18" fill="#bfe6f2"/><path d="M7 12v24M37 12v24" fill="none"/><rect x="3" y="5" width="38" height="7" fill="${c}"/><rect x="12" y="25" width="20" height="4" fill="#c98a5a"/>`),
  bench: (c) => S(`<path d="M9 24v12M35 24v12" stroke-width="4"/><rect x="4" y="8" width="36" height="6" fill="${c}"/><rect x="4" y="21" width="36" height="6" fill="${c}"/>`),
  tub: () => S('<rect x="9" y="22" width="26" height="14" fill="#c2703f"/><rect x="11" y="13" width="22" height="10" fill="#47a03f"/><rect x="12" y="6" width="7" height="7" fill="#e0503a"/><rect x="20" y="4" width="7" height="7" fill="#fff"/><rect x="28" y="7" width="7" height="7" fill="#ffd257"/>'),
  lamp: () => S('<path d="M22 14v22" stroke-width="4"/><rect x="15" y="5" width="14" height="11" fill="#fff0c0"/><path d="M13 5h18M16 36h12" stroke-width="3"/>'),
  tree: () => S('<rect x="19" y="24" width="6" height="13" fill="#7a5230"/><rect x="9" y="12" width="26" height="14" fill="#58b24a"/><rect x="14" y="3" width="16" height="10" fill="#7cc65c"/>'),
  stand: () => S('<circle cx="12" cy="27" r="8" fill="none" stroke-width="3"/><circle cx="32" cy="27" r="8" fill="none" stroke-width="3"/><path d="M12 27l7-13h9l4 13M17 18h13M14 14h7" fill="none" stroke="#e0503a" stroke-width="3"/>'),
  bunting: (c) => S(`<path d="M2 8q20 9 40 0" fill="none"/><path d="M4 9l9 3-5 12z" fill="${c}"/><path d="M17 12h10l-5 13z" fill="#fff"/><path d="M31 12l9-3-4 15z" fill="${c}"/>`),
};
