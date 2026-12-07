// The sounds of the toys (ALIVE-PLAN.md, section 5). They use only the kit's one recorded note (level-kit/sounds/note.mp3, from Kenney's free packs)
// at different pitches, and sounds made in the browser from noise and plain tones, in the same way as shuttle-test/sound.js. The toys never play
// the kit's ding or jingle, which mean the end of a step and the end of a part.
//
// Loudness. A click plays the note at a gain of 0.20 and a made tone or burst at a peak of 0.035, under the game's own sounds (0.45 to 0.55) and at about
// the level of the music (0.12 to 0.16). A hover plays the same sound at HOVER times that. Every toy sound goes through one gain of its own.
// These two numbers are the ones the owner may ask to change:
export const LEVEL = {
  toys: 1,       // all toy sounds together; 0 is silence
  hover: 0.45,   // a hover sound, as a share of the click sound (0.45 gives 0.09 for the note and 0.016 for a tone); 0 keeps the hover movement and silences it
};
const NOTE = 0.20, TONE = 0.035;
// No sound before the first click or key press on this page, or on the page that holds it. The sound context is made only then.
let pressed = false;
const onPress = () => { pressed = true; };
if (typeof addEventListener === 'function') { addEventListener('pointerdown', onPress, true); addEventListener('keydown', onPress, true); }
const parentActive = () => { try { return window.parent !== window && !!(window.parent.navigator.userActivation && window.parent.navigator.userActivation.hasBeenActive); } catch (e) { return false; } };
export const mayPlay = () => pressed || !!(navigator.userActivation && navigator.userActivation.hasBeenActive) || parentActive();

let AC = null, out = null, noiseBuf = null, noteBuf = null, noteLoading = false;
function ctx() { if (!mayPlay()) return null; try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = LEVEL.toys; out.connect(AC.destination); } if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; }
  if (AC && !noteBuf && !noteLoading) { noteLoading = true; fetch(new URL('../../level-kit/sounds/note.mp3', import.meta.url)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => AC.decodeAudioData(b)).then((d) => { noteBuf = d; }).catch(() => { noteBuf = false; }); }
  return AC; }
const noise = () => { if (noiseBuf) return noiseBuf; const n = AC.sampleRate; noiseBuf = AC.createBuffer(1, n, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return noiseBuf; };

// the building blocks: the note at a rate, a tone that may slide, and a burst of filtered noise. v is a share of the full click gain, at is a delay in seconds
function note(rate, v, at = 0) { const a = AC; if (!noteBuf) { tone('sine', 738 * rate, null, 0.09, v, at); return; } try { const s = a.createBufferSource(), g = a.createGain(); s.buffer = noteBuf; s.playbackRate.value = rate; g.gain.value = NOTE * v; s.connect(g).connect(out); s.start(a.currentTime + at); } catch (e) { /* no sound */ } }
function tone(type, f0, f1, dur, v, at = 0, decay = false) { const a = AC; try { const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at; o.type = type; o.frequency.setValueAtTime(f0, t);
  if (Array.isArray(f1)) f1.forEach(([f, s]) => o.frequency.linearRampToValueAtTime(f, t + s)); else if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const peak = TONE * v; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + 0.008); if (decay) g.gain.exponentialRampToValueAtTime(0.0001, t + dur); else { g.gain.setValueAtTime(peak, t + Math.max(0.01, dur - 0.02)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.03); } catch (e) { /* no sound */ } }
function burst(type, f0, dur, v, at = 0, f1 = null, q = 1.2, shape = 'hit') { const a = AC; try { const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime + at; s.buffer = noise(); f.type = type; f.frequency.setValueAtTime(f0, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur); f.Q.value = q;
  const peak = TONE * v; g.gain.setValueAtTime(0.0001, t); if (shape === 'swell') { g.gain.linearRampToValueAtTime(peak, t + dur * 0.5); g.gain.linearRampToValueAtTime(0.0001, t + dur); } else { g.gain.exponentialRampToValueAtTime(peak, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.03); } catch (e) { /* no sound */ } }

// each sound, as section 5 describes it. Where two tones or a tone and a burst sound together, each takes its share, so that together they stay under the peak; o carries voice (van, ambulance), size (child, grown), dog, low, fifth. Each gives back its length in seconds
const SOUNDS = {
  knock: (v) => { burst('bandpass', 180, 0.05, v, 0, null, 3); burst('bandpass', 180, 0.05, v, 0.09, null, 3); return 0.16; },
  doorbell: (v) => { note(1.5, v); note(1.19, v, 0.11); return 0.4; },
  rustle: (v) => { burst('highpass', 3000, 0.22, v, 0, null, 0.7, 'swell'); return 0.24; },
  chirp: (v) => { tone('sine', 2400, [[3200, 0.06], [2600, 0.12]], 0.12, v); return 0.14; },
  toot: (v, o) => { if (o.voice === 'ambulance') { tone('triangle', 523, null, 0.12, v); tone('triangle', 392, null, 0.12, v, 0.12); return 0.26; } const [a, b] = o.voice === 'van' ? [330, 415] : [392, 494]; tone('triangle', a, null, 0.13, v / 2); tone('triangle', b, null, 0.13, v / 2); return 0.15; },
  busbell: (v) => { note(1.33, v); return 0.4; },
  tring: (v) => { note(2.4, v); note(2.4, v, 0.07); return 0.3; },
  hello: (v, o) => { const r = o.size === 'child' ? 1.6 : 1; note(r, v); note(r * 1.26, v, 0.09); return 0.35; },
  family: (v) => { note(1, v); note(1.26, v, 0.08); note(1.5, v, 0.16); return 0.45; },
  woof: (v, o) => { if (o.bird) return SOUNDS.chirp(v); const a = AC; try { const os = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime; os.type = 'sawtooth'; os.frequency.setValueAtTime(220, t); os.frequency.exponentialRampToValueAtTime(150, t + 0.1); f.type = 'lowpass'; f.frequency.value = 900;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(TONE * v, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); os.connect(f).connect(g).connect(out); os.start(t); os.stop(t + 0.13); } catch (e) { /* no sound */ } return 0.12; },
  tink: (v) => { tone('sine', 1800, null, 0.05, v); return 0.06; },
  tok: (v, o) => { burst('bandpass', o.low ? 350 : 700, 0.04, v, 0, null, 3); return 0.05; },
  flap: (v) => { burst('bandpass', 1200, 0.06, v, 0, null, 1.5); burst('bandpass', 1200, 0.03, v, 0.08, null, 1.5); return 0.12; },
  dom: (v) => { tone('sine', 110, null, 0.2, v, 0, true); return 0.21; },
  whoosh: (v) => { burst('bandpass', 400, 0.3, v, 0, 1500, 1.4, 'swell'); return 0.31; },
  bell: (v) => { for (const f of [880, 1320, 1760]) tone('sine', f, null, 0.5, v / 3, 0, true); return 0.5; },
  bong: (v) => { for (const f of [440, 660]) tone('sine', f, null, 0.55, v / 2, 0, true); burst('bandpass', 2200, 0.02, v, 0.6, null, 4); return 0.62; },
  tick: (v) => { burst('bandpass', 2200, 0.02, v, 0, null, 4); return 0.03; },
  plip: (v) => { tone('sine', 900, 420, 0.11, v); return 0.12; },
  tup: (v) => { tone('sine', 140, null, 0.05, v * 0.6); return 0.06; },
  clack: (v) => { burst('bandpass', 1600, 0.03, v / 2, 0, null, 3); tone('sine', 520, null, 0.04, v / 2); return 0.05; },
  flick: (v, o) => { burst('highpass', o.low ? 1500 : 2500, 0.03, v, 0, null, 0.7); return 0.04; },
  beeboop: (v) => { tone('sine', 660, null, 0.09, v); tone('sine', 990, null, 0.09, v, 0.09); return 0.19; },
  florence: (v, o) => { note(1.5, v); note(2, v, 0.07); if (o.fifth) note(2.5, v, 0.14); return 0.3; },
};

// the limits that stop sounds from piling up
const starts = [], last = {}, ends = []; let onAsk = null;
export const onSoundAsked = (fn) => { onAsk = fn; };
// play(name, { hover, voice, size, low, fifth, soft }) asks for a sound. It gives back true if the sound started. A sound over a limit is dropped.
export function play(name, o = {}) { if (!SOUNDS[name]) return false; if (onAsk) onAsk(name, o);
  const now = performance.now(); while (starts.length && now - starts[0].t > 1000) starts.shift(); while (ends.length && ends[0] < now) ends.shift();
  if (document.hidden || !mayPlay()) return false;
  if (starts.length >= 5 || (o.hover && starts.filter((s) => s.hover).length >= 2)) return false;
  if (last[name] && now - last[name] < 180) return false;
  if (ends.length >= 4) return false;
  if (!ctx()) return false; out.gain.value = LEVEL.toys;
  const v = (o.hover ? LEVEL.hover : 1) * (o.soft || 1); const len = SOUNDS[name](v, o) || 0.2;
  starts.push({ t: now, hover: !!o.hover }); last[name] = now; ends.push(now + len * 1000); ends.sort((a, b) => a - b); return true; }
