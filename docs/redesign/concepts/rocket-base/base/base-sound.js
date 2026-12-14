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
};
export function sfx(name) { try { if (!unlock() || !SOUNDS[name]) return false; SOUNDS[name](); return true; } catch (e) { return false; } }
export const SOUND_NAMES = Object.keys(SOUNDS);
