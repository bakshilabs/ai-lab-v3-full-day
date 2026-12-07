// The four small sounds the brief asks for that farm/farm-sound.js does not have: the glassy "ting" of the magnifying glass, the squeak of
// wiping a leaf, the soft "glug" of a dose and the swish of a ribbon. They are made in the browser like the farm's own sounds, start only after
// the child's first press, and are as quiet as the farm's toy sounds. Logged in QUESTIONS.md: they could move into farm-sound.js later.
let ac = null, out = null;
const wake = () => { if (ac) return; try { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0.7; out.connect(ac.destination); } catch (e) { ac = null; } };
addEventListener('pointerdown', wake, { once: true, capture: true });
function tone(f, t, { type = 'sine', a = 0.005, d = 0.2, peak = 0.1, glide = 1 } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (glide !== 1) o.frequency.exponentialRampToValueAtTime(f * glide, t + a + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); o.connect(g).connect(out); o.start(t); o.stop(t + a + d + 0.05); }
function hiss(t, { f = 2000, q = 1, a = 0.02, d = 0.2, peak = 0.05, glide = 1 } = {}) { const n = Math.ceil(ac.sampleRate * (a + d + 0.05)), b = ac.createBuffer(1, n, ac.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; fl.type = 'bandpass'; fl.frequency.setValueAtTime(f, t); if (glide !== 1) fl.frequency.exponentialRampToValueAtTime(f * glide, t + a + d); fl.Q.value = q;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); s.connect(fl).connect(g).connect(out); s.start(t); s.stop(t + a + d + 0.05); }
const V = {
  ting: (t) => { tone(2637, t, { d: 0.9, peak: 0.05 }); tone(3951, t + 0.01, { d: 0.5, peak: 0.025 }); tone(5274, t, { d: 0.25, peak: 0.012 }); },
  squeak: (t) => { for (let i = 0; i < 3; i++) { tone(1150 + i * 90, t + i * 0.16, { type: 'triangle', a: 0.02, d: 0.09, peak: 0.035, glide: 1.45 }); hiss(t + i * 0.16, { f: 3200, q: 2, d: 0.1, peak: 0.02 }); } },
  glug: (t) => { for (let i = 0; i < 3; i++) tone(260 - i * 30, t + i * 0.13, { a: 0.01, d: 0.12, peak: 0.12, glide: 0.55 }); },
  swish: (t) => { hiss(t, { f: 900, q: 1.2, a: 0.06, d: 0.32, peak: 0.07, glide: 3.5 }); },
  spore: (t) => { tone(220, t, { type: 'triangle', d: 0.4, peak: 0.03, glide: 0.8 }); },
};
export function sfx(name) { if (!ac || !V[name]) return; if (ac.state === 'suspended') ac.resume(); V[name](ac.currentTime + 0.01); }
