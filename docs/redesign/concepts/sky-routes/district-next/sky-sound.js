// The sounds of the sky, made in the browser with the Web Audio interface and no files (SHARED-DISTRICT-BRIEF.md section 5).
// Nothing plays before the child's first press: until then every call does nothing. Every sound is soft; the loudest is quieter than the kit's ding.
//
//   const h = hum(craft)  starts a hum for one craft; h.near(n) sets its loudness (0 to 1); h.stop() ends it. craft is 'drone' or 'taxi', or a craft from craft.js
//   whoosh()  alert()  urgent()  thud(soft)  flap()  bell()  wind(on)
let ctx = null, out = null, pressed = false;
const wake = () => { pressed = true; window.removeEventListener('pointerdown', wake, true); window.removeEventListener('keydown', wake, true); };
window.addEventListener('pointerdown', wake, true); window.addEventListener('keydown', wake, true);
// the sounds' one context, made on the first sound after the first press
function audio() { if (!pressed) return null; if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.55; out.connect(ctx.destination); } catch (e) { return null; } }
  if (ctx.state === 'suspended') ctx.resume(); return ctx; }
const MAX = 0.16;   // the loudest any one sound gets, before the shared gain of 0.55
function env(g, t, a, peak, hold, rel) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); }
function tone(freq, start, len, { type = 'sine', peak = MAX * 0.7, rel = 0.08 } = {}) { const c = audio(); if (!c) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = freq; o.connect(g); g.connect(out);
  const t = c.currentTime + start; env(g, t, 0.01, peak, Math.max(0, len - 0.01), rel); o.start(t); o.stop(t + len + rel + 0.05); }
let noiseBuf = null; function noise(c) { if (noiseBuf) return noiseBuf; noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; }

// a hum for one craft: two triangle waves, 110 and 165 cycles a second for a drone, 82 and 123 for a taxi
export function hum(craft = 'drone') {
  const c = audio(), kind = typeof craft === 'string' ? craft : (craft && craft.kind) || 'drone';
  if (!c) return { near() {}, stop() {} };
  const [f1, f2] = kind === 'taxi' ? [82, 123] : [110, 165], g = c.createGain(); g.gain.value = 0; g.connect(out);
  const oscs = [f1, f2].map((f) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 12; o.connect(g); o.start(); return o; });
  let stopped = false;
  return { near(n) { if (stopped) return; g.gain.setTargetAtTime(Math.max(0, Math.min(1, n)) * MAX * 0.35, c.currentTime, 0.08); },
    stop() { if (stopped) return; stopped = true; g.gain.setTargetAtTime(0, c.currentTime, 0.08); for (const o of oscs) o.stop(c.currentTime + 0.5); } };
}
// filtered noise that rises and falls in 0.4 seconds
export function whoosh() { const c = audio(); if (!c) return; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = noise(c); f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(1800, t + 0.2); f.frequency.exponentialRampToValueAtTime(500, t + 0.4);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(MAX * 0.8, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + 0.45); }
// two notes, 660 then 880 cycles a second, 0.15 seconds each
export function alert() { tone(660, 0, 0.15, { type: 'triangle' }); tone(880, 0.15, 0.15, { type: 'triangle' }); }
// the gentle double note of the emergency drone, 523 then 659, 0.2 seconds each
export function urgent() { tone(523, 0, 0.2, { peak: MAX * 0.6 }); tone(659, 0.2, 0.2, { peak: MAX * 0.6 }); }
// a low knock of 80 milliseconds; quieter when soft is true
export function thud(soft = false) { const c = audio(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.08);
  g.gain.setValueAtTime(soft ? MAX * 0.4 : MAX, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.1); }
// six quick soft ticks, as wings flap
export function flap() { const c = audio(); if (!c) return; for (let k = 0; k < 6; k++) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + k * 0.07; s.buffer = noise(c); f.type = 'highpass'; f.frequency.value = 1500;
  g.gain.setValueAtTime(MAX * 0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + 0.04); } }
// one bell note at 880 with a long tail
export function bell() { const c = audio(); if (!c) return; const t = c.currentTime; for (const [f, p] of [[880, 1], [1760, 0.3], [2640, 0.12]]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(MAX * 0.6 * p, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4); o.connect(g); g.connect(out); o.start(t); o.stop(t + 2.5); } }
// a low noise of wind that fades in or out over one second
let windNode = null;
export function wind(on = true) { const c = audio(); if (!c) return;
  if (on && !windNode) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); s.loop = true; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = 0.0001; s.connect(f); f.connect(g); g.connect(out); s.start(); g.gain.linearRampToValueAtTime(MAX * 0.5, c.currentTime + 1); windNode = { s, g }; }
  else if (!on && windNode) { const { s, g } = windNode; windNode = null; g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(g.gain.value, c.currentTime); g.gain.linearRampToValueAtTime(0.0001, c.currentTime + 1); s.stop(c.currentTime + 1.05); } }
