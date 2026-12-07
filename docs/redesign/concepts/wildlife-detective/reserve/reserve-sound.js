// The reserve's own sounds, made in the browser with Web Audio and no sound files. Nothing plays before the child's first press anywhere on the page.
//   ambience(look, place, { weed })   the bed of sound for a look and a place: running water (loud at the Upper Riffle, almost silent at Kingfisher
//                                     Pool while the weed is there), a dawn chorus, night with crickets, frogs and a far owl, rain on water and on a
//                                     timber roof, wind in reeds, the sea at the estuary. place is a key of PLACES or 'map'; weed is true while the carpet is there
//   voice(name)                       one small voice: kingfisher, otter, heron, owl, frog, plop, rise, paddle, glug, drone, creak, rope, pin, stamp, step,
//                                     coot, quack, swan, deer, fox, sniff, seal, hop, buzz, patter, nibble, plink, rustle, leaf, chink, lamp, hello
//   setLevel(v)                       the loudness of everything (0 to 1, 1 by default). Every sound is quieter than the kit's ding
//   mute(on)                          silence, for a level that plays its own sound for a moment
let ctx = null, master = null, bed = null, wanted = null, level = 1, muted = false;
const ready = () => !!ctx;
function unlock() { if (ctx) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } master = ctx.createGain(); master.gain.value = muted ? 0 : 0.5 * level; master.connect(ctx.destination); if (wanted) ambience(...wanted); }
if (typeof window !== 'undefined') for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, unlock, { once: false, capture: true, passive: true });
export const setLevel = (v) => { level = v; if (master) master.gain.value = muted ? 0 : 0.5 * level; };
export const mute = (on) => { muted = on; setLevel(level); };
let noiseBuf = null; const noise = () => { if (noiseBuf) return noiseBuf; const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let p = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; p = (p + 0.02 * w) / 1.02; d[i] = w * 0.6 + p * 3; } return (noiseBuf = b); };
const env = (g, t, a, peak, hold, rel) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); };
// a tone that slides: freqs is a list of [time, frequency]
function tone(freqs, peak = 0.08, type = 'sine', at = 0, dest = master, rel = 0.08) { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(freqs[0][1], t); for (const [dt, f] of freqs.slice(1)) o.frequency.exponentialRampToValueAtTime(f, t + dt);
  const len = freqs[freqs.length - 1][0]; env(g, t, 0.01, peak, Math.max(0, len - 0.01), rel); o.connect(g).connect(dest); o.start(t); o.stop(t + len + rel + 0.05); }
// filtered noise for a moment: a plop, a rustle, a step
function puff(len, freq, q = 1, peak = 0.1, at = 0, type = 'bandpass', sweep = null) { const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise(); f.type = type; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + len); f.Q.value = q;
  env(g, t, 0.005, peak, len * 0.3, len * 0.7); s.connect(f).connect(g).connect(master); s.start(t, Math.random()); s.stop(t + len + 0.1); }
const VOICES = {
  kingfisher: () => { for (let i = 0; i < 3; i++) tone([[0, 3900], [0.12, 4300]], 0.035, 'sine', i * 0.2); },
  otter: () => { for (let i = 0; i < 4; i++) tone([[0, 1800 + i * 120], [0.06, 2600]], 0.04, 'triangle', i * 0.09); },
  heron: () => { tone([[0, 220], [0.35, 160]], 0.06, 'sawtooth', 0, master, 0.12); puff(0.35, 500, 2, 0.04); },
  owl: () => { tone([[0, 420], [0.5, 380]], 0.06, 'sine', 0, master, 0.2); tone([[0, 400], [0.25, 360]], 0.05, 'sine', 0.85, master, 0.15); tone([[0, 410], [0.7, 370]], 0.05, 'sine', 1.25, master, 0.3); },
  frog: () => { for (let i = 0; i < 2; i++) tone([[0, 180], [0.12, 260]], 0.05, 'square', i * 0.18, master, 0.04); },
  plop: () => { tone([[0, 900], [0.08, 250]], 0.07, 'sine'); puff(0.2, 1200, 1.2, 0.03, 0.04); },
  rise: () => { tone([[0, 700], [0.06, 300]], 0.05, 'sine'); puff(0.25, 1800, 0.8, 0.03, 0.02); },
  paddle: () => { puff(0.5, 900, 0.7, 0.06, 0, 'bandpass', 400); tone([[0, 340], [0.1, 200]], 0.02, 'sine', 0.05); },
  glug: () => { for (let i = 0; i < 3; i++) tone([[0, 260 + i * 60], [0.08, 420 + i * 60]], 0.05, 'sine', i * 0.13); },
  drone: () => { tone([[0, 180], [1.2, 190]], 0.025, 'sawtooth', 0, master, 0.4); tone([[0, 362], [1.2, 380]], 0.015, 'triangle', 0, master, 0.4); },
  creak: () => { tone([[0, 130], [0.4, 95]], 0.035, 'sawtooth', 0, master, 0.1); },
  rope: () => { puff(0.4, 2200, 3, 0.03, 0, 'bandpass', 1400); },
  pin: () => { tone([[0, 2600], [0.03, 2400]], 0.04, 'triangle'); puff(0.05, 3000, 2, 0.03); },
  stamp: () => { puff(0.12, 180, 0.7, 0.12, 0, 'lowpass'); tone([[0, 120], [0.08, 70]], 0.06, 'sine'); },
  step: () => { puff(0.14, 600, 1, 0.06, 0, 'lowpass', 300); puff(0.08, 2400, 2, 0.015, 0.03); },
  coot: () => { tone([[0, 900], [0.07, 800]], 0.04, 'square', 0, master, 0.03); },
  quack: () => { for (let i = 0; i < 2; i++) { tone([[0, 360], [0.12, 300]], 0.04, 'sawtooth', i * 0.22, master, 0.05); } },
  swan: () => { tone([[0, 520], [0.3, 470]], 0.03, 'triangle', 0, master, 0.15); },
  deer: () => { puff(0.3, 700, 1.5, 0.05); tone([[0, 600], [0.15, 520]], 0.02, 'sine', 0.05); },
  fox: () => { tone([[0, 800], [0.2, 600]], 0.03, 'triangle'); },
  sniff: () => { for (let i = 0; i < 3; i++) puff(0.07, 2000, 2, 0.04, i * 0.1); },
  seal: () => { tone([[0, 300], [0.4, 240]], 0.04, 'triangle', 0, master, 0.15); puff(0.2, 900, 1, 0.03, 0.4); },
  hop: () => { puff(0.08, 400, 1, 0.05, 0, 'lowpass'); puff(0.08, 400, 1, 0.05, 0.5, 'lowpass'); },
  buzz: () => { tone([[0, 160], [0.4, 170]], 0.012, 'sawtooth', 0, master, 0.1); },
  patter: () => { for (let i = 0; i < 4; i++) puff(0.05, 1500, 1, 0.03, i * 0.07); },
  nibble: () => { for (let i = 0; i < 5; i++) puff(0.03, 3500, 3, 0.025, i * 0.09); },
  plink: () => { tone([[0, 1300], [0.12, 900]], 0.04, 'sine', 0, master, 0.2); puff(0.15, 2500, 1, 0.015); },
  rustle: () => { puff(0.5, 3200, 0.6, 0.03, 0, 'bandpass', 2000); },
  leaf: () => { puff(0.7, 2600, 0.8, 0.02, 0, 'bandpass', 1800); },
  chink: () => { tone([[0, 3100], [0.05, 3000]], 0.03, 'triangle', 0, master, 0.25); tone([[0, 4650], [0.05, 4600]], 0.015, 'sine', 0.01, master, 0.2); },
  lamp: () => { tone([[0, 60], [0.3, 62]], 0.02, 'sine', 0, master, 0.2); },
  hello: () => { tone([[0, 520], [0.12, 660]], 0.03, 'triangle'); },
};
export function voice(name) { if (!ready() || muted) return; const v = VOICES[name]; if (v) try { v(); } catch (e) { /* a voice never stops the game */ } }

// ---- the beds of ambience -------------------------------------------------------------------------------------------------------------------
const LOUD = { upperRiffle: 1, footbridge: 0.8, boathouseLab: 0.6, oldPipe: 0.6, otterHolt: 0.5, fork: 0.5, brookLanding: 0.45, kingfisherBank: 0.45, anglersJetty: 0.25, kingfisherPool: 0.2, hide: 0.2, oldBoatDock: 0.2, reedbeds: 0.35, saltMarsh: 0.3, estuary: 0.4, rangerStation: 0.15, northGate: 0.15, meadow: 0.1, wetWood: 0.2, lookoutOak: 0.15, map: 0.25 };
const POOL = new Set(['kingfisherPool', 'anglersJetty', 'hide', 'oldBoatDock']);
export function ambience(look = 'dawn-clear', place = 'map', o = {}) { wanted = [look, place, o]; if (!ready()) return; if (bed) { const old = bed; old.out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.6); setTimeout(() => old.stop(), 3000); }
  const out = ctx.createGain(); out.gain.value = 0.0001; out.connect(master); out.gain.setTargetAtTime(1, ctx.currentTime, 1.2); const nodes = [], timers = [];
  const hush = o.weed !== false && POOL.has(place), water = (LOUD[place] ?? 0.3) * (hush ? 0.15 : 1), night = /night/.test(look), rain = /^rain/.test(look), indoors = look === 'evening-indoors';
  const loop = (freq, q, gain, type = 'bandpass', lfo = 0) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise(); s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = gain;
    if (lfo) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = lfo; lg.gain.value = gain * 0.5; l.connect(lg).connect(g.gain); l.start(); nodes.push(l); } s.connect(f).connect(g).connect(out); s.start(0, Math.random() * 2); nodes.push(s); };
  const every = (min, max, fn) => { const go = () => { if (!bed || bed.out !== out) return; fn(); timers.push(setTimeout(go, (min + Math.random() * (max - min)) * 1000)); }; timers.push(setTimeout(go, Math.random() * min * 1000)); };
  if (indoors) { loop(300, 0.5, 0.02, 'lowpass'); every(4, 9, () => voice('creak')); }
  else {
    if (water > 0.02) { loop(1400, 0.6, 0.06 * water, 'bandpass', 0.13); loop(420, 0.5, 0.05 * water, 'lowpass'); if (water > 0.5) every(0.4, 1.2, () => tone([[0, 900 + Math.random() * 900], [0.05, 600 + Math.random() * 400]], 0.008 * water, 'sine')); }
    loop(2600, 0.4, hush ? 0.008 : 0.012, 'bandpass', 0.07);                                                    // wind in the reeds; at the pool under the weed the only sound
    if (place === 'estuary' || place === 'saltMarsh' || place === 'map') loop(500, 0.4, place === 'map' ? 0.012 : 0.05, 'lowpass', 0.09);   // the sea
    if (rain) { loop(5000, 0.3, 0.05, 'highpass'); loop(900, 0.8, 0.03, 'bandpass'); every(0.08, 0.25, () => puff(0.04, 2500 + Math.random() * 2500, 4, 0.01)); }
    if (night) { every(0.6, 1.4, () => { for (let i = 0; i < 3; i++) tone([[0, 4300], [0.03, 4350]], 0.006, 'sine', i * 0.06, out, 0.02); }); every(5, 12, () => voice('frog')); every(14, 26, () => voice('owl')); }
    else if (!hush && !rain) { const songs = [() => { for (let i = 0; i < 5; i++) tone([[0, 2400 + i * 200], [0.08, 3000 + i * 150]], 0.012, 'sine', i * 0.11); }, () => { tone([[0, 1800], [0.3, 1500]], 0.012, 'sine'); tone([[0, 2200], [0.2, 2600]], 0.01, 'sine', 0.35); },
        () => { for (let i = 0; i < 3; i++) tone([[0, 3200], [0.05, 2800]], 0.01, 'triangle', i * 0.16); }, () => { tone([[0, 900], [0.25, 700]], 0.012, 'sine'); tone([[0, 900], [0.25, 700]], 0.012, 'sine', 0.4); }];
      every(/dawn/.test(look) ? 0.8 : 2.5, /dawn/.test(look) ? 2.5 : 6, () => songs[Math.floor(Math.random() * songs.length)]()); if (water > 0.5) every(5, 11, () => voice('rise')); }
  }
  bed = { out, stop: () => { for (const n of nodes) try { n.stop(); } catch (e) {} timers.forEach(clearTimeout); out.disconnect(); } }; }
