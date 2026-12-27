// Mars Base: what the sensors and the child's tester show (levels/1-sensor-hunt/BRIEF.md, "The numbers"). Plain code, no drawing.
//   read(room, seconds, test)   what every instrument of a room shows `seconds` after the test thing was held to the sensor (test false: nothing is held)
//   airAt(place)                the second hunt: where the air sensor is, what it shows, what Keeper does and what is seen after two minutes
//   newHunt(1 | 2 | 3)          the state of a hunt; name(hunt, sensor) and refit(hunt) are repairs, and each gives back the new state
export const FRESH = 7, KEEPER_LINE = 18;                 // air of 7 and above is fresh; Keeper puts a heater on under 18 degrees
export const PLACES = ['vent', 'door', 'pillar', 'sofa'];
const ramp = (t, up, down, hold = 0) => (t <= 0 ? 0 : t < up ? t / up : t < up + hold ? 1 : Math.max(0, 1 - (t - up - hold) / down));   // rises for `up` seconds, then falls back for `down`
export const ROOMS = {
  bunk: { system: 'heat', sensor: 21, truth: 9, kind: 'stuck', thing: 'mug', seen: ['frost', 'breath', 'blanket'] },
  common: { system: 'heat', sensor: 16, truth: 16, kind: 'healthy', thing: 'mug', seen: ['steam', 'cardigan', 'heaterOn'] },
  water: { system: 'water', sensor: 6, truth: 6, kind: 'slow', thing: 'bucket', seen: ['tube'] },
  air: { system: 'air', sensor: 9, truth: 9, middle: 8, kind: 'healthy', thing: 'fan', seen: ['ribbons'] },
};
export const warmed = { bunk: 19 };                        // what the Bunk Room's new sensor climbs to once the heater has been turned on by hand
// hunt 3 starts the Water Room at 9; o.warm: the Bunk Room with its new sensor and its heater on, where the sensor and the tester agree
export function read(room, t = 0, test = false, hunt = 1, o = {}) { const R = ROOMS[room], s = test ? t : 0;
  if (room === 'bunk' && o.warm) { const v = Math.round(warmed.bunk + 3 * ramp(s, 4, 4)); return { sensor: v, beside: v, middle: warmed.bunk }; }
  if (room === 'bunk') return { sensor: 21, beside: Math.round(9 + 3 * ramp(s, 4, 4)), middle: 9 };          // stuck: the mug moves the tester, never the sensor
  if (room === 'common') { const v = Math.round(16 + 3 * ramp(s, 3, 3)); return { sensor: v, beside: v, middle: 16 }; }
  if (room === 'water') { const v = hunt === 3 ? 9 : 6; return { tube: test && t > 0 ? v + 1 : v, sensor: test && t >= 6 ? v + 1 : v }; }               // slow: right, and six seconds late
  return { sensor: Math.round(9 - ramp(s, 1.5, 1.5)), beside: 9, middle: R.middle }; }
export const alarmRoom = () => Object.keys(ROOMS).find((r) => ROOMS[r].system === 'heat' && ROOMS[r].sensor < KEEPER_LINE);   // the tempting one
export const afterChange = (room) => ({ bunk: 9, common: 16, water: 6, air: 9 }[room]);                       // what a new sensor in that room shows

// the second hunt. Beside the vent and by the door the sensor sits in moving air of its own, so its figure does not follow the table's
const START = { vent: 9, door: 6, pillar: 4, sofa: 5 };
export function airAt(place) { const shows = START[place], keeper = shows >= FRESH ? 0 : shows >= 6 ? 1 : 2, table = 4 + 2 * keeper, then = place === 'pillar' || place === 'sofa' ? table : shows;
  return { place, shows, then, keeper: ['nothing', 'up a little', 'up'][keeper], table, mei: table >= FRESH ? 'awake' : table >= 6 ? 'rubs her eyes' : 'yawns', gerald: table >= FRESH ? 'up' : table >= 6 ? 'half' : 'droops', ribbons: table >= FRESH, mark: table >= FRESH ? 'tick' : table >= 6 ? 'dash' : 'cross' }; }

// the cost of a repair that does not help: ten minutes, one on the gauge (never under 4) and one step of the room (never past the third)
export const FROST = [1 / 3, 1 / 2, 0.8], YAWNERS = [['mei'], ['mei', 'idris'], ['mei', 'idris', 'emeka']];
export const newHunt = (n) => ({ hunt: n, clock: n === 1 ? 430 : 460, gauges: { air: n === 2 ? 7 : 10, heat: n === 1 ? 7 : 10, water: 10 }, system: { 1: 'heat', 2: 'air', 3: 'water' }[n], step: 0, helped: false, moved: false });
const cost = (h, helped) => { const g = { ...h.gauges }; g[h.system] = helped ? 10 : Math.max(4, g[h.system] - 1); const step = helped ? h.step : Math.min(2, h.step + 1); return { ...h, clock: h.clock + 10, gauges: g, step, helped, moved: !helped && step === 2 }; };   // moved: Commander Noor brings the people to the warm end, or opens the air bottle
export const name = (h, sensor) => cost(h, h.hunt === 1 ? sensor === 'bunk' : h.hunt === 3 ? sensor === 'water' : false);
export const refit = (h) => cost(h, false);                                // the second hunt: a new sensor beside the vent shows 9 too
export const move = (h, place) => (airAt(place).mark === 'dash' ? { ...h, clock: h.clock + 10 } : cost(h, airAt(place).mark === 'tick'));   // by the door the room got a little better, so nothing is lost but ten minutes
