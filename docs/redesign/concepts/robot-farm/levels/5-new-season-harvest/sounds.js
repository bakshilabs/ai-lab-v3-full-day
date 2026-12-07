// The sounds this level needs that farm/farm-sound.js does not have (BRIEF.md "Sounds"): a quiet comic slide-whistle fall, the camera's
// shutter and wind-on, the truck's electric hum and two toots, and a far crackle of fire under the evening. Made in the browser, like the
// farm's own sounds, so that nothing is loaded. The sound starts with the child's first click, as browsers require.
let ac = null, out = null;
function wake() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0.7; out.connect(ac.destination); } catch (e) { ac = null; } }
addEventListener('pointerdown', wake, { capture: true });
const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
function tone(f, t, { type = 'sine', a = 0.01, d = 0.2, peak = 0.2, to = 0 } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + a + d); env(g, t, a, peak, d); o.connect(g).connect(out); o.start(t); o.stop(t + a + d + 0.05); }
let nb = null; const noise = () => { if (nb) return nb; nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };
function hiss(t, { f = 2000, q = 1, a = 0.005, d = 0.05, peak = 0.2, type = 'bandpass' } = {}) { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; env(g, t, a, peak, d); s.connect(fl).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + a + d + 0.05); }

const V = {
  // a quiet slide whistle falling, for an apple thrown over Pip's shoulder
  whistle: (t) => { const o = ac.createOscillator(), g = ac.createGain(), v = ac.createOscillator(), vg = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(380, t + 0.75);
    v.frequency.value = 7; vg.gain.value = 18; v.connect(vg).connect(o.frequency); env(g, t, 0.04, 0.09, 0.75); o.connect(g).connect(out); o.start(t); v.start(t); o.stop(t + 0.9); v.stop(t + 0.9); },
  // the camera: the shutter, then the wind-on ratchet
  shutter: (t) => { hiss(t, { f: 4200, q: 0.8, d: 0.025, peak: 0.35, type: 'highpass' }); tone(900, t + 0.03, { type: 'square', d: 0.02, peak: 0.04 }); hiss(t + 0.06, { f: 2600, q: 1.2, d: 0.03, peak: 0.25 }); },
  windon: (t) => { for (let i = 0; i < 6; i++) hiss(t + i * 0.055, { f: 3300 - i * 120, q: 4, d: 0.018, peak: 0.16 }); },
  // the truck: a low electric hum that rises as it moves off, and two friendly toots
  hum: (t) => { tone(70, t, { type: 'sawtooth', a: 0.6, d: 5.4, peak: 0.035, to: 120 }); tone(140, t, { type: 'triangle', a: 0.6, d: 5.4, peak: 0.03, to: 260 }); },
  toot: (t) => { for (const dt of [0, 0.32]) { tone(392, t + dt, { type: 'square', a: 0.02, d: 0.2, peak: 0.06 }); tone(494, t + dt, { type: 'square', a: 0.02, d: 0.2, peak: 0.05 }); } },
  // a far crackle of fire, a few soft pops
  crackle: (t) => { for (let i = 0; i < 9; i++) hiss(t + Math.random() * 1.6, { f: 1800 + Math.random() * 2400, q: 2, d: 0.01 + Math.random() * 0.02, peak: 0.02 + Math.random() * 0.03 }); },
  // the tailgate closing
  thunk: (t) => { tone(120, t, { type: 'triangle', d: 0.18, peak: 0.3, to: 70 }); hiss(t, { f: 600, q: 1, d: 0.06, peak: 0.12 }); },
};
export function play(name) { if (!ac || !V[name]) return; try { V[name](ac.currentTime + 0.01); } catch (e) { /* no sound */ } }
