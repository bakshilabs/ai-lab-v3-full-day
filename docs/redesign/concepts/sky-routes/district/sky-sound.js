// The sounds of the sky, made in the browser with the Web Audio interface and no files (SHARED-DISTRICT-BRIEF.md section 5).
// Nothing plays before the child's first press: until then every call does nothing. Every sound is soft; the loudest is quieter than the kit's ding.
//
//   const h = hum(craft)  starts a hum for one craft; h.near(n) sets its loudness (0 to 1); h.stop() ends it. craft is 'drone' or 'taxi', or a craft from craft.js
//   whoosh()  alert()  urgent()  thud(soft)  flap()  bell()  wind(on)
//   ambience(time, on)  a very quiet bed of open air for the time of day (8 to 20): soft wind and a few bird notes by day, fewer birds and a low
//                       evening hum at dusk, crickets at night. Call it again with a new time to change it, and with on = false to stop it
//
// Added for sound and music (7 December 2026, SOUND-NOTES.md). None of this changes a word, a picture, a timing or a count:
//   h.speed(k)  a hum's pitch follows its craft: k from 0 (slow, or resting) to 1 (full speed) moves it from 0.88 to 1.12 of its own pitch, gently.
//               near(n) also lifts the pitch a little as a craft comes closer and lowers it as it goes away, so a passing craft rises and falls.
//               However many hums are live, together they are never louder than about three.
//   Loud sounds (whoosh, alert, urgent, thud, flap, bell) never start at the same instant: the second waits a tenth of a second (LOOK-AND-FEEL-UPGRADE.md B5 6).
//               The same sound is not started again within a quarter of a second, and a sound that would have to wait longer than 0.4 seconds is left out,
//               so they cannot pile up.
//   alert() asks the joined game to lower its music to six tenths for 2 seconds (B5 5), when the level is played inside it.
//   A press on any button of the page that makes no sound of its own plays the kit's soft note, so that every press answers (DIRECTION.md section 9).
//   While the page is hidden, these sounds pause, and they go on when it shows again.
import { beep } from '../../level-kit/sound.js';
let ctx = null, out = null, pressed = false;
const wake = () => { pressed = true; window.removeEventListener('pointerdown', wake, true); window.removeEventListener('keydown', wake, true); };
window.addEventListener('pointerdown', wake, true); window.addEventListener('keydown', wake, true);
// the joined game calls this when the child's first press was inside a level's frame, which counts for the game's page too
export const pressedInFrame = () => { if (!pressed) wake(); };
// the sounds' one context, made on the first sound after the first press
function audio() { if (!pressed) return null; if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.55; out.connect(ctx.destination); } catch (e) { return null; } }
  if (ctx.state === 'suspended' && !document.hidden) ctx.resume(); return ctx; }
// the page hidden (another tab, a minimised window): the sky's sounds pause where they are, and go on when it shows again
document.addEventListener('visibilitychange', () => { if (!ctx) return; try { if (document.hidden) ctx.suspend(); else ctx.resume(); } catch (e) { /* no sound */ } });
const MAX = 0.16;   // the loudest any one sound gets, before the shared gain of 0.55
// when a loud sound may start, in seconds from now, or -1 when it is left out (see above)
const LAST = {}; let loudAt = 0;
function slot(kind) { const c = audio(); if (!c) return -1; const now = c.currentTime; if (LAST[kind] !== undefined && now - LAST[kind] < 0.25) return -1;
  const at = Math.max(now, loudAt + 0.1); if (at - now > 0.4) return -1; loudAt = at; LAST[kind] = at; return at - now; }
function env(g, t, a, peak, hold, rel) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); }
function tone(freq, start, len, { type = 'sine', peak = MAX * 0.7, rel = 0.08 } = {}) { const c = audio(); if (!c) return; const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = freq; o.connect(g); g.connect(out);
  const t = c.currentTime + start; env(g, t, 0.01, peak, Math.max(0, len - 0.01), rel); o.start(t); o.stop(t + len + rel + 0.05); }
let noiseBuf = null; function noise(c) { if (noiseBuf) return noiseBuf; noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; }

// a hum for one craft: two triangle waves, 110 and 165 cycles a second for a drone, 82 and 123 for a taxi
export function hum(craft = 'drone') {
  const c = audio(), kind = typeof craft === 'string' ? craft : (craft && craft.kind) || 'drone';
  if (!c) return { near() {}, speed() {}, stop() {} };
  const [f1, f2] = kind === 'taxi' ? [82, 123] : [110, 165], g = c.createGain(); g.gain.value = 0; g.connect(out);
  const oscs = [f1, f2].map((f) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 12; o.connect(g); o.start(); return o; });
  let stopped = false, n0 = 0, k0 = 0.5; const me = { n: 0 }; HUMS.add(me);
  // the pitch follows nearness (a little) and speed (more), and glides there in about a third of a second
  const pitch = () => { const m = (0.88 + 0.24 * k0) * (1 + 0.05 * (n0 - 0.5)); oscs.forEach((o, i) => o.frequency.setTargetAtTime([f1, f2][i] * m, c.currentTime, 0.3)); };
  const level = () => { g.gain.setTargetAtTime(n0 * MAX * 0.35 * share(), c.currentTime, 0.08); };
  return { near(n) { if (stopped) return; n0 = Math.max(0, Math.min(1, n)); me.n = n0; level(); pitch(); },
    speed(k) { if (stopped) return; k0 = Math.max(0, Math.min(1, k)); pitch(); },
    stop() { if (stopped) return; stopped = true; HUMS.delete(me); g.gain.setTargetAtTime(0, c.currentTime, 0.08); for (const o of oscs) o.stop(c.currentTime + 0.5); } };
}
// the hums that are sounding now: when more than three are, each is quieter, so that together they stay about as loud as three
const HUMS = new Set(); const share = () => { let n = 0; for (const h of HUMS) if (h.n > 0.02) n++; return n > 3 ? Math.sqrt(3 / n) : 1; };
// filtered noise that rises and falls in 0.4 seconds
export function whoosh() { const d = slot('whoosh'); if (d < 0) return; const c = ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + d; s.buffer = noise(c); f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(1800, t + 0.2); f.frequency.exponentialRampToValueAtTime(500, t + 0.4);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(MAX * 0.8, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + 0.45); }
// two notes, 660 then 880 cycles a second, 0.15 seconds each; inside the joined game the music dips for 2 seconds
export function alert() { const d = slot('alert'); if (d < 0) return; tone(660, d, 0.15, { type: 'triangle' }); tone(880, d + 0.15, 0.15, { type: 'triangle' });
  try { if (window.parent !== window) window.parent.postMessage({ skyRoutes: 'duck' }, '*'); } catch (e) { /* not in the game */ } }
// the gentle double note of the emergency drone, 523 then 659, 0.2 seconds each
export function urgent() { const d = slot('urgent'); if (d < 0) return; tone(523, d, 0.2, { peak: MAX * 0.6 }); tone(659, d + 0.2, 0.2, { peak: MAX * 0.6 }); }
// a low knock of 80 milliseconds; quieter when soft is true
export function thud(soft = false) { const d = slot('thud'); if (d < 0) return; const c = ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + d; o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.08);
  g.gain.setValueAtTime(soft ? MAX * 0.4 : MAX, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.1); }
// six quick soft ticks, as wings flap
export function flap() { const d = slot('flap'); if (d < 0) return; const c = ctx; for (let k = 0; k < 6; k++) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + d + k * 0.07; s.buffer = noise(c); f.type = 'highpass'; f.frequency.value = 1500;
  g.gain.setValueAtTime(MAX * 0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + 0.04); } }
// one bell note at 880 with a long tail
export function bell() { const d = slot('bell'); if (d < 0) return; const c = ctx, t = c.currentTime + d; for (const [f, p] of [[880, 1], [1760, 0.3], [2640, 0.12]]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(MAX * 0.6 * p, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4); o.connect(g); g.connect(out); o.start(t); o.stop(t + 2.5); } }
// a low noise of wind that fades in or out over one second
let windNode = null;
export function wind(on = true) { const c = audio(); if (!c) return;
  if (on && !windNode) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise(c); s.loop = true; f.type = 'lowpass'; f.frequency.value = 380; g.gain.value = 0.0001; s.connect(f); f.connect(g); g.connect(out); s.start(); g.gain.linearRampToValueAtTime(MAX * 0.5, c.currentTime + 1); windNode = { s, g }; }
  else if (!on && windNode) { const { s, g } = windNode; windNode = null; g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(g.gain.value, c.currentTime); g.gain.linearRampToValueAtTime(0.0001, c.currentTime + 1); s.stop(c.currentTime + 1.05); } }

// ---- the open air under everything (LOOK-AND-FEEL-UPGRADE.md, A6): quieter than any other sound ---------------------------------------------
let amb = null;
export function ambience(time = 9, on = true) { const c = audio(); if (!c) return;
  const day = time <= 16 ? 1 : time >= 19 ? 0 : (19 - time) / 3, dusk = time < 16 ? 0 : time <= 17.5 ? (time - 16) / 1.5 : time <= 19.5 ? 1 - (time - 17.5) / 2 : 0, night = time <= 17.5 ? 0 : Math.min(1, (time - 17.5) / 2);
  if (!on) { if (amb) { const a = amb; amb = null; clearInterval(a.timer); a.g.gain.cancelScheduledValues(c.currentTime); a.g.gain.setValueAtTime(a.g.gain.value, c.currentTime); a.g.gain.linearRampToValueAtTime(0.0001, c.currentTime + 1.5); setTimeout(() => { try { a.s.stop(); a.hum.stop(); } catch (e) { /* already stopped */ } }, 1700); } return; }
  if (!amb) { const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), w = c.createGain(), hum = c.createOscillator(), hg = c.createGain();
    s.buffer = noise(c); s.loop = true; f.type = 'lowpass'; f.frequency.value = 300; s.connect(f); f.connect(w); w.connect(g);
    hum.type = 'sine'; hum.frequency.value = 62; hum.connect(hg); hg.connect(g); g.gain.value = 0.0001; g.connect(out); s.start(); hum.start();
    amb = { s, g, w, hum, hg, day, dusk, night, timer: 0 };
    // now and then a bird note by day, or a run of cricket chirps at night; each is very short and very soft
    amb.timer = setInterval(() => { if (!amb || c.state !== 'running') return; const t = c.currentTime;   // nothing is queued while the page is hidden
      if (Math.random() < 0.35 * amb.day) { const f0 = 2200 + Math.random() * 1400, o = c.createOscillator(), e = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * 1.25, t + 0.08); o.frequency.linearRampToValueAtTime(f0 * 0.9, t + 0.16);
        o.connect(e); e.connect(amb.g); env(e, t, 0.01, 0.12, 0.1, 0.06); o.start(t); o.stop(t + 0.25); }
      if (Math.random() < 0.8 * amb.night) for (let k = 0; k < 3; k++) { const o = c.createOscillator(), e = c.createGain(), tt = t + k * 0.09; o.type = 'triangle'; o.frequency.value = 4300 + Math.random() * 200; o.connect(e); e.connect(amb.g); env(e, tt, 0.005, 0.06, 0.03, 0.02); o.start(tt); o.stop(tt + 0.08); } }, 900); }
  Object.assign(amb, { day, dusk, night }); const t = c.currentTime;
  amb.w.gain.setTargetAtTime(0.8 * (0.4 + 0.6 * day) * (1 - 0.6 * night), t, 0.5); amb.hg.gain.setTargetAtTime(0.25 * dusk + 0.1 * night, t, 0.5);
  amb.g.gain.cancelScheduledValues(t); amb.g.gain.setValueAtTime(Math.max(0.0001, amb.g.gain.value), t); amb.g.gain.linearRampToValueAtTime(MAX * 0.18, t + 1.5); }

// ---- every press answers (DIRECTION.md section 9; SOUND-NOTES.md) --------------------------------------------------------------------------------
// When a button of the page is pressed and nothing on the page starts a sound between the press going down and 60 milliseconds after the click, the
// kit's soft note plays. A button that already makes its own sound is left alone, so nothing plays twice. A button held down to come down slowly
// (class "hold") is left out, because its sound is the drone's own hum. Every sound started on the page, the kit's recordings included, is noted.
let lastStart = -1e9;
// (a recording's source has its own start, so both kinds of source are noted)
for (const K of [window.AudioScheduledSourceNode, window.AudioBufferSourceNode]) { const P = K && K.prototype;
  if (P && Object.prototype.hasOwnProperty.call(P, 'start') && !Object.prototype.hasOwnProperty.call(P, '__skyNoted')) { const st = P.start; P.start = function (...a) { lastStart = performance.now(); return st.apply(this, a); }; P.__skyNoted = true; } }
const media = window.HTMLMediaElement && window.HTMLMediaElement.prototype;
if (media && !media.__skyNoted) { const pl = media.play; media.play = function (...a) { lastStart = performance.now(); return pl.apply(this, a); }; media.__skyNoted = true; }
let downAt = -1e9;
window.addEventListener('pointerdown', (e) => { const b = e.target && e.target.closest && e.target.closest('button'); if (b) downAt = performance.now(); }, true);
// The click is seen twice: before the button's own work (which may disable or replace the button), to note that a live button was pressed, and after it,
// to play the note at once if the button's work started no sound. If the click goes no further than the button, a short timer decides instead.
let wanted = null;
const answer = () => { const w = wanted; wanted = null; if (w && lastStart < w.t0 - 5) beep(620, 0.06); };
window.addEventListener('click', (e) => { const b = e.target && e.target.closest && e.target.closest('button'); if (!b || b.disabled || b.classList.contains('hold')) return;
  const now = performance.now(), w = { t0: now - downAt < 3000 ? downAt : now }; wanted = w; setTimeout(() => { if (wanted === w) answer(); }, 60); }, true);
window.addEventListener('click', () => { if (wanted) answer(); });
