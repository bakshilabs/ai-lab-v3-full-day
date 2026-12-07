// The sounds of the supper that the shared farm's sound file does not have: the fire's crackle, an owl, the quiet talk at the table as soft
// murmuring notes, a clink of plates, a page turning, a patter of clapping and the truck's two toots. They are made here from plain tones and
// noise, like the farm's own sounds (farm/farm-sound.js), and are written down in QUESTIONS.md. Nothing plays before the child's first press.
let AC = null, pressed = false, out = null, bed = null;
addEventListener('pointerdown', () => { pressed = true; startBed(); }, { capture: true });
function ac() { if (!pressed) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); if (!out) { out = AC.createGain(); out.gain.value = 0.9; out.connect(AC.destination); } } catch (e) { AC = null; } return AC; }
let nb = null; const noise = (c) => { if (nb) return nb; nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };
function tone(f, t, { type = 'sine', a = 0.01, d = 0.2, peak = 0.1, glide = 1, to = out } = {}) { const c = AC, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (glide !== 1) o.frequency.exponentialRampToValueAtTime(f * glide, t + a + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); o.connect(g).connect(to); o.start(t); o.stop(t + a + d + 0.05); }
function hiss(t, { f = 1500, q = 1, a = 0.005, d = 0.08, peak = 0.1, type = 'bandpass', glide = 1, to = out } = {}) { const c = AC, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); if (glide !== 1) fl.frequency.exponentialRampToValueAtTime(f * glide, t + a + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); s.connect(fl).connect(g).connect(to); s.start(t, Math.random()); s.stop(t + a + d + 0.05); }

const V = {
  // a page of the book turning: a soft sweep of paper
  page: (t) => { hiss(t, { f: 1400, q: 0.8, a: 0.08, d: 0.3, peak: 0.07, glide: 2.2 }); hiss(t + 0.22, { f: 3200, q: 1.5, d: 0.05, peak: 0.03 }); },
  // the book's cover opening or closing: a lower, heavier sweep and a soft thud
  cover: (t) => { hiss(t, { f: 700, q: 0.7, a: 0.1, d: 0.35, peak: 0.08, glide: 1.8 }); tone(110, t + 0.36, { type: 'triangle', d: 0.18, peak: 0.12 }); },
  // a patter of clapping round the table
  clap: (t) => { for (let i = 0; i < 22; i++) hiss(t + Math.random() * 1.1, { f: 1800 + Math.random() * 1600, q: 1.2, a: 0.002, d: 0.04, peak: 0.07 + Math.random() * 0.05 }); },
  // a photograph laid on the table, like a card dealt
  deal: (t) => { hiss(t, { f: 2600, q: 1, a: 0.01, d: 0.09, peak: 0.06, glide: 0.6 }); tone(260, t + 0.08, { type: 'triangle', d: 0.05, peak: 0.05 }); },
  // a clink of plates and mugs
  clink: (t) => { tone(2400, t, { type: 'sine', d: 0.25, peak: 0.03 }); tone(3150, t + 0.07, { type: 'sine', d: 0.2, peak: 0.02 }); },
  // the truck's two toots on Farm Road, far off
  toot: (t) => { for (const dt of [0, 0.42]) { tone(330, t + dt, { type: 'square', a: 0.02, d: 0.26, peak: 0.035 }); tone(415, t + dt, { type: 'square', a: 0.02, d: 0.26, peak: 0.025 }); } },
  // an owl in the orchard
  owl: (t) => { tone(380, t, { a: 0.06, d: 0.28, peak: 0.05, glide: 0.92 }); tone(390, t + 0.55, { a: 0.04, d: 0.12, peak: 0.03, glide: 0.95 }); tone(395, t + 0.75, { a: 0.06, d: 0.5, peak: 0.05, glide: 0.88 }); },
  // Biscuit's one soft bark, towards the river
  woof: (t) => { tone(300, t, { type: 'sawtooth', a: 0.01, d: 0.14, peak: 0.06, glide: 0.62 }); hiss(t, { f: 900, q: 2, d: 0.12, peak: 0.05 }); },
};
export function play(name) { if (!ac() || !V[name]) return; V[name](AC.currentTime + 0.01); }

// the bed of sound under the supper: the fire crackling now and then, the talk at the table as soft murmuring notes, a clink, an owl
let talk = 1;
export const hush = (k) => { talk = k; };   // quieter talk while Florence or the child is busy (0 to 1)
function startBed() { if (bed || !ac()) return; bed = true;
  const crackle = () => { const t = AC.currentTime; for (let i = 0; i < 2 + Math.floor(Math.random() * 4); i++) hiss(t + Math.random() * 0.4, { f: 2500 + Math.random() * 2500, q: 4, a: 0.001, d: 0.02, peak: 0.02 + Math.random() * 0.03 }); setTimeout(crackle, 300 + Math.random() * 900); };
  // the murmur: three or four soft low notes rising and falling like voices across the table
  const murmur = () => { const t = AC.currentTime; if (talk > 0.05) { const base = 170 + Math.random() * 90; for (let i = 0; i < 3 + Math.floor(Math.random() * 3); i++) tone(base * (1 + (Math.random() - 0.4) * 0.25), t + i * 0.17, { type: 'triangle', a: 0.04, d: 0.16, peak: 0.018 * talk, glide: 0.9 + Math.random() * 0.2 }); }
    setTimeout(murmur, 900 + Math.random() * 1800); };
  const now = () => { if (Math.random() < 0.5) V.clink(AC.currentTime); else if (Math.random() < 0.5) V.owl(AC.currentTime); setTimeout(now, 7000 + Math.random() * 9000); };
  crackle(); setTimeout(murmur, 400); setTimeout(now, 4000); }
