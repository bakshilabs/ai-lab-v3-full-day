// The five ideas for nobody that Popper makes in the opening (BRIEF.md steps 6 and 8), as small working models about one unit across, in the
// yard's block style and colours. Each has a clear outline and one moving joke that reads at about 150 pixels: an idle movement that loops, and a
// trick that plays when the child clicks it (the models are toys: no plate, ring or outline). The names and tickets come from the yard's data
// (../../yard/popper-data.js, NOBODY); these models are the level's own, because the brief describes more than the yard's small samples show.
//
//   const m = makeModel(parent, id)   id: fishHat, snailSkates, moonUmbrella, cloudLeash, soupSocks
//   m.root, m.tick(t, dt), m.trick() (gives back the name of its sound in ../../yard/yard-sound.js), m.size (width, height)
import { THREE } from '../../../level-kit/stage.js';
import { M, COL, box, cyl, ball, group } from '../../yard/mats.js';

const GLASS = () => new THREE.MeshPhongMaterial({ color: '#dff6ff', transparent: true, opacity: 0.3, shininess: 150, specular: new THREE.Color('#ffffff'), depthWrite: false, side: THREE.DoubleSide });
const WATER = () => new THREE.MeshPhongMaterial({ color: '#58b4e6', transparent: true, opacity: 0.62, shininess: 120, depthWrite: false });
const ease = (k) => k * k * (3 - 2 * k), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const eye = (g, x, y, z, r = 0.035) => { ball(g, x, y, z, r, M('#ffffff'), { seg: 10, seg2: 8 }); ball(g, x + r * 0.3, y, z + r * 0.55, r * 0.55, M('#1a1a22'), { seg: 8, seg2: 6 }); };

const BUILD = {
  // a tiny round bowl of water; an orange fish looks out from under a navy top hat that floats on the water
  fishHat(root) {
    const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.34, 28, 18, 0, Math.PI * 2, Math.PI * 0.22, Math.PI * 0.78), GLASS()); bowl.position.y = 0.34; bowl.renderOrder = 2; root.add(bowl);
    const water = new THREE.Mesh(new THREE.SphereGeometry(0.32, 24, 14, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6), WATER()); water.position.y = 0.34; water.renderOrder = 1; root.add(water);
    cyl(root, 0, 0, 0, 0.2, 0.22, 0.04, M(COL.copper, { shine: 80 }));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.015, 6, 28), M('#e9f8ff', { shine: 140 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.6; root.add(rim);
    const fish = group(root, 0, 0.47, 0.05); ball(fish, 0, 0, 0, 0.13, M('#ef7a3a', { shine: 60 }), { scale: [1.4, 1, 0.8] }); const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.14, 4), M('#ef7a3a')); tail.rotation.z = Math.PI / 2; tail.position.set(-0.22, 0, 0); fish.add(tail);
    eye(fish, 0.1, 0.04, 0.08, 0.035); fish.rotation.y = -0.5;
    const hat = group(root, 0, 0.62, 0); cyl(hat, 0, 0, 0, 0.26, 0.26, 0.025, M(COL.navy, { shine: 30 })); cyl(hat, 0, 0.02, 0, 0.15, 0.16, 0.3, M(COL.navy, { shine: 30 })); cyl(hat, 0, 0.06, 0, 0.162, 0.162, 0.06, M(COL.coral));
    const S = { k: 0 };
    return { size: [0.7, 1.0], trick: () => { S.k = 1; return 'splash'; },
      tick(t, dt) { const bob = Math.sin(t * 2.2) * 0.02; hat.position.y = 0.62 + bob; hat.rotation.z = Math.sin(t * 1.4) * 0.05; fish.rotation.y = -0.5 + Math.sin(t * 1.1) * 0.35; tail.rotation.y = Math.sin(t * 9) * 0.5;
        if (S.k > 0) { S.k = Math.max(0, S.k - dt * 0.9); const q = 1 - S.k, up = Math.sin(clamp(q / 0.6) * Math.PI); hat.position.y += up * 0.32; hat.rotation.z += up * 0.5; fish.position.y = 0.47 + up * 0.16; fish.rotation.z = up * 0.6; } else fish.position.y = 0.47; } };
  },
  // a snail on four-wheeled roller skates, rolling slowly backwards (and, on a click, backwards very fast and back again)
  snailSkates(root) {
    const g = group(root); const board = box(g, 0, 0.07, 0, 0.62, 0.05, 0.24, M(COL.coral, { shine: 30 }));
    const wh = []; for (const x of [-0.2, 0.2]) for (const z of [-0.13, 0.13]) { const w = cyl(g, x, 0, z, 0.06, 0.06, 0.05, M('#f2e6cc'), { rx: Math.PI / 2 }); w.position.set(x, 0.06, z); wh.push(w); }
    const foot = box(g, 0.02, 0.12, 0, 0.6, 0.08, 0.18, M('#a9b47a')); const head = group(g, 0.32, 0.18, 0); ball(head, 0, 0.04, 0, 0.08, M('#a9b47a'));
    for (const z of [-0.04, 0.04]) { cyl(head, 0.02, 0.08, z, 0.012, 0.012, 0.16, M('#a9b47a')).rotation.z = -0.3; ball(head, 0.07, 0.25, z, 0.03, M('#2a2a33')); }
    const shell = group(g, -0.06, 0.38, 0); ball(shell, 0, 0, 0, 0.2, M(COL.copper, { shine: 60 }), { scale: [1, 1, 0.75] });
    const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 24), M('#8e4a26')); swirl.position.z = 0.155; shell.add(swirl); const swirl2 = swirl.clone(); swirl2.position.z = -0.155; shell.add(swirl2); ball(shell, 0, 0, 0.16, 0.04, M('#8e4a26'));
    // a little helmet: the snail is in a hurry
    const helm = group(head, 0.0, 0.1, 0); ball(helm, 0, 0, 0, 0.075, M(COL.teal, { shine: 60 }), { scale: [1, 0.7, 1] });
    const S = { k: 0 };
    return { size: [0.8, 0.7], trick: () => { S.k = 1; return 'crawler'; },
      tick(t, dt) { let x = -0.08 * ((t * 0.12) % 1); if (S.k > 0) { S.k = Math.max(0, S.k - dt * 0.8); const q = 1 - S.k; x += -Math.sin(q * Math.PI) * 0.35; }
        const was = g.position.x; g.position.x = x; for (const w of wh) w.rotation.y += (x - was) / 0.06; head.rotation.z = Math.sin(t * 3) * 0.06; shell.rotation.z = S.k > 0 ? Math.sin(t * 30) * 0.06 : 0; } };
  },
  // a small round moon on a stick in a stand; over it an umbrella on its own pole opens and closes
  moonUmbrella(root) {
    cyl(root, 0, 0, 0, 0.2, 0.24, 0.06, M(COL.navy)); cyl(root, 0.0, 0.06, 0, 0.012, 0.012, 0.34, M(COL.iron));
    const moon = group(root, 0, 0.48, 0); ball(moon, 0, 0, 0, 0.14, M('#f4efd2', { em: 0.35, shine: 20 })); for (const [x, y, r] of [[0.05, 0.05, 0.035], [-0.05, -0.03, 0.028], [0.02, -0.07, 0.02]]) ball(moon, x, y, 0.12, r, M('#d9d2ae'), { scale: [1, 1, 0.4] });
    eye(moon, -0.03, 0.03, 0.13, 0.022); eye(moon, 0.045, 0.03, 0.13, 0.022);
    cyl(root, -0.24, 0.06, 0, 0.012, 0.012, 0.86, M(COL.iron)); const crook = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), M(COL.copper)); crook.position.set(-0.29, 0.06, 0); crook.rotation.z = Math.PI; root.add(crook);
    const top = group(root, -0.06, 0.92, 0); const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.2, 10, 1, true), M(COL.teal, { side: THREE.DoubleSide, shine: 30 })); top.add(canopy);
    const trim = new THREE.Mesh(new THREE.ConeGeometry(0.41, 0.06, 10, 1, true), M(COL.coral, { side: THREE.DoubleSide })); trim.position.y = -0.08; top.add(trim); ball(top, 0, 0.12, 0, 0.03, M(COL.copper));
    box(root, -0.24, 0.9, 0, 0.2, 0.02, 0.02, M(COL.iron)).position.set(-0.15, 0.92, 0);
    const S = { k: 0 };
    return { size: [0.8, 1.05], trick: () => { S.k = 1; return 'whirr'; },
      tick(t, dt) { let open = 0.8 + Math.sin(t * 0.9) * 0.2; if (S.k > 0) { S.k = Math.max(0, S.k - dt * 0.7); const q = 1 - S.k; open = q < 0.4 ? 1 - ease(q / 0.4) * 0.85 : 0.15 + ease((q - 0.4) / 0.6) * 0.85; top.rotation.y += dt * 6; }
        top.scale.set(open, 1 + (1 - open) * 1.4, open); moon.rotation.z = Math.sin(t * 0.8) * 0.1; } };
  },
  // a small white cloud on a coral leash, tied to a peg; it pulls up on its leash and, on a click, rains a little
  cloudLeash(root) {
    cyl(root, 0, 0, 0, 0.12, 0.15, 0.08, M(COL.copper)); const peg = cyl(root, 0, 0.08, 0, 0.03, 0.03, 0.2, M(COL.woodDark)); box(root, 0, 0.26, 0, 0.12, 0.06, 0.08, M(COL.coral));
    const cloud = group(root, 0.1, 0.82, 0); for (const [x, y, r] of [[0, 0, 0.16], [0.16, 0.02, 0.13], [-0.16, 0.01, 0.13], [0.06, 0.12, 0.13], [-0.07, 0.1, 0.11]]) ball(cloud, x, y, 0, r, M('#f6f8fc', { shine: 10 }));
    eye(cloud, -0.04, 0.02, 0.15, 0.022); eye(cloud, 0.06, 0.02, 0.15, 0.022);
    const leash = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1, 6), M(COL.coral)); root.add(leash);
    const drops = []; for (let i = 0; i < 6; i++) { const d = ball(root, 0, -1, 0, 0.025, M('#58b4e6', { shine: 120 }), { scale: [1, 1.5, 1] }); d.visible = false; drops.push(d); }
    const S = { k: 0 }; const a = new THREE.Vector3(), b = new THREE.Vector3();
    return { size: [0.6, 1.05], trick: () => { S.k = 1; return 'balloons'; },
      tick(t, dt) { const tug = S.k > 0 ? Math.sin((1 - S.k) * Math.PI) * 0.18 : 0; cloud.position.set(0.1 + Math.sin(t * 0.9) * 0.06, 0.82 + Math.sin(t * 1.3) * 0.04 + tug, Math.sin(t * 0.7) * 0.04);
        a.set(0, 0.3, 0); b.copy(cloud.position).add(new THREE.Vector3(0, -0.12, 0)); leash.position.copy(a).add(b).multiplyScalar(0.5); leash.scale.y = a.distanceTo(b);
        leash.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        if (S.k > 0) { S.k = Math.max(0, S.k - dt * 0.6); drops.forEach((d, i) => { const q = ((1 - S.k) * 3 + i / drops.length) % 1; d.visible = S.k > 0.05; d.position.set(cloud.position.x + (i - 2.5) * 0.05, cloud.position.y - 0.1 - q * 0.7, cloud.position.z); }); } else drops.forEach((d) => { d.visible = false; }); } };
  },
  // two socks, one coral and one teal, each with a little copper soup pot on top; on a click they hop
  soupSocks(root) {
    const socks = [-1, 1].map((s) => { const g = group(root, s * 0.15, 0, 0); const c = s < 0 ? COL.coral : COL.teal; box(g, 0, 0, 0, 0.16, 0.46, 0.16, M(c)); box(g, 0, 0, 0.08, 0.16, 0.13, 0.2, M(c)); box(g, 0, 0.36, 0, 0.17, 0.06, 0.17, M('#fbf8f0'));
      for (const y of [0.12, 0.22]) box(g, 0, y, 0, 0.165, 0.03, 0.165, M('#fbf8f0'));
      const pot = group(g, 0, 0.46, 0); cyl(pot, 0, 0, 0, 0.11, 0.08, 0.1, M(COL.copper, { shine: 70 })); cyl(pot, 0, 0.1, 0, 0.1, 0.1, 0.01, M('#e0904f')); return { g, pot }; });
    const S = { k: 0 };
    return { size: [0.6, 0.7], trick: () => { S.k = 1; return 'splat'; },
      tick(t, dt) { socks.forEach((o, i) => { o.g.rotation.z = Math.sin(t * 1.8 + i * 2) * 0.05; let y = 0; if (S.k > 0) y = Math.abs(Math.sin(((1 - S.k) * 3 + i * 0.5) * Math.PI)) * 0.2 * S.k; o.g.position.y = y; });
        if (S.k > 0) S.k = Math.max(0, S.k - dt * 0.8); } };
  },
};

export function makeModel(parent, id) { const root = group(parent); root.name = 'idea-' + id; const m = BUILD[id](root); root.traverse((o) => { if (o.isMesh) { o.castShadow = o.material && !o.material.transparent; o.receiveShadow = true; } }); return { root, id, ...m }; }
