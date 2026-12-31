// E1. The sound set: the materials, the hand, the rising row of notes, the closing chord and the quiet beds of a place. docs/redesign/engagement/BUILD-PLAN.md, section 1.
//   sfx(name, { pitch, gain })   one sound; an unknown name plays nothing. sfx('roll', { sec }) is a drum roll. NAMES lists them all
//   note(step, { base })         a step of the five-note scale, on the recorded note.  scale({ steps }) gives { next(), finish(complete) }
//   chord({ size })              's' the recorded ding, 'm' a warm chord, 'l' the same chord with a fourth note above it, longer. The recorded tune belongs to the reward and is not played here
//   hum({ from, to })            { set(k), stop() }, a held tone under a hold, a pull or a turn
//   bed(name)                    { stop() }, a quiet sound under a scene. BEDS lists them all
//   quiet(k, sec)                lowers everything here to the share k
//   setSound(on)                 for a game that has a sound setting of its own: off is silence from this file
// Silent until the child's first press. tone(), hiss(), the first-press unlock and the way bed() is called come from community-planners/yard/sounds.js, which goes on using its own.
// The only recordings are the note and the ding of level-kit/sounds/, played through level-kit/sound.js. Everything else is made here with Web Audio, and no file is needed.
import { beep, chime } from '../level-kit/sound.js';
import { speed } from './base.js';
const TOP = 0.12;   // no sound is louder than this, before the master gain of 0.5: thirty laptops play in one room
let ctx = null, out = null, soft = null, pressed = false, on = true, share = 1;
const make = (A) => { ctx = A; out = ctx.createGain(); out.gain.value = on ? 0.5 : 0; soft = ctx.createGain(); soft.gain.value = share; soft.connect(out).connect(ctx.destination); };
const unlock = () => { if (!pressed || !on) return false; try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; if (!ctx) make(new A()); if (ctx.state === 'suspended') ctx.resume(); return true; } catch (e) { return false; } };
if (typeof window !== 'undefined') window.addEventListener('pointerdown', () => { pressed = true; unlock(); }, { once: true, capture: true });

// ---- the two makers -------------------------------------------------------------------------------------------------------------------
let P = 1, G = 1, cap = TOP;   // the pitch, the gain and the ceiling of the sound that is being made now
const loud = (v, most = cap) => Math.max(0.0002, Math.min(most, v * G));
const tone = (f, d, v = 0.07, at = 0, slide = 0, type = 'sine') => { f *= P; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud(v), t + Math.min(0.012, d / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(soft); o.start(t); o.stop(t + d + 0.02); };
// A narrow band of noise is much quieter than its gain says, so hiss() makes up for what its filter takes away: v is then close to the greatest strength that is heard, as it is for tone().
// rise: the share of d over which the noise swells before it falls away; 0 is a knock, 0.4 is a breath. slide moves the colour of the noise
const hiss = (d, v = 0.05, f = 1200, at = 0, q = 0.8, slide = 0, rise = 0) => { f *= P; v *= Math.min(4, 0.58 / Math.sqrt(Math.min(1, f / q * 1.57 / 22050))); const t = ctx.currentTime + at, n = Math.max(1, Math.floor(ctx.sampleRate * d)), b = ctx.createBuffer(1, n, ctx.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), l = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; l.type = 'bandpass'; l.frequency.setValueAtTime(f, t); if (slide) l.frequency.exponentialRampToValueAtTime(Math.max(60, f * slide), t + d); l.Q.value = q; if (rise) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud(v, cap * 4), t + d * rise); } else g.gain.setValueAtTime(loud(v, cap * 4), t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(l).connect(g).connect(soft); s.start(t); };
const many = (n, gap, fn) => { for (let i = 0; i < n; i++) fn(i * gap, i); };
const any = (a, b) => a + Math.random() * (b - a);

// ---- the sounds of materials and of the hand ------------------------------------------------------------------------------------------
const S = {
  thud: () => { tone(95, 0.22, 0.1, 0, 0.55); hiss(0.08, 0.04, 180, 0, 0.8); },
  knock: () => { hiss(0.04, 0.06, 700, 0, 2); tone(240, 0.09, 0.08, 0, 0.7, 'triangle'); },
  clack: () => { hiss(0.03, 0.08, 1700, 0, 3); tone(520, 0.05, 0.06, 0, 0.8, 'triangle'); },
  clunk: () => { tone(140, 0.2, 0.06, 0, 0.7, 'triangle'); hiss(0.06, 0.05, 420, 0, 1.5); tone(612, 0.3, 0.02); tone(947, 0.22, 0.012); },
  clink: () => { tone(2350, 0.28, 0.05); tone(3480, 0.18, 0.025, 0.004); hiss(0.015, 0.06, 5200, 0, 2); },
  creak: () => { let t = 0; many(14, 0, (a, i) => { hiss(0.022, 0.07, 620 + i * 26, t, 9); tone(310 + i * 9, 0.02, 0.05, t, 0, 'triangle'); t += 0.055 - i * 0.0022; }); },
  ratchet: () => { hiss(0.018, 0.07, 2600, 0, 4); tone(880, 0.025, 0.05, 0, 0.7, 'triangle'); hiss(0.014, 0.06, 1500, 0.03, 4); },
  twang: () => { tone(196, 0.6, 0.09, 0, 0.94, 'triangle'); tone(392, 0.35, 0.04, 0, 0.94, 'triangle'); tone(588, 0.2, 0.025, 0, 0.95); },
  pop: () => { tone(300, 0.08, 0.1, 0, 2.6); hiss(0.02, 0.03, 1400, 0, 1); },
  slap: () => { hiss(0.06, 0.07, 1100, 0, 0.7); hiss(0.05, 0.05, 380, 0, 1); },
  squeak: () => { tone(920, 0.09, 0.045, 0, 1.45, 'triangle'); tone(1330, 0.08, 0.035, 0.07, 0.8, 'triangle'); },
  rustle: () => many(5, 0.055, (a) => hiss(any(0.05, 0.1), any(0.05, 0.09), any(2600, 4200), a + any(0, 0.02), 0.8, 0, 0.3)),
  crumble: () => many(11, 0.028, (a, i) => hiss(any(0.02, 0.05), 0.08 - i * 0.005, any(350, 1300), a + any(0, 0.015), 1.6)),
  squelch: () => { hiss(0.2, 0.06, 300, 0, 3, 2.6, 0.35); tone(130, 0.16, 0.05, 0.02, 1.9); tone(420, 0.06, 0.05, 0.17, 1.6); },
  splash: () => { hiss(0.38, 0.08, 1500, 0, 0.7, 0.5, 0.08); many(4, 0.07, (a) => tone(any(700, 1500), 0.06, 0.03, 0.1 + a, 1.5)); },
  plink: () => { tone(1180, 0.05, 0.05, 0, 1.6); tone(1890, 0.4, 0.05, 0.03); tone(2830, 0.2, 0.015, 0.03); },
  puff: () => hiss(0.22, 0.07, 620, 0, 0.6, 1.6, 0.25),
  whoosh: () => hiss(0.55, 0.08, 420, 0, 0.9, 3.4, 0.5),
  flump: () => { hiss(0.18, 0.06, 240, 0, 0.7); tone(70, 0.18, 0.06, 0, 0.6); hiss(0.25, 0.03, 2800, 0.03, 0.6); },
  hushh: () => hiss(0.85, 0.06, 3800, 0, 0.7, 0.8, 0.3),
  roll: ({ sec = 1.2 } = {}) => { const n = Math.max(2, Math.round(sec * 17)); many(n, sec / n, (a, i) => { const v = 0.03 + 0.04 * (i / n); hiss(0.075, v, 260, a + any(0, 0.008), 0.8); hiss(0.05, v * 0.5, 1900, a, 0.8); }); },
  paper: () => { hiss(0.14, 0.09, 2100, 0, 1, 1.5, 0.3); hiss(0.08, 0.06, 3400, 0.1, 1.2); },
};
export const NAMES = Object.keys(S);
const play = (name, o) => { P = (o.pitch || 1) * (0.96 + Math.random() * 0.08); G = o.gain ?? 1; try { S[name](o); return true; } catch (e) { return false; } finally { P = G = 1; } };
export const sfx = (name, o = {}) => (Object.hasOwn(S, name) && unlock() ? play(name, o || {}) : false);

// ---- the row of notes and the chord ---------------------------------------------------------------------------------------------------
const FIVE = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3];   // C, D, E, G, A
const pitchOf = (step, base) => { const s = Math.max(0, Math.round(step)); return base * FIVE[s % 5] * 2 ** Math.floor(s / 5); };
// the recorded note can be played between 258 and 1919 hertz (level-kit/sound.js holds it there); a note above that is made here, so that a long row goes on climbing
export const note = (step, { base = 523 } = {}) => { if (!unlock()) return false; const f = pitchOf(step, base); if (f > 1900) tone(f, 0.3, 0.05, 0, 0, 'triangle'); else beep(f, 0.3, 'triangle', 0.08 * share); return true; };
// a row of more than ten starts an octave lower, so that every step can be heard to rise; a row of more than fifteen repeats a step now and then
export const scale = ({ steps = 5 } = {}) => { let i = 0, over = false; const base = steps > 10 ? 261.6 : 523, squeeze = steps > 15 ? 14 / (steps - 1) : 1;
  return { next() { if (!over) note(Math.floor(i++ * squeeze), { base }); }, finish(complete) { if (over) return; over = true; if (complete) chord(); } }; };
// each note of a chord: [hertz, when it enters, how long it lasts]. In the large one all four end together, 1.6 seconds after the first began
const NOTES = { m: [[261.6, 0, 1.2], [329.6, 0.03, 1.17], [392, 0.06, 1.14]], l: [[261.6, 0, 1.6], [329.6, 0.03, 1.57], [392, 0.06, 1.54], [523.2, 0.21, 1.39]] };
const strike = (size) => (NOTES[size] || NOTES.m).forEach(([f, at, d]) => tone(f, d, 0.04, at, 0, 'triangle'));
export const chord = ({ size = 'm' } = {}) => { if (!unlock()) return false; if (size === 's') { chime(); return true; }
  strike(size); return true; };

// ---- the held tone --------------------------------------------------------------------------------------------------------------------
export function hum({ from = 180, to = 420 } = {}) { let o = null, g = null, over = false;
  const begin = (f) => { if (o || over || !unlock()) return; try { o = ctx.createOscillator(); g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.08); o.connect(g).connect(soft); o.start(); } catch (e) { o = null; } };
  begin(from);
  return { set(k) { const f = from + (to - from) * Math.max(0, Math.min(1, k)); begin(f); if (o) o.frequency.setTargetAtTime(f, ctx.currentTime, 0.03); },
    stop() { if (over) return; over = true; if (o) try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, 0.035); o.stop(t + 0.25); } catch (e) { /* already silent */ } } }; }

// ---- the quiet sound under a scene ----------------------------------------------------------------------------------------------------
// Each bed is a held layer of noise, [colour in hertz, how narrow, strength, how slowly it breathes in seconds], and things that are heard now and then, [fn, milliseconds]. All of it goes through one gain of 0.03
const chirp = (f, n) => many(n, 0.12, (a, i) => tone(f * (1 + 0.16 * (i % 3)), 0.09, 0.05, a, i % 2 ? 0.8 : 1.25));
const BED = {
  birds: { air: [[900, 0.4, 0.25, 7]], now: [[() => chirp(any(2100, 2700), 2 + Math.floor(any(0, 3))), 2300], [() => chirp(any(1500, 1900), 4), 5900]] },
  wind: { air: [[340, 0.7, 1.6, 5], [760, 1.2, 0.5, 8]], now: [] },
  water: { air: [[620, 0.6, 0.9, 4], [1700, 0.8, 0.4, 3]], now: [[() => tone(any(500, 900), 0.09, 0.08, 0, 1.6), 900]] },
  harbour: { air: [[260, 0.6, 1.2, 6]], now: [[() => hiss(0.5, 0.05, 700, 0, 0.7, 0.6, 0.3), 2600], [() => many(2, 0.34, (a) => tone(any(1250, 1400), 0.26, 0.1, a, 0.72, 'triangle')), 8300]] },
  crowd: { air: [[480, 0.9, 1.1, 3]], now: [[() => tone(any(170, 320), any(0.15, 0.35), 0.1, 0, any(0.8, 1.25), 'triangle'), 330]] },
  machines: { air: [[110, 2.5, 2.2, 9], [420, 2, 0.4, 6]], now: [[() => { hiss(0.04, 0.05, 900, 0, 2); hiss(0.04, 0.03, 1300, 0.3, 2); }, 1200]] },
  rain: { air: [[2600, 0.4, 0.7, 6]], now: [[() => many(3, 0.09, (a) => tone(any(1300, 2100), 0.04, 0.06, a, 1.3)), 420]] },
  snow: { air: [[320, 0.8, 1, 8]], now: [[() => tone(any(2300, 2700), 0.5, 0.03), 4700]] },
};
export const BEDS = Object.keys(BED);
// "Music off" is kept on the device by game/music.js, which every game shares
const musicOn = () => { try { return localStorage.getItem('eco-town-music') !== 'off'; } catch (e) { return true; } };
const noise = (sec) => { const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; return b; };
const lay = (b, g) => { const buf = noise(3), src = []; for (const [f, q, v, sec] of b.air) { const s = ctx.createBufferSource(), l = ctx.createBiquadFilter(), a = ctx.createGain(), o = ctx.createOscillator(), d = ctx.createGain(); s.buffer = buf; s.loop = true; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; a.gain.value = v; o.frequency.value = 1 / sec; d.gain.value = v * 0.35; o.connect(d).connect(a.gain); s.connect(l).connect(a).connect(g); s.start(0, Math.random() * 2); o.start(); src.push(s, o); } return src; };
const through = (g, fn) => { const s = soft; soft = g; G = 8; cap = 1; try { fn(); } catch (e) { /* silent */ } finally { soft = s; G = 1; cap = TOP; } };   // the makers write to the bed's own gain for the length of one call, at full strength
export function bed(name) { const b = Object.hasOwn(BED, name) ? BED[name] : null; if (!b) return { stop() {} };
  let g = null, src = [], over = false, heard = false; const timers = [];
  const check = () => { if (over) return; const want = musicOn() && !document.hidden; if (!g) { if (!want || !unlock()) return; g = ctx.createGain(); g.gain.value = 0; g.connect(soft); src = lay(b, g); } if (want !== heard) { heard = want; g.gain.setTargetAtTime(want ? 0.03 : 0, ctx.currentTime, 0.15); } };
  check(); timers.push(setInterval(check, 500)); for (const [fn, ms] of b.now) timers.push(setInterval(() => { if (g && heard && on) through(g, fn); }, ms));
  return { stop() { if (over) return; over = true; timers.forEach(clearInterval); if (g) try { const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.5); src.forEach((s) => s.stop(t + 0.55)); } catch (e) { /* already silent */ } } }; }

// ---- loudness -------------------------------------------------------------------------------------------------------------------------
export function quiet(k, sec = 0.2) { share = Math.max(0, Math.min(1, k)); if (!ctx) return; const t = ctx.currentTime, g = soft.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(share, t + Math.max(0.01, sec / speed())); }
export const setSound = (v) => { on = !!v; if (out) out.gain.value = on ? 0.5 : 0; };

// ---- for checking only ----------------------------------------------------------------------------------------------------------------
// draws one sound without a loudspeaker and gives { peak, sec, wave }: its greatest strength after the master gain, how long it can be heard, and its samples
export async function probe(name, o = {}, len = 2.2) { const keep = [ctx, out, soft, share], off = new OfflineAudioContext(1, 44100 * len, 44100); share = 1; make(off);
  try { if (Object.hasOwn(S, name)) play(name, o); else if (name === 'chord' || name === 'chord l') strike(name === 'chord' ? 'm' : 'l'); else if (Object.hasOwn(BED, name)) { const g = off.createGain(); g.gain.value = 0.03; g.connect(soft); lay(BED[name], g); for (const [fn] of BED[name].now) through(g, fn); } } finally { [ctx, out, soft, share] = keep; }
  const w = (await off.startRendering()).getChannelData(0); let peak = 0, end = 0; for (let i = 0; i < w.length; i++) { const v = Math.abs(w[i]); if (v > peak) peak = v; if (v > 0.0005) end = i; } return { peak, sec: end / 44100, wave: w }; }
