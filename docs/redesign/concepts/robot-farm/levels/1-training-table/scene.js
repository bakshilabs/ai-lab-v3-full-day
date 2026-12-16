// The place of Training Table: inside the red barn of the shared farm at 7:30 on the summer morning, at the near side of a long table.
// The barn, the light, the people, the robot, the animals and the tomatoes all come from ../../farm/. What this file builds itself is
// what the brief says each level builds: the table, Pip's picture book, the crate of tomatoes to choose from, the belt with its control box,
// the three crates and the plank, and a little dressing of the barn (hay bales, hanging tools, a beam for the swallows). It decides nothing
// about the play; level.js does that.
//
// Everything here is laid out in the camera's own terms: u is metres to the right of the camera's line of sight, v is metres in front of
// the camera, and y is the height above the barn floor. R is a group standing under the camera and turned to face it, so that a point
// (u, y, v) is R's local point (u, y, -v), and anything built in R faces the camera.
//
// The layout was found by measuring pictures: the four small tomatoes sit in the front row of the crate, nearest the child, so that every
// tomato in the crate is at least 56 pixels across at 1280 by 720; the book is in the middle under Pip; the belt runs between the book and
// the three crates; and the crates stand tilted at the right, under the robot's eye window.
import { THREE, mat, box, cyl, ball, rbox, group, sign, hash, canvasTex } from '../../farm/mats.js';
import { farmScene, farmCamera, buildFarm } from '../../farm/farm.js';
import { robot } from '../../farm/robots.js';
import { person, dog, hen, cat, swallow } from '../../farm/folk.js';
import { tomato, pepper } from '../../farm/produce.js';

// the camera: the postcard's camera moved 2 metres towards the open doors, raised to a standing child's eyes and widened a little, so that
// the doors and their light, the whole table and the three crates are in the picture (QUESTIONS.md 1)
export const CX = -10.5, CZ = -18.75, EYE_Y = 1.3;
export const CAMERA = { eye: [CX - 0.1, EYE_Y, CZ - 0.38], at: [CX - 0.24, 0.9, CZ + 4], fov: 46 };
export const TABLE_Y = 0.8;
// the button yellow of the level kit, for the plates and the headings while something is held (yellow means clickable)
export const SUN = '#ffd257';
export const INK = '#2b3a55';

const WOOD = mat('#9a6a42', { tex: 'planks', rough: 0.82, bump: 1.4 }), WOOD_B = mat('#a3734a', { tex: 'planks', rough: 0.8, bump: 1.4 }), WOOD_D = mat('#6e4a2e', { tex: 'planks', rough: 0.86, bump: 1.2 }), WOOD_L = mat('#c49a66', { tex: 'planks', rough: 0.8, bump: 1 });
const PAPER = mat('#f3ead6', { rough: 0.92 }), GREEN = mat('#3f6e58', { rough: 0.5, metal: 0.25, clear: true }), STEEL = mat('#8b9096', { rough: 0.3, metal: 0.8 });
const STRAW = mat('#c9a865', { tex: 'straw', rough: 0.95, bump: 1.2 }), CRATE = mat('#b88a58', { tex: 'planks', rough: 0.85, bump: 1.2 });

// the heading of each label, and the colour of its ribbon (a ribbon is never the only sign: the word is always beside it)
export const LABELS = ['Ripe', 'Not ripe yet', 'Rotten'];
export const RIBBON = { Ripe: '#c8402f', 'Not ripe yet': '#5e9a3a', Rotten: '#7a5638' };

// a painted board that faces the camera: a word on paper with a ribbon of its label's colour; lit = the button yellow (only when it can be clicked)
function wordBoard(parent, text0, w, h, ribbon) {
  const cur = { text: text0 };   // (backlog plan 3.2) a board's words can be changed: Kit's book and crates use the same boards
  const face = canvasTex(512, Math.round(512 * h / w), () => {}, { clamp: true }), c = face.userData.canvas, H = c.height;
  const m = new THREE.MeshStandardMaterial({ map: face, roughness: 0.85 }); const board = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.02), [WOOD_D, WOOD_D, WOOD_D, WOOD_D, m, WOOD_D]); board.castShadow = true; parent.add(board);
  const draw = (lit) => { const text = cur.text; const x = c.getContext('2d'); x.fillStyle = lit ? SUN : '#f4ecd8'; x.fillRect(0, 0, 512, H); x.strokeStyle = INK; x.lineWidth = lit ? 16 : 8; x.strokeRect(6, 6, 500, H - 12);
    if (ribbon) { x.fillStyle = ribbon; x.fillRect(22, 24, 24, H - 48); }
    // the words as large as the board allows; a board taller than wide enough for one line puts a long name on two lines ("Not ripe / yet")
    const room = ribbon ? 410 : 460, cx = ribbon ? 278 : 256, F = (n) => `800 ${n}px Bricolage Grotesque, Georgia, serif`;
    let lines = [text], fs = Math.round(H * 0.6); x.font = F(fs); while (x.measureText(text).width > room && fs > 30) { fs -= 3; x.font = F(fs); }
    if (H / 512 > 0.42 && text.includes(' ')) { const cut = text.lastIndexOf(' '), two = [text.slice(0, cut), text.slice(cut + 1)]; let f2 = Math.round(H * 0.4); x.font = F(f2); while (Math.max(...two.map((t) => x.measureText(t).width)) > room && f2 > 30) { f2 -= 3; x.font = F(f2); } if (f2 > fs) { lines = two; fs = f2; } }
    x.font = F(fs); x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle'; lines.forEach((t, i) => x.fillText(t, cx, H / 2 + 4 + (i - (lines.length - 1) / 2) * fs * 1.02)); face.needsUpdate = true;
    m.emissive = new THREE.Color(lit ? '#6a5410' : '#000'); m.emissiveIntensity = lit ? 0.7 : 0; };
  draw(false); return { board, draw, setText: (t) => { cur.text = t; draw(false); } };
}

export function buildPlace() {
  const s = farmScene(7.5, { half: 12, centre: [CX - 0.6, 0, CZ + 3.5] });
  farmCamera(s, { ...CAMERA, near: 0.05 });
  // composed for a 1280 by 720 window, whose picture is 2.4 times as wide as it is high: a narrower window widens the view instead of cutting
  // off the crate of tomatoes, Nell and Grandad Joe
  s.minAspect = 2.4; s.bloom = 0.55;
  const farm = buildFarm(s, { season: 'summer', time: 7.5, near: [CX, CZ + 3] });
  farm.shafts(1); farm.setClock(7, 30);
  const R = group(s.g, CX, 0, CZ, Math.PI); R.updateMatrixWorld(true);
  const at = (u, y, v) => [u, y, -v];
  // a tilted thing turns about its middle, so it is lifted by as much as its front edge would sink into the table
  const lift = (d, a) => (d / 2) * Math.sin(a) + 0.005;

  // ---- the long table ---------------------------------------------------------------------------------------------------------------------
  const T = { u0: -1.46, u1: 2.0, v0: 0.45, v1: 2.06 };
  { const g = group(R); const w = T.u1 - T.u0, d = T.v1 - T.v0, cu = (T.u0 + T.u1) / 2;
    for (let i = 0; i < 6; i++) box(g, cu, TABLE_Y - 0.07, -(T.v0 + d * (i + 0.5) / 6), w, 0.07, d / 6 - 0.008, i % 2 ? WOOD : WOOD_B, { tile: 0.9 });
    box(g, cu, TABLE_Y - 0.17, -T.v0 - 0.04, w - 0.1, 0.1, 0.05, WOOD_D); box(g, cu, TABLE_Y - 0.17, -T.v1 + 0.04, w - 0.1, 0.1, 0.05, WOOD_D);
    for (const u of [T.u0 + 0.1, T.u1 - 0.1]) for (const v of [T.v0 + 0.1, T.v1 - 0.1]) box(g, u, 0, -v, 0.09, TABLE_Y - 0.07, 0.09, WOOD_D); }

  // ---- the crate of tomatoes to choose from: tilted towards the child, sixteen yellow plates in four rows ---------------------------------
  const TR = { w: 0.76, d: 0.66, a: 0.45 };
  const tray = group(R, -0.6, TABLE_Y + lift(TR.d, TR.a), -1.14); tray.rotation.x = TR.a;
  { box(tray, 0, 0, 0, TR.w, 0.025, TR.d, CRATE); box(tray, 0, 0, TR.d / 2, TR.w + 0.03, 0.05, 0.025, CRATE); box(tray, 0, 0, -TR.d / 2, TR.w + 0.03, 0.1, 0.025, CRATE); for (const sx of [-1, 1]) box(tray, sx * TR.w / 2, 0, 0, 0.025, 0.09, TR.d, CRATE);
    box(R, -0.6, TABLE_Y, -1.44, TR.w - 0.08, 2 * lift(TR.d, TR.a), 0.08, WOOD_D); }   // the prop under the back edge that tilts it
  const traySlots = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) traySlots.push([-0.27 + c * 0.18, 0.025, 0.24 - r * 0.16]);

  // ---- Pip's picture book: a board lying on the table with pockets, and three painted headings standing along its back edge ---------------
  // The page is ruled into three columns, one under each heading, so that the label of every example can be read from the heading above it
  // (no word has to fit inside a pocket). The empty pockets wait in a row along the near edge; a tomato placed on a heading takes the
  // next empty pocket up into that heading's column (QUESTIONS.md).
  const BOOK = { w: 0.64, d: 0.6, a: 0.26, cols: [-0.215, 0, 0.215], pocket: [0.068, 0.1] };
  const book = group(R, 0.15, TABLE_Y + lift(BOOK.d + 0.06, BOOK.a), -1.25); book.rotation.x = BOOK.a;
  box(R, 0.15, TABLE_Y, -1.54, 0.56, 2 * lift(BOOK.d + 0.06, BOOK.a) - 0.01, 0.05, WOOD_D);   // the strip under its back edge
  box(book, 0, 0, 0, BOOK.w + 0.06, 0.035, BOOK.d + 0.06, mat('#3f5a7a', { rough: 0.7, bump: 0.4, tex: 'planks' }));   // the cover
  box(book, 0, 0.035, 0, BOOK.w, 0.012, BOOK.d, PAPER);   // the paper
  const RULE = mat('#c9b98f', { rough: 0.9 });
  for (const x of [-0.1075, 0.1075]) box(book, x, 0.047, -0.08, 0.008, 0.003, 0.44, RULE, { cast: false });   // the rules between the columns
  box(book, 0, 0.047, 0.15, BOOK.w - 0.04, 0.003, 0.008, RULE, { cast: false });   // the line above the row of empty pockets
  // where the k-th of n examples under heading c lies: two across, rows closing up when a column holds more than eight
  const pageAt = (c, k, n) => { const rows = Math.max(4, Math.ceil(n / 2)), sp = rows <= 4 ? 0.108 : 0.324 / (rows - 1); return [BOOK.cols[c] + (k % 2 ? 0.053 : -0.053), 0.047, -0.2 + Math.floor(k / 2) * sp]; };
  // the eight empty pockets along the near edge, and the four more that Grandad Joe slides onto the end of the book in part two
  const emptyAt = (i) => (i < 8 ? [-0.2625 + i * 0.075, 0.047, 0.22] : [-0.1125 + (i - 8) * 0.075, 0.047, 0.4]);
  const POCKET = mat('#e2d6b8', { rough: 0.95 }), EDGE = mat('#b09a6a', { rough: 0.9 });
  const pocket = (p) => { const g = group(p); box(g, 0, 0, 0, BOOK.pocket[0], 0.005, BOOK.pocket[1], POCKET, { cast: false }); for (const sz of [-1, 1]) box(g, 0, 0, sz * BOOK.pocket[1] / 2, BOOK.pocket[0], 0.01, 0.008, EDGE, { cast: false }); for (const sx of [-1, 1]) box(g, sx * BOOK.pocket[0] / 2, 0, 0, 0.008, 0.01, BOOK.pocket[1], EDGE, { cast: false }); return g; };
  const ext = group(null); { box(ext, 0, 0, 0.4, 0.38, 0.035, 0.16, mat('#3f5a7a', { rough: 0.7 })); box(ext, 0, 0.035, 0.4, 0.34, 0.012, 0.14, PAPER); }
  const pockets = []; for (let i = 0; i < 12; i++) { const p = pocket(i < 8 ? book : ext); p.position.set(...emptyAt(i)); pockets.push(p); }
  // the three headings: painted boards on little posts along the back edge of the book; they glow yellow only while a tomato is held
  // (repair round, 7 December: the boards are larger and stand a little wider apart than the columns, so that their words can be read;
  // "Not ripe yet" goes on two lines. Each still stands over its own column.)
  const headings = LABELS.map((lab, i) => { const g = group(book, [-0.268, 0, 0.268][i], 0.035, -BOOK.d / 2 - 0.03); g.rotation.x = -BOOK.a;
    const wb = wordBoard(g, lab, 0.255, 0.145, RIBBON[lab]); wb.board.position.y = 0.218; for (const sx of [-1, 1]) box(g, sx * 0.08, 0, 0, 0.02, 0.155, 0.02, WOOD_D);
    return { label: lab, group: g, board: wb.board, draw: wb.draw, setText: wb.setText }; });
  const pocketAt = emptyAt;

  // ---- the belt: from the control box at the near right of the table, away past Pip to the three crates ------------------------------
  const BELT = { a: [0.66, 0.92], b: [0.56, 1.94], w: 0.17, y: TABLE_Y + 0.09 };
  const belt = group(R); const beltLen = Math.hypot(BELT.b[0] - BELT.a[0], BELT.b[1] - BELT.a[1]), beltAng = Math.atan2(BELT.b[0] - BELT.a[0], BELT.b[1] - BELT.a[1]);
  const beltTex = canvasTex(64, 256, (x) => { x.fillStyle = '#2c2e30'; x.fillRect(0, 0, 64, 256); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#3a3d40' : '#24262a'; x.fillRect(0, i * 16, 64, 4); } });
  beltTex.wrapS = beltTex.wrapT = THREE.RepeatWrapping; beltTex.repeat.set(1, beltLen * 4);
  { const g = group(belt, (BELT.a[0] + BELT.b[0]) / 2, 0, -(BELT.a[1] + BELT.b[1]) / 2); g.rotation.y = -beltAng;
    box(g, 0, BELT.y - 0.07, 0, BELT.w + 0.06, 0.06, beltLen + 0.08, GREEN); for (const sx of [-1, 1]) box(g, sx * (BELT.w / 2 + 0.025), BELT.y - 0.06, 0, 0.022, 0.085, beltLen + 0.06, GREEN);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(BELT.w, beltLen), new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.75 })); top.rotation.x = -Math.PI / 2; top.position.y = BELT.y + 0.002; top.receiveShadow = true; g.add(top);
    for (const k of [-1, 1]) cyl(g, 0, BELT.y - 0.025, k * beltLen / 2, 0.022, BELT.w + 0.02, STEEL, { rz: Math.PI / 2 });
    for (const sx of [-1, 1]) for (const k of [0.3, -0.45]) box(g, sx * (BELT.w / 2 + 0.02), TABLE_Y, k * beltLen, 0.03, BELT.y - 0.07 - TABLE_Y, 0.03, GREEN); }
  const beltAt = (k) => [BELT.a[0] + (BELT.b[0] - BELT.a[0]) * k, BELT.y + 0.004, -(BELT.a[1] + (BELT.b[1] - BELT.a[1]) * k)];
  // the control box at the near end, where the yellow button "Start the belt" stands
  const ctrl = group(R, 0.94, TABLE_Y, -0.82); { rbox(ctrl, 0, 0, 0, 0.15, 0.13, 0.11, 0.025, GREEN); box(ctrl, 0, 0.13, 0.0, 0.11, 0.01, 0.08, mat('#24302a', { rough: 0.5 })); ball(ctrl, -0.03, 0.145, 0.015, 0.013, mat('#7be08a', { glow: '#59d36a', glowK: 1.4 })); }
  const ctrlTop = [0.94, TABLE_Y + 0.14, -0.82];

  // ---- the three crates at the end of the belt, standing tilted on the table at the right, and the plank "Ask Grandad Joe" ------------------
  // the crates stand in a row along the right of the belt's far half, tilted towards the child; their tilt is kept low enough that
  // Grandad Joe's chest and face stay clear above them
  const CR = { w: 0.3, d: 0.6, h: 0.07, a: 0.72 };
  const crates = LABELS.map((lab, i) => { const cu = 0.84 + i * 0.32, cv = 1.56; const base = group(R, cu, TABLE_Y, -cv); const g = group(base, 0, 0.02 + lift(CR.d, CR.a), 0);
    box(g, 0, 0, 0, CR.w, 0.02, CR.d, CRATE); box(g, 0, 0, CR.d / 2, CR.w + 0.02, 0.045, 0.02, CRATE); box(g, 0, 0, -CR.d / 2, CR.w + 0.02, CR.h, 0.02, CRATE); for (const sx of [-1, 1]) box(g, sx * CR.w / 2, 0, 0, 0.02, 0.055, CR.d, CRATE);
    box(base, 0, 0, -0.26, CR.w - 0.05, 2 * lift(CR.d, CR.a) - 0.02, 0.08, WOOD_D);   // the block under its back edge that tilts it
    // the crate's name, on a low board along its raised back edge, facing the child
    const nb = group(g, 0, CR.h, -CR.d / 2); nb.rotation.x = -CR.a; const wb = wordBoard(nb, lab, 0.305, 0.13, RIBBON[lab]); wb.board.position.y = 0.0;   // larger in the repair round, so it can be read; set lower on 7 Dec so that Grandad Joe's chin and chest show above it
    g.userData.kind = 'crate'; g.rotation.x = CR.a; return { label: lab, base, group: g, slots: [], sign: nb, setText: wb.setText }; });
  // two columns of six, filled from the front row
  for (const c of crates) for (let r = 0; r < 6; r++) for (let k = 0; k < 2; k++) c.slots.push([-0.072 + k * 0.144, 0.02, 0.235 - r * 0.094]);
  // the plank "Ask Grandad Joe" stands at the right end of the table, after the three crates, in front of Grandad Joe
  const PL = { w: 0.3, d: 0.34, a: 0.5 };
  // (proud plan, round 2, item 7) the fourth board, "Ask Grandad Joe", is 1.4 times as large and raised (it was at 0.06), so that its bottom edge
  // is above the top rail of the "Rotten" crate where they meet in the picture, and moved right until its left edge is clear of that rail
  const TQ = new URLSearchParams(location.search), PLANK_K = 1.4, PLANK_Y = TQ.has('planky') ? +TQ.get('planky') : 0.11,   /* at 0.17 its top touched "Pip's eye"; at 0.11 it stands 9 pixels under it, clear of the rail */ PLANK_X = TQ.has('plankx') ? +TQ.get('plankx') : 0.16;
  const plank = group(R, 1.86, TABLE_Y + lift(PL.d, PL.a), -1.56); { box(plank, 0, 0, 0, PL.w, 0.03, PL.d, WOOD_L); box(plank, 0, 0, PL.d / 2, PL.w + 0.02, 0.05, 0.02, WOOD_L); const nb = group(plank, 0, 0.03, -PL.d / 2); nb.rotation.x = -PL.a; const wb = wordBoard(nb, 'Ask Grandad Joe', 0.32 * PLANK_K, 0.13 * PLANK_K, null); wb.board.position.y = PLANK_Y; wb.board.position.x = PLANK_X; plank.userData.word = wb;
    box(R, 1.86, TABLE_Y, -1.7, PL.w - 0.06, 2 * lift(PL.d, PL.a) - 0.02, 0.06, WOOD_D); plank.rotation.x = PL.a; }
  const plankSlots = []; for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) plankSlots.push([-0.1 + k * 0.1, 0.03, 0.11 - r * 0.1]); for (let k = 0; k < 3; k++) plankSlots.push([-0.05 + k * 0.1, 0.11, 0.06]);

  // ---- the people, the robot and the animals ----------------------------------------------------------------------------------------------------
  // Pip stands on a low box behind the table, drawn a third larger than on the farm so that it is 280 pixels from the table edge to its lamp (QUESTIONS.md)
  const stand = box(R, 0.08, 0, -2.36, 0.66, 0.36, 0.6, mat('#7a5a3a', { tex: 'planks', rough: 0.9 }), { tile: 1 });
  const pip = robot(R, 'pip', { at: at(0.08, 0.36, 2.36), lamp: 'sure', mood: 'happy', emblem: null }); pip.scale.setScalar(1.35);
  const joe = person(R, 'joe', { at: at(1.42, 0, 2.8), pose: 'stand', mood: 'smile' }); joe.rotation.y = -0.7;
  const nell = person(R, 'nell', { at: at(-3.2, 0, 4.6), pose: 'stand', mood: 'smile' }); nell.rotation.y = 0.6;
  // (backlog plan 3.2) Kit comes in with his peppers in part three; until then he is out of the picture by the doors
  const kit = person(R, 'kit', { at: at(-3.4, 0, 4.9), pose: 'stand', mood: 'smile' }); kit.rotation.y = 0.6; kit.visible = false;
  const biscuit = dog(R, { at: at(-1.25, 0, 1.95) }); biscuit.rotation.y = -0.5;
  // hay bales in the sun by the doors, with Mog asleep on the top one
  for (const [u, y, v, ry] of [[-2.55, 0, 3.7, 0.2], [-2.0, 0, 3.95, -0.1], [-2.3, 0.45, 3.85, 0.05], [3.1, 0, 5.2, 0.3], [3.6, 0, 5.9, -0.2], [3.3, 0.45, 5.5, 0.1]]) { const b = box(R, u, y, -v, 0.85, 0.45, 0.5, STRAW, { tile: 0.5 }); b.rotation.y = ry; }
  const mog = cat(R, { at: at(-2.3, 0.9, 3.85) }); mog.rotation.y = 0.9;
  const pepper = hen(R, { at: at(-3.4, 0, 3.4), name: 'Pepper', colour: '#5a4a3a', phase: 2 }); pepper.rotation.y = 2.2;
  // a beam across the back of the barn for the swallows, and tools hanging on the back wall
  box(R, 1.6, 2.55, -7.95, 5.2, 0.22, 0.22, mat('#6a4a30', { tex: 'bark', rough: 0.9, bump: 1 }));
  const swallows = [0, 1, 2].map((i) => { const b = swallow(R, { at: at(0.6 + i * 0.55, 2.78, 7.95) }); b.rotation.y = i % 2 ? 0.4 : -0.3; return b; });
  { const H = mat('#5a4636', { rough: 0.8 }), M = mat('#8e9499', { rough: 0.35, metal: 0.8 }); for (let i = 0; i < 5; i++) { const u = -1.2 + i * 0.55, g = group(R, u, 1.1, -10.3); g.rotation.z = (hash(i, 9) - 0.5) * 0.1; box(g, 0, 0, 0, 0.04, 1.5, 0.04, H); if (i % 2) for (let k = 0; k < 4; k++) box(g, -0.09 + k * 0.06, -0.25, 0, 0.012, 0.28, 0.012, M); else box(g, 0, -0.12, 0, 0.26, 0.16, 0.02, M); }
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 8, 24), mat('#b8995e', { rough: 0.95 })); coil.position.set(2.0, 1.7, -10.25); R.add(coil); }
  // the crates of the morning stacked by the doors, where Nell brings more
  const stack = group(R, -1.9, 0, -3.05); for (let i = 0; i < 3; i++) { const g = group(stack, (i % 2) * 0.05, i * 0.3, 0); g.rotation.y = (hash(i, 3) - 0.5) * 0.2; box(g, 0, 0, 0, 0.5, 0.28, 0.38, CRATE); }

  // a soft warm light from the doors on the faces, so that they can be read in the cool shadow of the barn
  for (const [u, y, v, c, k, d] of [[-1.8, 1.9, 1.4, '#ffc98a', 6, 9], [0.9, 2.2, 0.2, '#ffe1b8', 2.4, 6]]) { const l = new THREE.PointLight(c, k, d, 1.6); l.position.copy(R.localToWorld(new THREE.Vector3(u, y, -v))); s.g.add(l); }

  s.still = true;   // the camera never moves in this level
  return { s, farm, R, at, lift, T, TR, CR, tray, traySlots, book, BOOK, pocketAt, pageAt, emptyAt, pockets, ext, headings, belt, beltTex, beltAt, BELT, ctrl, ctrlTop, crates, plank, plankSlots, pip, joe, nell, kit, biscuit, mog, pepper, swallows, stand, stack };
}

// a tomato for the scene, from its traits in brain.js, at a size the child can tell apart (the brief asks at least 56 pixels across in the crate)
export const TOM_SCALE = { tray: 1.6, page: 1.15, belt: 1.3, crate: 1.35 };
export function makeTomato(parent, thing, where = 'tray') { const g = (thing.pepper ? pepper : tomato)(parent, thing, { scale: TOM_SCALE[where] }); g.userData.kind = 'tomato'; g.userData.thing = thing; return g; }
// the order of the sixteen tomatoes in the crate to choose from: the four small ones in the front row, nearest the child, and the big ones at the back
export const TRAY_ORDER = ['ripe-small', 'green-small', 'half-small', 'brown-small', 'ripe1', 'green-medium', 'ripe2', 'mouldy-medium', 'ripe3', 'half-medium', 'ripe4', 'brown-medium', 'ripe5', 'ripe-big', 'ripe6', 'green-big'];
