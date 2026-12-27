// The Bouncers of Sensor Fusion (levels/3-sensor-fusion/BRIEF.md): what each instrument shows at each moment, which one is fooled, and where the Bouncer stops
export const RELEASE = 9000, HOLD_S = 5, CHECK_S = 3, HOOKS = ['camera', 'ping', 'gauge'], SHELL_AFTER = 3;   // the third Bouncer to one flag: the strip lights by itself
export const MOMENTS = { 1: { opens: 2400, sinks: 10, decides: 1800, window: 60, bouncer: 1, choice: 1 }, 2: { opens: 3000, sinks: 10, decides: 2400, window: 60, bouncer: 2, choice: 2 },
  3: { opens: 300, sinks: 0.5, decides: 280, window: 40, bouncer: 2, choice: 2, trueOpens: 120, trueDecides: 100 } };
const camera = { fooled: 'camera', beady: { safe: false, confidence: 96, lamps: 3 }, away: 'camera', ping: 'flat', swing: 'patch swings', twice: [0, 0] }, echo = { fooled: 'ping', away: 'ping', ping: 'spike', spike: 40, swing: 'disc shrinks', twice: [40, 26] }, stuck = { fooled: 'camera', away: 'camera', ping: 'flat', swing: 'nothing swings', twice: [0, 0] };
export const SETS = { 1: { 1: camera, 2: echo, 3: { fooled: 'gauge', gauge: 300, ping: 120, twice: [120, 119], swing: 'nothing', hold: { gauge: [300, 299.5, 299, 298.5, 298, 297.5], ping: [120, 120, 120, 120, 120, 120] } } },
  2: { 1: { ...echo, beady: null }, 2: stuck, 3: { fooled: 'ping', gauge: 150, ping: 60, twice: [60, 150], swing: 'nothing', hold: { gauge: [150, 150, 150, 150, 150, 150], ping: [60, 150, 60, 150, 60, 150] } } } };
export const windowOf = (m) => (MOMENTS[m].opens - MOMENTS[m].decides) / MOMENTS[m].sinks;
// peg: 'camera', 'ping', 'gauge' or null when the window ran out. metres is how far from the flag the Bouncer stops, and way names the direction in layout.js
export function drop(set, m, peg) { const fooled = SETS[set][m].fooled, ok = peg === fooled, follows = peg ? HOOKS.filter((h) => h !== peg) : [fooled]; const metres = ok ? 0 : m === 3 ? 900 : 600;
  return { set, moment: m, peg, fooled, follows, ok, metres, way: ok ? null : m === 3 ? 'long' : 'aside', mark: ok ? 'tick' : 'cross' }; }
export const stripLit = (triedForThisFlag) => triedForThisFlag >= SHELL_AFTER;
