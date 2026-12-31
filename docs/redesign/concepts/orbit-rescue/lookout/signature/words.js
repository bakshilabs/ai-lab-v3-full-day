// The sentences of this page, copied word for word from ../../WORDS-WRITTEN.md. Each name is the number there.
const put = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
export const W = {
  P2: 'Drag the knob along the rail and watch the sky move.',
  P3: 'Herald reports its own place, so its path is a line. C4’s path is worked out from observations, so it is a range, which means everywhere C4 could be.',
  P4: 'C4 is going to come by Herald tonight. How near will it get?', P5: 'Take the knob',
  P6: { near: 'Nearest it could be', far: 'Furthest it could be', unit: 'kilometres', one: 'kilometre' },
  P7: { wide: (n) => put('How wide the band is here: {n} kilometres', { n }), age: (n, time) => put('Last seen {n} minutes before this moment, at {time}', { n, time }) },
  P8: 'Set the pin', P9: { early: 'At this time the gap is still getting smaller.', late: 'At this time the gap is already getting bigger.' },
  P11: (a, b) => put('The gap could be anywhere from {a} to {b} kilometres. The telescope can see C4 where its path is drawn bright.', { a, b }),
  P11a: (a, b) => put('The gap could be anywhere from {a} to {b} kilometres.', { a, b }),          // the first sentence of W-P11 alone, for when the telescope has already looked (QUESTIONS.md, 3)
  P12: 'Let the night run', P13: 'Sweep’s own radar has just seen C4 again, and the band has drawn in.', P14: (n) => put('Closest they came: {n} kilometres', { n }),
  P17: { looked: (n) => put('You looked at C4 first and left Herald working. C4 passed {n} kilometres away.', { n }), ran: (n) => put('You let the night run, and Sweep’s radar saw C4 again on the way. C4 passed {n} kilometres away, and Herald kept working.', { n }) },
  next: 'Next',
};
