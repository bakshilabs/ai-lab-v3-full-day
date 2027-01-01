// The live things of the hall, for the builder's pages: the three people at their posts. shoot.mjs loads it with scene=…
// people=none leaves the hall empty, for the measurement against the Cycles still.
import { person } from '../../../careers-chapter/place/folk.js';
import { FOLK, PLACES } from './layout.js';
import { LOOKS } from './looks.js';

export async function scene(place, stage, words) {
  if (words.get('people') === 'none') {
    Object.values(place.things).forEach((thing) => { thing.visible = false; });
    return {};
  }
  const stand = (name) => person(place, LOOKS[name], { at: FOLK[name].at, turn: FOLK[name].turn });
  const marit = stand('marit');
  const teo = stand('teo');
  const hana = stand('hana');
  const bench = PLACES.bench;
  const table = PLACES.look;
  marit.look([teo.root.position.x, 1.5, teo.root.position.z]);
  teo.look([bench.at[0], 1, bench.at[2]]).lean(0.15);
  hana.look([table.at[0], table.top || 0.95, table.at[2]]).lean(0.2);
  return { marit, teo, hana };
}
