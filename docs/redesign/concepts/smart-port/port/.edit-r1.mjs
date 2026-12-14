// one-off exact replacements for round 1 of the postcards (each must match once)
import fs from 'fs';
const f = '/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/port/port.js';
let s = fs.readFileSync(f, 'utf8');
const R = [
  ["s.bloom = look.night > 0.5 ? 0.85 : look.fog > 0.5 ? 0.7 : 0.5;", "s.bloom = look.night > 0.5 ? 0.62 : look.fog > 0.5 ? 0.4 : 0.5;"],
  ["  box(tower, 0, TOWER_H, 3, 7.4, 0.4, 7.4, mat('#e6e2d8', { tex: 'concrete', bump: 0.4, rough: 0.7 }));                       // the balcony floor",
   "  // the balcony: a narrow ring round the glass room, which widens on the east into a terrace over the port, where the closing stands\n  box(tower, 1.45, TOWER_H, 3, 10.3, 0.4, 7.4, mat('#e6e2d8', { tex: 'concrete', bump: 0.4, rough: 0.7 }));                       // the balcony floor\n  box(tower, 4.6, TOWER_H - 1.2, 3, 3.6, 1.2, 7.0, mat('#f2efe8', { tex: 'plaster', bump: 0.5, rough: 0.75 }));                  // the terrace's underside"],
  ["for (const [x, z, w, d] of [[0, 3 + 3.65, 7.4, 0.08], [0, 3 - 3.65, 7.4, 0.08], [3.65, 3, 0.08, 7.4], [-3.65, 3, 0.08, 7.4]])", "for (const [x, z, w, d] of [[1.45, 3 + 3.65, 10.3, 0.08], [1.45, 3 - 3.65, 10.3, 0.08], [6.55, 3, 0.08, 7.4], [-3.65, 3, 0.08, 7.4]])"],
  ["  for (let a = -3.6; a <= 3.6; a += 0.9) for (const [x, z] of [[a, 6.65], [a, -0.65], [3.65, 3 + a], [-3.65, 3 + a]]) box(tower, x, TOWER_H + 0.4, z, 0.06, 0.7, 0.06, railM);",
   "  for (let a = -3.6; a <= 6.5; a += 0.9) for (const z of [6.65, -0.65]) box(tower, a, TOWER_H + 0.4, z, 0.06, 0.7, 0.06, railM);\n  for (let a = -3.6; a <= 3.6; a += 0.9) for (const x of [6.55, -3.65]) box(tower, x, TOWER_H + 0.4, 3 + a, 0.06, 0.7, 0.06, railM);"],
  ["  const mast = group(tower, 0, TOWER_H + 4.55, 3); cyl(mast, 0, 0, 0, 0.09, 6.5, WHITE);", "  // the mast stands at the terrace's south-east corner, so that it rises at the right of the closing's picture and is seen from the square\n  const mast = group(tower, 6.15, TOWER_H + 0.4, 6.25); cyl(mast, 0, 0, 0, 0.1, 6.5, WHITE); cyl(mast, 0, 0, 0, 0.22, 0.3, WHITE);"],
  ["{ const a = new THREE.Vector3(0.1, TOWER_H + 9.0, 4.3), b = new THREE.Vector3(3.55, TOWER_H + 1.15, 6.55);", "{ const a = new THREE.Vector3(6.15, TOWER_H + 5.0, 5.0), b = new THREE.Vector3(6.5, TOWER_H + 1.15, -0.6);"],
  ["lamps.push({ m: lm, base: 0, k: 3.2, light: pl, power: 26, p: head });", "lamps.push({ m: lm, base: 0, k: 3.2, light: pl, power: 7, p: head });"],
  ["const fogK = look.fog; const lampsOn = Math.max(look.night, fogK * 0.85);", "const fogK = look.fog; const lampsOn = Math.max(look.night, fogK * 0.6);"],
  ["for (const h of halos) h.sp.material.opacity = Math.min(1, fogK * 0.9 + look.night * 0.65);", "for (const h of halos) h.sp.material.opacity = Math.min(0.85, fogK * 0.7 + look.night * 0.45);"],
  ["halo(head, 0, 0, 0, 7, '#fff0dc')", "halo(head, 0, 0, 0, 5, '#fff0dc')"],
];
for (const [a, b] of R) { const n = s.split(a).length - 1; if (n !== 1) { console.log('NOT ONCE', n, a.slice(0, 80)); process.exit(1); } s = s.replace(a, b); }
s = s.replace("lamps.push({ m: lm, base: 0, k: 3.0, light: sl, power: 900, p: head });", "lamps.push({ m: lm, base: 0, k: 3.0, light: sl, power: 240, p: head });");
fs.writeFileSync(f, s); console.log('port.js: all replaced');
const g = '/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/port/sky.js';
let k = fs.readFileSync(g, 'utf8'); const a1 = "[16.0, 236, 24, '#f6eee6', 0.85, '#c9cdd3', '#cfd2d7', '#d6d8dc', '#cdd0d5', 0.042, '#e2e5ea', '#a6a4a0', 1.15, 0.05, 1, 0.12, 0],";
if (!k.includes(a1)) { console.log('sky key missing'); process.exit(1); } k = k.replace(a1, "[16.0, 236, 24, '#f2ece6', 0.6, '#bfc4cc', '#c6cad1', '#cdd0d6', '#c3c7ce', 0.042, '#d6dae2', '#8f8e8c', 0.9, 0.05, 1, 0.12, 0],"); fs.writeFileSync(g, k); console.log('sky.js replaced');
const h = '/Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/port/folk.js';
let q = fs.readFileSync(h, 'utf8'); const a2 = "const light = new THREE.PointLight('#ffb468', 6, 9, 1.6);"; if (!q.includes(a2)) { console.log('lantern missing'); process.exit(1); }
q = q.replace(a2, "const light = new THREE.PointLight('#ffb468', 2.2, 8, 1.8);").replace("g.on = (k = 1) => { light.intensity = 6 * k; glassM.emissiveIntensity = 0.2 + 2.0 * k; return g; };", "g.on = (k = 1) => { light.intensity = 2.2 * k; glassM.emissiveIntensity = 0.2 + 1.6 * k; return g; };"); fs.writeFileSync(h, q); console.log('folk.js replaced');
