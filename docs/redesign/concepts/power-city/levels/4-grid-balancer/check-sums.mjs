// Checks the numbers of Grid Balancer against the brief: node check-sums.mjs
import { play, sides, newRun, step, levelHours, lampHours, HOUR_S, HOURS, THINGS } from './sums.js';
const out = (name, r) => console.log(`${name}: level ${r.level} of 6, lamps ${r.lamps} hours, jars at the end ${r.jars}, wasted ${r.wasted}`);
// the brief: a child who does nothing is level in 2 of the 6 hours
out('does nothing (first evening)', play('first', []));
// the way written in the brief
const way = [[0, 'lamps'], [0, 'fill'], [12, 'rest'], [24, 'lamps'], [24, 'pour'], [48, 'rest'], [60, 'lamps'], [60, 'signs']];
out('the written way (first evening)', play('first', way));
out('the written way, each change 1 second late', play('first', way.map(([t, a]) => [t ? t + 1 : 0, a])));
// a child who reacts to each change 3 seconds late, with no forecast (the rule the play script's middle player also follows)
function reactor(ev, late = 3) { const R = newRun(ev); const dt = 1 / 60; let next = 0;
  const act = () => { const s = sides(ev, R.t, R.things, R.tap); let d = s.diff;
    if (R.tap !== 'rest' && Math.abs(d) <= 1) return; // fine as it is
    if (d >= 2) { if (R.tap === 'pour') { R.tap = 'rest'; d -= 2; } for (const n of ['lamps', 'wheel', 'signs']) if (d >= THINGS[n] + 1 && !R.things[n]) { R.things[n] = true; d -= THINGS[n]; } if (d >= 2 && R.jars < 10) { R.tap = 'fill'; d -= 2; } }
    if (d <= -2) { if (R.tap === 'fill') { R.tap = 'rest'; d += 2; } for (const n of ['lamps', 'wheel', 'signs']) if (d <= -THINGS[n] - 0 && R.things[n]) { R.things[n] = false; d += THINGS[n]; } if (d <= -2 && R.jars > 0) { R.tap = 'pour'; d += 2; } } };
  while (R.t < HOURS * HOUR_S - 1e-9) { if (R.t >= next) { act(); next += HOUR_S; if (next === HOUR_S) next = HOUR_S + late; } step(R, dt); if (R.t >= next - HOUR_S && R.t < next - HOUR_S + dt && next > HOUR_S + late) {} }
  return { level: levelHours(R), lamps: lampHours(R), jars: +R.jars.toFixed(2), wasted: Math.floor(R.wasted) }; }
out('reacts 3 seconds late, no forecast (first evening)', reactor('first'));
out('does nothing (parade evening)', play('parade', []));
out('reacts 3 seconds late (parade evening)', reactor('parade'));
