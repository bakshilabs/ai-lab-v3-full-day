// The port's sounds, made in the browser with no sound files (DIRECTION.md section 10). Nothing is harsh or frightening; something that went
// wrong is a low wooden "bonk", never a buzzer. No sound plays until the child's first press on the page. Toy sounds are played quieter (gain 0.5).
// The structure follows Robot Farm's farm-sound.js; the voices and the ambience are the port's own.
//
//   import { sound, ambience, soundOn } from './port-sound.js'
//   sound('atlas') ('beacon', 'lofty', 'tally', 'rumble')   each agent's voice: Atlas a slow pair of low notes with a reel's whirr, Beacon a clear
//                                                          high bell, Lofty a rising slide like a whistle, Tally two quick wooden knocks, Rumble a low purr
//   sound('tubeOut'), sound('tubeIn')      the message tube: a whistle that rises as a canister leaves, a soft "pock" as it arrives
//   sound('bong', { pitch: 'coral' })      a box set down: a deep hollow note; each colour of box has its own pitch (a row of boxes is a xylophone)
//   sound('horn'), sound('foghorn')        a ship's horn, soft and far; the foghorn, softer still
//   sound('flaps')                         the clatter of the Port Board's flaps
//   sound('crane')                         a crane's hum and click
//   sound('stamp'), sound('lever')         a stamp's thump; a lever's clunk
//   sound('bonk')                          something that went wrong (soft, wooden)
//   sound('hm')                            a person's two notes
//   sound('purr'), sound('squawk'), sound('splash'), sound('scuttle'), sound('plop'), sound('bell'), sound('creak'), sound('ring'),
//   sound('snap'), sound('chime'), sound('tick'), sound('steam')            the toys' sounds (alive.js)
//   sound(name, { gain, pitch })           quieter or louder; pitch is a box colour for 'bong'
//   ambience(hour)                         the background for a time of the hour (dawn, morning, clouds, fog, dusk, night)
let ac = null, master = null, armed = false, pending = null;
const arm = () => { if (armed) return; armed = true; try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination); if (pending !== null) ambience(pending); } catch (e) { ac = null; } };
addEventListener('pointerdown', arm, { once: false, capture: true });
export const soundOn = () => !!ac;

const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
function tone(freq, t, { type = 'sine', a = 0.01, d = 0.2, peak = 0.3, glide = 0, out = master } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (glide) o.frequency.exponentialRampToValueAtTime(freq * glide, t + a + d); env(g, t, a, peak, d); o.connect(g).connect(out); o.start(t); o.stop(t + a + d + 0.05); }
let noiseBuf = null; const noise = () => { if (noiseBuf) return noiseBuf; noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; };
function hiss(t, { f = 1200, q = 1, a = 0.01, d = 0.2, peak = 0.2, type = 'bandpass', out = master, glide = 0 } = {}) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise(); s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t); if (glide) fl.frequency.exponentialRampToValueAtTime(f * glide, t + a + d); fl.Q.value = q; env(g, t, a, peak, d); s.connect(fl).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + a + d + 0.05); }
// a soft low hum with a slow wobble (the horns, the purr, the crane)
function hum(freq, t, { d = 1, peak = 0.1, wob = 0, wobF = 5, cut = 600, type = 'sawtooth', a = 0.15, out = master } = {}) { const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = type; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = cut;
  if (wob) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = wobF; lg.gain.value = wob; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + a + d + 0.1); }
  env(g, t, a, peak, d); o.connect(f).connect(g).connect(out); o.start(t); o.stop(t + a + d + 0.1); }

// each colour of box has its own note (a pentatonic scale, so any row of boxes sounds pleasant)
const BOX_NOTE = { coral: 196, teal: 220, blue: 247, green: 294, white: 330, rust: 175, violet: 262 };

const V = {
  atlas: (t, k) => { tone(147, t, { type: 'triangle', a: 0.04, d: 0.3, peak: 0.3 * k }); tone(196, t + 0.32, { type: 'triangle', a: 0.04, d: 0.4, peak: 0.28 * k }); hiss(t + 0.05, { f: 1800, q: 5, a: 0.05, d: 0.5, peak: 0.03 * k, glide: 1.6 }); },
  beacon: (t, k) => { for (const [f, p] of [[1760, 0.12], [1760 * 2.76, 0.03], [1760 * 5.4, 0.012]]) tone(f, t, { d: 1.1, peak: p * k }); },
  lofty: (t, k) => { tone(660, t, { a: 0.04, d: 0.42, peak: 0.16 * k, glide: 1.6 }); },
  tally: (t, k) => { for (const dt of [0, 0.1]) { tone(520, t + dt, { type: 'triangle', d: 0.06, peak: 0.3 * k, glide: 0.7 }); hiss(t + dt, { f: 1500, q: 2, d: 0.03, peak: 0.1 * k }); } },
  rumble: (t, k) => { hum(70, t, { d: 0.8, peak: 0.16 * k, wob: 6, wobF: 18, cut: 260 }); },
  tubeOut: (t, k) => { tone(700, t, { a: 0.05, d: 0.5, peak: 0.08 * k, glide: 2.2 }); hiss(t, { f: 2000, q: 1.5, a: 0.05, d: 0.5, peak: 0.05 * k, glide: 2 }); },
  tubeIn: (t, k) => { tone(240, t, { type: 'triangle', d: 0.08, peak: 0.3 * k, glide: 0.6 }); hiss(t, { f: 600, q: 1, d: 0.05, peak: 0.1 * k }); },
  bong: (t, k, o) => { const f = BOX_NOTE[o.pitch] || 220; tone(f, t, { type: 'sine', a: 0.005, d: 0.9, peak: 0.32 * k }); tone(f * 2.02, t, { a: 0.005, d: 0.35, peak: 0.08 * k }); hiss(t, { f: 400, q: 1, d: 0.06, peak: 0.08 * k }); },
  horn: (t, k) => { hum(110, t, { a: 0.25, d: 1.1, peak: 0.07 * k, cut: 500, wob: 1.2, wobF: 4 }); hum(138.6, t, { a: 0.25, d: 1.1, peak: 0.05 * k, cut: 500 }); },
  foghorn: (t, k) => { hum(82, t, { a: 0.6, d: 1.8, peak: 0.05 * k, cut: 320, wob: 0.8, wobF: 3 }); },
  flaps: (t, k) => { for (let i = 0; i < 9; i++) hiss(t + i * 0.045 + Math.random() * 0.01, { f: 2800, q: 2, d: 0.02, peak: 0.12 * k }); },
  crane: (t, k) => { hum(120, t, { a: 0.1, d: 0.5, peak: 0.04 * k, cut: 700, type: 'square' }); tone(1400, t + 0.62, { type: 'square', d: 0.02, peak: 0.05 * k }); },
  stamp: (t, k) => { tone(110, t, { type: 'triangle', d: 0.16, peak: 0.45 * k, glide: 0.6 }); hiss(t, { f: 500, q: 1, d: 0.06, peak: 0.15 * k }); },
  lever: (t, k) => { tone(180, t, { type: 'square', d: 0.05, peak: 0.08 * k, glide: 0.7 }); tone(120, t + 0.07, { type: 'triangle', d: 0.12, peak: 0.3 * k }); },
  bonk: (t, k) => { tone(150, t, { type: 'triangle', d: 0.25, peak: 0.4 * k, glide: 0.8 }); tone(300, t, { d: 0.1, peak: 0.1 * k }); },
  hm: (t, k) => { tone(392, t, { type: 'triangle', a: 0.03, d: 0.16, peak: 0.18 * k }); tone(523, t + 0.2, { type: 'triangle', a: 0.03, d: 0.24, peak: 0.18 * k, glide: 1.08 }); },
  purr: (t, k) => { const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 60; lfo.frequency.value = 24; lg.gain.value = 0.5; g.gain.value = 0; lfo.connect(lg).connect(g.gain); const f = ac.createBiquadFilter(); f.frequency.value = 300; const g2 = ac.createGain(); env(g2, t, 0.2, 0.25 * k, 1.2); o.connect(f).connect(g).connect(g2).connect(master); o.start(t); lfo.start(t); o.stop(t + 1.5); lfo.stop(t + 1.5); },
  squawk: (t, k) => { tone(900, t, { type: 'sawtooth', a: 0.01, d: 0.18, peak: 0.05 * k, glide: 0.55 }); hiss(t, { f: 2200, q: 3, d: 0.15, peak: 0.05 * k }); },
  splash: (t, k) => { hiss(t, { f: 1400, q: 0.7, a: 0.02, d: 0.5, peak: 0.25 * k, glide: 0.5 }); },
  scuttle: (t, k) => { for (let i = 0; i < 6; i++) hiss(t + i * 0.05, { f: 4200, q: 4, d: 0.015, peak: 0.08 * k }); },
  plop: (t, k) => { tone(380, t, { d: 0.1, peak: 0.25 * k, glide: 2.2 }); hiss(t + 0.02, { f: 1000, q: 1, d: 0.2, peak: 0.06 * k }); },
  bell: (t, k) => { for (const [f, p] of [[880, 0.1], [880 * 2.4, 0.03]]) tone(f, t, { d: 1.4, peak: p * k }); },
  creak: (t, k) => { tone(90, t, { type: 'sawtooth', a: 0.05, d: 0.4, peak: 0.04 * k, glide: 1.5 }); },
  ring: (t, k) => { tone(310, t, { type: 'triangle', d: 0.5, peak: 0.12 * k }); tone(310 * 2.9, t, { d: 0.25, peak: 0.03 * k }); },
  snap: (t, k) => { hiss(t, { f: 1800, q: 0.8, a: 0.005, d: 0.08, peak: 0.2 * k }); hiss(t + 0.11, { f: 1600, q: 0.8, a: 0.005, d: 0.06, peak: 0.12 * k }); },
  chime: (t, k) => { for (const [f, dt] of [[1046, 0], [1318, 0.08], [1568, 0.16]]) tone(f, t + dt, { d: 0.6, peak: 0.08 * k }); },
  tick: (t, k) => { tone(1500, t, { type: 'square', d: 0.015, peak: 0.04 * k }); },
  steam: (t, k) => { hiss(t, { f: 3000, q: 0.5, a: 0.03, d: 0.5, peak: 0.08 * k, type: 'highpass' }); },
};
export function sound(name, o = {}) { if (!ac || !V[name]) return; if (ac.state === 'suspended') ac.resume(); V[name](ac.currentTime + 0.01, o.gain ?? 1, o); }

// ---- the background of the port, by the time of the hour (DIRECTION.md section 10) ------------------------------------------------------
let amb = null;
export function ambience(hour = 10) { pending = hour; if (!ac) return; if (amb) { amb.stop(); amb = null; } const out = ac.createGain(); out.gain.value = 0; out.connect(master); out.gain.linearRampToValueAtTime(0.5, ac.currentTime + 2); let alive = true;
  const fog = hour >= 15.7 && hour < 16.6, night = hour >= 20, dusk = hour >= 17 && hour < 20, dawn = hour < 7, clouds = hour >= 9.5 && hour < 12.5;
  // water lapping against the quay wall, under everything
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); s.buffer = noise(); s.loop = true; f.type = 'lowpass'; f.frequency.value = fog ? 260 : 420; g.gain.value = 0.05; lfo.frequency.value = 0.35; lg.gain.value = 0.03; lfo.connect(lg).connect(g.gain); s.connect(f).connect(g).connect(out); s.start(); lfo.start();
  // wind (under the clouds and at dusk)
  let wind = null; if (clouds || dusk) { wind = ac.createBufferSource(); const wf = ac.createBiquadFilter(), wg = ac.createGain(); wind.buffer = noise(); wind.loop = true; wf.type = 'bandpass'; wf.frequency.value = 500; wf.Q.value = 0.6; wg.gain.value = 0.03; wind.connect(wf).connect(wg).connect(out); wind.start(); }
  const now = () => ac.currentTime;
  const event = () => { if (!alive) return; const t = now(), r = Math.random();
    if (fog) { if (r < 0.4) hiss(t, { f: 3000 + Math.random() * 1500, q: 6, d: 0.03, peak: 0.03, out }); else if (r < 0.7) V.bell(t, 0.25); else V.foghorn(t, 0.6); }
    else if (night) { if (r < 0.7) hiss(t, { f: 500, q: 0.8, a: 0.1, d: 0.6, peak: 0.04, out }); else hum(55, t, { d: 3, peak: 0.02, cut: 200 }); }
    else if (dusk) { if (r < 0.4) V.snap(t, 0.3); else if (r < 0.7) hum(120, t, { d: 2, peak: 0.008, cut: 300, type: 'square' }); else V.creak(t, 0.5); }
    else if (dawn) { if (r < 0.25) V.squawk(t, 0.4); else hiss(t, { f: 600, q: 0.8, a: 0.1, d: 0.5, peak: 0.04, out }); }
    else if (clouds) { if (r < 0.5) V.creak(t, 0.6); else V.squawk(t, 0.35); }
    else { if (r < 0.45) V.squawk(t, 0.4); else if (r < 0.8) tone(1200, t, { type: 'triangle', d: 0.03, peak: 0.02, out }); else hum(65, t, { d: 2.5, peak: 0.015, cut: 220 }); }   // gulls, halyards tapping, a far engine
    setTimeout(event, (fog ? 2600 : dawn ? 3000 : 1500) + Math.random() * 2400); };
  event();
  amb = { stop() { alive = false; out.gain.linearRampToValueAtTime(0, ac.currentTime + 1); setTimeout(() => { s.stop(); lfo.stop(); if (wind) wind.stop(); }, 1200); } }; return amb; }
