// pieces.js: the measured tempo and key of the four pieces of music in ../game/music/, for the layers of ../game/music.js. Written by measure-pieces.mjs: run that again rather than change a number here.
//   bpm    beats a minute        first  the second of the first beat in the file
//   root   the strongest note of the piece (0 is C, 11 is B), and its name in note
//   sure   true when that note is at least 1.3 times as strong as the next. When it is false the layers that need a key, drone and bells, stay silent for the piece
export const PIECES = {
  'flowerbed-fields': { bpm: 145, first: 0, root: 10, note: 'A#', sure: false },   // the strongest note is 1.01 times as strong as the second
  'summer-park': { bpm: 120, first: 0, root: 0, note: 'C', sure: true },   // the strongest note is 1.52 times as strong as the second
  'summer-sunday': { bpm: 90, first: 0.087, root: 7, note: 'G', sure: false },   // the strongest note is 1.09 times as strong as the second
  'eight-bit-medium': { bpm: 135, first: 0.02, root: 9, note: 'A', sure: false },   // the strongest note is 1.11 times as strong as the second
};
