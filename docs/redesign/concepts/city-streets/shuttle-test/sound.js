// The sounds of the test hall: the shuttle's electric motor, its brakes, soft flags falling, the safety bar, the sprinklers,
// the shutters, the lever, crates, and the roll of the practice cut-outs. They are made in the browser from noise and plain tones,
// so the part needs no sound files of its own. Nothing plays before the child's first tap, because a browser does not allow it.
let AC = null, buf = null; const live = {};
const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; };
const noise = () => { if (buf) return buf; const n = AC.sampleRate * 2; buf = AC.createBuffer(1, n, AC.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return buf; };
// a bed of noise that goes on until it is turned down
function bed(name, type, freq, q) { if (live[name]) return live[name]; const a = ac(); if (!a) return null; try { const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = noise(); src.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0; src.connect(f).connect(g).connect(a.destination); src.start(); return (live[name] = { g }); } catch (e) { return null; } }
const to = (b, v, sec) => { if (!b) return; try { const t = AC.currentTime; b.g.gain.cancelScheduledValues(t); b.g.gain.setValueAtTime(b.g.gain.value, t); b.g.gain.linearRampToValueAtTime(v, t + sec); } catch (e) { /* no sound */ } };
function burst(type, freq, dur, vol, q = 0.8) { const a = ac(); if (!a) return; try { const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime; src.buffer = noise(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); src.connect(f).connect(g).connect(a.destination); src.start(t, Math.random()); src.stop(t + dur + 0.05); } catch (e) { /* no sound */ } }
function tone(f0, f1, dur, vol, type = 'sine') { const a = ac(); if (!a) return; try { const o = a.createOscillator(), g = a.createGain(), t = a.currentTime; o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02); } catch (e) { /* no sound */ } }
// the motor is one soft tone whose pitch follows the speed: motor(0) is silence, motor(1) is full speed
let mot = null;
export function motor(v) { const a = ac(); if (!a) return; try { if (!mot) { const o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain(); o.type = 'triangle'; o2.type = 'sine'; g.gain.value = 0; o.connect(g); o2.connect(g); g.connect(a.destination); o.start(); o2.start(); mot = { o, o2, g }; }
  const t = a.currentTime; mot.o.frequency.setTargetAtTime(90 + v * 190, t, 0.08); mot.o2.frequency.setTargetAtTime(182 + v * 384, t, 0.08); mot.g.gain.setTargetAtTime(v > 0.01 ? 0.03 + v * 0.035 : 0, t, 0.1); } catch (e) { /* no sound */ } }
export const rainSound = (v, sec = 1) => to(v || live.rain ? bed('rain', 'highpass', 1900, 0.3) : null, v * 0.13, sec);
export const brake = (hard) => { burst('bandpass', hard ? 2400 : 1500, hard ? 0.55 : 0.35, hard ? 0.09 : 0.035, 6); };
export const thwack = () => { burst('lowpass', 700, 0.14, 0.3); tone(210, 120, 0.1, 0.1, 'triangle'); };            // a soft flag goes over
export const clunk = () => { tone(130, 55, 0.3, 0.3); burst('lowpass', 380, 0.22, 0.3); };                         // the safety bar comes up, a crate lands
export const bump = () => { tone(90, 40, 0.4, 0.34); burst('lowpass', 240, 0.35, 0.34); };                         // the padded bar stops the shuttle
export const clank = () => { tone(520, 300, 0.12, 0.12, 'square'); burst('bandpass', 1800, 0.12, 0.12, 3); };      // the lever
export const rattle = () => { for (let i = 0; i < 7; i++) setTimeout(() => burst('bandpass', 900 + i * 60, 0.07, 0.12, 2), i * 70); };   // a shutter rolls down
export const pop = (f = 620) => { tone(f, f * 1.5, 0.09, 0.12, 'triangle'); };                                     // something is stood up
export const roll = () => { burst('lowpass', 520, 0.3, 0.07); };                                                   // a trolley rolls
export const low = () => { tone(300, 240, 0.28, 0.12, 'triangle'); setTimeout(() => tone(240, 190, 0.4, 0.12, 'triangle'), 260); };   // a test that did not pass: two soft falling notes, never a buzzer
export const quiet = () => { to(live.rain, 0, 0.3); motor(0); };
