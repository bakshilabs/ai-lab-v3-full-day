// The small model of the ground on Marlo's planning table (DIRECTION.md section 4, "The crew tent"), made from layout.js so that it always
// matches the real ground. North is away from the person standing at the south side of the table.
//   const model = buildModel(parent, { width: 3.0, tex })   tex: the ground picture (ground.groundTex), so that the paths match
//   model.g                         the model, lying flat with its middle at the parent's origin
//   model.at(c, r)                  the world position of the middle of a cell on the model, as a THREE.Vector3 on its surface
//   model.plate(id)                 the round plate under an attraction (a mesh), for a level to light or ring
//   model.block(id)                 the painted block of an attraction
//   model.ribbon(cells, colour)     lays a ribbon along a list of cells on the model and gives it back (a level removes it with model.g.remove)
import { THREE, M, box, slab, cyl, group, woodMat } from './mats.js';
import { CELL, COLS, ROWS, cellX, cellZ, KIND, ATTRACTIONS, CORAL, CREAM } from './layout.js';
import { paintGround } from './ground.js';

export function buildModel(parent, o = {}) { const W = o.width ?? 3.0, k = W / (COLS * CELL), D = ROWS * CELL * k, g = group(parent);
  // the base: a timber tray holding the painted ground
  slab(g, 0, 0, 0, W + 0.16, 0.05, D + 0.16, woodMat('#a07a4a'));
  const land = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshLambertMaterial({ map: o.tex || paintGround() })); land.rotation.x = -Math.PI / 2; land.position.y = 0.052; land.receiveShadow = true; g.add(land);
  const at = (c, r) => new THREE.Vector3(cellX(c) * k, 0.055, cellZ(r) * k);
  // a green rim for the hedge
  const hedgeR = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 64), M('#3f8a3a')); hedgeR.rotation.x = -Math.PI / 2; hedgeR.scale.set(10.45 * CELL * k, 8.45 * CELL * k, 1); hedgeR.position.y = 0.06; g.add(hedgeR);
  const plates = {}, blocks = {}, plateR = CELL * k * 0.58;
  for (const a of ATTRACTIONS) { const p = at(...a.cell), kind = KIND[a.kind];
    const plate = cyl(g, p.x, 0.062, p.z, plateR, plateR, 0.014, M(CREAM), 24, { shadow: false }); plates[a.id] = plate;
    const big = a.id === 'mainStage', bw = big ? CELL * k * 4.6 : CELL * k * 0.6, bh = big ? 0.07 : 0.06;
    const b = slab(g, p.x, 0.07, p.z - (big ? CELL * k * 0.6 : 0), bw, bh, big ? CELL * k * 1.6 : bw, M(kind.colour)); blocks[a.id] = b;
    slab(g, p.x, 0.07 + bh, p.z - (big ? CELL * k * 0.6 : 0), bw * 0.9, 0.012, (big ? CELL * k * 1.6 : bw) * 0.9, M('#fbf6ec'));
    const f = group(g, p.x + bw * 0.4, 0.07 + bh, p.z); cyl(f, 0, 0.05, 0, 0.003, 0.003, 0.1, '#6a4a2a', 4); box(f, 0.016, 0.085, 0, 0.03, 0.022, 0.003, M(kind.colour)); }
  // the landmarks that help the eye: the gate, the Big Wheel, the pond, the turntable, the tent, the Lookout
  const tiny = [[10, 15, 0.12, 0.08, '#c9a26a'], [1.5, 8, 0.03, 0.2, '#e8e2d6'], [7, 14, 0.04, 0.02, '#d9b98a'], [13, 14, 0.1, 0.06, CORAL], [14, 2, 0.05, 0.3, '#5a6070']];
  for (const [c, r, w, h, col] of tiny) { const p = at(c, r); slab(g, p.x, 0.06, p.z, w, h, w, M(col)); }
  const pond = new THREE.Mesh(new THREE.CircleGeometry(CELL * k * 1.0, 24), M('#5aa6c8')); pond.rotation.x = -Math.PI / 2; const pp = at(17.3, 0.4); pond.position.set(pp.x, 0.058, pp.z); g.add(pond);
  const me = { g, k, at, plate: (id) => plates[id], block: (id) => blocks[id], width: W, depth: D };
  me.ribbon = (cells, colour, lane = 0) => { const pts = cells.map(([c, r]) => { const v = at(c, r); v.y = 0.064 + lane * 0.002; v.x += lane * 0.03; return v; }); const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), tube = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, cells.length * 6), 0.012, 6, false), M(colour)); g.add(tube); return tube; };
  return me; }
