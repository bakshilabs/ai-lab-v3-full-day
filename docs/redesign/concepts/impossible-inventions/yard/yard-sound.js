// The yard's sounds (DIRECTION.md section 10), made in the browser with no sound files. The kit's three recordings (the note, the ding and the
// tune) stay the kit's; music belongs to the joined game. Nothing is truly loud or harsh, because Pickle is frightened of bangs: the loud parts are
// funny, not startling. No sound plays before the child's first press anywhere on the page.
//
//   sound(name, o)     plays one sound. o.toy (true for a toy: quieter than a task sound), o.gain (0 to 1, multiplies the volume)
//     Popper:  'rattle' (paper in a drum), 'hum', 'pock' (a capsule pops), 'bell'
//     parts:   'balloons' (a squeak), 'rockets' (a fwoosh with a fizz), 'spring' (boing), 'crawler' (a clatter), 'carpet' (a purr),
//              'hoist' (the winch ticks), 'bell' (a tinkle), 'horn' (a goose honk), and for the seats and other extras 'tick'
//     failures (comic, never a buzzer): 'whistle' (a slide whistle down), 'bonk', 'splat', 'splash'
//     animals: 'bark', 'whimper' (Pickle), 'woof' (Tin Pickle, tinny), 'whirr' (his clockwork), 'meow' (Mango)
//     people and things: 'hm' (two soft notes), 'tick' (a soft tick for a label or the glass), 'pop' (a bubble), 'clank' (a part fitted)
//   partSound(id)      the sound of a part by its id ('basket', 'pod' and so on give 'tick')
//   ambience(kind)     starts the bed of sound of a place and stops the one before: 'morning', 'tent', 'shed', 'dome', 'sunset', 'night', or null
//   setVolume(v)       the volume of everything, 0 to 1 (the joined game's sound switch)
let ctx = null, master = null, ready = false, vol = 0.8; const wait = [];
const unlock = () => { if (ready) return; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination); ready = true; wait.splice(0).forEach((f) => f()); } catch (e) { /* no sound on this machine */ } };
if (typeof window !== 'undefined') window.addEventListener('pointerdown', unlock, { capture: true, once: false });
export function setVolume(v) { vol = v; if (master) master.gain.value = v; }
const now = () => ctx.currentTime;
function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function tone(type, f0, f1, dur, peak, t0 = 0, out = master) { const t = now() + t0, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); env(g, t, 0.01, peak, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05); }
let noiseBuf = null; const noise = () => { if (noiseBuf) return noiseBuf; noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; };
function hiss(f, q, dur, peak, t0 = 0, type = 'bandpass', out = master, f1) { const t = now() + t0, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); fl.Q.value = q; env(g, t, 0.01, peak, dur); s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05); }
const SOUNDS = {
  rattle: (k) => { for (let i = 0; i < 9; i++) hiss(2400 + Math.random() * 1800, 3, 0.05, 0.14 * k, i * 0.045); },
  hum: (k) => tone('sine', 110, 112, 1.2, 0.08 * k),
  pock: (k) => { tone('sine', 520, 180, 0.12, 0.35 * k); hiss(900, 2, 0.06, 0.12 * k); },
  bell: (k) => { tone('sine', 1568, 1568, 0.9, 0.16 * k); tone('sine', 2350, 2350, 0.6, 0.06 * k); },
  balloons: (k) => tone('square', 900, 1300, 0.18, 0.05 * k),
  rockets: (k) => { hiss(800, 0.8, 0.7, 0.22 * k, 0, 'bandpass', master, 3000); hiss(6000, 1, 0.5, 0.05 * k, 0.1, 'highpass'); },
  spring: (k) => { const t = now(), o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain(); o.type = 'triangle'; o.frequency.value = 220; lfo.frequency.value = 14; lg.gain.value = 70; lfo.connect(lg); lg.connect(o.frequency); env(g, t, 0.01, 0.25 * k, 0.6); o.connect(g); g.connect(master); o.start(t); lfo.start(t); o.stop(t + 0.7); lfo.stop(t + 0.7); },
  crawler: (k) => { for (let i = 0; i < 8; i++) hiss(500, 4, 0.04, 0.16 * k, i * 0.07); },
  carpet: (k) => { for (let i = 0; i < 6; i++) tone('sawtooth', 70, 72, 0.12, 0.04 * k, i * 0.1); },
  hoist: (k) => { for (let i = 0; i < 6; i++) tone('square', 1800, 1700, 0.02, 0.05 * k, i * 0.12); },
  horn: (k) => { tone('sawtooth', 330, 250, 0.35, 0.09 * k); tone('square', 335, 255, 0.35, 0.04 * k); },
  whistle: (k) => tone('sine', 1400, 300, 0.8, 0.14 * k),
  bonk: (k) => { tone('sine', 300, 90, 0.18, 0.3 * k); hiss(400, 2, 0.05, 0.08 * k); },
  splat: (k) => hiss(700, 0.7, 0.25, 0.26 * k, 0, 'lowpass', master, 200),
  splash: (k) => { hiss(1800, 0.6, 0.55, 0.2 * k, 0, 'bandpass', master, 600); for (let i = 0; i < 5; i++) tone('sine', 900 + Math.random() * 900, 400, 0.08, 0.05 * k, 0.1 + i * 0.07); },
  bark: (k) => { tone('sawtooth', 560, 380, 0.09, 0.1 * k); hiss(1200, 2, 0.07, 0.06 * k); },
  whimper: (k) => tone('sine', 900, 600, 0.5, 0.08 * k),
  woof: (k) => { tone('square', 700, 520, 0.08, 0.06 * k); tone('square', 1400, 1040, 0.08, 0.02 * k); },
  whirr: (k) => { for (let i = 0; i < 10; i++) tone('square', 2200, 2100, 0.015, 0.03 * k, i * 0.035); },
  meow: (k) => tone('triangle', 600, 900, 0.3, 0.06 * k),
  hm: (k) => { tone('sine', 330, 330, 0.16, 0.08 * k); tone('sine', 392, 392, 0.2, 0.08 * k, 0.15); },
  tick: (k) => tone('square', 2600, 2400, 0.02, 0.04 * k),
  pop: (k) => tone('sine', 1200, 400, 0.06, 0.1 * k),
  clank: (k) => { tone('square', 420, 380, 0.06, 0.1 * k); hiss(3000, 3, 0.08, 0.08 * k); },
};
export function sound(name, o = {}) { const f = SOUNDS[name]; if (!f) return; const k = (o.gain ?? 1) * (o.toy ? 0.45 : 1); const go = () => { try { f(k); } catch (e) { /* a sound must never stop the game */ } }; if (ready) go(); }
const PART = { balloons: 'balloons', rockets: 'rockets', spring: 'spring', crawler: 'crawler', carpet: 'carpet', hoist: 'hoist', bell: 'bell', horn: 'horn' };
export const partSound = (id) => PART[id] || 'tick';
// beds of sound for each place, made of a quiet noise floor and little events at random times
let bed = null;
const BEDS = {
  morning: { floor: [600, 0.012], every: [0.6, ['tick', 'tick', 'pop']], far: 'organ' },
  tent: { floor: [300, 0.02], every: [1.4, ['rattle']], hum: true },
  shed: { floor: [400, 0.008], every: [1.0, ['tick', 'clank']] },
  dome: { floor: [200, 0.02], every: [2.0, ['tick']], rain: true },
  sunset: { floor: [500, 0.03], every: [0.9, ['tick']], rain: true },
  night: { floor: [3800, 0.006], every: [0.35, ['cricket']], far: 'organ' },
};
export function ambience(kind) { const start = () => { if (bed) { bed.stop(); bed = null; } const b = BEDS[kind]; if (!b) return; const g = ctx.createGain(); g.gain.value = 1; g.connect(master);
    const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), fg = ctx.createGain(); s.buffer = noise(); s.loop = true; fl.type = 'lowpass'; fl.frequency.value = b.floor[0]; fg.gain.value = b.floor[1]; s.connect(fl); fl.connect(fg); fg.connect(g); s.start();
    let hum = null; if (b.hum) { hum = ctx.createOscillator(); const hg = ctx.createGain(); hum.frequency.value = 110; hg.gain.value = 0.015; hum.connect(hg); hg.connect(g); hum.start(); }
    let rain = null; if (b.rain) { rain = ctx.createBufferSource(); const rf = ctx.createBiquadFilter(), rg = ctx.createGain(); rain.buffer = noise(); rain.loop = true; rf.type = 'highpass'; rf.frequency.value = 2500; rg.gain.value = 0.012; rain.connect(rf); rf.connect(rg); rg.connect(g); rain.start(); }
    const timer = setInterval(() => { if (Math.random() > 0.5) return; const pick = b.every[1][Math.floor(Math.random() * b.every[1].length)]; if (pick === 'cricket') { for (let i = 0; i < 3; i++) tone('sine', 4200, 4200, 0.03, 0.008, i * 0.05, g); } else if (SOUNDS[pick]) SOUNDS[pick](0.25);
      if (b.far === 'organ' && Math.random() < 0.08) [392, 440, 494, 523].forEach((f, i) => tone('triangle', f, f, 0.25, 0.008, i * 0.28, g)); }, b.every[0] * 1000);
    bed = { stop() { clearInterval(timer); try { s.stop(); hum && hum.stop(); rain && rain.stop(); } catch (e) { /* already stopped */ } g.disconnect(); } }; };
  if (ready) start(); else wait.push(start); }
