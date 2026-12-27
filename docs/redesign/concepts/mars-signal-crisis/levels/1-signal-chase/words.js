// Signal Chase: the writer's sentences, exactly as in ../../WORDS-WRITTEN.md (W1.1 to W1.20, N1). words-check.mjs proves that each one is in that file.
// { } marks the places the level fills in: a place's name or a figure.
export const W = {
  w0: 'The map table in the Signal House shows where every message has been.',   // W0.11, the opening's last sentence, in Florence's band while Noor speaks
  w1: 'This table shows every place and every beam in the network. Each place keeps a tape of every message that has reached it.',
  w2: 'The strange order reached the Rover Garage at 14:34, and its heading says it is from the Signal House.',
  w2b: 'The strange order reached the Rover Garage at 09:16, and its heading says it is from the Signal House.',
  w3: 'Click a place to pull out its tape.',
  w4: 'Each line shows when a copy arrived, where it came from and how strong it was. Click a line to follow that copy back.',
  w5a: 'More than one copy reached this place. The strongest copy came from {strong place}, and the earliest copy came from {early place}.',
  w5b: 'More than one copy reached this place. The copy from {place} is the strongest and also the earliest.',
  w5c: 'More than one copy reached this place. The earliest copy came from {early place}, and the copies from {first place} and {second place} are equally strong.',
  w6: 'This copy has come back to a place it had already left, so it is the same message coming round again.',
  w7: 'Kite, our own satellite, was not overhead at 14:30. The log does not show which satellite sent the message.',
  w8: 'The Signal House received the message, and its sent drawer is empty for that hour.',
  w9: 'Play the message from the flag',
  w9a: 'The flag marks where the message came into the network.',
  w10a: 'All 11 places matched.',
  w10b: '{n} of the 11 places matched.',
  w11: 'This place’s own tape shows the message arriving from somewhere else.',
  w12: 'Move the flag and play it again',
  w13: 'When you play it again, it runs at twice the speed.',
  w14: 'Take off the last pin',
  w15: 'Take off every pin and the flag',
  w16: 'The garage has just called. Pebble left with that order a few minutes ago.',
  w17a: 'Your flag at {place} matched every tape, so that is where the message came into the network. It came in through the sky bowl.',
  w17b: 'Your last flag was at {place}, and it matched {n} of the 11 places. Your trail has not yet shown where the message came in.',
  w17n: 'You followed the trail, but you did not put down a flag, so the place where the message came in has not been tested.',
  w18: 'A flag cannot stand there. Put it on one of the places with a ring.',
  w19: 'End the chase',
  w20: 'Sent drawer',
  sky: 'Sky bowl',
};
export const fill = (t, o = {}) => t.replace(/\{([^}]+)\}/g, (m, k) => (o[k] === undefined ? `[${m}]` : o[k]));
// a place's name inside a sentence, with "the" where the name takes it (the note at W1.5)
const NO_THE = ['north', 'crater', 'canyon', 'far'];
export const inSentence = (id, name) => (NO_THE.includes(id) || /^the /.test(name) ? name : `the ${name}`);
