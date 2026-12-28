// The picture of the invitation (../game/PART-2-PLAN.md, section 8.7): index.html?shot=invite, made at 800 by 450 with ../../explorer/art/shoot.mjs into ../game/rewards/invite.jpg.
// 17:30 over Heron Lake, looking west: a teal drone with a ribbon, a star, a trail of beads and a parcel; the teal hoop with the Sky Tower through it; and on Lakeside
// green a pad, a child waving both arms and a kite. The pad stands where the lakeside homes do not hide it. A soft light from behind the eye shows the near side of the drone.
import { THREE } from '../../level-kit/stage.js';
import { FAMILY } from '../../level-kit/blocks.js';
import { pad, child } from '../district/craft.js';
import { makeGift } from './things.js';
export function pose(o) {
  o.write({ v: 1, drone: { colour: 'teal', tail: 1, top: 1, trail: 3 }, sky: 'sunset', pads: [], gifts: [] });
  const g = o.s.g, eye = [60, 18.5, -58], at = [34.5, 9.2, -35.5], h = Math.atan2(33 - 54, -33 + 49.5) - 0.7; o.camSet({ eye, at, fov: 46 });
  o.setMode('posed'); Object.assign(o.F, { x: 53.9, y: 14.9, z: -49.9, h }); o.clip('kite', true); o.place(0.12, 0.06);
  for (let i = 1; i < 26; i++) { const d = 2.9 + i * 0.4, a = h - 0.1 + i * 0.05; o.trail.move(3, 0.62, [o.F.x - Math.sin(a) * d, o.F.y + 0.2 + i * 0.02, o.F.z - Math.cos(a) * d]); } o.trail.tick = () => {};
  o.spin((Math.atan2(eye[0] - o.F.x, eye[2] - o.F.z) - h) / 1.2);   // the star turns its face to the eye
  const p = [39.4, 0, -40.2]; pad(g, { at: p, colour: 'teal' }); const kid = child(g, { ...FAMILY[0], pack: '#ffd257' }, { at: [p[0] - 2.3, 0, p[2] - 2.6], heading: Math.atan2(eye[0] - p[0], eye[2] - p[2]) }); kid.setArms(['up', 'up']); kid.lookUp(true); kid.group.scale.setScalar(1.5);
  const kite = makeGift(g, 'kite', [p[0] - 4, 0, p[2] - 4.6], 'teal'); kite.group.scale.setScalar(1.15); kite.tick(2.2);
  const sun = new THREE.DirectionalLight('#ffd9b0', 1.5); sun.position.set(...eye); sun.target.position.set(...at); g.add(sun, sun.target);
}
