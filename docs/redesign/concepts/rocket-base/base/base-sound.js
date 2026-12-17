// Rocket Base: the base's own small sounds (sound hooks). Every sound is made in the browser with Web Audio, so no file is needed.
// It is silent until the child's first press anywhere on the page (browsers allow sound only after a press), and it never throws.
//   import { sfx, unlock } from '../../base/base-sound.js';
//   sfx('whirr')   plays one named sound; an unknown name plays nothing
// The names answer what the base's things give back from poke(): 'whirr' (Tick), 'spin' (Compass), and the names alive.js uses for
// people, dummies, the cat, gulls, the seal and the signs. Levels may add their own sounds; these are only the base's hooks.
let ctx = null, master = null, ready = false, pressed = false;
export function unlock() { if (!pressed) return false; if (ready) return true; try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ctx = ctx || new A(); if (ctx.state === 'suspended') ctx.resume(); master = master || ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination); ready = true; } catch (e) { ready = false; } return ready; }
if (typeof window !== 'undefined') window.addEventListener('pointerdown', () => { pressed = true; unlock(); }, { once: true, capture: true });
const tone = (f, d, type = 'triangle', v = 0.08, at = 0, slide = 0) => { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.02); };
const noise = (d, v = 0.06, freq = 1200, at = 0, q = 0.8) => { const t = ctx.currentTime + at, n = Math.floor(ctx.sampleRate * d), b = ctx.createBuffer(1, n, ctx.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(); s.buffer = b; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(f); f.connect(g); g.connect(master); s.start(t); };
const SOUNDS = {
  whirr: () => { noise(0.35, 0.05, 2400, 0, 4); tone(180, 0.3, 'sawtooth', 0.02, 0, 1.4); },   // Tick's paper
  spin: () => { [0, 0.06, 0.12, 0.18].forEach((a, i) => tone(900 + i * 120, 0.06, 'sine', 0.04, a)); },   // the Compass's arrow
  beep: () => tone(880, 0.09, 'square', 0.03),
  hello: () => { tone(420, 0.09, 'triangle', 0.05); tone(560, 0.11, 'triangle', 0.05, 0.09); },   // a person nods or waves
  flop: () => { noise(0.18, 0.07, 300, 0, 1); tone(140, 0.16, 'sine', 0.06, 0, 0.6); },   // a test dummy flops
  meow: () => tone(700, 0.35, 'sine', 0.05, 0, 0.7),
  purr: () => { for (let i = 0; i < 6; i++) noise(0.07, 0.05, 160, i * 0.09, 2); },
  gull: () => { tone(1300, 0.18, 'sawtooth', 0.025, 0, 0.75); tone(1250, 0.2, 'sawtooth', 0.025, 0.22, 0.7); },
  flap: () => { for (let i = 0; i < 4; i++) noise(0.06, 0.06, 700, i * 0.08, 1.5); },
  seal: () => { tone(260, 0.25, 'sawtooth', 0.04, 0, 1.3); noise(0.3, 0.05, 900, 0.2, 1); },   // a snort and a splash
  sign: () => { tone(320, 0.05, 'square', 0.03); noise(0.08, 0.04, 1800, 0.02, 2); },   // a signboard that cannot be pressed now taps like wood
  clunk: () => { noise(0.12, 0.09, 220, 0, 1); tone(90, 0.12, 'sine', 0.07, 0, 0.7); },
  hiss: () => noise(0.6, 0.05, 3200, 0, 0.6),
  rumble: () => { noise(1.4, 0.12, 90, 0, 0.7); tone(55, 1.2, 'sawtooth', 0.04, 0, 0.8); },   // an engine or a launch, far off
  // added by the Engine Fire builder for its brief's sounds (DIRECTION.md section 10), which the base did not have yet
  chime: () => { tone(660, 0.5, 'sine', 0.07); tone(494, 0.7, 'sine', 0.07, 0.32); },   // the two-note warning chime: never a siren or a buzzer
  ratchet: () => { for (let i = 0; i < 7; i++) noise(0.03, 0.08, 2600, i * 0.06, 3); },   // Gus's spanner
  bzzt: () => { tone(120, 0.18, 'sawtooth', 0.03, 0, 1.1); noise(0.15, 0.04, 4000, 0, 2); },   // a small electric "bzzt" for a loose wire
  thunk: () => { noise(0.1, 0.08, 180, 0, 1); tone(80, 0.16, 'sine', 0.07, 0, 0.7); },
  note: () => { tone(988, 0.08, 'square', 0.025); tone(1318, 0.1, 'square', 0.025, 0.09); },   // Tick's two square notes
  buoy: () => { tone(392, 1.6, 'sine', 0.025); tone(784, 1.2, 'sine', 0.01); },   // a far bell buoy
  // added by the Shake Test builder for its brief's sounds (levels/2-shake-test/BRIEF.md, "Sounds"); 'ding' and 'tune' are also used by Engine Fire
  thud: () => { noise(0.09, 0.07, 140, 0, 1); tone(62, 0.14, 'sine', 0.06, 0, 0.7); },   // the shake table's drum for up and down
  swish: () => noise(0.16, 0.05, 900, 0, 0.7),   // the shake table's drum for side to side
  rattle: () => { for (let i = 0; i < 5; i++) noise(0.025, 0.04, 3200, i * 0.035, 4); },   // loose metal rattling in a strong shake
  ring: () => { tone(1760, 0.5, 'sine', 0.035); tone(2637, 0.35, 'sine', 0.015, 0.01); },   // a bolt ringing on the concrete floor
  squeak: () => tone(2100, 0.16, 'sine', 0.02, 0, 1.25),   // Priya's paint pen
  steps: () => { for (let i = 0; i < 3; i++) noise(0.05, 0.02, 500, i * 0.42, 2); },   // far footsteps in the hall
  clack: () => { noise(0.05, 0.09, 2600, 0, 3); tone(320, 0.08, 'square', 0.03); },   // a brace snapping onto a part
  dial: () => noise(0.03, 0.06, 4200, 0, 5),   // the click of a dial
  ding: () => { tone(1318, 0.6, 'sine', 0.05); tone(1976, 0.4, 'sine', 0.02, 0.02); },   // a result with a tick
  tune: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, 'triangle', 0.05, i * 0.16)); },   // the small tune at the end of a level
  // added by the Abort Drill builder for its brief's sounds (levels/4-abort-drill/BRIEF.md, "Sounds")
  pock: () => { tone(520, 0.06, 'sine', 0.06, 0, 0.6); noise(0.04, 0.04, 1400, 0, 2); },   // a plug pulled out of its post
  plug: () => { tone(300, 0.09, 'sine', 0.08, 0, 0.55); noise(0.05, 0.07, 900, 0, 2); },   // a plug pushed home, firmer
  spark: () => { [0, 0.05, 0.1, 0.15, 0.2].forEach((a, i) => tone(700 + i * 160, 0.05, 'square', 0.02, a)); },   // the spark running along a wire
  fall: () => tone(330, 0.9, 'sine', 0.06, 0, 0.5),   // a low falling tone for "no safe plan" (never a buzzer)
  whoosh: () => { noise(1.4, 0.13, 700, 0, 0.5); noise(0.5, 0.08, 2400, 0, 0.7); },   // the escape tower firing
  pop: () => { noise(0.08, 0.1, 1600, 0, 1.5); tone(240, 0.1, 'sine', 0.05, 0, 0.6); },
  splash: () => { noise(1.1, 0.11, 500, 0, 0.6); noise(0.6, 0.06, 2200, 0.1, 0.8); },
  whistle: () => { tone(2200, 0.32, 'sine', 0.05); tone(2350, 0.25, 'sine', 0.03, 0.02); },   // Captain Imani's short whistle
  // added by the builder of the opening for its brief's sounds (levels/0-opening/BRIEF.md, "Sounds")
  pomp: () => { tone(150, 0.18, 'sine', 0.12, 0, 0.55); noise(0.12, 0.08, 420, 0, 1.2); },   // the hollow "pomp" of the air launcher
  rise: () => tone(700, 1.3, 'sine', 0.035, 0, 2.2),   // a soft whistle rising, for a good flight
  slide: () => { tone(1500, 0.9, 'triangle', 0.04, 0, 0.35); },   // the comic sliding whistle of a flop
  flumpf: () => { noise(0.22, 0.1, 260, 0, 0.9); tone(110, 0.2, 'sine', 0.07, 0, 0.6); },   // the soft "flumpf" of the foam model landing
  roll: () => { for (let i = 0; i < 4; i++) tone(1900 + (i % 2) * 260, 0.09, 'sine', 0.015, i * 0.22, 1.15); },   // a paint roller's squeak
  gust: () => noise(1.2, 0.07, 600, 0, 0.5),   // a puff of wind, and the fan
};
// A level's continuing sounds: loop('engine') gives { level(v), stop() } for a sound that runs until it is stopped. level(v) swells to v over about
// a second (the engine is never sudden). 'engine' is a deep round rumble with a crackle, muffled as if through ear defenders; 'sea' is the sea on the cliff;
// 'hum' is the hum of the slot glass.
export function loop(name) { const L = { level() { return L; }, stop() {} }; try { if (!unlock()) { L.pending = true; return L; }
  const n = Math.floor(ctx.sampleRate * 2), b = ctx.createBuffer(1, n, ctx.sampleRate), a = b.getChannelData(0); let last = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = name === 'sea' ? last * 0.995 + w * 0.05 : w; a[i] = name === 'sea' ? last * 4 : w; }
  const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = name === 'engine' ? 260 : name === 'sea' ? 700 : 150; const g = ctx.createGain(); g.gain.value = 0.0001;
  s.connect(f); f.connect(g); g.connect(master); s.start(); let o = null, og = null;
  if (name === 'engine' || name === 'hum') { o = ctx.createOscillator(); o.type = name === 'engine' ? 'sawtooth' : 'sine'; o.frequency.value = name === 'engine' ? 46 : 118; og = ctx.createGain(); og.gain.value = name === 'engine' ? 0.25 : 0.6; const of = ctx.createBiquadFilter(); of.type = 'lowpass'; of.frequency.value = 180; o.connect(of); of.connect(og); og.connect(g); o.start(); }
  let crack = null; if (name === 'engine') { const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 1800; hp.Q.value = 0.6; const cg = ctx.createGain(); cg.gain.value = 0.12; s.connect(hp); hp.connect(cg); cg.connect(g); crack = cg; }
  L.level = (v, sec = 1) => { try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t); g.gain.exponentialRampToValueAtTime(Math.max(0.0001, v), t + sec); if (crack) crack.gain.setTargetAtTime(v > 0.2 ? 0.14 : 0.0, t, 0.3); } catch (e) { /* sound is a nicety */ } return L; };
  L.stop = () => { try { L.level(0.0001, 0.4); setTimeout(() => { try { s.stop(); if (o) o.stop(); } catch (e) { /* gone */ } }, 600); } catch (e) { /* gone */ } };
  } catch (e) { /* sound is a nicety */ } return L; }
export function sfx(name) { try { if (!unlock() || !SOUNDS[name]) return false; SOUNDS[name](); return true; } catch (e) { return false; } }
export const SOUND_NAMES = Object.keys(SOUNDS);
