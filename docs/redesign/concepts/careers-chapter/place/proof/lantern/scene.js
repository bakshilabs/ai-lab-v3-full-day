// The live things of the kit's proof: three block people in the Lantern Room. view.js loads it with ?scene=…, and strip.mjs plays the walk.
// ?people=none leaves the room empty, for the measurement against the Cycles still.
import { person } from '../../folk.js';
import { LOOKS } from './looks.js';

export async function scene(place, stage, words) {
  if (words.get('people') === 'none') {
    Object.values(place.things).forEach((thing) => { thing.visible = false; });
    return {};
  }
  const kwesi = person(place, LOOKS.kwesi, { at: [-0.25, 0, -1.42], turn: 0.08 });
  kwesi.lean(0.34).look([0.3, 0.7, 0.3]).reach('L', [-0.66, 0.7, -0.98]).reach('R', [0.2, 0.7, -0.98]);

  const marisol = person(place, LOOKS.marisol, { at: [-1.98, 0, -0.55], turn: 1.15 });
  marisol.look([-0.4, 0.72, 0.1]).reach('R', [-1.48, 1.02, -0.5]);

  const cedric = person(place, LOOKS.cedric, { at: [2.12, 0, -0.9], turn: -0.9 });
  cedric.look([-0.2, 1.4, -1.3]).mood('calm');
  return { kwesi, marisol, cedric };
}
