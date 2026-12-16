// The words of The Bubble (levels/3-the-bubble/BRIEF.md and ../../WORDS-WRITTEN.md, exactly as written), and the sentences the brief gives only
// as examples, made from the result in the same pattern. Every form that is not word for word in the brief is listed in ../../game/NEW-WORDS.md.
// This file has no picture in it, so that the sentences can be checked with node (words-check.mjs).
import { A, KIND } from '../../ground/layout.js';
import { WHEEL } from '../../ground/tip.js';

export const W = {
  page1: 'Bo loves games, so Tip shows him games, so he chooses games, so Tip shows him more games. He is in a bubble.',
  lookOut: 'Click the pale places outside to see what Bo is never shown.',
  wheelPage: 'Now turn the wheel to say how many of Bo\'s next ideas should be something new.',
  learned: (k) => `Tip has put marbles in Bo's ${k} jar. It could only learn that because you let ${k} in.`,
  fair: 'For a fair test, each try starts with the same jars.',
  twoEnough: 'Two windows are enough to test at once. Close one first.',
  nothingYet: 'There is nothing new to show yet. Open a window first.',
  watch: 'Watch Bo\'s face each time.',
  twice: 'This time Bo\'s hour will go twice as fast.',
  gamesAgain: 'Games again?', loved: 'I did not know I liked this!', notForMe: 'This is not for me.',
  openHere: 'Open a window here', closeThis: 'Close this window',
  test: 'Give Bo his next hour', again: 'Change the bubble and try again', finish: 'Finish', playAgain: 'Play again',
  putBack: 'Put the bubble back',            // W7
  useThis: 'Use this bubble',                // W8
  rail: 'Bo\'s next hour', tried: 'Bubbles you have tried',
  whyCounted: 'What Tip counted', whyPicked: 'What Tip picked',
  listen: 'Listen. Something is happening at the Little Stage.',
  wheel: WHEEL,                              // 'None new', '1 in 4 new', '2 in 4 new', '3 in 4 new'
};
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const bare = (name) => name.replace(/^the /, '');                // 'the Climbing Wall' -> 'Climbing Wall', for the record

// step 2: the card's sentence, made from Bo's jars (BO.jars: games 9, food 1)
export function cardWords(id, jars) { const a = A[id], k = a.kind, n = jars[k] || 0, name = cap(a.name);
  if (n === 0) return `${name}. Bo's ${k} jar is empty, so Tip has never shown him this.`;
  return `${name}. Bo's ${k} jar has ${n} marble${n === 1 ? '' : 's'}, far fewer than his games jar, so Tip does not show him this.`; }

// step 7: the two lines above the rail, their marks, and Florence's sentence, all made from one result (the object hour() gives back)
export function resultOf(h) { const games = h.visits.filter((v) => v.kind === 'games').length;
  const smilesLine = `Bo's smiles: ${h.smiles} of ${h.of}`;
  const newLine = !h.triedNew ? 'Nothing new was tried' : h.found ? `Something new that he loved: ${h.found}` : 'Something new that he loved: nothing yet';
  const smilesMark = h.smiles >= 15 ? 'g' : h.smiles >= 10 ? 'f' : 'p', newMark = h.found ? 'g' : h.triedNew ? 'f' : 'p';
  let say;
  if (!h.triedNew) say = `Bo got ${h.smiles} smiles of ${h.of}. He went to ${games} game tents, and the last four gave him no smiles at all.`;
  else if (h.found) say = `Bo got ${h.smiles} smiles of ${h.of}. He still had ${NUM[games]} game tent${games === 1 ? '' : 's'}, and he found ${h.found}, which he loves.`;
  else if (h.visits.filter((v) => v.smiles <= 1).length > h.visits.length / 2) say = `Bo got ${h.smiles} smiles of ${h.of}. Most of his hour was things he does not care for.`;
  else say = `Bo got ${h.smiles} smiles of ${h.of}. He tried some new things, but he did not find a new favourite this time.`;     // WORDS-WRITTEN.md, P4-3a
  return { smiles: h.smiles, of: h.of, found: h.found, triedNew: h.triedNew, lines: [{ text: smilesLine, mark: smilesMark }, { text: newLine, mark: newMark }], say }; }

// step 8: the why card's sentence for one visit of the hour
export function whyWords(v, i, visits, windowsOpen) { if (v.isNew) return `This was something new. Tip picked it only because you opened the ${v.kind} window.`;
  const k = v.kind, nth = visits.slice(0, i + 1).filter((x) => x.kind === k && !x.isNew).length, place = k === 'games' ? 'game tent' : `${KIND[k].name} stop`;
  let s = `This was the ${ORD[nth]} ${place}. Tip picked it because the ${k} jar is full.`;
  if (v.visit >= 3) s += ` Bo has had enough of ${k} for now, and Tip does not count that.`;
  void windowsOpen; return s; }

// step 11: Florence's closing sentence, made from the kept result
export function endWords(kept) { if (!kept || !kept.windows || !kept.windows.length || !kept.triedNew) return ['Bo\'s bubble is still closed. You can come back and open a window at any time.', W.listen];
  if (kept.found) return ['Bo\'s bubble has a window now. He still gets plenty of games, and he found something new.', W.listen];
  return ['Bo’s bubble has a window now. He has not found a new favourite yet, but you can open a different window and try again.', W.listen]; }       // WORDS-WRITTEN.md, P4-3b
