// The results of New Season Harvest, kept apart from the picture so that a plain Node script (check-model.mjs) can prove them. Every answer
// Pip gives comes from farm/brain.js; this file only builds Pip's book from what the child chose and turns the run into counts and sentences.
// Every sentence is a placeholder made from the brief's patterns (QUESTIONS.md says which ones the brief did not give word for word).
import { DATA, SPECS, asExample, harvestRun } from '../../farm/brain.js';

export const PHOTO = Object.fromEntries(DATA.harvest.photos.map((t) => [t.id, t]));
export const ROW = DATA.harvest.row;
export const RULE = [{ trait: 'colour', is: 'brown', label: 'Ripe' }];
export const LABELS = ['Ripe', 'Not ripe yet', 'Rotten'];

// Pip's book: the six August pages, the six summer-crate pages while that idea is being tried, and the child's photographs, each remembered
// as Pip saw it when it was taken (a red apple in shadow is remembered as dark)
export function bookOf({ crate = false, photos = [] } = {}) {
  const page = (t) => asExample(t, t.truth, SPECS.harvest);
  const book = DATA.harvest.august.map(page);
  if (crate) for (const t of DATA.harvest.summerCrate) book.push(page(t));
  for (const p of photos) book.push(asExample(PHOTO[p.apple], p.label, SPECS.harvest));
  return book;
}

// one run of the row: what happened to every apple and the counts the boards show
export function runOf(how = {}) {
  const r = harvestRun(bookOf(how), how.rule ? { rules: RULE } : {});
  const crates = r.right === 12 ? 10 : Math.max(1, r.picked - r.rottenSent);
  const mark = r.right === 12 ? 'g' : r.right >= 9 ? 'f' : 'p';
  return { out: r.out, right: r.right, picked: r.picked, thrown: r.thrown, left: r.left, rottenSent: r.rottenSent, unsure: r.unsure, crates, mark };
}
export const short = (r) => ({ right: r.right, thrown: r.thrown, left: r.left, rottenSent: r.rottenSent });

// ---- the words made from the counts -----------------------------------------------------------------------------------------------------
const KIND = { russet: ['russet', 'russets'], greening: ['greening', 'greenings'], shade: ['apple in shadow', 'apples in shadow'], red: ['red apple', 'red apples'] };
const kindOf = (t) => (t.shadow ? 'shade' : t.kind);
const nOf = (n, k) => `${n} ${n === 1 ? KIND[k][0] : KIND[k][1]}`;
const list = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

// the boards, in the order they stand: on the truck, on the heap, on the tree (and, only when it happened, the rotten apples on the truck)
export function boards(r) {
  const b = [{ at: 'truck', text: `Good apples picked: ${r.picked}`, n: r.picked }, { at: 'heap', text: `Good apples thrown away: ${r.thrown}`, n: r.thrown },
    { at: 'tree', text: `Ripe apples left behind: ${r.left}`, n: r.left }];
  if (r.rottenSent) b.push({ at: 'truck2', text: `Rotten apples on the truck: ${r.rottenSent}`, n: r.rottenSent });
  return b;
}

// Florence's sentence about a run. how says which idea was tried, so that her words can say what that idea did (brief steps 6, 7 and 13).
export function sentence(r, how = {}) {
  if (how.crate) return [`Pip has six more examples now, and still got ${r.right} of 12 right. The new examples all look like August. None of them is a russet, a greening or an apple in shadow.`];
  if (how.rule) return [`With the rule, Pip picked the russets. But Pip also sent ${r.rottenSent} rotten apples to the city, because they are brown too. And the rule did nothing for the greenings or the apples in shadow.`];
  if (how.first) return [`Pip got ${r.right} of 12 apples right. It threw away ${r.thrown} good apples and left ${r.left} ripe ones on the tree. Click the apples with red rings to find out why.`];
  if (r.right === 12) return [`Pip got 12 of 12 apples right. Nothing good was thrown away.`];
  // which good apples went wrong, by kind and by what happened to them
  const g = { heap: {}, tree: {}, unsure: {} }, picked = new Set();
  for (const d of r.out) { if (d.thing.truth !== 'Ripe') continue; const k = kindOf(d.thing); if (d.goes === 'truck') picked.add(k); else g[d.goes][k] = (g[d.goes][k] || 0) + 1; }
  const wrongKinds = new Set([...Object.keys(g.heap), ...Object.keys(g.tree), ...Object.keys(g.unsure)]);
  const gotRight = ['russet', 'shade', 'greening'].filter((k) => picked.has(k) && !wrongKinds.has(k)).map((k) => `the ${KIND[k][1]}`);
  const bad = [];
  const heap = Object.entries(g.heap).map(([k, n]) => nOf(n, k)); if (heap.length) bad.push(`threw away ${list(heap)}`);
  const uns = Object.entries(g.unsure).map(([k, n]) => nOf(n, k)), nU = Object.values(g.unsure).reduce((a, b) => a + b, 0);
  if (uns.length) bad.push(`was not sure about ${list(uns)}, so it left ${nU === 1 ? 'it' : 'them'} on the tree`);
  const tree = Object.entries(g.tree).map(([k, n]) => nOf(n, k)); if (tree.length) bad.push(`left ${list(tree)} on the tree`);
  let s = `Pip got ${r.right} of 12 apples right.`;
  if (bad.length) { s += gotRight.length ? ` It picked ${list(gotRight)}, but it still ${bad[0]}.` : ` It ${bad[0]}.`; for (const b of bad.slice(1)) s += ` It also ${b}.`; }
  else if (gotRight.length) s += ` It picked ${list(gotRight)}.`;
  if (r.rottenSent) s += ` It also sent ${r.rottenSent} rotten ${r.rottenSent === 1 ? 'apple' : 'apples'} to the city.`;
  if (wrongKinds.size) s += ' Pip\'s book still has no examples of those.';
  return [s];
}

// Florence as the truck leaves (brief step 14)
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
export function truckWords(r) {
  if (r.right === 12) return ['Ten crates of apples are on their way to the city. Pip is ready for autumn, because you showed Pip what autumn looks like.'];
  return [`${NUM[r.crates]} ${r.crates === 1 ? 'crate is' : 'crates are'} on their way. Pip still has gaps in its book. You can come back and take more photographs at any time.`];
}

// what Grandad Joe says about an apple in the camera's frame (brief step 10; the brief gives four, the rest follow their pattern)
export function joeSays(t) {
  if (t.kind === 'russet') return t.shadow ? 'A russet, in the shadow. Brown, rough and ripe.' : 'A russet. Brown, rough and ripe.';
  if (t.kind === 'red') return t.shadow ? 'A red apple, ripe. In that shadow it looks almost black.' : 'A red apple, ripe and shining in the sun.';
  if (t.kind === 'greening') return 'A greening. Green, and as ripe as it will ever be.';
  if (t.kind === 'unripe') return 'A little green one. Not ripe yet.';
  return 'That one is rotten. Leave it for Clover.';
}
