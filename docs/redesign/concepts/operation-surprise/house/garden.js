// The garden and the land round the house (DIRECTION.md section 4, "The house and garden"): the round drive and the gate with its sign and
// bell, Lantern Lane, the brick path, the east lawn with its four sprinklers, the pond and its stepping stones, the patio, the greenhouse,
// the tall clipped hedge round the Sun Room, the apple tree, the vegetable beds, the washing line, the shed and Turbo's hutch; beyond the
// hedge, Robot Farm's fields to the west (with a line of morning mist) and the roofs of Eco Town to the north-east. Also the bakery's van.
import { THREE, M, C, texMat, glassMat, glowMat, airMat } from './mats.js';
import { GARDEN, H, wx, wz } from './layout.js';
import { bw, bp, bl, bt, btp, cyl, ball, grp, rnd, canvasTex } from './parts.js';

export function buildGarden(api, root, colour) {
  const g = grp(root), things = api.things; api.garden = g;
  // the ground: grass all round, a little darker beyond the plot
  bt(g, [-160, 160], [-0.3, -0.02], [-160, 160], texMat('grass', '#6fae52', 'far'), 3, 3, { shadow: false });
  // the plot itself, an oval of brighter lawn (drawn as rows of blocks, so that the edge is stepped like the world map)
  for (let s = 0; s < 42; s += 1) { const k = (s + 0.5 - 21) / 21, half = 27 * Math.sqrt(Math.max(0, 1 - k * k)); if (half < 1) continue; btp(g, [27 - half, 27 + half], [-0.02, 0.0], [s, s + 1], texMat('grass', C.lawn, 'plot'), 3, 3, { shadow: false }); }
  // Lantern Lane, coming south from Farm Road and ending in the round drive
  btp(g, GARDEN.lane.e, [0, 0.03], [GARDEN.lane.s[0], GARDEN.lane.s[1] + 0.6], texMat('pave', '#b4aca0', 'lane'), 2.4, 2.4, { shadow: false });
  const drive = new THREE.Mesh(new THREE.CylinderGeometry(5.4, 5.4, 0.05, 40), texMat('pave', '#e0d6c4', 'drive')); drive.scale.z = 0.62; drive.position.set(wx(27), 0.02, wz(5.5)); drive.receiveShadow = true; g.add(drive);
  // the brick path from the gate to the porch
  btp(g, GARDEN.path.e, [0.0, 0.05], [2.2, 7.4], texMat('brick', '#c27a5a', 'path'), 0.9, 0.9, { shadow: false }).material.map.repeat.set(1, 1);
  // a low hedge along the edge of the plot, with the gate in it; the gate posts, the sign and the bell on a string
  for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2, e = 27 + Math.cos(a) * 26.6, s = 21 + Math.sin(a) * 20.6; if (s < 4 && Math.abs(e - 27) < 3.5) continue; const n = (i + 1) / 64 * Math.PI * 2, e2 = 27 + Math.cos(n) * 26.6, s2 = 21 + Math.sin(n) * 20.6;
    const len = Math.hypot(e2 - e, s2 - s) + 0.4, m = bl(g, wx((e + e2) / 2), 0, wz((s + s2) / 2), 0.9, 1.1, len, texMat('leaf', '#4f8f48', 'hedge')); m.rotation.y = Math.atan2(wx(e2) - wx(e), wz(s2) - wz(s)); }
  { const gate = grp(g, wx(27), 0, wz(2)); for (const x of [-2.3, 2.3]) { bl(gate, x, 0, 0, 0.5, 1.9, 0.5, '#e8e0d0'); bl(gate, x, 1.9, 0, 0.62, 0.14, 0.62, '#d8cfbe'); }
    // the gate's two halves stand open
    for (const sd of [-1, 1]) { const h = grp(gate, sd * 2.0, 0.2, 0); h.rotation.y = sd * 1.3; for (let i = 0; i < 6; i++) bl(h, -sd * (0.15 + i * 0.3), 0, 0, 0.08, 1.2, 0.08, C.teal); bl(h, -sd * 0.85, 1.1, 0, 1.8, 0.1, 0.1, C.teal); bl(h, -sd * 0.85, 0.3, 0, 1.8, 0.1, 0.1, C.teal); }
    // the sign: dark teal letters on cream, on the west post (the direction's words: "Florence's house")
    const tex = canvasTex(512, 128, (x) => { x.fillStyle = '#f6efde'; x.fillRect(0, 0, 512, 128); x.fillStyle = C.teal; x.font = '700 64px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText("Florence's house", 256, 68); });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.5, 0.06), [M('#d8cfbe'), M('#d8cfbe'), M('#d8cfbe'), M('#d8cfbe'), new THREE.MeshLambertMaterial({ map: tex }), M('#d8cfbe')]); sign.position.set(-2.3, 1.45, 0.3); gate.add(sign); api.gateSign = sign;
    const bell = grp(gate, 2.3, 1.55, 0.35); cyl(bell, 0, -0.3, 0, 0.16, 0.26, C.brass, { r2: 0.06 }); bl(bell, 0, -0.95, 0.02, 0.02, 0.7, 0.02, '#e8e0d0', { shadow: false }); things.gateBell = bell; api.gate = gate; }
  // the side gate at the east of the house, in a short white fence, with its motion sensor on the post
  { const [ge, gs] = GARDEN.sideGate.at, fence = grp(g); for (let e = 42.2; e < 52; e += 0.5) { if (Math.abs(e - ge) < 0.9) continue; bl(fence, wx(e), 0, wz(9.3), 0.12, 1.1, 0.12, '#f2ece0'); } bp(fence, [42, 52], [0.75, 0.85], [9.25, 9.35], '#f2ece0');
    const post = grp(g, wx(ge + 0.9), 0, wz(gs)); bl(post, 0, 0, 0, 0.24, 1.5, 0.24, '#e8e0d0'); api.gatePost = post;
    const sg = grp(g, wx(ge - 0.8), 0.1, wz(gs)); sg.rotation.y = 0.9; for (let i = 0; i < 5; i++) bl(sg, 0.16 + i * 0.3, 0, 0, 0.08, 1.0, 0.08, C.teal); bl(sg, 0.76, 0.85, 0, 1.4, 0.08, 0.08, C.teal); api.sideGate = sg; }
  // the east lawn, striped by Munch, with four sprinklers
  { const [e0, e1] = GARDEN.lawn.e, [s0, s1] = GARDEN.lawn.s; for (let i = 0; i < 9; i++) btp(g, [e0 + i, e0 + i + 1], [0.0, 0.03], [s0, s1], texMat('grass', i % 2 ? '#8fd06a' : '#7cc25c', 'stripe' + (i % 2)), 3, 3, { shadow: false });
    api.sprinklers = GARDEN.sprinklers.map(([e, s]) => { const p = grp(g, wx(e), 0, wz(s)); cyl(p, 0, 0, 0, 0.12, 0.35, '#4a5a6a'); const head = grp(p, 0, 0.35, 0); bl(head, 0, 0, 0, 0.1, 0.1, 0.36, C.brass); const spray = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.2, 24, 1, true, 0, Math.PI * 0.6), airMat('#cfeaff', 0.18)); spray.rotation.x = Math.PI / 2; spray.position.set(0, 0.4, 1.4); head.add(spray); spray.visible = false; p.head = head; p.spray = spray; return p; }); }
  // the pond with its stepping stones, and the patio between the pond and the house
  { const [e0, e1] = GARDEN.pond.e, [s0, s1] = GARDEN.pond.s, pond = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.06, 40), new THREE.MeshLambertMaterial({ color: '#4fa2d0', emissive: '#205a8a', emissiveIntensity: 0.2 })); pond.scale.set((e1 - e0) / 2, 1, (s1 - s0) / 2 * 0.9); pond.position.set(wx((e0 + e1) / 2), 0.02, wz((s0 + s1) / 2)); g.add(pond); api.pond = pond;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 40), M('#c9c0ac')); rim.rotation.x = Math.PI / 2; rim.scale.copy(pond.scale).setY(1); rim.scale.z = rim.scale.z; rim.position.copy(pond.position).setY(0.05); g.add(rim);
    api.stones = GARDEN.stones.map(([e, s], i) => { const st = cyl(g, wx(e), 0.02, wz(s), 0.55, 0.14, '#b8b0a2'); st.userData.toy = 'stone'; return st; });
    for (let i = 0; i < 4; i++) { const lp = cyl(g, wx(43 + i * 1.6), 0.07, wz(26 + rnd(i) * 1.2), 0.32, 0.02, '#4fa05a', { shadow: false }); }
    btp(g, GARDEN.patio.e, [0.0, 0.08], GARDEN.patio.s, texMat('pave', '#d8cdb8', 'patio'), 1.4, 1.4, { shadow: false }); }
  // the greenhouse with two sliding doors
  { const [e0, e1] = GARDEN.greenhouse.e, [s0, s1] = GARDEN.greenhouse.s, gh = grp(g), gl = glassMat('#e6f6ee', 0.22), fr = M('#f2f2ee'); api.greenhouse = gh;
    bp(gh, [e0, e1], [0, 0.4], [s0, s1], texMat('brick', '#cfc4b0', 'gh'));
    for (const [es, ss] of [[[e0, e0 + 0.08], [s0, s1]], [[e1 - 0.08, e1], [s0, s1]], [[e0, e1], [s1 - 0.08, s1]]]) bp(gh, es, [0.4, 2.6], ss, gl, { shadow: false }).renderOrder = 2;
    for (let e = e0; e <= e1 + 0.01; e += 1.5) { bp(gh, [e - 0.05, e + 0.05], [0.4, 2.6], [s0 - 0.05, s0 + 0.05], fr); bp(gh, [e - 0.05, e + 0.05], [0.4, 2.6], [s1 - 0.05, s1 + 0.05], fr); }
    for (const side of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(e1 - e0, 0.05, (s1 - s0) / 2 * 1.08), gl); p.position.set(wx((e0 + e1) / 2), 2.95, wz((s0 + s1) / 2 + side * (s1 - s0) / 4)); p.rotation.x = side * 0.38; p.renderOrder = 3; gh.add(p); }
    api.ghDoors = [0, 1].map((i) => { const d = grp(gh, wx(e0 + 1.4 + i * 3.0), 0.4, wz(s0)); bl(d, 0, 0, 0, 1.4, 2.2, 0.06, gl, { shadow: false }); bl(d, 0, 2.1, 0, 1.4, 0.1, 0.1, fr); bl(d, -0.68, 0, 0, 0.08, 2.2, 0.1, fr); bl(d, 0.68, 0, 0, 0.08, 2.2, 0.1, fr); d.userData.x0 = d.position.x; return d; });
    for (let i = 0; i < 5; i++) { const pl = grp(gh, wx(e0 + 0.8 + i * 1.1), 0.4, wz(s1 - 0.7)); cyl(pl, 0, 0, 0, 0.25, 0.4, '#c8743e'); ball(pl, 0, 0.7, 0, 0.36, ['#e0403a', '#4f9a4a', '#f0a03a'][i % 3]); } }
  // the tall clipped hedge behind the Sun Room
  for (const [a, b] of GARDEN.hedge.tall) { const es = [Math.min(a[0], b[0]) - 0.6, Math.max(a[0], b[0]) + 0.6], ss = [Math.min(a[1], b[1]) - 0.6, Math.max(a[1], b[1]) + 0.6]; btp(g, es, [0, 3.6], ss, texMat('leaf', '#3f7d45', 'tall'), 1.2, 1.2); }
  // the apple tree near the drive, whose shadow lies across it in the morning, with red apples
  { const [e, s] = GARDEN.apple, t = grp(g, wx(e), 0, wz(s)); bl(t, 0, 0, 0, 0.5, 2.4, 0.5, '#7a5236'); ball(t, 0, 3.4, 0, 1.9, texMat('leaf', '#4f9a3e', 'apple')); ball(t, 0.9, 3.0, 0.6, 1.3, texMat('leaf', '#5aa646', 'apple2')); ball(t, -0.8, 3.9, -0.3, 1.2, texMat('leaf', '#469038', 'apple3'));
    api.apples = []; for (let i = 0; i < 9; i++) { const a = rnd(i, 4) * Math.PI * 2, ap = ball(t, Math.cos(a) * 1.85, 2.6 + rnd(i, 5) * 1.6, Math.sin(a) * 1.85, 0.16, '#d83a2e', { seg: 10 }); ap.userData.toy = 'apple'; ap.userData.home = ap.position.clone(); api.apples.push(ap); } things.appleTree = t; }
  // the vegetable beds, the washing line, the shed and Turbo's hutch, in the west and south garden
  { const [e0, e1] = GARDEN.beds.e, [s0, s1] = GARDEN.beds.s; for (let i = 0; i < 4; i++) { const ss = [s0 + i * 2.8, s0 + i * 2.8 + 2.0]; btp(g, [e0, e1], [0, 0.35], ss, texMat('board', '#9a6c48', 'bed'), 1, 0.5); bp(g, [e0 + 0.15, e1 - 0.15], [0.35, 0.4], [ss[0] + 0.15, ss[1] - 0.15], '#5a3e2a');
      for (let e = e0 + 0.6; e < e1 - 0.4; e += 0.9) ball(g, wx(e), 0.55, wz(ss[0] + 1.0), 0.32, ['#5aa646', '#7ac05a', '#e0703a', '#4f9a3e'][i], { seg: 8 }); }
    const [[we0, ws], [we1]] = GARDEN.washing; for (const e of [we0, we1]) bl(g, wx(e), 0, wz(ws), 0.14, 2.4, 0.14, '#f2ece0'); bp(g, [we0, we1], [2.3, 2.33], [ws - 0.01, ws + 0.01], '#f2f2ee', { shadow: false });
    api.washing = []; for (let i = 0; i < 5; i++) { const w = grp(g, wx(we0 + 1.2 + i * 1.5), 2.3, wz(ws)); bl(w, 0, -1.0, 0, 0.9, 1.0, 0.04, ['#e0503a', '#5a9ad0', '#ffffff', '#5cbd46', '#f0b0c8'][i], { shadow: true }); w.userData.toy = 'washing'; api.washing.push(w); }
    const shed = grp(g, wx((GARDEN.shed.e[0] + GARDEN.shed.e[1]) / 2), 0, wz((GARDEN.shed.s[0] + GARDEN.shed.s[1]) / 2)); bt(shed, [-2.5, 2.5], [0, 2.4], [-2.5, 2.5], texMat('board', '#7a9a8a', 'shed'), 1, 0.4); bl(shed, 0, 2.4, 0, 5.6, 0.3, 5.6, '#5b6f93'); bl(shed, 0, 0, 2.52, 1.2, 2.0, 0.06, '#5a6a6a');
    const hutch = grp(g, wx(GARDEN.hutch[0]), 0, wz(GARDEN.hutch[1])); bl(hutch, 0, 0, 0, 1.6, 0.9, 1.2, '#b88a5a'); bl(hutch, 0, 0.9, 0, 1.8, 0.14, 1.4, '#7a5236'); bl(hutch, 0, 0.1, 0.61, 0.6, 0.5, 0.02, '#3a2a1c', { shadow: false }); }
  // beyond the hedge: Robot Farm's fields to the west, with the last line of morning mist, and Eco Town's roofs to the north-east
  { // in plan units the fields lie west of the plot (east below 0), in long rows of crops
    for (let i = 0; i < 14; i++) { const s = -20 + i * 5; bp(g, [-80, -3.5], [0.0, 0.1 + (i % 2) * 0.16], [s, s + 2.6], i % 3 === 0 ? '#c4a858' : i % 3 === 1 ? '#86a646' : '#9ab650', { shadow: false }); }
    api.mist = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(70, 1.6 + i * 0.3, 10), airMat('#fbf4ea', 0.16)); m.userData.op = 0.16; m.position.set(wx(-40), 0.9 + i * 0.5, wz(-10 + i * 12)); g.add(m); api.mist.push(m); }
    // a few of Eco Town's houses far away to the north-east, with the block roofs of the other games
    for (let i = 0; i < 16; i++) { const e = 70 + (i % 4) * 9 + rnd(i) * 3, s = -40 + Math.floor(i / 4) * 9 + rnd(i, 2) * 3, h = 3 + rnd(i, 3) * 3; const hs = grp(g, wx(e), 0, wz(s)); bl(hs, 0, 0, 0, 5, h, 5, '#f4efe4'); bl(hs, 0, h, 0, 5.6, 0.8, 5.6, ['#d2553a', '#3f78b5', '#2e9b5a', '#5b6f93'][i % 4]); bl(hs, 0, h + 0.8, 0, 3.6, 0.7, 3.6, ['#d2553a', '#3f78b5', '#2e9b5a', '#5b6f93'][i % 4]); }
    for (let i = 0; i < 22; i++) { const e = -8 + rnd(i, 9) * 70, s = -14 - rnd(i, 8) * 30; if (e > 22 && e < 32) continue; const t = grp(g, wx(e), 0, wz(s)); bl(t, 0, 0, 0, 0.4, 1.6, 0.4, '#7a5236'); ball(t, 0, 2.6, 0, 1.4 + rnd(i) * 0.6, texMat('leaf', '#4a8a40', 'far')); } }

  // ---- the bakery's van: small and electric, cream with a pink stripe and a honeycomb, its cold cupboard humming, the tall white cake box inside -----
  { const van = grp(g, wx(33.2), 0, wz(5.4), 0.1); api.van = van;
    bl(van, 0, 0.5, 0, 2.3, 1.9, 4.6, '#f6efe2'); bl(van, 0, 2.4, -0.2, 2.2, 0.5, 4.0, '#f6efe2'); bl(van, 0, 0.5, 2.3, 2.2, 1.1, 0.4, '#f6efe2'); bl(van, 0, 1.6, 1.95, 2.1, 0.9, 0.5, glassMat('#cfe6f0', 0.65));
    bl(van, 0, 1.25, 0, 2.34, 0.32, 4.62, '#ff86b0'); for (let i = 0; i < 4; i++) bl(van, 1.17, 1.85 + (i % 2) * 0.26, -1.2 + i * 0.55, 0.02, 0.22, 0.22, '#f2c35a', { shadow: false });
    for (const [x, z] of [[-1.05, -1.5], [1.05, -1.5], [-1.05, 1.5], [1.05, 1.5]]) { const w = cyl(van, x, 0, z, 0.48, 0.28, '#24262c'); w.rotation.z = Math.PI / 2; w.position.y = 0.48; }
    // the side window shows the cake box on board, and the cold cupboard at the back stands open
    bl(van, -1.16, 1.6, -0.6, 0.02, 0.9, 1.4, glassMat('#cfe6f0', 0.45), { shadow: false }); const box = grp(van, -0.3, 0.6, -0.6); bl(box, 0, 0, 0, 0.9, 1.4, 0.9, '#fdfcf8'); bl(box, -0.452, 0.6, 0, 0.01, 0.5, 0.5, glassMat('#e6f4f8', 0.8), { shadow: false }); api.vanBox = box;
    const door = grp(van, -1.15, 0.6, -2.3); door.rotation.y = -1.6; bl(door, 0, 0, 0.0, 0.08, 2.1, 1.1, '#f6efe2'); api.vanDoor = door;
    bl(van, 0, 0.6, -2.0, 1.8, 1.8, 0.5, '#e6eef2'); bl(van, 0.5, 1.8, -2.24, 0.3, 0.12, 0.02, glowMat('#8fe0f0', 1.2), { shadow: false }); }
}
