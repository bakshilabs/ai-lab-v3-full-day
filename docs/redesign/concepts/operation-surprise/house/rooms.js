// The furniture of every room (DIRECTION.md section 4): the sofa, the piano and Granny Wren's knitting chair; the hall's coat pegs, table,
// clock and glass panels; the kitchen's worktop, oven and copper pans; the library's dark shelves; the pantry's jars; the garage's car and
// bicycles; the rooms upstairs; and the Sun Room's long table, old cold cabinet and record player. It also holds the party things that the
// levels add to the Sun Room one by one (api.dress), and the shaft of light in the hall (api.shaft).
import { THREE, M, C, texMat, glassMat, glowMat, flat, airMat } from './mats.js';
import { H, SUN_ROOM, PARTY, wx, wz } from './layout.js';
import { bp, bl, btp, cyl, ball, grp, rnd, canvasTex } from './parts.js';

const y0 = H.f0, y1 = H.f1;
// a group standing on a floor at a plan point, turned by ry (0 faces north, towards the front)
const at = (g, e, s, y, ry = 0) => grp(g, wx(e), y, wz(s), ry);
const wood = '#a8754a', dark = '#5a3b28', cream = '#f2e8d4';

export function furnish(api, g0, g1, colour) {
  const things = (api.things = {});
  // ---- the living room: dusty rose, with a sofa, the piano, Granny Wren's knitting chair, a striped rug and a tall bookshelf -------------
  { const rug = btp(g0, [14.5, 19.5], [y0, y0 + 0.03], [12.5, 16.5], texMat('stripe', '#d98a6e', 'rug'), 1.2, 1, { shadow: false });
    const sofa = at(g0, 13.6, 14.5, y0, Math.PI / 2); bl(sofa, 0, 0, 0, 3.6, 0.55, 1.2, '#3f7f8f'); bl(sofa, 0, 0.55, -0.45, 3.6, 0.8, 0.35, '#3f7f8f'); for (const x of [-1.65, 1.65]) bl(sofa, x, 0.55, 0, 0.3, 0.35, 1.2, '#356f7e');
    for (const x of [-0.9, 0.9]) { const c = bl(sofa, x, 0.55, 0.05, 1.5, 0.22, 0.9, '#4a92a2'); c.userData.toy = 'cushion'; (things.cushions = things.cushions || []).push(c); } things.sofa = sofa;
    // the sofa lamp: a brass stand with a pleated shade
    const sl = at(g0, 13.4, 16.8, y0); cyl(sl, 0, 0, 0, 0.25, 0.08, C.brass); cyl(sl, 0, 0.08, 0, 0.04, 1.7, C.brass); cyl(sl, 0, 1.55, 0, 0.45, 0.5, '#f6e6c4', { r2: 0.28 }); things.sofaLamp = sl;
    const pn = at(g0, 20.8, 10.6, y0, -Math.PI / 2); bl(pn, 0, 0, 0, 2.4, 1.6, 0.8, '#3a2418'); bl(pn, 0, 0.95, 0.45, 2.2, 0.1, 0.35, '#f7f3ea'); for (let i = 0; i < 14; i++) bl(pn, -1.0 + i * 0.155, 1.05, 0.52, 0.06, 0.04, 0.16, '#1f1a18', { shadow: false }); bl(pn, 0, 0, 0.8, 1.0, 0.5, 0.45, '#3a2418'); things.piano = pn;
    // Granny Wren's knitting chair: a green wing chair with a basket of wool beside it
    const ch = at(g0, 15.0, 10.6, y0, 0.5); bl(ch, 0, 0, 0, 1.2, 0.55, 1.1, '#4f7d4a'); bl(ch, 0, 0.55, -0.45, 1.2, 1.2, 0.25, '#4f7d4a'); for (const x of [-0.55, 0.55]) bl(ch, x, 0.55, -0.1, 0.18, 0.5, 0.9, '#46703f'); things.knittingChair = ch;
    const bk = at(g0, 16.6, 10.4, y0); cyl(bk, 0, 0, 0, 0.38, 0.45, '#b98a4e', { r2: 0.42 }); for (const [x, z, c] of [[-0.12, 0.05, '#e0607e'], [0.15, -0.08, '#6f9fe0'], [0.02, 0.16, '#f0c27a']]) ball(bk, x, 0.5, z, 0.16, c);
    const shelf = at(g0, 12.35, 11.0, y0, Math.PI / 2); bl(shelf, 0, 0, 0, 2.4, 3.0, 0.5, dark); for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) bl(shelf, -1.0 + i * 0.24, 0.3 + r * 0.7, 0.1, 0.16, 0.45 + rnd(i, r) * 0.15, 0.3, ['#7a2f3a', '#2f5a7a', '#3f6a3a', '#a8683a', '#c9a87a'][(i + r) % 5], { shadow: false });
    // a plant by the window
    const pl = at(g0, 21.0, 16.9, y0); cyl(pl, 0, 0, 0, 0.35, 0.6, '#c8743e', { r2: 0.42 }); ball(pl, 0, 1.0, 0, 0.55, texMat('leaf', '#4f9a4a', 'pl')); ball(pl, 0.2, 1.45, 0.1, 0.4, texMat('leaf', '#5aa64f', 'pl2')); }

  // ---- the hall: pale blue, the coat pegs, a hall table, the clock, and glass panels at the back that show the parcel tubes --------------
  { bp(g0, [22.4, 31.6], [y0, y0 + 0.03], [12.2, 16.8], texMat('stripe', '#c9a46a', 'hallrug'), { shadow: false });
    // coat pegs on the east wall near the front door, with coats
    const pegs = at(g0, 31.8, 11.6, y0, -Math.PI / 2); bl(pegs, 0, 2.3, 0, 2.6, 0.18, 0.12, wood); const coats = [];
    for (let i = 0; i < 6; i++) { const x = -1.1 + i * 0.44; bl(pegs, x, 2.32, 0.1, 0.06, 0.06, 0.18, C.brass, { shadow: false }); const c = bl(pegs, x, 1.15, 0.18, 0.36, 1.15, 0.22, ['#2f5a8a', '#a8463a', '#3f7a4a', '#7a5a9a', '#c98a3a', '#4a4a5a'][i]); c.visible = i < 3; coats.push(c); }
    things.coats = coats; api.setCoats = (n) => coats.forEach((c, i) => (c.visible = i < n));
    // the hall table near the stairs, with a vase and a bowl for keys
    const tb = at(g0, 29.6, 16.9, y0); bl(tb, 0, 0.95, 0, 2.2, 0.12, 0.7, wood); for (const [x, z] of [[-1, -0.28], [1, -0.28], [-1, 0.28], [1, 0.28]]) bl(tb, x, 0, z, 0.1, 0.95, 0.1, dark); cyl(tb, -0.6, 1.07, 0, 0.14, 0.5, '#5a8fc0'); ball(tb, -0.6, 1.7, 0, 0.26, '#f08aa0'); things.hallTable = tb;
    // the hall clock: digital figures on the wall above the living-room door side; hidden unless a level shows it (api.clock)
    const clockTex = canvasTex(256, 96, () => {}), cl = at(g0, 27, 9.2, y0 + 2.95); const face = bl(cl, 0, 0, 0, 1.8, 0.62, 0.08, M('#2a3048'), { shadow: false });
    const fig = new THREE.Mesh(new THREE.PlaneGeometry(1.62, 0.52), new THREE.MeshBasicMaterial({ map: clockTex, toneMapped: false })); fig.position.set(0, 0.31, -0.05); fig.rotation.y = Math.PI; cl.add(fig); cl.visible = false;
    api.clock = (text, o = {}) => { if (text == null) { cl.visible = false; return; } cl.visible = true; const cx = clockTex.image.getContext('2d'); cx.fillStyle = '#1a2036'; cx.fillRect(0, 0, 256, 96); cx.fillStyle = '#9ff0c8'; cx.font = '700 70px ui-monospace, Menlo, monospace'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, 128, 52); clockTex.needsUpdate = true;
      if (o.at) cl.position.set(...o.at); };
    things.clock = cl;
    // the glass panels in the back wall of the hall, behind which the parcel tubes can be seen
    for (const e of [29.0, 30.6]) bp(g0, [e - 0.6, e + 0.6], [y0 + 0.6, y0 + 2.6], [17.83, 17.86], glassMat('#bfe6f0', 0.25), { shadow: false });
    // the tall shaft of light from the stair window (strongest at three o'clock; sky.js sets it)
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.9, 8.2, 16, 1, true), airMat('#ffe9b8', 0.14)); sh.position.set(wx(26.8), y0 + 3.8, wz(12.4)); sh.rotation.z = -0.42; sh.rotation.x = 0.18; g0.add(sh); api.shaft = sh;
    // the old telephone on the wall, which is not connected to Nook
    const ph = at(g0, 22.3, 16.2, y0 + 1.3, Math.PI / 2); bl(ph, 0, 0, 0, 0.5, 0.7, 0.18, '#7a2a2a'); bl(ph, 0, 0.5, 0.12, 0.6, 0.14, 0.14, '#2a1a1a'); things.oldPhone = ph; }

  // ---- the kitchen: sage, with the worktop along the east wall under the window, the oven, copper pans, Frosty's place and Ladle's rail -----
  { const top = '#e9e2d4', cup = '#5f8a74';
    btp(g0, [40.6, 41.85], [y0, y0 + 1.05], [10.2, 17.85], texMat('board', cup, 'kcup'), 1.2, 1); bp(g0, [40.45, 41.85], [y0 + 1.05, y0 + 1.15], [10.1, 17.85], top);
    btp(g0, [32.15, 39.6], [y0, y0 + 1.05], [17.0, 17.85], texMat('board', cup, 'kcup2'), 1.2, 1); bp(g0, [32.15, 39.6], [y0 + 1.05, y0 + 1.15], [16.9, 17.85], top);
    // the oven in the worktop, with a lit window, and the hob
    bp(g0, [40.55, 40.62], [y0 + 0.2, y0 + 0.9], [14.4, 15.6], M('#2a2a2e')); const ow = bp(g0, [40.5, 40.56], [y0 + 0.32, y0 + 0.78], [14.55, 15.45], glowMat('#ffb060', 0.7), { shadow: false }); things.ovenWindow = ow;
    for (const s of [14.6, 15.4]) cyl(g0, wx(41.15), y0 + 1.15, wz(s), 0.22, 0.03, '#3a3a3e');
    // the sink under the window
    bp(g0, [40.9, 41.6], [y0 + 1.1, y0 + 1.16], [12.3, 13.7], M('#c9d2d6')); const tapK = at(g0, 41.65, 13.0, y0 + 1.15); cyl(tapK, 0, 0, 0, 0.05, 0.45, C.brass); bl(tapK, -0.15, 0.4, 0, 0.35, 0.06, 0.06, C.brass); things.kitchenTap = tapK;
    // copper pans on a rail over the worktop
    const pr = at(g0, 40.2, 16.0, y0 + 2.75); bl(pr, 0, 0, 0, 0.06, 0.06, 3.2, C.brass, { ry: 0 }); things.pans = [];
    for (let i = 0; i < 4; i++) { const p = grp(pr, 0, 0, -1.2 + i * 0.8); cyl(p, 0, -0.42, 0, 0.03, 0.42, '#3a2a1a'); const pan = cyl(p, 0, -0.62, 0, 0.26 + i * 0.03, 0.22, C.copper); things.pans.push(p); }
    // shelves of jars on the south wall, the kitchen table's corner, a bread board, a bowl of lemons and Granny Wren's mixing bowl
    bp(g0, [33, 39.4], [y0 + 2.2, y0 + 2.28], [17.4, 17.85], wood); for (let i = 0; i < 9; i++) cyl(g0, wx(33.4 + i * 0.7), y0 + 2.28, wz(17.62), 0.17, 0.4 + rnd(i) * 0.2, glassMat(['#f0c080', '#c0e0a0', '#e0a0b0', '#a0c8e8'][i % 4], 0.75), { shadow: false });
    const bowl = at(g0, 39.0, 16.9, y0 + 1.15); cyl(bowl, 0, 0, 0, 0.42, 0.4, '#f4f0e6', { r2: 0.25 }); cyl(bowl, 0, 0.32, 0, 0.36, 0.06, '#f6e2b0'); things.mixingBowl = bowl;
    const fruit = at(g0, 41.15, 11.0, y0 + 1.15); cyl(fruit, 0, 0, 0, 0.36, 0.14, '#2f5a6a', { r2: 0.25 }); for (const [x, z] of [[-0.1, 0.05], [0.12, -0.06], [0.02, -0.12]]) ball(fruit, x, 0.2, z, 0.12, '#f2d04a');
    // the delivery bay: a shelf inside the hatch
    bp(g0, [33.4, 35.8], [y0 + 0.86, y0 + 0.92], [9.15, 10.4], M('#a87a4c')); }

  // ---- the guest room: a bed (Uncle Ravi sleeps here in the morning), a wardrobe and a rug ---------------------------------------------
  { const bed = at(g0, 15.0, 24.8, y0, Math.PI); bl(bed, 0, 0, 0, 2.4, 0.55, 3.6, '#8a6040'); bl(bed, 0, 0.55, 0, 2.3, 0.25, 3.4, '#f4f0ea'); bl(bed, 0, 0.8, 0.4, 2.35, 0.12, 2.4, '#7f6fb0'); bl(bed, 0, 0.8, -1.3, 1.6, 0.22, 0.6, '#ffffff'); bl(bed, 0, 0, -1.8, 2.4, 1.3, 0.14, '#8a6040'); things.guestBed = bed;
    const wd = at(g0, 19.4, 20.4, y0, -Math.PI / 2); bl(wd, 0, 0, 0, 2.0, 3.0, 0.8, '#9a6c48'); bl(wd, 0, 0.2, 0.41, 0.06, 2.6, 0.02, '#7a5236', { shadow: false });
    btp(g0, [13.4, 17.6], [y0, y0 + 0.03], [19.6, 22.6], texMat('stripe', '#9a8ac8', 'guestrug'), 1.2, 1, { shadow: false }); }

  // ---- the library: dark shelves round the walls, a reading chair, a desk and a globe ------------------------------------------------------
  { for (const [es, ss] of [[[20.15, 20.55], [18.6, 21.8]], [[20.15, 20.55], [23.6, 26.4]], [[27.45, 27.85], [18.6, 21.8]], [[27.45, 27.85], [23.6, 26.4]]]) { bp(g0, es, [y0, y0 + 3.2], ss, dark);
      for (let r = 0; r < 4; r++) for (let s = ss[0] + 0.15; s < ss[1] - 0.2; s += 0.2 + rnd(s, r) * 0.1) bp(g0, es[0] < 24 ? [es[1], es[1] + 0.06] : [es[0] - 0.06, es[0]], [y0 + 0.3 + r * 0.75, y0 + 0.75 + r * 0.75 + rnd(s * 3, r) * 0.1], [s, s + 0.16], ['#7a2f3a', '#2f5a7a', '#3f6a3a', '#a8683a', '#c9a87a', '#5a3a7a'][Math.floor(rnd(s * 7, r) * 6)], { shadow: false }); }
    const rc = at(g0, 22.2, 24.6, y0, 0.8); bl(rc, 0, 0, 0, 1.3, 0.55, 1.2, '#a84a3a'); bl(rc, 0, 0.55, -0.5, 1.3, 1.1, 0.25, '#a84a3a');
    const desk = at(g0, 25.6, 20.6, y0); bl(desk, 0, 0.95, 0, 2.4, 0.1, 1.1, wood); for (const [x, z] of [[-1.1, -0.45], [1.1, -0.45], [-1.1, 0.45], [1.1, 0.45]]) bl(desk, x, 0, z, 0.1, 0.95, 0.1, dark); const gl = grp(desk, 0.7, 1.05, 0); cyl(gl, 0, 0, 0, 0.12, 0.08, C.brass); ball(gl, 0, 0.42, 0, 0.32, '#4a8ab0'); things.globe = gl;
    bl(desk, -0.6, 1.05, 0.1, 0.6, 0.08, 0.45, '#f4ecd8'); things.libraryDesk = desk; }

  // ---- the pantry: shelves of jars and sacks; the garage: the electric car, its charger, a bench and the bicycle hooks -----------------------
  { for (const s of [18.6, 26.4]) for (let r = 0; r < 4; r++) { bp(g0, [28.6, 33.6], [y0 + 0.6 + r * 0.7, y0 + 0.66 + r * 0.7], [s - 0.3, s + 0.3], wood); for (let i = 0; i < 9; i++) cyl(g0, wx(28.9 + i * 0.55), y0 + 0.66 + r * 0.7, wz(s), 0.16, 0.36 + rnd(i, r) * 0.14, ['#e0b070', '#c06a4a', '#8ab06a', '#f0e0c0', '#a06aa0'][(i + r) % 5], { shadow: false }); }
    for (const [e, s] of [[29.2, 22.5], [29.9, 23.1]]) bl(at(g0, e, s, y0), 0, 0, 0, 0.7, 0.9, 0.6, '#d9c39a');
    const car = at(g0, 38.0, 23.0, y0, Math.PI / 2); bl(car, 0, 0.35, 0, 4.4, 0.9, 2.0, '#4a8aa8'); bl(car, -0.2, 1.25, 0, 2.6, 0.75, 1.8, '#4a8aa8'); bl(car, -0.2, 1.3, 0, 2.5, 0.6, 1.84, glassMat('#cfe6f0', 0.6)); for (const [x, z] of [[-1.4, -1.0], [1.4, -1.0], [-1.4, 1.0], [1.4, 1.0]]) cyl(car, x, 0.0, z, 0.38, 0.3, '#22242a').rotation.x = Math.PI / 2; things.car = car;
    const chg = at(g0, 41.6, 25.6, y0, -Math.PI / 2); bl(chg, 0, 0.6, 0, 0.5, 0.9, 0.22, '#f2f2ee'); bl(chg, 0, 1.2, 0.12, 0.22, 0.12, 0.02, glowMat('#7fe0b0', 1.1), { shadow: false });
    bp(g0, [34.4, 36.4], [y0, y0 + 1.0], [26.0, 26.8], wood); for (const e of [35.0, 35.9]) bp(g0, [e - 0.04, e + 0.04], [y0 + 1.6, y0 + 2.6], [26.6, 26.8], C.brass); }

  // ---- upstairs: Dad's study, the landing, the bathroom, Teddy's room, Juno's room and Granny Wren's room ---------------------------------
  { // the study: a desk by the window, a chair and a shelf of maps
    const dk = at(g1, 16.5, 10.6, y1); bl(dk, 0, 0.95, 0, 3.0, 0.1, 1.2, wood); for (const x of [-1.35, 1.35]) bl(dk, x, 0, 0, 0.12, 0.95, 1.1, dark); bl(dk, 0.8, 1.05, 0.1, 0.4, 0.5, 0.3, C.brass); bl(dk, -0.5, 1.05, 0.2, 0.9, 0.06, 0.6, '#f4ecd8');
    bl(at(g1, 16.5, 12.0, y1), 0, 0, 0, 0.9, 0.55, 0.9, '#3a5a8a');
    // the bathroom: a bath, the basin with its tap and the toothbrush stand, and a round mirror
    bl(at(g1, 33.6, 12.4, y1, Math.PI / 2), 0, 0, 0, 3.4, 0.8, 1.4, '#f6f8f8'); bl(at(g1, 33.6, 12.4, y1, Math.PI / 2), 0, 0.8, 0, 3.2, 0.04, 1.2, '#bfe6f0', { shadow: false });
    const bs = at(g1, 34.8, 17.4, y1); bl(bs, 0, 0, 0, 0.4, 0.9, 0.4, '#f0f4f4'); bl(bs, 0, 0.9, 0, 1.4, 0.24, 0.8, '#f6f8f8'); things.basin = bs; const mr = at(g1, 34.8, 17.82, y1 + 1.8); cyl(mr, 0, 0, 0, 0.5, 0.04, '#dfeef4').rotation.x = Math.PI / 2;
    // Teddy's room: a bed with a rocket on the duvet, a toy box and a rocket lamp
    const tb2 = at(g1, 40.2, 12.2, y1, Math.PI); bl(tb2, 0, 0, 0, 1.8, 0.5, 3.0, '#6a8ac8'); bl(tb2, 0, 0.5, 0.3, 1.75, 0.18, 2.2, '#e0503a'); bl(tb2, 0, 0.69, 0.3, 0.5, 0.02, 1.0, '#f2f2ee', { shadow: false }); bl(tb2, 0, 0.5, -1.1, 1.2, 0.2, 0.5, '#ffffff');
    bl(at(g1, 38.0, 16.8, y1), 0, 0, 0, 1.2, 0.7, 0.8, '#e0a03a'); things.teddyBed = tb2;
    // Juno's room: a bed, a desk with her bedside light, a pin board of plans
    const jb = at(g1, 14.6, 23.8, y1, Math.PI / 2); bl(jb, 0, 0, 0, 3.2, 0.5, 1.9, '#5a8a6a'); bl(jb, 0, 0.5, 0, 3.0, 0.22, 1.8, '#19b3a6'); bl(jb, -1.2, 0.72, 0, 0.5, 0.2, 1.2, '#ffffff');
    const jl = at(g1, 14.2, 25.4, y1); bl(jl, 0, 0, 0, 0.6, 0.6, 0.6, wood); cyl(jl, 0, 0.6, 0, 0.04, 0.5, C.brass); cyl(jl, 0, 1.05, 0, 0.24, 0.3, '#f6e6c4', { r2: 0.16 }); things.bedsideLight = jl;
    bl(at(g1, 21.0, 26.7, y1 + 1.4), 0, 0, 0, 2.0, 1.2, 0.06, '#c9a06a', { shadow: false });
    // Granny Wren's room: a bed with a knitted blanket, an armchair and a tall lamp
    const gb = at(g1, 38.6, 23.6, y1, Math.PI / 2); bl(gb, 0, 0, 0, 3.4, 0.55, 2.2, '#8a6040'); bl(gb, 0, 0.55, 0, 3.2, 0.24, 2.1, texMat('stripe', '#c97a9a', 'blanket')); bl(gb, -1.3, 0.79, 0, 0.55, 0.2, 1.5, '#ffffff');
    bl(at(g1, 30.4, 25.0, y1, 0.6), 0, 0, 0, 1.2, 1.2, 1.1, '#6a8a5a');
    // the landing: a long runner and a window seat
    bp(g1, [22.5, 31.5], [y1, y1 + 0.03], [9.6, 10.9], texMat('stripe', '#5a9aa0', 'landing'), { shadow: false }); }

  // ---- the Sun Room: the long table, the old cold cabinet, the old record player with its own loudspeaker, chairs and plants ------------------
  { const sy = H.f0, [te0, te1] = SUN_ROOM.table.e, [ts0, ts1] = SUN_ROOM.table.s;
    const table = at(g0, (te0 + te1) / 2, (ts0 + ts1) / 2, sy); bl(table, 0, 1.0, 0, te1 - te0, 0.12, ts1 - ts0, '#9a6a42'); for (const x of [-(te1 - te0) / 2 + 0.3, (te1 - te0) / 2 - 0.3]) for (const z of [-0.6, 0.6]) bl(table, x, 0, z, 0.14, 1.0, 0.14, '#6a4a30');
    const cloth = bl(table, 0, 1.12, 0, te1 - te0 - 0.4, 0.02, ts1 - ts0 + 0.3, '#fbf6ec', { shadow: false }); api.tableCloth = cloth; things.partyTable = table;
    for (let i = 0; i < 5; i++) for (const side of [-1, 1]) { const c = grp(table, -3.2 + i * 1.6, 0, side * 1.45, side > 0 ? Math.PI : 0); bl(c, 0, 0.55, 0, 0.6, 0.08, 0.6, '#f2f2ee'); bl(c, 0, 0.6, -0.27, 0.6, 0.7, 0.06, '#f2f2ee'); for (const [x, z] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) bl(c, x, 0, z, 0.05, 0.55, 0.05, '#f2f2ee'); }
    // the old cold cabinet: a heavy cream fridge with rounded corners, a chrome handle and no screen
    const [ce, cs] = SUN_ROOM.cabinet, cab = at(g0, ce, cs, sy, Math.PI); bl(cab, 0, 0, 0, 1.4, 2.4, 1.0, '#f1e6cc'); bl(cab, 0, 2.4, 0, 1.3, 0.1, 0.9, '#f1e6cc');
    const cdoor = grp(cab, 0.68, 0.1, 0.52); bl(cdoor, -0.68, 0, 0, 1.36, 2.2, 0.08, '#f5ecd6'); bl(cdoor, -1.2, 0.9, 0.08, 0.1, 0.6, 0.1, '#e6eaee'); bl(cdoor, -0.68, 1.7, 0.05, 0.9, 0.08, 0.02, '#d8cdb4', { shadow: false });
    things.cabinet = cab; api.cabinetDoor = cdoor;
    // the old record player on a stand, with its own loudspeaker
    const [pe, ps] = SUN_ROOM.player, rp = at(g0, pe, ps, sy, Math.PI * 0.85); bl(rp, 0, 0, 0, 1.0, 0.9, 0.7, '#7a4a2a'); bl(rp, 0, 0.9, 0, 0.9, 0.18, 0.66, '#5a3420'); const disc = cyl(rp, 0, 1.08, 0, 0.3, 0.03, '#1a1a1e'); cyl(rp, 0, 1.11, 0, 0.09, 0.01, '#e0503a');
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 20, 1, true), M(C.brass)); horn.rotation.z = -Math.PI / 2.4; horn.position.set(0.35, 1.6, 0); rp.add(horn); things.recordPlayer = rp; api.disc = disc;
    // plants in pots along the glass, and an old wicker chair
    for (const [e, s, k] of [[18.9, 34.0, 1.2], [25.0, 34.3, 0.9], [29.0, 34.3, 1.0], [33.0, 28.0, 1.1], [18.9, 28.2, 0.9]]) { const p = at(g0, e, s, sy); cyl(p, 0, 0, 0, 0.32 * k, 0.55 * k, '#c8743e', { r2: 0.4 * k }); ball(p, 0, 0.95 * k, 0, 0.55 * k, texMat('leaf', '#4f9a4a', 'sp')); ball(p, 0.25 * k, 1.4 * k, 0.1, 0.38 * k, texMat('leaf', '#62b257', 'sp2')); } }

  // ---- the party things the levels add to the Sun Room (DIRECTION.md section 5) ---------------------------------------------------------
  // api.dress({ bunting, balloons, plates, lanterns, hats, cake }) shows each: bunting from the opening, balloons and plates from Nook's Clue Chain,
  // the lanterns and the lit party lights from Surprise Countdown. cake is the number of sugar flowers (0 to 10), or null for no cake on the table.
  const party = grp(g0, 0, 0, 0), sy = H.f0, pc = new THREE.Color(colour); api.party = party;
  const bunting = grp(party); { const [e0, e1, s0, s1] = SUN_ROOM.r, flag = M(colour, { raw: true }), flag2 = M('#fdf6ea'); for (const [a, b] of [[[e0 + 0.4, s0 + 0.6], [e1 - 0.4, s1 - 0.8]], [[e0 + 0.4, s1 - 0.8], [e1 - 0.4, s0 + 0.6]]]) { const n = 22; for (let i = 0; i <= n; i++) { const k = i / n, e = a[0] + (b[0] - a[0]) * k, s = a[1] + (b[1] - a[1]) * k, y = sy + 3.25 - Math.sin(k * Math.PI) * 0.7; const f = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 3), i % 2 ? flag2 : flag); f.rotation.x = Math.PI; f.position.set(wx(e), y - 0.22, wz(s)); bunting.add(f); } } }
  const balloons = grp(party); for (let i = 0; i < 14; i++) { const e = 18.8 + rnd(i, 1) * 14.4, s = 27.5 + rnd(i, 2) * 7, y = sy + 2.4 + rnd(i, 3) * 0.7; const b = ball(balloons, wx(e), y, wz(s), 0.36, i % 3 ? M(colour, { raw: true }) : M('#fdf2e2'), { shadow: false }); b.scale.y = 1.18; b.userData.toy = 'balloon'; b.userData.y = y; const st = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.5, 0.02), M('#f2f2ee')); st.position.set(0, -1.1, 0); b.add(st); }
  const plates = grp(party); for (let i = 0; i < 10; i++) { const c = cyl(plates, wx(22.6 + (i % 5) * 1.6), sy + 1.14, wz(i < 5 ? 30.6 : 31.4), 0.3, 0.02, '#ffffff', { shadow: false }); }
  const lanterns = grp(party); api.lanternLights = [];
  for (let i = 0; i < 6; i++) { const e = 20 + i * 2.6, s = 31; const l = grp(lanterns, wx(e), sy + 3.0, wz(s)); bl(l, 0, -0.5, 0, 0.42, 0.5, 0.42, glowMat('#ff8f4a', 1.25), { shadow: false }); bl(l, 0, 0, 0, 0.02, 0.6, 0.02, '#6a4a30', { shadow: false });
    if (i % 2 === 0) { const pl = new THREE.PointLight('#ffa858', 0, 9, 1.4); pl.position.set(0, -0.5, 0); l.add(pl); api.lanternLights.push(pl); } }
  // the cake on the party table: three tiers, cream and pink, with ten sugar flowers and candles
  const cake = grp(party, wx(25.7), sy + 1.13, wz(31)); bl(cake, 0, 0, 0, 1.1, 0.42, 1.1, '#fbf0dc'); bl(cake, 0, 0.42, 0, 0.82, 0.36, 0.82, '#f6c9d4'); bl(cake, 0, 0.78, 0, 0.56, 0.32, 0.56, '#fbf0dc');
  const flowers = []; for (let i = 0; i < 10; i++) { const tier = i < 5 ? 0 : i < 8 ? 1 : 2, a = (i / (tier === 0 ? 5 : tier === 1 ? 3 : 2)) * Math.PI * 2 + tier, r = [0.56, 0.42, 0.29][tier], y = [0.24, 0.6, 0.94][tier];
    const f = ball(cake, Math.cos(a) * r, y, Math.sin(a) * r, 0.07, ['#ff7ab0', '#ffffff', '#ffb0d0'][i % 3], { shadow: false, seg: 10 }); flowers.push(f); }
  const candles = []; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, c = grp(cake, Math.cos(a) * 0.16, 1.1, Math.sin(a) * 0.16); bl(c, 0, 0, 0, 0.05, 0.28, 0.05, ['#7ac8f0', '#f07aa0', '#9af07a'][i % 3], { shadow: false }); const fl = ball(c, 0, 0.34, 0, 0.05, glowMat('#ffb04a', 2.2), { shadow: false }); fl.scale.y = 1.6; candles.push(fl); }
  api.cake = { root: cake, flowers, candles, flowersShown: (n) => flowers.forEach((f, i) => (f.visible = i < n)), lit: (on) => candles.forEach((c) => (c.visible = on)) };
  api.dress = (o = {}) => { bunting.visible = !!o.bunting; balloons.visible = !!o.balloons; plates.visible = !!o.plates; lanterns.visible = !!o.lanterns; for (const l of api.lanternLights) l.intensity = o.lanterns ? 3 : 0;
    cake.visible = o.cake != null; if (o.cake != null) api.cake.flowersShown(o.cake); api.cake.lit(!!o.candles); };
  api.dress({});
  api.tickers.push((t) => { if (balloons.visible) balloons.children.forEach((b, i) => { b.position.y = b.userData.y + Math.sin(t * 1.2 + i) * 0.06; }); if (api.disc && api.discSpin) api.disc.rotation.y += 0.05; });
}
