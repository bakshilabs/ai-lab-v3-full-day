// Rocket Base: the engine of Engine Fire and its six readings (levels/1-engine-fire/BRIEF.md, "The engine and its numbers").
// No three.js here: a level and base/model-check.mjs both use it. Time is in burn-seconds; a whole burn is 30.
//   burn({ firing: 'A' | 'B', sensorSwapped, clampFixed, start })   one burn of the engine
//     .step(realSeconds, lever)   lever 'full' | 'low' | 'stop'; at Full the clock counts two burn-seconds for each real second; at Low and Stop it never counts
//     .readings()                 { heat1, heat2, press1, press2, shake1, shake2, jet } as figures (without the quiver of one either way, which the picture adds)
//     .outside()                  the names of the gauges that are outside their usual band
//     .tap(plug)                  tapping a plug of the junction box (1 to 6): true when that gauge's needle jumps
//     .swapSensor(n), .fixClamp() Gus's two repairs
//     state: { t, running, lit, cutOut, cracked, done }
export const USUAL = { heat: [55, 75], press: [38, 42], shake: [0, 4] };
export const BURN = 30, CUTOUT_AT = 20, A_DRIFT_AT = 12, B_FAULT_AT = 16;
// the plugs of the junction box, in order: Heat 1, Heat 2, Pressure 1, Pressure 2, Shake 1, Shake 2
export const PLUGS = ['heat1', 'heat2', 'press1', 'press2', 'shake1', 'shake2'];
export function burn({ firing = 'A', sensorSwapped = false, clampFixed = false, start = 0 } = {}) {
  const S = { firing, t: start, lever: 'stop', lit: false, running: false, cutOut: false, cracked: false, done: false, sensorSwapped, clampFixed, held: null };
  const faultB = () => S.firing === 'B' && !S.clampFixed && S.t >= B_FAULT_AT;
  S.readings = () => { const lit = S.lever !== 'stop' && !S.cutOut, k = lit ? 1 : 0;
    let heat2 = 66; if (S.firing === 'A' && !S.sensorSwapped && S.t > A_DRIFT_AT) heat2 = Math.min(99, 66 + 3 * (S.t - A_DRIFT_AT));
    // Heat 1 reads 66, as the brief's sentences have it ("The new sensor reads 66, the same as Heat 1"); the level builder changed it from 64
    const r = { heat1: 66, heat2, press1: 40, press2: 40, shake1: 3, shake2: 3, jet: false };
    if (faultB()) Object.assign(r, { press1: 35, press2: 35, shake1: 6, shake2: 6, jet: true });
    // the gauges read what the engine is doing; with the engine out they fall back, except that a drifting sensor keeps its wrong figure
    if (!k) { r.heat1 = 20; if (!(S.firing === 'A' && !S.sensorSwapped && S.t > A_DRIFT_AT)) r.heat2 = 20; r.press1 = r.press2 = 0; r.shake1 = r.shake2 = 0; r.jet = false; }
    return r; };
  S.outside = () => { const r = S.readings(); if (S.lever === 'stop' || S.cutOut) return []; return PLUGS.filter((n) => { const b = USUAL[n.replace(/\d/, '')]; return r[n] < b[0] || r[n] > b[1]; }); };
  S.step = (dt, lever) => { S.lever = lever; if (S.cutOut || S.done) return S; if (lever !== 'full') return S;
    let left = dt * 2; while (left > 0) { const d = Math.min(left, 0.05); S.t = Math.min(BURN, S.t + d); left -= d;
      if (faultB() && S.t >= CUTOUT_AT) { S.t = CUTOUT_AT; S.cutOut = true; S.cracked = true; S.lever = 'stop'; return S; }   // the engine's own safety cut-out
      if (S.t >= BURN) { S.done = true; return S; } }
    return S; };
  S.tap = (plug) => { const n = typeof plug === 'number' ? PLUGS[plug - 1] : plug; return S.firing === 'A' && !S.sensorSwapped && n === 'heat2'; };
  S.swapSensor = (n) => { const name = typeof n === 'number' ? PLUGS[n - 1] : n; if (name === 'heat2') S.sensorSwapped = true; return S; };   // swapping any other sensor changes no reading
  S.fixClamp = () => { S.clampFixed = true; S.cracked = false; S.cutOut = false; return S; };
  return S; }
// runs a burn with the lever held as given, for the checks: plan is a list of [realSeconds, lever] pairs
export function run(opts, plan) { const S = burn(opts); for (const [sec, lever] of plan) { let left = sec; while (left > 0) { const d = Math.min(0.05, left); S.step(d, lever); left -= d; } } return S; }
