// The sounds of Power City, made in the browser with the Web Audio interface and no files (DIRECTION.md section 9).
// Nothing plays before the child's first press: until then every call does nothing. Everything is soft.
//   hum(k)            the city's low evening hum, fuller as more of the city is lit (k from 0 to 1; 0 stops it)
//   bell()            a tram bell;  roll(k)  the roll of a tram (k from 0 to 1; 0 stops it)
//   tinkle(k)         the tinkle of beads, faster when k is larger (0 stops it)
//   jarTone(fill)     one rising tone whose pitch follows how full the jars are (0 to 1; null stops it)
//   whoosh()          the slow whoosh of a turbine;  engine(on)  the Old Engine's chug;  cough()  its cough
//   wind(k), rain(k)  wind and rain beds (0 stops them);  thunder(delay)  a roll of thunder
//   lightOn()         a click and a warm hum when a light comes on;  lightsOut()  a falling sigh when lights go out
//   click(), plink(), chime(fill), bark(), coo(), tick(), whirr()   the small answers to the pointer (DIRECTION.md section 10)
let ctx = null, out = null, pressed = false;
const wake = () => { pressed = true; window.removeEventListener('pointerdown', wake, true); };
window.addEventListener('pointerdown', wake, true);
export const pressedInFrame = () => { pressed = true; };
function audio() { if (!pressed) return null; if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); } catch (e) { return null; } } if (ctx.state === 'suspended' && !document.hidden) ctx.resume(); return ctx; }
document.addEventListener('visibilitychange', () => { if (!ctx) return; try { if (document.hidden) ctx.suspend(); else ctx.resume(); } catch (e) { /* no sound */ } });
const MAX = 0.14, LAST = {};
const once = (k, gap = 0.12) => { const c = audio(); if (!c) return null; if (LAST[k] && c.currentTime - LAST[k] < gap) return null; LAST[k] = c.currentTime; return c; };
let nb = null; const noise = (c) => { if (nb) return nb; nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; };
function tone(f, len, { type = 'sine', peak = MAX * 0.6, at = 0, glide = 0, att = 0.01 } = {}) { const c = audio(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * glide), t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.05); }
function burst(len, { freq = 800, q = 1, peak = MAX * 0.5, type = 'bandpass', at = 0, att = 0.01 } = {}) { const c = audio(); if (!c) return; const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at; s.buffer = noise(c); f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + len + 0.05); }
// a bed that keeps playing: noise through a filter, or a pair of soft tones; set(k) changes its loudness, and 0 fades it out
function bed(make) { let node = null; return (k) => { const c = audio(); if (!c) return; if (!node && k > 0) node = make(c); if (!node) return; node.g.gain.setTargetAtTime(Math.max(0, k) * node.peak, c.currentTime, 0.4); if (node.set) node.set(k); if (k <= 0) { const n = node; node = null; setTimeout(() => n.stop(), 2500); } }; }
const noiseBed = (freq, q, peak, type = 'lowpass') => (c) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(out); s.start(); return { g, peak, f, stop: () => { try { s.stop(); } catch (e) { /* stopped */ } } }; };
export const hum = bed((c) => { const g = c.createGain(); g.gain.value = 0; g.connect(out); const os = [55, 82.5, 110].map((f, i) => { const o = c.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f; const og = c.createGain(); og.gain.value = [0.6, 0.3, 0.15][i]; o.connect(og); og.connect(g); o.start(); return { o, og }; });
  return { g, peak: MAX * 0.35, set: (k) => { os[1].og.gain.value = 0.15 + 0.3 * k; os[2].og.gain.value = 0.05 + 0.25 * k; }, stop: () => os.forEach(({ o }) => o.stop()) }; });
export const wind = bed(noiseBed(420, 0.7, MAX * 0.5));
export const rain = bed(noiseBed(2600, 0.4, MAX * 0.55, 'highpass'));
export const roll = bed(noiseBed(160, 1.2, MAX * 0.4));
const engineBed = bed((c) => { const g = c.createGain(); g.gain.value = 0; g.connect(out); const o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain(), f = c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 48; f.type = 'lowpass'; f.frequency.value = 220; lfo.frequency.value = 3.2; lg.gain.value = 0.6; const am = c.createGain(); am.gain.value = 0.4;
  lfo.connect(lg); lg.connect(am.gain); o.connect(f); f.connect(am); am.connect(g); o.start(); lfo.start(); return { g, peak: MAX * 0.5, stop: () => { o.stop(); lfo.stop(); } }; });
export const engine = (on) => engineBed(on ? 1 : 0);
let tinkT = null; export function tinkle(k) { clearInterval(tinkT); tinkT = null; if (!k || !audio()) return; tinkT = setInterval(() => tone(1800 + Math.random() * 1400, 0.18, { peak: MAX * 0.12 }), Math.max(70, 520 - k * 45)); }
let jar = null; export function jarTone(fill) { const c = audio(); if (!c) return; if (fill == null) { if (jar) { jar.g.gain.setTargetAtTime(0, c.currentTime, 0.3); const j = jar; jar = null; setTimeout(() => j.o.stop(), 1500); } return; }
  if (!jar) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; g.gain.value = 0; o.connect(g); g.connect(out); o.start(); jar = { o, g }; } jar.o.frequency.setTargetAtTime(220 * Math.pow(2, fill * 1.5), c.currentTime, 0.15); jar.g.gain.setTargetAtTime(MAX * 0.18, c.currentTime, 0.2); }
export const bell = () => { if (!once('bell', 0.3)) return; for (const [i, at] of [[0, 0], [1, 0.16]]) { tone(1320, 0.7, { at, peak: MAX * 0.5, type: 'triangle' }); tone(1980 + i * 20, 0.5, { at, peak: MAX * 0.2 }); } };
export const whoosh = () => { if (once('whoosh', 0.4)) burst(1.4, { freq: 500, q: 0.6, peak: MAX * 0.6, att: 0.5, type: 'lowpass' }); };
export const cough = () => { if (!once('cough', 0.4)) return; burst(0.25, { freq: 180, q: 0.8, peak: MAX * 0.9, type: 'lowpass' }); burst(0.3, { freq: 150, q: 0.8, peak: MAX * 0.7, type: 'lowpass', at: 0.28 }); };
export const thunder = (delay = 0.8) => { if (!once('thunder', 0.5)) return; burst(3.2, { freq: 120, q: 0.4, peak: MAX * 1.2, type: 'lowpass', at: delay, att: 0.15 }); burst(1.2, { freq: 300, q: 0.5, peak: MAX * 0.5, type: 'lowpass', at: delay }); };
export const lightOn = () => { if (!once('on', 0.08)) return; burst(0.04, { freq: 3000, q: 2, peak: MAX * 0.5 }); tone(110, 0.9, { at: 0.03, peak: MAX * 0.3, att: 0.2 }); tone(220, 0.8, { at: 0.03, peak: MAX * 0.12, att: 0.25 }); };
export const lightsOut = () => { if (once('out', 0.3)) tone(330, 1.1, { glide: 0.45, peak: MAX * 0.35, type: 'triangle' }); };
export const click = () => { if (once('click', 0.05)) burst(0.035, { freq: 2600, q: 3, peak: MAX * 0.5 }); };
export const plink = () => { if (once('plink', 0.1)) { tone(880 + Math.random() * 200, 0.35, { peak: MAX * 0.4, glide: 1.4 }); tone(1320, 0.2, { peak: MAX * 0.15, at: 0.05 }); } };
export const chime = (fill = 0.5) => { if (once('chime', 0.1)) { const f = 330 * Math.pow(2, fill * 1.5); tone(f, 1.4, { peak: MAX * 0.4 }); tone(f * 2.01, 0.9, { peak: MAX * 0.12 }); } };
export const bark = () => { if (once('bark', 0.3)) { tone(420, 0.12, { type: 'square', peak: MAX * 0.25, glide: 0.6 }); burst(0.1, { freq: 700, q: 1.5, peak: MAX * 0.3 }); } };
export const coo = () => { if (once('coo', 0.3)) { burst(0.5, { freq: 1200, q: 0.5, peak: MAX * 0.35, att: 0.05 }); tone(380, 0.3, { peak: MAX * 0.15, glide: 0.8, at: 0.1 }); } };
export const tick = () => { if (once('tick', 0.05)) for (let i = 0; i < 4; i++) burst(0.02, { freq: 4000, q: 4, peak: MAX * 0.35, at: i * 0.07 }); };
export const whirr = () => { if (once('whirr', 0.2)) tone(160, 0.5, { type: 'triangle', peak: MAX * 0.2, glide: 1.6 }); };
export const sparkle = () => { if (once('sparkle', 0.1)) for (let i = 0; i < 5; i++) tone(1600 + i * 300, 0.25, { peak: MAX * 0.15, at: i * 0.04 }); };
export const puff = () => { if (once('puff', 0.2)) burst(0.6, { freq: 600, q: 0.4, peak: MAX * 0.35, type: 'lowpass', att: 0.15 }); };
export const rustle = () => { if (once('rustle', 0.15)) burst(0.5, { freq: 3500, q: 0.6, peak: MAX * 0.3, att: 0.05 }); };
export const hello = () => { if (once('hello', 0.25)) { tone(520, 0.12, { type: 'triangle', peak: MAX * 0.25 }); tone(660, 0.18, { type: 'triangle', peak: MAX * 0.25, at: 0.12 }); } };
