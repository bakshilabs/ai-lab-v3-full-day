// sound.js: the sounds of the Yard, on the shared engine. Each piece has a note, which it plays when it is placed and, softly, each time it passes in front of the Earth:
// the pieces that the child has placed are the music box. Everything is made in the browser.
import { onReady, play, register, room, SOUNDS, space, voice } from '../../../careers-chapter/shell/sound.js';

const FIVE = [0, 2, 4, 7, 9];
const tone = (n) => 349.2 * 2 ** ((Math.floor(n / 5) * 12 + FIVE[((n % 5) + 5) % 5]) / 12);
register({
  single: {
    'yard-place': (e, o) => {
      e.pluck({ f: tone(o.n), d: 1.8, v: 0.24, bright: 0.5, out: { wet: 2 } });
      e.fm({ f: tone(o.n + 5), d: 1.4, v: 0.05, ratio: 2, depth: 0.6, at: 0.05, out: { wet: 2 } });
    },
    'yard-pass': (e, o) => e.fm({ f: tone(o.n + (o.night ? 0 : 5)), d: 1.6, v: 0.03, ratio: 2, depth: o.night ? 0.25 : 0.55, a: 0.006, out: { wet: 3, pan: 0 } }),
    'yard-take': (e) => {
      e.tone({ f: 420, to: 640, d: 0.12, type: 'triangle', v: 0.06 });
      e.noise({ f: 2600, to: 4200, d: 0.08, v: 0.05 });
    },
    'yard-home': (e) => e.tone({ f: 520, to: 300, d: 0.22, type: 'triangle', v: 0.05 }),
    'yard-jet': (e, o) => e.noise({ f: 900, to: 380, d: 0.22, a: 0.02, q: 0.6, v: 0.045, out: { pan: o.pan || 0 } }),
    'yard-hold': (e) => {
      e.tone({ f: 190, to: 130, d: 0.14, v: 0.14 });
      e.struck({ f: 660, notes: [1, 2.756], d: 0.6, v: 0.05, at: 0.04, out: { wet: 2 } });
    },
    'yard-glint': (e) => e.struck({ f: 1760, notes: [1, 1.5, 2.01], d: 1.1, v: 0.022, out: { wet: 3 } }),
    'yard-photo': (e) => {
      e.noise({ f: 5200, to: 2400, d: 0.03, q: 2, v: 0.12 });
      e.noise({ f: 3600, to: 1800, d: 0.04, q: 2, v: 0.10, at: 0.07 });
    },
    'yard-made': (e) => [0, 2, 5].forEach((n, i) => e.pluck({ f: tone(n + 3), d: 1.4, v: 0.2, at: i * 0.13, out: { wet: 2 } })),
  },
  follows: {
    // the Sun on its ring: a low warm note by day that sinks and thins towards night
    'yard-sun': (e) => {
      const a = e.osc(110, 'triangle'), b = e.osc(165.4), f = e.filter('lowpass', 500, 0.5), g = e.gain(0, e.out({ wet: 2 }));
      a.connect(f);
      b.connect(f);
      f.connect(g);
      return e.going(g, [a, b], (day, v, at) => {
        e.move(g.gain, v * (0.03 + 0.05 * day), at, 0.12);
        e.move(f.frequency, 220 + day * 900, at, 0.1);
        e.move(a.frequency, 82 + day * 41, at, 0.1);
        e.move(b.frequency, (82 + day * 41) * 1.5, at, 0.1);
      });
    },
  },
});
space('open', 0.3);
const air = room('deep', { level: 0.12 });
void air;
let sun = null;
onReady(() => { sun = voice('yard-sun', { under: false }); });
export const A = {
  log: SOUNDS,
  place: (n) => play('yard-place', { n }),
  pass: (n, night) => play('yard-pass', { n, night }),
  sun: (day, v) => { if (sun) sun.set(day, v); },
  take: () => play('yard-take'),
  home: () => play('yard-home'),
  jet: (pan) => play('yard-jet', { pan }),
  hold: () => play('yard-hold'),
  glint: () => play('yard-glint'),
  photo: () => play('yard-photo'),
  made: () => play('yard-made'),
  press: () => play('press'),
};
