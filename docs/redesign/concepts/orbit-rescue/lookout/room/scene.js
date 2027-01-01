// The live things of the control room that stage one needs: Farah, Rafael and Ingrid at their places, and the door that opens.
// careers-chapter/place/view.js loads this with ?scene=…, and shot.py takes the same people through folk-export.mjs.
//   ?people=none    leaves the room empty, for the measurement against the Cycles still
//   ?people=table   the three round the Orbit Table (level 2). Without it they look up as the door opens (level 0)
// The globe, the paths, the knob of the time rail, Sweep's screen and the tracks on the Sky Board belong to the levels and are not here.
import { person } from '../../../careers-chapter/place/folk.js';
import { DOOR_FOLK, TABLE, TABLE_MAN, at } from '../layout.js';
import { LOOKS } from './looks.js';

const TALL = 1.72;

/** The turn of somebody who stands at from and faces to. */
const towards = (from, to) => Math.atan2(to[0] - from[0], to[2] - from[2]);

export async function scene(place, stage, words) {
  const who = words.get('people');
  const door = place.things.door;
  const live = { door };
  if (who === 'none') {
    Object.values(place.things).forEach((thing) => { thing.visible = false; });
    return live;
  }

  /** Opens the door (1) or shuts it (0) without a jump. */
  let wanted = 0;
  let open = 0;
  live.open = (k) => { wanted = k; };
  if (door) {
    const shut = door.rotation.y;
    place.every((t, since) => {
      if (Math.abs(wanted - open) < 1e-4) return;
      open += (wanted - open) * (1 - Math.exp(-since * 3.2));
      door.rotation.y = shut - open * 1.9;
    });
  }

  const globe = [0, TABLE.y + 0.25, 0];
  const beyond = at(0.6, TABLE_MAN.beyond + 0.16);
  const stands = who === 'table'
    ? { farah: at(-1.95, 0.62), rafael: beyond, ingrid: at(2.05, 0.35) }
    : { farah: DOOR_FOLK.farah, rafael: at(0.6, 2.12), ingrid: at(2.2, 0.5) };
  const child = who === 'table' ? at(0, -3.4, 1.9) : [-3.2, TALL, 4.3];
  const people = Object.fromEntries(Object.entries(stands).map(([name, from]) => [name, person(place, LOOKS[name], { at: from, turn: towards(from, globe) })]));

  const rim = (right, far, out = 0) => at(right, far, TABLE.y + 0.05 + out);
  people.rafael.lean(0.3).reach('L', rim(0.95, 1.55)).reach('R', rim(0.25, 1.68)).look(who === 'table' ? globe : child);
  people.farah.look(who === 'table' ? globe : child).reach('R', rim(-1.55, 0.35));
  people.ingrid.look(child).mood('smile');
  return Object.assign(live, people);
}
