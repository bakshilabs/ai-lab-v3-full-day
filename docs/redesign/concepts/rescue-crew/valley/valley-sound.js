// The valley's sounds (DIRECTION.md section 10), made in the browser with no sound files. Snow makes everything soft: no sirens, alarms,
// buzzers or shouts anywhere. Nothing sounds until the child's first press on the page (browsers allow sound only after one), and every sound
// is quiet; toy sounds are quieter than task sounds. The kit's three recordings (the note, the ding and the tune) stay the kit's own.
//   SOUND.<name>(level)   plays one sound; level is 'task' (default) or 'toy' (quieter)
//   SOUND.ambience(kind)  starts the bed of sound for a place, fading out the one before: 'tower', 'call', 'wood', 'map', 'override',
//                         'command', 'yard', 'valley', or null for none
//   SOUND.volume(k)       0 to 1 for everything; SOUND.muted(true) silences it all (the game's music button may call it)
import { bed as engageBed } from '../../engage/sound.js';
let ctx = null, master = null, amb = null, vol = 0.8, mute = false;
const ready = () => { if (ctx) return ctx; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = mute ? 0 : vol; master.connect(ctx.destination); } catch { ctx = null; } return ctx; };
// sound waits for the first press
let unlocked = false; const unlock = () => { if (unlocked) return; unlocked = true; ready(); if (ctx && ctx.state === 'suspended') ctx.resume(); if (pendingAmb !== undefined) SOUND.ambience(pendingAmb); };
addEventListener('pointerdown', unlock, { capture: true }); addEventListener('keydown', unlock, { capture: true });
const LV = { task: 0.5, toy: 0.22 };
const now = () => ctx.currentTime;
function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function tone(f, d, { type = 'sine', at = 0, a = 0.01, peak = 0.3, slide = null, lv = 'task', filter = null } = {}) { if (!unlocked || !ready()) return; const t = now() + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  let n = o; if (filter) { const fl = ctx.createBiquadFilter(); fl.type = filter.type || 'lowpass'; fl.frequency.value = filter.f; o.connect(fl); n = fl; } n.connect(g); g.connect(master); env(g, t, a, peak * LV[lv], d); o.start(t); o.stop(t + a + d + 0.05); }
let noiseBuf = null; const noise = () => { if (noiseBuf) return noiseBuf; noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; };
function hiss(d, { at = 0, f = 1200, q = 0.7, type = 'bandpass', peak = 0.25, a = 0.01, lv = 'task', slide = null } = {}) { if (!unlocked || !ready()) return; const t = now() + at, s = ctx.createBufferSource(); s.buffer = noise(); const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (slide) fl.frequency.exponentialRampToValueAtTime(slide, t + d); fl.Q.value = q; const g = ctx.createGain(); s.connect(fl); fl.connect(g); g.connect(master); env(g, t, a, peak * LV[lv], d); s.start(t, Math.random()); s.stop(t + a + d + 0.05); }

export const SOUND = {
  // people and Maple
  hm(lv = 'toy') { tone(220, 0.16, { type: 'triangle', peak: 0.35, lv }); tone(262, 0.2, { type: 'triangle', at: 0.15, peak: 0.3, lv }); },
  woof(lv = 'toy') { tone(150, 0.16, { type: 'sawtooth', peak: 0.3, slide: 95, lv, filter: { f: 700 } }); hiss(0.1, { f: 500, peak: 0.12, lv }); },
  crunch(lv = 'toy') { hiss(0.09, { f: 2400, q: 0.5, peak: 0.3, lv }); hiss(0.08, { at: 0.07, f: 1800, q: 0.5, peak: 0.2, lv }); },
  flump(lv = 'toy') { hiss(0.28, { f: 900, slide: 200, type: 'lowpass', peak: 0.4, a: 0.02, lv }); tone(90, 0.2, { peak: 0.2, lv }); },
  // machines
  tick(lv = 'toy') { hiss(0.03, { f: 4200, q: 3, peak: 0.35, a: 0.002, lv }); },
  whirr(lv = 'task') { hiss(0.55, { f: 1600, q: 2, peak: 0.18, slide: 2600, a: 0.05, lv }); tone(110, 0.5, { type: 'square', peak: 0.04, lv, filter: { f: 400 } }); },
  hum(lv = 'toy') { tone(180, 0.6, { type: 'sawtooth', peak: 0.08, a: 0.08, lv, filter: { f: 900 } }); tone(184, 0.6, { type: 'sawtooth', peak: 0.06, a: 0.08, lv, filter: { f: 900 } }); },
  chirp(lv = 'task') { tone(880, 0.12, { slide: 1500, peak: 0.25, lv }); },
  beep2(lv = 'toy') { tone(1040, 0.07, { type: 'square', peak: 0.1, lv, filter: { f: 2400 } }); tone(1040, 0.07, { type: 'square', at: 0.13, peak: 0.1, lv, filter: { f: 2400 } }); },
  purr(lv = 'toy') { tone(55, 0.45, { type: 'sawtooth', peak: 0.18, a: 0.05, lv, filter: { f: 260 } }); },
  scrape(lv = 'toy') { hiss(0.9, { f: 600, q: 1.2, peak: 0.12, a: 0.2, lv }); },
  // the station
  chime(lv = 'task') { tone(784, 0.5, { peak: 0.25, lv }); tone(988, 0.6, { at: 0.22, peak: 0.22, lv }); },
  radio(lv = 'task') { hiss(0.02, { f: 3000, q: 4, peak: 0.3, a: 0.001, lv }); hiss(0.35, { at: 0.03, f: 2600, q: 0.6, peak: 0.08, a: 0.04, lv }); },
  click(lv = 'task') { hiss(0.025, { f: 2000, q: 2, peak: 0.35, a: 0.001, lv }); tone(1200, 0.03, { at: 0.005, peak: 0.12, lv }); },
  knock(lv = 'task') { tone(170, 0.14, { type: 'triangle', peak: 0.45, lv }); tone(150, 0.16, { type: 'triangle', at: 0.16, peak: 0.35, lv }); },
  creak(lv = 'toy') { tone(320, 0.35, { type: 'sawtooth', peak: 0.05, slide: 280, a: 0.05, lv, filter: { f: 1200, type: 'bandpass' } }); },
  clunk(lv = 'task') { tone(95, 0.2, { type: 'triangle', peak: 0.5, lv }); hiss(0.06, { f: 900, peak: 0.25, lv }); },
  clink(lv = 'toy') { tone(2400, 0.18, { peak: 0.12, lv }); tone(3100, 0.14, { at: 0.04, peak: 0.08, lv }); },
  rustle(lv = 'toy') { hiss(0.22, { f: 3200, q: 0.8, peak: 0.15, a: 0.03, lv }); },
  flap(lv = 'toy') { hiss(0.08, { f: 1400, peak: 0.2, lv }); hiss(0.08, { at: 0.12, f: 1300, peak: 0.16, lv }); },
  camera(lv = 'task') { hiss(0.03, { f: 3500, q: 2, peak: 0.35, a: 0.001, lv }); hiss(0.05, { at: 0.08, f: 2500, q: 2, peak: 0.28, a: 0.001, lv }); },
  laugh(lv = 'task') { [660, 784, 988].forEach((f, i) => tone(f, 0.14, { type: 'triangle', at: i * 0.12, peak: 0.18, lv })); },
  puff(lv = 'toy') { hiss(0.3, { f: 700, type: 'lowpass', peak: 0.14, a: 0.04, lv }); },
  // the bed of sound for each place
  ambience(kind) { pendingAmb = kind; snowBed(unlocked && OUTSIDE.includes(kind)); if (!unlocked || !ready()) return; if (amb) { const old = amb; old.g.gain.linearRampToValueAtTime(0.0001, now() + 1.2); setTimeout(() => old.stop(), 1400); amb = null; } if (!kind) return; amb = bed(kind); },
  volume(k) { vol = k; if (master) master.gain.value = mute ? 0 : vol; },
  muted(m) { mute = m; if (master) master.gain.value = mute ? 0 : vol; },
};
let pendingAmb;
// the shared quiet bed of snow lies under every place that is out in the valley (docs/redesign/engagement/BUILD-PLAN.md, section 2.19)
const OUTSIDE = ['tower', 'wood', 'yard', 'valley']; let snowUnder = null;
const snowBed = (on) => { if (on === !!snowUnder) return; if (snowUnder) snowUnder.stop(); snowUnder = on ? engageBed('snow') : null; };
// a bed: soft wind (filtered noise that breathes), and the place's own small sounds at random moments
const BEDS = {
  tower: { wind: 0.16, wf: 500, every: [[9, () => { tone(392, 1.6, { peak: 0.05, lv: 'toy' }); tone(330, 1.8, { at: 1.4, peak: 0.05, lv: 'toy' }); }], [4, () => SOUND.creak('toy')]] },
  call: { wind: 0.05, wf: 400, every: [[6, () => hiss(1.2, { f: 5200, q: 1.5, peak: 0.05, a: 0.4, lv: 'toy' })], [3, () => tone(200 + Math.random() * 80, 0.25, { type: 'triangle', peak: 0.04, lv: 'toy' })]] },
  wood: { wind: 0.14, wf: 650, every: [[5, () => SOUND.flump('toy')], [7, () => SOUND.flap('toy')], [11, () => SOUND.scrape('toy')]] },
  map: { wind: 0.05, wf: 380, every: [[1.1, () => SOUND.tick('toy')], [6, () => SOUND.creak('toy')]] },
  override: { wind: 0.03, wf: 300, every: [[1, () => hiss(0.02, { f: 3600, q: 3, peak: 0.12, a: 0.002, lv: 'toy' })]] },
  command: { wind: 0.1, wf: 480, every: [[4, () => tone(220 + Math.random() * 60, 0.3, { type: 'triangle', peak: 0.03, lv: 'toy' })], [7, () => SOUND.rustle('toy')]] },
  yard: { wind: 0.06, wf: 350, fire: true, every: [[3, () => SOUND.crunch('toy')], [10, () => [262, 294, 330, 262].forEach((f, i) => tone(f, 0.5, { type: 'triangle', at: i * 0.5, peak: 0.025, lv: 'toy' }))]] },
  valley: { wind: 0.12, wf: 520, every: [[8, () => SOUND.flump('toy')], [12, () => SOUND.scrape('toy')]] },
};
function bed(kind) { const b = BEDS[kind] || BEDS.valley, g = ctx.createGain(); g.gain.value = 0.0001; g.connect(master); g.gain.linearRampToValueAtTime(1, now() + 1.5);
  const src = ctx.createBufferSource(); src.buffer = noise(); src.loop = true; const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = b.wf; const wg = ctx.createGain(); wg.gain.value = b.wind; src.connect(fl); fl.connect(wg); wg.connect(g); src.start();
  const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.13; lg.gain.value = b.wind * 0.6; lfo.connect(lg); lg.connect(wg.gain); lfo.start();
  let fire = null; if (b.fire) { fire = ctx.createBufferSource(); fire.buffer = noise(); fire.loop = true; const ff = ctx.createBiquadFilter(); ff.type = 'highpass'; ff.frequency.value = 2500; const fg = ctx.createGain(); fg.gain.value = 0.03; fire.connect(ff); ff.connect(fg); fg.connect(g); fire.start(); }
  const timers = b.every.map(([sec, fn]) => setInterval(() => { if (Math.random() < 0.6) fn(); }, sec * 1000));
  return { g, stop() { timers.forEach(clearInterval); try { src.stop(); lfo.stop(); if (fire) fire.stop(); } catch { /* already stopped */ } g.disconnect(); } }; }
