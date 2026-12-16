// The house's own sounds (DIRECTION.md section 9), made in the browser with no sound files. Nothing plays until the child's first press, and
// no sound is harsh or frightening. The kit's three recorded sounds (the note, the ding and the tune) come from the level kit as everywhere.
//   import { sound, ambience } from './house-sound.js';  sound.nook();  ambience('morning');  ambience(null)
let AC = null, master = null, unlocked = false;
const start = () => { if (AC) return AC; try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = 0.5; master.connect(AC.destination); } catch (e) { AC = null; } return AC; };
if (typeof document !== 'undefined') document.addEventListener('pointerdown', () => { unlocked = true; start(); if (AC && AC.state === 'suspended') AC.resume(); }, { capture: true });
const ready = () => unlocked && start();
// one soft note: a sine or triangle with a gentle start and end
function tone(f, at = 0, dur = 0.18, vol = 0.18, type = 'sine', slide = 0) { if (!ready()) return; const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, f + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05); }
// a soft breath of noise through a filter (a whoosh, a patter, a rustle, a flutter)
function noise(dur = 0.3, at = 0, vol = 0.12, freq = 1200, q = 0.8, sweep = 0) { if (!ready()) return; const t = AC.currentTime + at, n = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(60, freq + sweep), t + dur); f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.06, dur / 3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.05); }

export const sound = {
  nook: () => { tone(523, 0, 0.16, 0.14); tone(659, 0.12, 0.16, 0.14); tone(784, 0.24, 0.22, 0.14); },        // Nook's voice: three soft rising notes
  clueRun: () => { for (let i = 0; i < 6; i++) tone(1200 + i * 160, i * 0.05, 0.09, 0.07, 'triangle'); },     // a clue card travelling: small glassy notes
  tock: () => tone(220, 0, 0.12, 0.2, 'triangle', -60),                                                       // the card lands on the shelf
  flutter: () => { for (let i = 0; i < 4; i++) noise(0.06, i * 0.05, 0.06, 2600, 2); },                       // a pale card is dropped
  visionOn: () => { tone(110, 0, 1.1, 0.08, 'sine', 20); },                                                    // a low, soft hum that fades
  deviceTick: (i = 0) => tone(1800, 0.25 + i * 0.03, 0.04, 0.04, 'square'),
  visionOff: () => tone(130, 0, 0.4, 0.06, 'sine', -50),
  tiptoe: () => { noise(0.05, 0, 0.06, 900, 3); noise(0.05, 0.22, 0.05, 800, 3); },
  breath: () => noise(0.6, 0, 0.05, 700, 0.6, -300),
  giggle: () => { for (let i = 0; i < 4; i++) tone(700 + (i % 2) * 120, i * 0.09, 0.08, 0.06, 'triangle'); },
  shh: () => noise(0.5, 0, 0.08, 4200, 1.4),
  latch: () => { tone(340, 0, 0.05, 0.12, 'square'); tone(260, 0.06, 0.06, 0.1, 'square'); },
  bookcase: () => noise(1.2, 0, 0.07, 300, 0.8, 120),
  whoosh: () => noise(0.7, 0, 0.1, 500, 0.7, 1800),
  patter: () => { for (let i = 0; i < 10; i++) noise(0.03, i * 0.04, 0.04, 3000 + Math.random() * 1500, 4); },
  motor: () => tone(90, 0, 0.6, 0.05, 'sawtooth'),
  fridge: () => { noise(0.25, 0, 0.06, 500, 1); tone(180, 0.1, 0.4, 0.04); },
  eyelid: () => tone(2400, 0, 0.03, 0.05, 'triangle', -800),
  snap: () => noise(0.04, 0, 0.14, 2200, 2),
  marble: () => { for (let i = 0; i < 8; i++) tone(2000 - i * 90, i * 0.06, 0.05, 0.04, 'triangle'); tone(900, 0.55, 0.12, 0.1, 'triangle'); },
  bell: () => { tone(1320, 0, 0.8, 0.12); tone(1980, 0, 0.6, 0.05); },
  phone: () => { for (let i = 0; i < 6; i++) tone(i % 2 ? 900 : 1100, i * 0.07, 0.06, 0.05, 'triangle'); },
  popper: () => { noise(0.08, 0, 0.2, 1500, 1); for (let i = 0; i < 6; i++) noise(0.04, 0.1 + i * 0.05, 0.05, 4000, 3); },
  // the toys' small sounds (alive.js)
  pat: () => noise(0.06, 0, 0.08, 600, 1.5), rustle: () => noise(0.2, 0, 0.05, 3200, 0.8), whirr: () => tone(300, 0, 0.4, 0.05, 'triangle', 200),
  clink: () => { tone(2100, 0, 0.12, 0.06, 'triangle'); tone(2600, 0.05, 0.1, 0.04, 'triangle'); }, tick: () => tone(1500, 0, 0.04, 0.05, 'square'),
  note: () => tone([262, 294, 330, 349, 392][Math.floor(Math.random() * 5)], 0, 0.5, 0.1, 'triangle'), squeak: () => tone(900, 0, 0.12, 0.05, 'sine', 400),
  page: () => noise(0.12, 0, 0.06, 2600, 1.2), hum: () => tone(220, 0, 0.25, 0.04, 'sine', 30),
};

// The ambience of each time of day, as soft loops of small sounds: 'morning', 'kitchen', 'afternoon', 'hall', 'evening', 'dusk', or null for none.
let amb = null;
const AMB = {
  morning: () => { if (Math.random() < 0.5) { const f = 2400 + Math.random() * 800; tone(f, 0, 0.08, 0.03); tone(f * 1.2, 0.1, 0.08, 0.03); } if (Math.random() < 0.08) tone(70, 0, 1.6, 0.02, 'sawtooth'); },
  kitchen: () => { tone(1700, 0, 0.02, 0.02, 'square'); if (Math.random() < 0.1) sound.clink(); },
  afternoon: () => { tone(50, 0, 1.0, 0.015); if (Math.random() < 0.06) noise(1.2, 0, 0.03, 220, 0.6, -80); },
  hall: () => { if (Math.random() < 0.15) tone(60, 0, 1.2, 0.01); },
  evening: () => { if (Math.random() < 0.3) { const f = 2000 + Math.random() * 600; tone(f, 0, 0.1, 0.025); } if (Math.random() < 0.3) for (let i = 0; i < 3; i++) tone(4200, i * 0.06, 0.03, 0.015, 'square'); },
  dusk: () => { if (Math.random() < 0.12) sound.breath(); if (Math.random() < 0.05) noise(0.3, 0, 0.02, 900, 1); },
};
export function ambience(name) { if (amb) { clearInterval(amb); amb = null; } if (!name || !AMB[name]) return; amb = setInterval(() => { try { AMB[name](); } catch (e) { /* no sound */ } }, 1000); }
