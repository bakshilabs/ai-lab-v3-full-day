// Proves the results the brief says must come out: node check-model.mjs
import { runOf, sentence, boards, truckWords } from './model.js';
const P = (...ids) => ids.map((apple) => ({ apple, label: 'Ripe' }));
const cases = [
  ['August book', {}, { right: 6, thrown: 4, left: 2, rottenSent: 0, crates: 3, mark: 'p' }],
  ['summer crate', { crate: true }, { right: 6, thrown: 4, left: 2, rottenSent: 0 }],
  ['rule', { rule: true }, { right: 6, rottenSent: 2, crates: 3 }],
  ['russet, shadow, greening', { photos: P('russet1', 'red-shade1', 'greening1') }, { right: 12, thrown: 0, left: 0, rottenSent: 0, crates: 10, mark: 'g' }],
  ['three russets', { photos: P('russet1', 'russet2', 'russet3') }, { right: 8, mark: 'p' }],
  ['six russets', { photos: P('russet1', 'russet2', 'russet3', 'russet-shade', 'russet1', 'russet2') }, { right: 8 }],
  ['russet and greening', { photos: P('russet1', 'greening1') }, {}],
  ['shadow only', { photos: P('red-shade2') }, {}],
  ['rotten labelled ripe', { photos: [{ apple: 'windfall1', label: 'Ripe' }] }, {}],
];
let bad = 0;
for (const [name, how, want] of cases) { const r = runOf(how);
  const fails = Object.entries(want).filter(([k, v]) => r[k] !== v); if (fails.length) bad++;
  console.log(`${fails.length ? 'FAIL' : 'ok  '} ${name}: right ${r.right}, picked ${r.picked}, thrown ${r.thrown}, left ${r.left}, unsure ${r.unsure}, rotten sent ${r.rottenSent}, crates ${r.crates}, mark ${r.mark}${fails.length ? `  (wanted ${JSON.stringify(want)})` : ''}`);
  console.log(`      boards: ${boards(r).map((b) => b.text).join(' | ')}`);
  console.log(`      Florence: ${sentence(r, { ...how, first: name === 'August book' })[0]}`);
  console.log(`      truck: ${truckWords(r)[0]}`); }
console.log(bad ? `${bad} failed` : 'all as the brief says'); process.exit(bad ? 1 : 0);
