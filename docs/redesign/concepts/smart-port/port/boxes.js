// The boxes, their slips, the ships and the vehicles of Smart Port (DIRECTION.md section 4, "The ships" and "The look", and section 3, "The
// slip"). A box is the short, stubby kind: 5.4 long, 2.4 high and 2.2 wide, with ribbed sides, a darker door end, corner castings and its
// number painted on its doors. Nothing here is yellow: the yellow of the buttons belongs only to things the child can click.
//
//   COLOURS                          the seven colours of box: coral, teal, blue, green, white, rust and violet
//   flagTex(kind)                    the picture of a house flag: 'stripes', 'cross', 'diamond' or 'squares'; and FLAGS, the four names
//   container(parent, o)             a box. o: at [x, y, z] (its bottom middle), turn, colour (a name above or a colour), number ('07'), flag
//            (a house flag on its doors), inside ('kites', 'bicycles', 'drums', ...: a small picture on the doors), fridge (a fridge unit at its
//            far end, with frost on its doors if o.frost), apart (the diamond label for "keep apart"), cross (a blue cross), sticker (an old
//            snowflake sticker), stamp (a small violet stamp mark on its doors), lite (fewer parts, for the stacks of the yard)
//            gives a group with: doorsAt (the doors' end in its own space, +x), setFlag(kind), setInside(kind), setStamp(on), rock() (a small
//            rocking move), tick(t)
//   stack(parent, list, o)           a row of boxes in the yard, two high at most; list is [[colour, colour?], ...] along x
//   slipCanvas(slip, o)              draws a slip (number, inside, by, leaves, care) on a canvas for a card or a clip; slip3d(parent, slip, o)
//   ship(parent, name, o)            'seaOtter', 'northernStar', 'puffin', 'kittiwake'. o: at [x, z] (the middle of the hull at the waterline;
//            y comes from o.water), turn (radians; 0 points the bow to +x), boxes (a list of colour names for the deck), lights (0 to 1), steam
//            gives a group with: deck (the y of the deck), bow, setWater(y), setLights(k), horn() (a puff of steam), tick(t)
//   hospitalBoat(parent, o), waterBus(parent, o)   the small boats, with o.at [x, z] and o.water
//   lorry(parent, o)                 Priya's electric lorry (o.colour), with an empty bed or o.box (a container) and back doors that open (doors(k))
//   carrier(parent, o)               a straddle carrier: four tall legs that stand over a box, with a cab on top; carry(box) holds one
//   wagon(parent, o)                 a low flat wagon of the yard tracks
import { THREE, mat, box, cyl, ball, rbox, group, canvasTex, label, hash } from './mats.js';
import { BOX } from './layout.js';

export const COLOURS = { coral: '#ec6a52', teal: '#1f9a96', blue: '#2c5aa8', green: '#4f9a3f', white: '#eeeae2', rust: '#d9733a', violet: '#7f5ac2' };
export const FLAGS = ['stripes', 'cross', 'diamond', 'squares'];
const col = (c) => COLOURS[c] || c || COLOURS.coral;
const dark = (c, k = 0.72) => '#' + new THREE.Color(col(c)).multiplyScalar(k).getHexString();

// ---- house flags ----------------------------------------------------------------------------------------------------------------------------
const FT = {};
export function flagTex(kind = 'stripes') { if (FT[kind]) return FT[kind]; return (FT[kind] = canvasTex(192, 128, (x, w, h) => {
  x.fillStyle = '#f7f4ee'; x.fillRect(0, 0, w, h);
  if (kind === 'stripes') { x.fillStyle = '#ec6a52'; for (let i = 0; i < 5; i += 2) x.fillRect(0, i * h / 5, w, h / 5); }
  if (kind === 'cross') { x.fillStyle = '#1f9a96'; x.fillRect(w * 0.32, 0, w * 0.16, h); x.fillRect(0, h * 0.4, w, h * 0.2); }
  if (kind === 'diamond') { x.fillStyle = '#7f5ac2'; x.beginPath(); x.moveTo(w / 2, h * 0.1); x.lineTo(w * 0.85, h / 2); x.lineTo(w / 2, h * 0.9); x.lineTo(w * 0.15, h / 2); x.closePath(); x.fill(); }
  if (kind === 'squares') { x.fillStyle = '#2c4f9a'; for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) if ((i + j) % 2 === 0) x.fillRect(i * w / 3, j * h / 2, w / 3, h / 2); }
  x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4); }, { clamp: true })); }

// ---- small pictures painted on doors ------------------------------------------------------------------------------------------------------
const PT = {};
export function insideTex(kind) { if (PT[kind]) return PT[kind]; return (PT[kind] = canvasTex(128, 128, (x) => {
  x.fillStyle = 'rgba(0,0,0,0)'; x.clearRect(0, 0, 128, 128); x.lineWidth = 7; x.strokeStyle = '#f7f4ee'; x.fillStyle = '#f7f4ee'; x.lineCap = 'round'; x.lineJoin = 'round';
  if (kind === 'kites') { x.beginPath(); x.moveTo(64, 12); x.lineTo(100, 52); x.lineTo(64, 92); x.lineTo(28, 52); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(64, 92); x.bezierCurveTo(50, 104, 78, 112, 60, 122); x.stroke(); }
  if (kind === 'bicycles') { for (const cx of [34, 94]) { x.beginPath(); x.arc(cx, 80, 22, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(34, 80); x.lineTo(56, 46); x.lineTo(82, 46); x.lineTo(94, 80); x.moveTo(56, 46); x.lineTo(66, 80); x.lineTo(82, 46); x.stroke(); }
  if (kind === 'drums') { x.beginPath(); x.ellipse(64, 46, 36, 12, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(28, 46); x.lineTo(28, 94); x.ellipse(64, 94, 36, 12, 0, Math.PI, 0, true); x.lineTo(100, 46); x.stroke(); x.beginPath(); x.moveTo(40, 14); x.lineTo(60, 40); x.moveTo(88, 14); x.lineTo(68, 40); x.stroke(); }
  if (kind === 'snow') { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; x.beginPath(); x.moveTo(64 - Math.cos(a) * 46, 64 - Math.sin(a) * 46); x.lineTo(64 + Math.cos(a) * 46, 64 + Math.sin(a) * 46); x.stroke(); } }
  if (kind === 'cross') { x.fillStyle = '#2f6fd0'; x.fillRect(48, 14, 32, 100); x.fillRect(14, 48, 100, 32); }
  if (kind === 'diamond') { x.fillStyle = '#f7f4ee'; x.beginPath(); x.moveTo(64, 6); x.lineTo(122, 64); x.lineTo(64, 122); x.lineTo(6, 64); x.closePath(); x.fill(); x.strokeStyle = '#d9733a'; x.lineWidth = 8; x.beginPath(); x.moveTo(64, 18); x.lineTo(110, 64); x.lineTo(64, 110); x.lineTo(18, 64); x.closePath(); x.stroke(); x.fillStyle = '#d9733a'; x.fillRect(58, 38, 12, 38); x.beginPath(); x.arc(64, 88, 7, 0, 7); x.fill(); }
  if (kind === 'stamp') { x.strokeStyle = '#7f5ac2'; x.lineWidth = 9; x.beginPath(); x.arc(64, 64, 46, 0, 7); x.stroke(); x.beginPath(); x.moveTo(40, 66); x.lineTo(58, 84); x.lineTo(90, 46); x.stroke(); }
}, { clamp: true })); }
const decal = (p, tex, x, y, z, w, h, ry = 0, o = {}) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.8, envMapIntensity: 0.6, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false, opacity: o.op ?? 1 })); m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 2; p.add(m); return m; };
const NUMS = {}; const numTex = (n) => NUMS[n] || (NUMS[n] = label(n, { size: 120, ink: '#f7f4ee', weight: 900, pad: 10 }));

// ---- a box ------------------------------------------------------------------------------------------------------------------------------------
const STEEL = mat('#c9ccd0', { rough: 0.35, metal: 0.75 }), CAST = mat('#3a3d44', { rough: 0.5, metal: 0.5 }), RUB = mat('#2a2b30', { rough: 0.7 });
export function container(parent, o = {}) {
  const c = col(o.colour), g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.userData.kind = 'box'; g.userData.colour = o.colour; g.name = o.number ? `box ${o.number}` : 'box';
  const L = BOX.l, H = BOX.h, W = BOX.w, side = mat(c, { tex: 'ribs', bump: 2.2, rough: 0.55, env: 1.0 }), endM = mat(dark(c), { tex: 'ribs', bump: 1.2, rough: 0.6 }), frame = mat(dark(c, 0.62), { rough: 0.55, tex: 'iron', bump: 0.4 });
  const body = group(g); g.body = body;
  box(body, 0, 0.1, 0, L - 0.24, H - 0.2, W - 0.06, side, { tile: 1.6 });
  // the frame: top and bottom rails and corner posts, slightly proud of the ribs
  for (const y of [0, H - 0.12]) for (const s of [-1, 1]) box(body, 0, y, s * (W / 2 - 0.04), L, 0.12, 0.1, frame);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { box(body, sx * (L / 2 - 0.06), 0, sz * (W / 2 - 0.06), 0.14, H, 0.14, frame); if (!o.lite) for (const y of [0, H - 0.16]) box(body, sx * (L / 2 - 0.06), y, sz * (W / 2 - 0.06), 0.18, 0.16, 0.18, CAST); }
  box(body, 0, H - 0.07, 0, L - 0.1, 0.07, W - 0.1, mat(dark(c, 0.9), { rough: 0.6, tex: 'sheet', bump: 0.6 }), { tile: 1.2 });
  // the door end, at +x: two doors with locking bars and handles, darker than the sides
  const D = group(body, L / 2 - 0.08, 0, 0); g.doorsAt = new THREE.Vector3(L / 2, H / 2, 0);
  box(D, 0, 0.12, 0, 0.06, H - 0.24, W - 0.16, endM, { tile: 1.2, turnTex: true });
  if (!o.lite) { box(D, 0.035, 0.12, 0, 0.03, H - 0.24, 0.03, CAST); for (const z of [-0.75, -0.3, 0.3, 0.75]) { box(D, 0.07, 0.1, z, 0.04, H - 0.2, 0.04, STEEL); box(D, 0.09, H * 0.42, z + 0.08, 0.04, 0.04, 0.18, STEEL); } }
  const face = (tex, y, z, w, h) => decal(D, tex, 0.1, y, z, w, h, Math.PI / 2);
  if (o.number && !o.lite) g.numberMesh = face(numTex(o.number), H * 0.72, 0, 1.0, 0.6);
  if (o.flag) g.flagMesh = face(flagTex(o.flag), H * 0.36, -0.5, 0.6, 0.4);
  if (o.inside) g.insideMesh = face(insideTex(o.inside), H * 0.34, 0.5, 0.5, 0.5);
  if (o.stamp) g.stampMesh = face(insideTex('stamp'), H * 0.26, 0, 0.44, 0.44);
  // frost on the doors of a cold box that has no power
  if (o.frost) face(canvasTex(128, 128, (x) => { for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(240,250,255,${0.25 + Math.random() * 0.5})`; x.fillRect(Math.random() * 128, Math.random() * 128 * (0.4 + Math.random() * 0.6), 2, 2); } }, { clamp: true }), H / 2, 0, W - 0.3, H - 0.4);
  // the fridge unit at the far end (-x): a grey panel with a fan grille and a small lamp
  if (o.fridge) { const F = group(body, -L / 2, 0, 0); box(F, -0.06, 0.2, 0, 0.14, H - 0.4, W - 0.3, mat('#dfe3e6', { rough: 0.45, metal: 0.3 })); const gr = cyl(F, -0.14, H * 0.55, 0.3, 0.38, 0.04, mat('#5d646c', { rough: 0.5, metal: 0.6 }), { rz: Math.PI / 2, seg: 24 });
    for (let i = -2; i <= 2; i++) box(F, -0.16, H * 0.55 - 0.02 + i * 0.13, 0.3, 0.02, 0.03, 0.7, mat('#2f3338', { rough: 0.5 }), { cast: false }); box(F, -0.16, H * 0.3, -0.45, 0.04, 0.3, 0.4, mat('#9aa2aa', { rough: 0.5, metal: 0.4 })); g.fan = gr; }
  if (o.apart) decal(body, insideTex('diamond'), 0, H * 0.55, W / 2 + 0.01, 0.8, 0.8);
  if (o.cross) decal(body, insideTex('cross'), -L * 0.25, H * 0.55, W / 2 + 0.01, 0.7, 0.7);
  if (o.sticker) decal(body, canvasTex(128, 128, (x) => { x.fillStyle = 'rgba(230,240,250,0.85)'; x.beginPath(); x.arc(64, 64, 56, 0, 7); x.fill(); x.drawImage(insideTex('snow').userData.canvas, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(47,111,208,0.9)'; x.fillRect(0, 0, 128, 128); }, { clamp: true }), L * 0.28, H * 0.6, W / 2 + 0.01, 0.6, 0.6, 0, { op: 0.8 });
  g.setFlag = (k) => { if (g.flagMesh) { g.flagMesh.material.map = flagTex(k); g.flagMesh.visible = !!k; } else if (k) g.flagMesh = face(flagTex(k), H * 0.36, -0.5, 0.6, 0.4); return g; };
  g.setInside = (k) => { if (g.insideMesh) { g.insideMesh.material.map = insideTex(k); g.insideMesh.visible = !!k; } else if (k) g.insideMesh = face(insideTex(k), H * 0.34, 0.5, 0.5, 0.5); return g; };
  g.setStamp = (on) => { if (on && !g.stampMesh) g.stampMesh = face(insideTex('stamp'), H * 0.26, 0, 0.44, 0.44); if (g.stampMesh) g.stampMesh.visible = !!on; return g; };
  let rk = 0; g.rock = () => { rk = 1; }; g.tick = (t, dt = 0.016) => { if (rk > 0) { rk = Math.max(0, rk - dt * 1.6); body.rotation.x = Math.sin((1 - rk) * Math.PI * 4) * 0.03 * rk; } if (g.fan) g.fan.rotation.x += dt * 6; };
  return g;
}
// a row of the yard: [[bottom, top?], ...] laid along x with a small gap
export function stack(parent, list, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); const gap = o.gap ?? 0.35; const n = list.length;
  list.forEach((tower, i) => { const z = (i - (n - 1) / 2) * (BOX.w + gap); tower.forEach((c, j) => { if (c) container(g, { colour: c, at: [0, j * BOX.h, z], lite: o.lite ?? true, turn: hash(i, j) < 0.5 ? 0 : Math.PI }); }); }); return g; }

// ---- the slip ------------------------------------------------------------------------------------------------------------------------------
// the four lines of a slip, each with a small picture; the words are the working words of DIRECTION.md section 3
export const SLIP_LINES = [['inside', 'Inside'], ['by', 'Goes on by'], ['leaves', 'Leaves at'], ['care', 'Take care']];
export function slipCanvas(slip = {}, o = {}) { const w = o.w || 500, h = o.h || 640, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#fbf6ea'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(150,120,80,0.08)'; for (let i = 0; i < 40; i++) x.fillRect(Math.random() * w, Math.random() * h, 30 + Math.random() * 80, 2);
  x.fillStyle = '#2b3a55'; x.font = `900 ${Math.round(w * 0.2)}px Bricolage Grotesque, Arial, sans-serif`; x.textAlign = 'center'; x.fillText(slip.number || '', w / 2, h * 0.2);
  x.strokeStyle = '#2b3a55'; x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.08, h * 0.25); x.lineTo(w * 0.92, h * 0.25); x.stroke();
  x.textAlign = 'left'; SLIP_LINES.forEach(([k, name], i) => { const y = h * (0.33 + i * 0.17); x.fillStyle = '#5a6478'; x.font = `700 ${Math.round(w * 0.055)}px Bricolage Grotesque, Arial, sans-serif`; x.fillText(name, w * 0.08, y);
    x.fillStyle = '#1f2a44'; x.font = `800 ${Math.round(w * 0.075)}px Bricolage Grotesque, Arial, sans-serif`; const v = slip[k]; x.fillText(v == null || v === '' ? '' : String(v), w * 0.08, y + h * 0.075);
    x.strokeStyle = 'rgba(43,58,85,0.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(w * 0.08, y + h * 0.1); x.lineTo(w * 0.92, y + h * 0.1); x.stroke(); });
  return c; }
export function slip3d(parent, slip, o = {}) { const t = new THREE.CanvasTexture(slipCanvas(slip)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.64), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); m.position.set(...(o.at || [0, 0, 0])); m.rotation.y = o.turn || 0; parent.add(m); return m; }

// ---- ships -------------------------------------------------------------------------------------------------------------------------------
const SHIPS = {
  seaOtter: { l: 20, w: 6, hull: '#1f8f8c', deep: 2.2, high: 2.6, house: '#f4f2ec', funnel: '#1f8f8c', band: '#f4f2ec', name: 'Sea Otter', bays: 3, tiers: 2 },
  northernStar: { l: 24, w: 6.4, hull: '#1f2f5f', deep: 3.4, high: 3.0, house: '#f4f2ec', funnel: '#1f2f5f', band: '#ec6a52', name: 'Northern Star', bays: 4, tiers: 2 },
  puffin: { l: 16, w: 5, hull: '#f2f0ea', deep: 1.8, high: 2.2, house: '#f4f2ec', funnel: '#ec7a2c', band: '#2b3a55', name: 'Puffin', bays: 2, tiers: 1 },
  kittiwake: { l: 19, w: 5.8, hull: '#d9573e', deep: 2.4, high: 2.6, house: '#f4f2ec', funnel: '#d9573e', band: '#f4f2ec', name: 'Kittiwake', bays: 3, tiers: 2 },
};
function hullShape(l, w) { const s = new THREE.Shape(), b = l / 2, a = -l / 2; s.moveTo(a, -w / 2 + 0.3); s.quadraticCurveTo(a, -w / 2, a + 0.4, -w / 2); s.lineTo(b - l * 0.22, -w / 2); s.bezierCurveTo(b - l * 0.08, -w / 2, b, -w * 0.12, b + 0.4, 0); s.bezierCurveTo(b, w * 0.12, b - l * 0.08, w / 2, b - l * 0.22, w / 2); s.lineTo(a + 0.4, w / 2); s.quadraticCurveTo(a, w / 2, a, w / 2 - 0.3); s.closePath(); return s; }
const extrude = (shape, h, m) => { const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); g.rotateX(-Math.PI / 2); const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; return mesh; };
export function ship(parent, name = 'seaOtter', o = {}) {
  const S = SHIPS[name], g = group(parent, o.at ? o.at[0] : 0, 0, o.at ? o.at[1] : 0, o.turn || 0); g.name = S.name; g.userData.kind = 'ship';
  const hull = group(g); const HM = mat(S.hull, { rough: 0.42, clear: true }), BOOT = mat('#b8473a', { rough: 0.6 }), DECK = mat('#8a8f96', { rough: 0.7, tex: 'sheet', bump: 0.5 }), WH = mat(S.house, { rough: 0.4 }), DK = mat('#2a3040', { rough: 0.3, metal: 0.2 });
  // the hull: the coral boot below the waterline, the hull's colour above it, a white sheer line and the deck
  const shape = hullShape(S.l, S.w); const boot = extrude(shape, S.deep, BOOT); boot.position.y = -S.deep; hull.add(boot); const up = extrude(shape, S.high, HM); up.position.y = 0; hull.add(up);
  const sheer = extrude(hullShape(S.l + 0.12, S.w + 0.12), 0.16, mat('#f4f2ec', { rough: 0.4 })); sheer.position.y = S.high - 0.4; hull.add(sheer);
  box(hull, -0.3, S.high, 0, S.l - 2.4, 0.06, S.w - 0.5, DECK, { tile: 2 });
  // the name on the bow, on both sides
  for (const sd of [-1, 1]) { const t = label(S.name, { size: 70, ink: name === 'puffin' ? '#2b3a55' : '#f7f4ee', weight: 800, pad: 8 }), cv = t.userData.canvas, w = 3.2, h = w * cv.height / cv.width; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(S.l / 2 - S.l * 0.2, S.high * 0.55, sd * (S.w / 2 + 0.03)); m.rotation.y = sd > 0 ? 0 : Math.PI; hull.add(m); }
  // the house at the stern: two or three storeys of white with a row of windows each, bridge wings and a mast
  const hx = -S.l / 2 + 2.2, storeys = name === 'puffin' ? 2 : 3, WIN = new THREE.MeshStandardMaterial({ color: '#203048', roughness: 0.08, metalness: 0.2, emissive: '#ffcf8a', emissiveIntensity: 0 }); g.windows = WIN;
  for (let i = 0; i < storeys; i++) { const y = S.high + i * 1.5, sw = S.w - 1.2 - i * 0.4; box(hull, hx, y, 0, 3.2, 1.5, sw, WH); box(hull, hx + 1.61, y + 0.6, 0, 0.02, 0.6, sw - 0.6, WIN, { cast: false }); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) box(hull, hx - 1 + k, y + 0.6, sd * (sw / 2 + 0.01), 0.5, 0.5, 0.02, WIN, { cast: false }); }
  const bridgeY = S.high + storeys * 1.5; box(hull, hx + 0.4, bridgeY - 1.5, 0, 2.0, 0.12, S.w + 0.8, WH); for (const sd of [-1, 1]) box(hull, hx + 0.4, bridgeY - 1.38, sd * (S.w / 2 + 0.35), 2.0, 0.5, 0.06, WH);
  box(hull, hx, bridgeY, 0, 3.4, 0.16, S.w - 1.0, mat('#3a3f48', { rough: 0.5 }));
  const fun = group(hull, hx - 0.6, bridgeY, 0); box(fun, 0, 0, 0, 1.4, 2.0, 1.2, mat(S.funnel, { rough: 0.4, clear: true })); box(fun, 0, 1.2, 0, 1.42, 0.35, 1.22, mat(S.band, { rough: 0.4 })); box(fun, 0, 2.0, 0, 1.44, 0.2, 1.24, mat('#22252c', { rough: 0.6 })); g.funnelTop = new THREE.Vector3(hx - 0.6, bridgeY + 2.3, 0);
  const mast = group(hull, hx + 0.6, bridgeY, 0); cyl(mast, 0, 0, 0, 0.07, 3.2, mat('#e9e6df', { rough: 0.4 })); box(mast, 0, 2.4, 0, 0.08, 0.08, 1.6, mat('#e9e6df', { rough: 0.4 }));
  const lamps = []; const LMP = new THREE.MeshStandardMaterial({ color: '#fff6e8', emissive: '#ffe2b0', emissiveIntensity: 0 }); for (const p of [[hx + 0.6, bridgeY + 3.25, 0], [S.l / 2 - 0.6, S.high + 1.4, 0], [-S.l / 2 + 0.3, S.high + 0.6, 0]]) { lamps.push(ball(hull, ...p, 0.12, LMP, { cast: false })); }
  // the bow mast and a little rail
  cyl(hull, S.l / 2 - 1.2, S.high, 0, 0.05, 1.4, mat('#e9e6df', { rough: 0.4 }));
  for (const sd of [-1, 1]) box(hull, 0.6, S.high + 0.5, sd * (S.w / 2 - 0.08), S.l - 3, 0.05, 0.05, mat('#e9e6df', { rough: 0.4 }), { cast: false });
  // boxes on deck, in bays of stubby boxes across the ship
  const deckBoxes = []; const list = o.boxes || []; let n = 0; const across = Math.max(1, Math.floor((S.w - 0.6) / (BOX.w + 0.15)));
  for (let b = 0; b < S.bays; b++) for (let t = 0; t < S.tiers; t++) for (let a = 0; a < across; a++) { const c = list[n++]; if (!c) continue; const bx = hx + 3.2 + b * (BOX.l + 0.3), bz = (a - (across - 1) / 2) * (BOX.w + 0.15);
    if (bx + BOX.l / 2 > S.l / 2 - S.l * 0.18) continue; const cb = container(hull, { colour: c.colour || c, number: c.number, flag: c.flag, inside: c.inside, at: [bx, S.high + 0.06 + t * BOX.h, bz], lite: !c.number }); deckBoxes.push(cb); }
  g.deckBoxes = deckBoxes; g.deck = S.high; g.size = S;
  // a pale wake and a ring of foam round the hull at the waterline
  const foam = new THREE.Mesh(new THREE.ShapeGeometry(hullShape(S.l + 0.9, S.w + 0.9)), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false })); foam.rotation.x = -Math.PI / 2; foam.renderOrder = 3; g.add(foam);
  g.setWater = (y) => { hull.position.y = y; foam.position.y = y + 0.03; g.water = y; return g; }; g.setWater(o.water ?? -1);
  g.setLights = (k) => { WIN.emissiveIntensity = 1.6 * k; LMP.emissiveIntensity = 3 * k; return g; }; g.setLights(o.lights || 0);
  const steam = []; const SM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }); for (let i = 0; i < 6; i++) { const p = ball(hull, g.funnelTop.x, g.funnelTop.y, 0, 0.5, SM.clone(), { cast: false }); p.userData.t = i / 6; steam.push(p); }
  let puff = o.steam ? 0.35 : 0, hornT = -9; g.horn = () => { hornT = performance.now() / 1000; };
  g.tick = (t) => { hull.rotation.z = Math.sin(t * 0.6 + S.l) * 0.006; hull.position.y = (g.water ?? -1) + Math.sin(t * 0.8 + S.w) * 0.04;
    const extra = Math.max(0, 1 - (performance.now() / 1000 - hornT) / 2.5); steam.forEach((p) => { const k = (t * 0.25 + p.userData.t) % 1; p.position.set(g.funnelTop.x - k * 2.4, g.funnelTop.y + k * 3.2, Math.sin(k * 6 + p.userData.t * 9) * 0.3); p.scale.setScalar(0.6 + k * 2.2); p.material.opacity = (puff + extra * 0.6) * (1 - k) * 0.8; }); };
  return g;
}
// the hospital boat: a small white launch with a blue cross
export function hospitalBoat(parent, o = {}) { const g = group(parent, o.at ? o.at[0] : 0, 0, o.at ? o.at[1] : 0, o.turn || 0); g.name = 'hospital boat'; g.userData.kind = 'boat'; const hull = group(g); const W = mat('#f4f4f2', { clear: true, rough: 0.3 });
  hull.add(extrude(hullShape(6, 2.2), 0.9, W)); hull.children[0].position.y = -0.4; box(hull, -0.6, 0.5, 0, 2.2, 1.0, 1.7, W); box(hull, 0.52, 0.9, 0, 0.04, 0.5, 1.5, mat('#203048', { rough: 0.1, metal: 0.2 }));
  for (const sd of [-1, 1]) decal(hull, insideTex('cross'), -0.6, 1.0, sd * 0.86, 0.6, 0.6, sd > 0 ? 0 : Math.PI);
  const lamp = ball(hull, -0.6, 1.62, 0, 0.1, new THREE.MeshStandardMaterial({ color: '#cfe0ff', emissive: '#6fa8ff', emissiveIntensity: 2 }), { cast: false });
  g.setWater = (y) => { hull.position.y = y; return g; }; g.setWater(o.water ?? -1); g.tick = (t) => { hull.rotation.z = Math.sin(t * 1.3) * 0.02; lamp.material.emissiveIntensity = 1 + Math.max(0, Math.sin(t * 4)) * 2; }; return g; }
// the water bus: a small electric ferry with a blue roof, rows of windows and one party balloon still tied to its rail
export function waterBus(parent, o = {}) { const g = group(parent, o.at ? o.at[0] : 0, 0, o.at ? o.at[1] : 0, o.turn || 0); g.name = 'water bus'; g.userData.kind = 'boat'; const hull = group(g);
  hull.add(extrude(hullShape(8, 3), 1.0, mat('#2f6fb0', { clear: true, rough: 0.3 }))); hull.children[0].position.y = -0.5; box(hull, -0.4, 0.5, 0, 5.4, 1.4, 2.6, mat('#f4f2ec', { rough: 0.4 }));
  for (const sd of [-1, 1]) box(hull, -0.4, 0.95, sd * 1.31, 5.0, 0.6, 0.02, mat('#203048', { rough: 0.08, metal: 0.2 }), { cast: false }); box(hull, -0.4, 1.9, 0, 5.8, 0.14, 2.9, mat('#1f9a96', { rough: 0.4 })); box(hull, -0.4, 2.04, 0, 3, 0.05, 2.2, mat('#2a3a5a', { rough: 0.2, metal: 0.5 }));
  const bal = group(hull, 2.4, 1.2, 1.0); cyl(bal, 0, 0, 0, 0.01, 1.6, mat('#f4f2ec', { rough: 0.6 })); ball(bal, 0, 1.9, 0, 0.32, mat('#ec6a52', { clear: true, rough: 0.2 }), { sy: 1.2 }); g.balloon = bal;
  g.setWater = (y) => { hull.position.y = y; return g; }; g.setWater(o.water ?? -1); g.tick = (t) => { hull.rotation.z = Math.sin(t * 1.1) * 0.015; bal.rotation.z = Math.sin(t * 1.7) * 0.12; }; return g; }

// ---- vehicles -------------------------------------------------------------------------------------------------------------------------------
// Priya's electric lorry: a rounded cab and a flat bed; o.box puts a container on the bed; doors(k) opens a box's back doors (o.van: a closed van body)
export function lorry(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.name = 'lorry'; g.userData.kind = 'lorry'; const C = mat(o.colour || '#1f7f86', { clear: true, rough: 0.3 });
  for (const x of [-2.6, -1.4, 2.0]) for (const sd of [-1, 1]) cyl(g, x, 0.5, sd * 1.05, 0.5, 0.36, RUB, { rx: Math.PI / 2, seg: 18 });
  box(g, -0.4, 0.55, 0, 6.6, 0.35, 2.0, mat('#3a3f48', { rough: 0.5, metal: 0.4 }));
  const cab = group(g, 2.4, 0.9, 0); rbox(cab, 0, 0, 0, 1.9, 2.1, 2.3, 0.25, C); box(cab, 0.96, 0.95, 0, 0.02, 0.8, 1.9, mat('#203048', { rough: 0.06, metal: 0.3 }), { cast: false }); for (const sd of [-1, 1]) box(cab, 0.2, 1.05, sd * 1.16, 1.0, 0.65, 0.02, mat('#203048', { rough: 0.06, metal: 0.3 }), { cast: false });
  for (const sd of [-1, 1]) ball(cab, 0.97, 0.3, sd * 0.8, 0.13, new THREE.MeshStandardMaterial({ color: '#fff8ea', emissive: '#ffe8c0', emissiveIntensity: o.lights ? 2 : 0.2 }), { cast: false, sz: 1.3 });
  box(cab, 0.3, 2.1, 0, 1.4, 0.12, 2.1, mat('#ffb38a', { rough: 0.5 })); g.cab = cab;
  if (o.box) { const b = container(g, { ...o.box, at: [-1.0, 0.9, 0] }); g.load = b; }
  if (o.van) { const v = group(g, -1.0, 0.9, 0); box(v, 0, 0, 0, 4.6, 2.3, 2.2, mat('#f4f2ec', { tex: 'ribs', bump: 0.8, rough: 0.5 })); const doors = []; for (const sd of [-1, 1]) { const d = group(v, -2.3, 0.05, sd * 1.1); box(d, 0, 0, -sd * 0.55, 0.05, 2.2, 1.1, mat('#e4e1da', { rough: 0.5 })); doors.push([d, sd]); } box(v, -2.1, 0.06, 0, 0.3, 0.05, 2.1, mat('#8a8f96', { rough: 0.6 })); g.doors = (k) => doors.forEach(([d, sd]) => { d.rotation.y = sd * k * 1.9; }); }
  g.tick = () => {}; return g; }
// a straddle carrier: four tall legs on wheels, a frame on top and a cab, which stands over one box and lifts it
export function carrier(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.name = 'straddle carrier'; g.userData.kind = 'carrier';
  const TR = mat(o.trim || '#7f5ac2', { clear: true, rough: 0.3 }), WH = mat('#f4f2ec', { clear: true, rough: 0.3 }), H = 6.6;
  for (const sx of [-1, 1]) { box(g, sx * 2.5, 0.9, 0, 0.5, 0.5, 3.6, WH); for (const sz of [-1, 1]) { box(g, sx * 2.5, 1.2, sz * 1.5, 0.36, H - 1.2, 0.36, TR); cyl(g, sx * 2.5, 0.45, sz * 1.5, 0.45, 0.4, RUB, { rx: Math.PI / 2, seg: 16 }); } }
  for (const sz of [-1, 1]) box(g, 0, H - 0.3, sz * 1.5, 5.4, 0.5, 0.5, WH); box(g, 0, H, 0, 5.4, 0.3, 3.4, WH);
  const spreader = group(g, 0, H - 1.0, 0); box(spreader, 0, 0, 0, BOX.l - 0.2, 0.18, BOX.w + 0.2, mat('#3a3f48', { rough: 0.5, metal: 0.5 })); g.spreader = spreader;
  const cab = group(g, 1.6, H + 0.3, 1.2); box(cab, 0, 0, 0, 1.4, 1.3, 1.2, WH); box(cab, 0.71, 0.3, 0, 0.02, 0.8, 1.0, mat('#203048', { rough: 0.06, metal: 0.3 }), { cast: false }); g.cab = cab; g.seat = new THREE.Vector3(1.6, H + 0.3, 1.2);
  const lamp = ball(g, -2.5, H + 0.3, 1.5, 0.12, new THREE.MeshStandardMaterial({ color: '#ffd2b0', emissive: '#ff9a5a', emissiveIntensity: 1.5 }), { cast: false });
  g.carry = (b) => { if (b) { spreader.add(b); b.position.set(0, -BOX.h - 0.05, 0); b.rotation.set(0, 0, 0); } return g; };
  g.tick = (t) => { lamp.material.emissiveIntensity = 0.6 + Math.max(0, Math.sin(t * 3)) * 2; }; return g; }
export function wagon(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.userData.kind = 'wagon'; box(g, 0, 0.35, 0, BOX.l + 0.4, 0.25, BOX.w + 0.2, mat('#3a3f48', { rough: 0.5, metal: 0.4 })); for (const x of [-2, 2]) for (const sd of [-1, 1]) cyl(g, x, 0.25, sd * 1.0, 0.25, 0.14, STEEL, { rx: Math.PI / 2 }); g.tick = () => {}; return g; }
