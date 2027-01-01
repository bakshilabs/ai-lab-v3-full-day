// The sound of Lookout Ridge (DIRECTION.md, section 10), on the shared sound engine (careers-chapter/shell/sound.js): its engine, its echoes, its muffle, its ridge wind, its glassy hum and its shared small sounds.
// What is registered here is this game's own. Everything is made in the browser, and stands in for a recording until one is approved. Sound starts at the child's first press, and nothing depends on hearing it.
//   A.hold(on)              the background thins while the child holds something
//   A.knob(t, w, speed)     the table's hum follows the knob (0 to 1) and the band's breath follows its width (0 to 1).   A.notch(i, hour, back)
//   A.pinch(), A.edge(pan, on), A.pin(), A.look(), A.refuse(), A.dive(), A.rise(), A.gap(km | null), A.discover(), A.toy(name), A.blip()  Sweep's line has gone round
//   A.tick(dt, facing)      facing is how much the dish faces the window (0 to 1)
//   A.log                   the names of what was played, for the play scripts
import { play, voice, room, space, muffle, register, onReady, SOUNDS } from '../../careers-chapter/shell/sound.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), bell = (e, f, d, v, o = {}) => e.struck({ f, notes: [1, 2.756, 5.404], d, damp: 0.6, v, ...o });
register({
  single: {
    'sweep-round': (e) => { e.tone({ f: 988, d: 0.12, v: 0.026, out: { bus: 'room', pan: -0.5 } }); e.tone({ f: 1318, d: 0.09, v: 0.012, at: 0.05, out: { bus: 'room', pan: -0.5 } }); },
    'range-opens': (e) => { e.tone({ f: 660, d: 0.10, type: 'triangle', v: 0.06 }); e.tone({ f: 990, d: 0.12, at: 0.07, type: 'triangle', v: 0.05 }); e.noise({ f: 3200, to: 5200, d: 0.09, v: 0.05 }); },
    'take-hold': (e) => { bell(e, 784, 0.5, 0.06); e.noise({ f: 4200, to: 2400, d: 0.05, q: 2, v: 0.10 }); },
    // the telescope's look: a motor turns for a second, then an iris clicks
    'telescope-looks': (e) => { e.tone({ f: 70, to: 128, glide: 0.25, d: 0.7, a: 0.15, type: 'sawtooth', v: 0.045 }); for (const at of [1.0, 1.05, 1.1]) e.noise({ at, f: 5200, to: 2600, d: 0.03, q: 2, v: 0.12 }); },
    // the pinch: an inward rush, then one bright bell as the band settles
    pinch: (e) => { e.noise({ f: 300, to: 5200, d: 0.10, a: 0.34, q: 0.7, v: 0.26 }); e.tone({ f: 180, to: 580, d: 0.42, v: 0.10 }); bell(e, 1174.7, 2.2, 0.13, { at: 0.40, out: { wet: 2 } }); bell(e, 1760, 1.6, 0.05, { at: 0.52, out: { wet: 2 } }); },
    'ghost-lands': (e, o) => bell(e, o.high ? 659 : 494, 0.9, 0.08, { out: { pan: o.high ? 0.4 : -0.1 } }),
    'glass-unfolds': (e) => { for (let i = 0; i < 6; i++) e.tone({ at: i * 0.09, f: 520 + i * 60, d: 0.04, type: 'triangle', v: 0.03 }); bell(e, 880, 0.8, 0.05, { at: 0.62 }); },
    'dive-in': (e) => { e.tone({ f: 92, to: 46, d: 0.5, v: 0.34 }); e.noise({ f: 900, to: 180, d: 0.4, type: 'lowpass', v: 0.3 }); e.noise({ f: 260, to: 900, a: 0.9, d: 1.7, at: 0.35, q: 0.4, v: 0.17, out: { wet: 3 } }); e.tone({ at: 0.9, f: 41, d: 6, a: 0.4, v: 0.16, out: { wet: 3 } }); },
    'dive-back': (e) => e.noise({ f: 300, to: 1500, a: 0.9, d: 0.4, q: 0.4, v: 0.12 }),
    'closest-moment': (e) => { bell(e, 587.3, 2.6, 0.10, { out: { wet: 3 } }); bell(e, 880, 2.2, 0.05, { at: 0.14, out: { wet: 3 } }); },
    'peek-answers': (e) => { e.tone({ f: 700, to: 910, d: 0.12, v: 0.06 }); e.tone({ at: 0.13, f: 930, to: 1020, d: 0.16, v: 0.05 }); }, 'phone-rings': (e) => { for (let i = 0; i < 4; i++) e.tone({ at: i * 0.09, f: 1240, d: 0.08, v: 0.04 }); },
    'person-answers': (e) => e.tone({ f: 196, to: 225, d: 0.18, a: 0.02, v: 0.06 }), 'dish-ticks': (e, o) => { e.tone({ f: 1500, d: 0.03, type: 'triangle', v: 0.010 + o.facing * 0.018, out: { bus: 'room' } }); e.tone({ f: 240, d: 0.05, v: 0.012 + o.facing * 0.02, out: { bus: 'room' } }); },
  },
  follows: {
    // the dish's motor: a slow electric hum that grows as the dish turns to face the window
    dish: (e) => { const a = e.osc(55, 'sawtooth'), b = e.osc(110.6, 'triangle'), f = e.filter('lowpass', 340, 1), g = e.gain(0, e.out({ bus: 'room' })); a.connect(f); b.connect(f); f.connect(g); return e.going(g, [a, b], (v, s, at) => e.move(g.gain, v, at, 0.15)); },
    purr: (e) => { const a = e.osc(38, 'sawtooth'), f = e.filter('lowpass', 190, 1.4), g = e.gain(0, e.out({ bus: 'room', pan: -0.4 })), l = e.osc(19), lg = e.gain(0.3), t = e.gain(1); a.connect(f).connect(t).connect(g); l.connect(lg).connect(t.gain); return e.going(g, [a, l], (v, s, at) => e.move(g.gain, v, at, 0.3)); },
    // the breath of the band: a pad of soft noise and two voices that open as the band widens. The value is the width, and the speed is how fast the knob goes
    doubt: (e) => { const n = e.hiss('pink'), f = e.filter('bandpass', 500, 0.9), ng = e.gain(0), a = e.osc(293.7, 'triangle'), b = e.osc(440.4), pf = e.filter('lowpass', 900, 0.4), pg = e.gain(0), g = e.gain(1, e.out({ wet: 1 })); n.connect(f).connect(ng).connect(g); a.connect(pf); b.connect(pf); pf.connect(pg).connect(g); return e.going(g, [n, a, b], (w, s, at) => { const k = clamp(Math.abs(s)); e.move(ng.gain, k * (s > 0 ? 1 : 0.45) * (0.05 + w * 0.2), at, 0.06); e.move(f.frequency, 380 + w * 1300, at); e.move(pg.gain, k > 0.02 && w > 0.05 ? (0.012 + 0.03 * w) * (0.35 + k) : 0, at, 0.1); e.move(pf.frequency, 300 + w * 1700, at); }); },
    // the low tone of the dive: it rises as the gap closes and falls as it opens
    'gap-tone': (e) => { const a = e.osc(58), b = e.osc(87.3), bg = e.gain(0.35), g = e.gain(0, e.out({ wet: 3 })); a.connect(g); b.connect(bg).connect(g); return e.going(g, [a, b], (v, s, at) => { e.move(g.gain, v < 0 ? 0 : 0.10 + v * 0.10, at, 0.1); e.move(a.frequency, 52 + clamp(v) * 46, at); e.move(b.frequency, (52 + clamp(v) * 46) * 1.5, at); }); },
    'edge-tone': (e) => { const a = e.osc(330, 'triangle'), f = e.filter('lowpass', 1600, 0.5), g = e.gain(0, e.out({ wet: 0.6 })); a.connect(f).connect(g); return e.going(g, [a], (v, s, at) => { e.move(g.gain, v < 0 ? 0 : 0.07, at, 0.05); e.move(a.frequency, 260 * 2 ** (clamp(v) * 1.2), at, 0.06); }); },
  },
});
space('small'); const air = room('ridge', { level: 0.7 }); let V = null, held = false, away = false, secs = 0, edging = false; onReady(() => { V = { hum: voice('hum', { under: false }), dish: voice('dish', { under: false }), purr: voice('purr', { under: false }), doubt: voice('doubt', { under: false }), gap: voice('gap-tone', { under: false }), edge: voice('edge-tone', { under: false }) }; V.gap.set(-1); V.edge.set(-1); });
const one = (n, o) => () => play(n, o), bed = () => air.set(away ? 0.08 : held ? 0.3 : 0.7), TOYS = { mug: 'glass', lamp: 'metal', rug: 'cloth', kettle: 'metal', plant: 'plant', globe: 'glass' };
export const A = { log: SOUNDS, hold(k) { if (held === k) return; held = k; bed(); },
  tick(dt, facing = 0) { if (!V) return; const q = away ? 0 : held ? 0.35 : 1; V.dish.set((0.014 + facing * 0.05) * q); V.purr.set(0.03 * q); secs += dt; if (secs >= 1) { secs %= 1; if (!away) play('dish-ticks', { facing }); } },
  knob(x, w, speed) { if (!V) return; const s = clamp(Math.abs(speed) / 120); V.hum.set(x, away ? 0.001 : held ? 0.6 + s : 0.18 + s * 0.6); V.doubt.set(w, away ? 0 : s * (speed < 0 ? -1 : 1)); },
  notch: (i, hour, back) => (hour ? play('tick', { low: true }) : play('scrub', { i: i % 12, back })), blip: one('sweep-round'), grab: one('grab', { material: 'metal' }), let: one('put', { material: 'metal', soft: true }), press: one('press'), open: one('range-opens'), look: one('telescope-looks'), hold1: one('take-hold'), refuse: one('refuse'), pinch: one('pinch'), pin: one('pin'), unfold: one('glass-unfolds'), discover: one('discovery'), closest: one('closest-moment'), land: (high) => play('ghost-lands', { high }),
  edge(pan, k) { if (k && !edging) { edging = true; play('take-hold'); } if (!k) edging = false; if (V) V.edge.set(k ? k : -1); }, gap(km) { if (V) V.gap.set(km === null ? -1 : clamp(1 - (km - 10) / 14)); },
  // the dive: the room's sound closes like a door, then one long soft breath, then almost nothing
  dive() { away = true; bed(); play('dive-in'); muffle(true, 0.4, 0.8); space('hall', 0.45); setTimeout(() => muffle(false, 1.2), 1500); }, rise() { away = false; bed(); muffle(false, 0.4); play('dive-back'); space('small'); },
  toy(n) { if (n === 'phone') play('phone-rings'); else if (n === 'peek') play('peek-answers'); else if (n === 'sweep') play('sweep-round'); else if (n === 'person') play('person-answers'); else play('toy', { material: TOYS[n] || 'wood' }); } };
