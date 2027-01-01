// scene.js: everything that lives on the shelf, added to the loaded place. The level and the kit's own viewer (../../../careers-chapter/place/view.html) both use it.
//
//   const shelf = await dressShelf(place, stage);      shelf.water, shelf.grebe, shelf.fish, shelf.bubbles, shelf.tether, shelf.loop
//
// For a picture with view.html?scene=…/scene.js:  &show=bare leaves the dome and the mast out; &show=lit puts the lamp on.
// Nobody is in the water (a rule of this game), so this place has no block people.
import { THREE } from '../../../level-kit/stage.js';
import { setLook } from '../../../careers-chapter/shell/look.js';
import { CAMERAS, DOCK, HEAD, HUB, LOOP, NET, REST, SURFACE, WATER, height } from './layout.js';
import { makeWater } from './water.js';
import { makeGrebeLive } from './grebe-live.js';
import { makeBubbles, makeSchool, makeTether } from './life.js';

/** The pools of light: 0 and 1 are lamp masts, 2 is the window of a dome, 3 is the robot. */
export const LIGHT = { masts: [0, 1], dome: 2, robot: 3 };

export async function dressShelf(place, stage) {
  setLook(place.s, { bloom: 0.1, threshold: 1.7, vignette: 0.1 });
  const water = await makeWater(place, stage, WATER, { net: NET, surface: SURFACE });
  const grebe = makeGrebeLive(place, water);
  grebe.group.position.set(REST.at[0], REST.at[1] + height(DOCK[0], DOCK[1]), REST.at[2]);
  grebe.group.rotation.y = REST.turn;
  grebe.update(0);

  // one school wanders over the sand in front of the child, and a smaller one keeps to the open water
  const fish = makeSchool(place, water, {
    paths: [
      { n: 40, size: 0.27, spread: [1.25, 0.42, 0.75], path: (t) => { const a = t * 0.13 + 2.3; return [0.9 + Math.sin(a) * 3.1, 2.0 + 0.3 * Math.sin(a * 1.7), -3.2 + Math.sin(a * 2) * 1.5]; } },
      { n: 24, size: 0.22, spread: [1, 0.4, 0.7], path: (t) => { const a = t * 0.1; return [-6.2 + Math.cos(a) * 1.7, 2.3 + 0.35 * Math.sin(a * 2.3), -6.8 + Math.sin(a) * 2.6]; } },
    ],
  });
  const bubbles = makeBubbles(place, { top: SURFACE - 0.1 });
  const tether = makeTether(place, water);
  tether.reel(1);

  const loop = new THREE.CatmullRomCurve3([...LOOP, REST.at].map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  loop.arcLengthDivisions = 600;
  bubbles.stream([HUB[0] + 0.28, height(...HUB) + 1.95, HUB[1] + 0.1], { each: 0.8, wide: 0.03 });
  return { place, stage, water, grebe, fish, bubbles, tether, loop, main: CAMERAS[0] };
}

/** For the kit's viewer and its pictures. */
export async function scene(place, stage, words) {
  const shelf = await dressShelf(place, stage);
  const { dome, mast, 'mast-head': head } = place.things;
  if (words.get('show') === 'bare') {
    dome.visible = mast.visible = head.visible = false;
  }
  if (words.get('show') === 'lit') {
    const at = mast.position.clone();
    at.y += HEAD.up;
    const to = new THREE.Vector3(5, 0.5, -2.4);
    head.rotation.set(0, 0, 0);
    shelf.water.lamp(0, { at, to, power: 42 });
  }
  return shelf;
}
