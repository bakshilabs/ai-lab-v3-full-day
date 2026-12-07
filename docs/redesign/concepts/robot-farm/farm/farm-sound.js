// The farm's sounds, made in the browser with no sound files (DIRECTION.md section 9). Nothing is harsh or frightening; a wrong answer is a
// soft wooden "bonk", never a buzzer. No sound plays until the child's first press on the page.
//
//   import { sound, ambience } from './farm-sound.js'
//   sound('pip')  ('digby', 'fern', 'drip')   each robot's voice of two or three soft notes
//   sound('servo'), sound('pop'), sound('knock'), sound('bonk'), sound('hm'), sound('click'), sound('splash'), sound('patter'),
//   sound('cluck'), sound('bark'), sound('bleat'), sound('purr'), sound('quack'), sound('crow'), sound('creak'), sound('rustle'), sound('chime'), sound('tick')
//   sound(name, { gain }) plays it quieter or louder (the aliveness sounds use gain 0.5, so that they are quieter than the task's sounds)
//   ambience(time) starts the background of the farm for a time of day: birdsong in the morning, bees at noon, crickets in the evening and at night
let ac = null, master = null, armed = false, pending = null;
const arm = () => { if (armed) return; armed = true; try { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.gain.value = 0.55; master.connect(ac.destination); if (pending !== null) ambience(pending); } catch (e) { ac = null; } };
addEventListener('pointerdown', arm, { once: false, capture: true });
export const soundOn = () => !!ac;

const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
function tone(freq, t, { type = 'sine', a = 0.01, d = 0.2, peak = 0.3, glide = 0, out = master } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (glide) o.frequency.exponentialRampToValueAtTime(freq * glide, t + a + d); env(g, t, a, peak, d); o.connect(g).connect(out); o.start(t); o.stop(t + a + d + 0.05); }
let noiseBuf = null; const noise = () => { if (noiseBuf) return noiseBuf; noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; };
function hiss(t, { f = 1200, q = 1, a = 0.01, d = 0.2, peak = 0.2, type = 'bandpass', out = master, glide = 0 } = {}) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise(); s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t); if (glide) fl.frequency.exponentialRampToValueAtTime(f * glide, t + a + d); fl.Q.value = q; env(g, t, a, peak, d); s.connect(fl).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + a + d + 0.05); }

const V = {
  pip: (t, k) => { tone(880, t, { type: 'triangle', d: 0.08, peak: 0.22 * k }); tone(1175, t + 0.09, { type: 'triangle', d: 0.08, peak: 0.22 * k }); tone(1568, t + 0.18, { type: 'triangle', d: 0.12, peak: 0.18 * k }); },
  digby: (t, k) => { tone(196, t, { d: 0.2, peak: 0.35 * k, glide: 1.12 }); tone(247, t + 0.2, { d: 0.28, peak: 0.3 * k, glide: 0.96 }); },
  fern: (t, k) => { for (const [f, dt] of [[1318, 0], [1760, 0.14]]) { tone(f, t + dt, { d: 0.9, peak: 0.14 * k }); tone(f * 2.76, t + dt, { d: 0.35, peak: 0.04 * k }); } },
  drip: (t, k) => { for (let i = 0; i < 3; i++) tone(500 + i * 160, t + i * 0.09, { d: 0.09, peak: 0.2 * k, glide: 1.8 }); },
  servo: (t, k) => { tone(140, t, { type: 'sawtooth', a: 0.04, d: 0.35, peak: 0.05 * k, glide: 1.6 }); hiss(t, { f: 2400, q: 6, a: 0.04, d: 0.35, peak: 0.03 * k }); },
  pop: (t, k) => { tone(520, t, { d: 0.07, peak: 0.3 * k, glide: 0.5 }); },
  knock: (t, k) => { tone(210, t, { type: 'triangle', d: 0.12, peak: 0.4 * k, glide: 0.7 }); hiss(t, { f: 900, q: 2, d: 0.05, peak: 0.12 * k }); },
  bonk: (t, k) => { tone(150, t, { type: 'triangle', d: 0.25, peak: 0.4 * k, glide: 0.8 }); tone(300, t, { d: 0.1, peak: 0.1 * k }); },
  hm: (t, k) => { tone(392, t, { type: 'triangle', a: 0.03, d: 0.16, peak: 0.18 * k }); tone(523, t + 0.2, { type: 'triangle', a: 0.03, d: 0.24, peak: 0.18 * k, glide: 1.08 }); },
  click: (t, k) => { hiss(t, { f: 3000, q: 1, d: 0.03, peak: 0.3 * k, type: 'highpass' }); tone(1800, t + 0.04, { type: 'square', d: 0.02, peak: 0.05 * k }); },
  splash: (t, k) => { hiss(t, { f: 1400, q: 0.7, a: 0.02, d: 0.5, peak: 0.25 * k, glide: 0.5 }); },
  patter: (t, k) => { for (let i = 0; i < 14; i++) hiss(t + Math.random() * 0.9, { f: 2500 + Math.random() * 2500, q: 3, d: 0.03, peak: 0.08 * k }); },
  cluck: (t, k) => { for (let i = 0; i < 3; i++) tone(600 + Math.random() * 80, t + i * 0.12, { type: 'square', d: 0.05, peak: 0.05 * k, glide: 0.7 }); },
  bark: (t, k) => { for (let i = 0; i < 2; i++) { tone(330, t + i * 0.22, { type: 'sawtooth', a: 0.01, d: 0.1, peak: 0.08 * k, glide: 0.6 }); hiss(t + i * 0.22, { f: 700, q: 2, d: 0.1, peak: 0.1 * k }); } },
  bleat: (t, k) => { const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 420; lfo.frequency.value = 14; lg.gain.value = 30; lfo.connect(lg).connect(o.frequency); env(g, t, 0.05, 0.06 * k, 0.6); const f = ac.createBiquadFilter(); f.frequency.value = 1400; o.connect(f).connect(g).connect(master); o.start(t); lfo.start(t); o.stop(t + 0.7); lfo.stop(t + 0.7); },
  purr: (t, k) => { const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 60; lfo.frequency.value = 24; lg.gain.value = 0.5; g.gain.value = 0; lfo.connect(lg).connect(g.gain); const f = ac.createBiquadFilter(); f.frequency.value = 300; const g2 = ac.createGain(); env(g2, t, 0.2, 0.25 * k, 1.2); o.connect(f).connect(g).connect(g2).connect(master); o.start(t); lfo.start(t); o.stop(t + 1.5); lfo.stop(t + 1.5); },
  quack: (t, k) => { tone(300, t, { type: 'sawtooth', d: 0.14, peak: 0.07 * k, glide: 0.8 }); hiss(t, { f: 1200, q: 4, d: 0.14, peak: 0.06 * k }); },
  crow: (t, k) => { [0, 0.18, 0.32, 0.5].forEach((dt, i) => tone([520, 700, 760, 600][i], t + dt, { type: 'sawtooth', a: 0.02, d: 0.16, peak: 0.04 * k, glide: [1.2, 1.05, 0.95, 0.7][i] })); },
  creak: (t, k) => { tone(90, t, { type: 'sawtooth', a: 0.05, d: 0.4, peak: 0.04 * k, glide: 1.5 }); },
  rustle: (t, k) => { hiss(t, { f: 3500, q: 0.6, a: 0.05, d: 0.45, peak: 0.12 * k }); },
  chime: (t, k) => { for (const [f, dt] of [[1046, 0], [1318, 0.08], [1568, 0.16]]) tone(f, t + dt, { d: 0.6, peak: 0.08 * k }); },
  tick: (t, k) => { tone(1500, t, { type: 'square', d: 0.015, peak: 0.04 * k }); },
};
export function sound(name, o = {}) { if (!ac || !V[name]) return; if (ac.state === 'suspended') ac.resume(); V[name](ac.currentTime + 0.01, o.gain ?? 1); }

// ---- the background of the farm -------------------------------------------------------------------------------------------------------
let amb = null;
export function ambience(time = 10) { pending = time; if (!ac) return; if (amb) { amb.stop(); amb = null; } const out = ac.createGain(); out.gain.value = 0; out.connect(master); out.gain.linearRampToValueAtTime(0.5, ac.currentTime + 2); let alive = true;
  // a soft wind under everything
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise(); s.loop = true; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = 0.05; s.connect(f).connect(g).connect(out); s.start();
  const night = time >= 19.5 || time < 6.8, evening = time >= 17, morning = time < 9.5;
  const chirp = () => { if (!alive) return; const t = ac.currentTime; if (night || evening) { for (let i = 0; i < 3; i++) tone(4200, t + i * 0.06, { type: 'sine', d: 0.03, peak: 0.012, out }); } else { const b = 2200 + Math.random() * 1800; for (let i = 0; i < 2 + Math.floor(Math.random() * 4); i++) tone(b * (1 + Math.random() * 0.2), t + i * 0.11, { d: 0.07, peak: morning ? 0.03 : 0.015, glide: 1.2 + Math.random() * 0.3, out }); }
    setTimeout(chirp, (night ? 500 : morning ? 700 : 1800) + Math.random() * 1600); };
  chirp();
  amb = { stop() { alive = false; out.gain.linearRampToValueAtTime(0, ac.currentTime + 1); setTimeout(() => s.stop(), 1200); } }; return amb; }
