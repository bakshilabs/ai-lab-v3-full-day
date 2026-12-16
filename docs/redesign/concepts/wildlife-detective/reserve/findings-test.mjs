// The test that BACKLOG-PLAN.md section 8.3, item 5 asks for: walk every form of the child's record (each optional check made or missed) and confirm
// that the carpet weed theory comes out highest. Run with: node docs/redesign/concepts/wildlife-detective/reserve/findings-test.mjs
import { findings, weighBoard, WEIGHS, THEORY_IDS, pinStands, reasonFor } from './findings.js';

let fails = 0; const fail = (m) => { fails++; console.log('FAIL', m); };
const base = { colour: 'turquoise', quiet: [], ripple: { answer: 'food' }, picture: { lit: 4 } };
// the sixteen forms: the mink, the branch, the pipe's sample and the buoy lifted, each done or not
const forms = [];
for (let m = 0; m < 16; m++) { const visited = [], sampled = ['S1', 'S4'];
  if (m & 1) visited.push('footbridge'); if (m & 2) visited.push('jetty'); if (m & 4) sampled.push('S2');
  forms.push({ mask: m, rec: { ...base, cameras: { photos: [], visited }, water: { sampled, buoy3: { lifted: !!(m & 8) } } } }); }

// a pin that agrees with the table, for a card: under the first theory it says something about
const agreeing = (card) => { const w = card.alt ? {} : WEIGHS[card.n]; const t = THEORY_IDS.find((k) => w && w[k]); return t ? { theory: t, strip: w[t] > 0 ? 'fits' : 'not' } : { theory: 'weed', strip: 'fits' }; };

let checked = 0;
for (const { mask, rec } of forms) { const cards = Object.fromEntries(findings(rec).map((c) => [c.n, c]));
  if (Object.values(cards).some((c) => c.state === 'later')) fail(`form ${mask}: a card is 'later' although every level was played`);
  // every card pinned as the table says
  const all = Object.fromEntries(Object.values(cards).map((c) => [c.n, agreeing(c)])), b = weighBoard(all, cards);
  const want = mask === 15 ? { weed: 6, pipe: 2, hunter: -2 } : null;
  if (want && (b.weed.net !== 6 || b.pipe.net !== 2 || b.hunter.net !== -2)) fail(`every check made: weed ${b.weed.net}, pipe ${b.pipe.net}, hunter ${b.hunter.net}; the plan says 6, 2, -2`);
  if (mask === 0 && (b.weed.net !== 5 || b.pipe.net !== 3 || b.hunter.net !== -2)) fail(`every check missed: weed ${b.weed.net}, pipe ${b.pipe.net}, hunter ${b.hunter.net}; the plan says 5, 3, -2`);
  if (!(b.weed.net > b.pipe.net && b.weed.net > b.hunter.net)) fail(`form ${mask}, every card pinned as the table says: the weed is not highest (${b.weed.net}, ${b.pipe.net}, ${b.hunter.net})`);
  // every subset of agreeing pins that holds card 6 or card 9: the weed is never below another theory
  const ns = Object.keys(all).map(Number);
  for (let s = 1; s < (1 << ns.length); s++) { const pins = {}; ns.forEach((n, i) => { if (s & (1 << i)) pins[n] = all[n]; });
    if (!pins[6] && !pins[9]) continue; const x = weighBoard(pins, cards); checked++;
    if (x.weed.net < x.pipe.net || x.weed.net < x.hunter.net) fail(`form ${mask}, pins ${Object.keys(pins).join(',')}: weed ${x.weed.net}, pipe ${x.pipe.net}, hunter ${x.hunter.net}`); }
  // every card has a reason under every theory
  for (const c of Object.values(cards)) for (const t of THEORY_IDS) if (!reasonFor(c, t)) fail(`no reason for card ${c.n} under ${t}`);
  // an open card weighs nothing anywhere
  for (const c of Object.values(cards)) if (c.alt) for (const t of THEORY_IDS) if (pinStands(c, t, 'fits') !== 'nothing') fail(`open card ${c.n} weighs under ${t}`); }
console.log(`${forms.length} forms of the record, ${checked} boards with card 6 or 9 pinned for the weed: ${fails ? `${fails} failures` : 'the carpet weed theory is highest in every one'}`);
process.exit(fails ? 1 : 0);
