// The Lab's own sounds, made in the browser on the shell's engine (../../careers-chapter/shell/sound.js). They are stand-ins until recordings are chosen.
//   the voice 'lab-signal'   one pad's quiet tone: v.set(how much it feels, how much fuzz). Pure when the strap is snug, a rasp when it is loose, silent when it feels nothing
//   the voice 'lab-light'    the shimmer of the hand of light while it moves
//   the sound 'lab-crackle'  a shaky hand of light sheds a fleck;   'lab-hold' a movement is copied: two soft glassy notes;   'lab-miss' the wall's light dips: one low soft note
//   signals()                gives { set([[value, fuzz], …], moving, shaking, t) }: all of them together, begun at the child's first press
import * as S from '../../careers-chapter/shell/sound.js';
const NOTES = [293.7, 370, 440];   // the three pads together make one quiet chord
S.register({
  follows: {
    'lab-signal': (e, o) => { const f = o.f || 330, a = e.osc(f), b = e.osc(f * 2.002), s = e.osc(f * 0.5, 'sawtooth'), n = e.hiss('white'), nf = e.filter('bandpass', f * 3.2, 1.4), bg = e.gain(0.22), sg = e.gain(0), ng = e.gain(0), sf = e.filter('bandpass', f * 1.6, 2), g = e.gain(0, e.out({ wet: 1.2, pan: o.pan })); a.connect(g); b.connect(bg).connect(g); s.connect(sf).connect(sg).connect(g); n.connect(nf).connect(ng).connect(g); return e.going(g, [a, b, s, n], (v, z, at) => { v = Math.max(0, Math.min(1, v)); e.move(g.gain, v * 0.05 + z * 0.014, at, 0.03); e.move(sg.gain, z * 0.9, at); e.move(ng.gain, z * 0.8, at); e.move(a.frequency, f * (1 + v * 0.02), at); }); },
    'lab-light': (e) => { const L = [1568, 2093, 2637].map((f, i) => { const n = e.osc(f), w = e.osc(3.1 + i * 1.7), wg = e.gain(0.5), g = e.gain(0.5 / (i + 1)); n.connect(g); w.connect(wg).connect(g.gain); return [n, g, w, f]; }), g = e.gain(0, e.out({ wet: 2, pan: -0.5 })); L.forEach((x) => x[1].connect(g)); return e.going(g, L.flatMap((x) => [x[0], x[2]]), (v, s, at) => { e.move(g.gain, Math.min(1, v) * 0.018, at, 0.06); L.forEach((x) => e.move(x[0].frequency, x[3] * (0.94 + 0.1 * Math.min(1, v)), at, 0.08)); }); },
  },
  single: {
    'lab-crackle': (e) => { for (let i = 0; i < 3; i++) e.noise({ at: i * 0.021 + Math.random() * 0.02, d: 0.012, a: 0.001, f: 3200 + Math.random() * 3200, q: 1.8, v: 0.045, out: { pan: -0.5 } }); },
    'lab-hold': (e) => { [880, 1318.5].forEach((f, i) => e.fm({ at: i * 0.085, f, ratio: 2.01, depth: 0.4, d: 0.7, v: 0.045, out: { pan: -0.4 } })); },
    'lab-miss': (e) => { e.tone({ f: 196, to: 174, d: 0.32, a: 0.03, type: 'triangle', v: 0.05, out: { pan: -0.4 } }); },
  } });
export function signals() { let V = null, light = null, next = 0; S.space('small', 0.2); S.room('quiet', { level: 0.75 }); S.onReady(() => { V = NOTES.map((f, i) => S.voice('lab-signal', { f, pan: 0.15 + i * 0.12, under: false })); light = S.voice('lab-light', { under: false }); });
  return { set(q, moving, shaking, t) { if (!V) return; q.forEach(([v, z], i) => V[i].set(v, z)); light.set(moving); if (shaking > 0.02 && t > next) { next = t + 0.13 + 0.25 * Math.random() / Math.max(0.2, shaking); S.play('lab-crackle'); } if (next > t + 2) next = t; } }; }
// a recording of what the page really plays, as text (base64, webm), for the picture script
export const recordSound = (sec) => new Promise((done, no) => { const e = S.engine(); if (!e) { no(new Error('nothing has been pressed yet, so there is no sound')); return; } const to = e.ac.createMediaStreamDestination(); e.master.connect(to); const r = new MediaRecorder(to.stream), P = []; r.ondataavailable = (x) => P.push(x.data); r.onstop = () => { const f = new FileReader(); f.onload = () => done(f.result.split(',')[1]); f.readAsDataURL(new Blob(P)); }; r.start(); setTimeout(() => r.stop(), sec * 1000); });
export const play = S.play, voice = S.voice;
