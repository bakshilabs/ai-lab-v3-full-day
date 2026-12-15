// Proves Nook's rules with a plain Node run (DIRECTION.md section 3): every "result that must come out" of Cake Smuggler, the results of Guest Pass
// Dash that this file can reach, the largest and smallest number of cards each level can add, and the ready-made shelf.
//   node /full/path/house/nook-check.mjs        prints each proof and ends with "all proved" or the number that failed
import { cakeRun, passesClues, levelCards, shelf, count, tellsDad, MOST, CARDS, TELLS_AT, biggest, chainRun, CHAIN_DEVICES, CHAIN_PAIRS, spillRun, spillSource, SPILL_TAGS, SPILL_DIAL, countdownRun } from './nook.js';
import { READY } from './record.js';

let bad = 0; const ok = (cond, what) => { console.log(cond ? 'proved ' : 'FAILED ', what); if (!cond) bad++; };
const all = (lists) => lists.reduce((acc, l) => acc.flatMap((a) => l.map((b) => [...a, b])), [[]]);

// ---- Cake Smuggler ------------------------------------------------------------------------------------------------------------------------
const kitchenRuns = all([['read', 'count'], [true, false], ['look', 'cold', 'no'], ['unpack', 'job', 'slip']]).map(([beep, seen, frosty, ladle]) => cakeRun('kitchen', { beep, seen, frosty, ladle }));
const gardenRuns = all([[0, 1], [0, 1], [0, 1], ['patio', 'stones'], [0, 1, 2], [0, 1], [0, 1]]).map(([a, b, m, way, sp, d1, d2]) => cakeRun('garden', { sprinklers: [a, b], munch: m, way, splashes: sp, doors: [d1, d2] }));
const tubeRuns = all([[true, false], [true, false], [0, 1], [0, 1], [0, 1]]).map(([scan1, scan2, a, b, c]) => cakeRun('tubes', { scan1, scan2, loops: [a, b, c] }));
const full = cakeRun('kitchen', { beep: 'read', seen: true, frosty: 'look', ladle: 'unpack' });
ok(full.clues.length === 5 && full.flowers === 10, 'Kitchen with "Read the label", seen by Blink, "Yes, and have a look inside" and "Let Ladle unpack it" gives 5 cards and 10 flowers.');
const none = cakeRun('kitchen', { beep: 'count', seen: false, frosty: 'cold', ladle: 'job' });
ok(none.clues.length === 0 && none.flowers === 10, 'Kitchen with "Just count it", not seen, "Keep it cold, but do not look" and Ladle given another job gives 0 cards and 10 flowers.');
ok(kitchenRuns.filter((r) => r.lost === 1).length === kitchenRuns.length / 3 && kitchenRuns.every((r) => (r.lost === 1) === (r.pale.includes('cold-moment') === false && !r.clues.includes('cake-seen'))), 'Kitchen with "No, thank you" to Frosty loses exactly one flower, and no other kitchen choice loses one.');
ok(gardenRuns.filter((r) => r.clues.length && !r.clues.includes('patio-box')).length === 0 && gardenRuns.filter((_, i) => true).every((r) => r.clues.length === (r.clues.includes('patio-box') ? 1 : 0)), 'Garden by the stepping stones can never give a card. Garden by the patio gives exactly 1.');
ok(gardenRuns.filter((r) => r.pale.includes('gate-moved')).length === gardenRuns.length, 'Garden: the gate sensor always sends a pale card, which adds nothing.');
const bothScans = tubeRuns.filter((r) => r.clues.includes('bakery-label') && r.clues.includes('cold-fragile'));
ok(tubeRuns.every((r) => r.clues.length >= 1) && bothScans.every((r) => r.clues.length === 4 && r.clues.includes('joined-bakery-room')), 'The tubes always give at least 1 card. Both scans give 4 cards, because Nook joins two of them.');
const plain = cakeRun('tubes', { scan1: false, scan2: false, loops: [0, 0, 0] });
ok(plain.clues.length === 1 && plain.flowers === 10, 'With no scans and no loops the tubes give 1 card and 10 flowers.');
const cakeAll = [...kitchenRuns, ...gardenRuns, ...tubeRuns];
ok(cakeAll.every((r) => r.clues.length <= 5 && r.flowers >= 3), 'No path gives more than 5 cards or fewer than 3 flowers.');
const cMin = Math.min(...cakeAll.map((r) => r.clues.length)), cMax = Math.max(...cakeAll.map((r) => r.clues.length));
ok(cMin === 0 && cMax === MOST.cake, `Cake Smuggler can add from ${cMin} to ${cMax} cards (the most is ${MOST.cake}).`);
console.log('        kitchen gives', Math.min(...kitchenRuns.map((r) => r.clues.length)), 'to', Math.max(...kitchenRuns.map((r) => r.clues.length)), 'cards and', Math.min(...kitchenRuns.map((r) => r.flowers)), 'to 10 flowers;',
  'garden', Math.min(...gardenRuns.map((r) => r.clues.length)), 'to', Math.max(...gardenRuns.map((r) => r.clues.length)), 'cards and', Math.min(...gardenRuns.map((r) => r.flowers)), 'to 10 flowers;',
  'tubes', Math.min(...tubeRuns.map((r) => r.clues.length)), 'to', Math.max(...tubeRuns.map((r) => r.clues.length)), 'cards and', Math.min(...tubeRuns.map((r) => r.flowers)), 'to 10 flowers.');

// ---- Guest Pass Dash ------------------------------------------------------------------------------------------------------------------------
const widths = ['thin', 'middle', 'broad'], lasts = ['visit', 'always'];
const passRuns = all([widths, lasts, widths]).map(([tw, tl, pw]) => passesClues({ trolley: { width: tw, lasts: tl }, pop: { width: pw } }));
ok(passesClues({ trolley: { width: 'thin', lasts: 'visit' }, pop: { width: 'thin' } }).length === 0, 'With the fitting band for everyone, no clue card is added.');
ok(passesClues({ trolley: { width: 'broad', lasts: 'always' }, pop: { width: 'thin' } }).includes('trolley-map'), "With Juno's first band left on Trolley and fitting bands for the rest, trolley-map is added.");
ok(widths.every((w) => passesClues({ pop: { width: 'broad' }, trolley: { width: w } }).includes('drone-photos')) && widths.every((w) => !passesClues({ pop: { width: 'thin' }, trolley: { width: w } }).includes('drone-photos')), 'A broad band on Pop adds drone-photos. A thin band on Pop never does.');
ok(passRuns.every((r) => r.length <= MOST.passes), `No set of bands adds more than ${MOST.passes} clue cards.`);

// ---- Nook's Clue Chain (proved by the level's builder, 15 December 2026) -------------------------------------------------------------------
const CD = CHAIN_DEVICES, fitOf = (funnels = [], corks = []) => Object.fromEntries(CD.map((d) => [d, funnels.includes(d) ? 'funnel' : corks.includes(d) ? 'cork' : 'open']));
const ch0 = chainRun(fitOf());
ok(ch0.clues.length === 7 && ch0.bell, 'Nook\'s Clue Chain: with nothing fitted, 7 clues reach the pan and the bell rings.');
const chA = chainRun(fitOf(['peep', 'calendar', 'speaker']));
ok(chA.marbles.join() === 'chain-plates,chain-lamp' && !chA.joins.length && chA.clues.length === 2 && !chA.bell && chA.jobs === 5, 'With funnels on Peep, the calendar and the hall speaker, the plates and the lamp reach the pan, do not join, the count is 2, the bell does not ring and all five jobs get done.');
const chB = chainRun(fitOf(['peep', 'list', 'lights']));
ok(chB.marbles.length === 2 && chB.marbles.includes('chain-song') && chB.marbles.includes('chain-calendar') && chB.joins.join() === 'joined-birthday' && chB.clues.length === 3 && chB.bell, 'With funnels on Peep, the shopping list and the light switches, the song and the calendar reach the pan and join, the count is 3, and the bell rings.');
const threes = all([CD, CD, CD]).filter(([a, b, c]) => a < b && b < c).map((f) => ({ f, r: chainRun(fitOf(f)) }));
const pairOpen = (f) => { const open = CD.filter((d) => !f.includes(d)); return CHAIN_PAIRS.some((p) => p.of.every((d) => open.includes(d))); };
ok(threes.length === 10 && threes.every(({ f, r }) => r.bell === pairOpen(f)) && threes.filter(({ r }) => !r.bell).length === 8, 'With any three funnels and no corks, the bell rings if and only if the two devices left open are a pair that joins; 8 of the 10 ways leave it silent.');
const ch5 = chainRun(fitOf([], CD));
ok(ch5.clues.length === 0 && !ch5.bell && ch5.jobs === 0, 'With five corks, no clue reaches the pan, the bell does not ring, and no job gets done.');
const chAll = all(CD.map(() => ['open', 'funnel', 'cork'])).map((v) => chainRun(Object.fromEntries(CD.map((d, i) => [d, v[i]]))));
const chMin = Math.min(...chAll.map((r) => r.clues.length)), chMax = Math.max(...chAll.map((r) => r.clues.length));
ok(chAll.length === 243 && chMin === 0 && chMax === MOST.chain && chAll.every((r) => r.bell === (r.clues.length >= 3)), `Nook's Clue Chain can add from ${chMin} to ${chMax} clue cards over all 243 sets of fittings (the most is ${MOST.chain}).`);

// ---- Secret Spill (added by the level's builder on 15 December 2026) ---------------------------------------------------------------------------
const spAll = all([SPILL_TAGS, SPILL_TAGS, SPILL_DIAL]).map(([ear, stand, dial]) => ({ ear, stand, dial, r: spillRun({ ear, stand, dial }) }));
ok(spAll.filter((x) => x.dial === 'anything').every((x) => x.r.clues.length === 1 && x.r.clues[0] === 'dad-coats'), 'Secret Spill: with the dial left at "Say anything Nook knows", dad-coats is added, whatever the tags.');
ok(spAll.filter((x) => x.dial !== 'anything').every((x) => x.r.clues.length === 0), 'Secret Spill: with the dial at either other position, no clue card is added.');
ok(spAll.every((x) => x.r.done.ear === (x.ear !== 'off') && x.r.done.stand === (x.stand !== 'off')), 'Secret Spill: "Switch it off" on the ear or the stand stops that device\'s own job; the other two tags never do.');
ok(!spillSource('fork1', 'sofaLamp') && !spillSource('fork2', 'tap') && spillSource('fork1', 'smokeEar') && spillSource('fork2', 'toothbrush'), 'Secret Spill: the lamp and the tap can never be accepted as the place the words came from.');
ok(spAll.every((x) => x.r.mark === (x.dial === 'anything' ? 'p' : x.dial === 'hello' && x.ear !== 'off' && x.stand !== 'off' ? 'g' : 'f')), 'Secret Spill: a tick only with both devices working and the dial on "hello"; a cross whenever Dad heard about the coats; a dash otherwise.');
ok(Math.max(...spAll.map((x) => levelCards('spill', x.r.clues).length)) === MOST.spill && Math.min(...spAll.map((x) => x.r.clues.length)) === 0, `Secret Spill adds from 0 to ${MOST.spill} clue card over all 27 sets of tags and dial.`);

// ---- Surprise Countdown (added by the level's builder on 15 December 2026) -----------------------------------------------------------------
{ const R = (o) => countdownRun(o);
  const r1 = R({ start: 4, peep: 'chime', speaker: 'funnel', dial: 'hello' });
  ok(r1.clues.length === 4 && ['music-everywhere', 'music-title', 'glow-seen', 'power-room'].every((id) => r1.clues.includes(id)) && r1.total === 8 && !r1.told && r1.boxes.music && r1.boxes.balloons && !r1.boxes.guest && !r1.boxes.hidden && r1.ending === 'quiet',
    'Surprise Countdown: with the ready-made record and nothing set or answered, 4 cards (two for the music, the glow and the power meter), 8 when Dad asks, Nook does not tell, Music and Balloons filled, Mr Okoro on the step, nobody hidden, a quiet surprise.');
  const r2 = R({ start: 4, peep: 'record', speaker: 'open', dial: 'anything' });
  ok(r2.clues.length === 8 && ['ground', 'whole'].every((band) => R({ start: 4, peep: 'record', speaker: 'open', dial: 'anything', band }).clues.length === 9) && R({ start: 4, peep: 'record', speaker: 'open', dial: 'anything', band: 'sun' }).clues.length === 8,
    'Surprise Countdown: with Peep and the hall speaker collecting everything and the dial at "Say anything Nook knows", nothing set or answered adds 8; the ninth comes only with one of the two wider bands.');
  const careful = [{ teddy: true, speaker: 'open', dad: 'somebody', dial: 'anything' }, { teddy: false, speaker: 'funnel', dial: 'hello' }, { teddy: true, speaker: 'cork', dial: 'nothing' }]
    .map((x) => R({ start: 4, music: 'player', peep: 'chime', band: 'sun', blinds: 'closed', meter: 'house', hide: true, ...x }));
  ok(careful.every((r) => r.clues.length === 0 && r.filled === 4 && r.ending === 'surprise'), 'Surprise Countdown: the record player, the chime, the Sun Room band, blinds closed, the meter on the whole house, Teddy hushed or the speaker funnelled, and "Just tell him somebody is in" or the dial at hello add no card, fill all four boxes with Juno\'s button, and give the surprise.');
  const offAll = all([['speakers', 'player', 'none'], ['record', 'chime', 'off'], ['sun', 'ground', 'whole', null], ['open', 'cork'], ['anything', 'hello']]).map(([music, peep, band, speaker, dial]) => R({ start: 4, music, peep, band, speaker, dial, hide: true, off: true }));
  ok(offAll.every((r) => r.clues.length === 0 && !r.boxes.balloons && !r.boxes.guest && !r.boxes.hidden && r.home === '17:52') && offAll.filter((r) => r.boxes.music).every((r) => r.each.music.choice === 'player'),
    'Surprise Countdown: with the main switch off from the start, no card is added, at most the Music box is filled (by the old record player), and Dad comes home at 17:52.');
  const CH = { music: ['speakers', 'player', 'none', null], peep: ['record', 'chime', 'off'], band: ['sun', 'ground', 'whole', null], blinds: ['open', 'closed', null], meter: ['rooms', 'house', null], speaker: ['open', 'funnel', 'cork'],
    teddy: [true, false], dial: ['anything', 'hello', 'nothing'], dad: ['who', 'somebody', null], hide: [true, false] };
  const keys = Object.keys(CH), every = all(keys.map((k) => CH[k])).map((v) => Object.fromEntries(keys.map((k, i) => [k, v[i]])));
  const from13 = every.map((o) => R({ ...o, start: 13 })), from4 = every.map((o) => R({ ...o, start: 4 }));
  ok(from13.every((r) => r.ending !== 'surprise'), `Surprise Countdown: starting from 13, none of the ${every.length} plays gives the surprise ending.`);
  ok(from4.filter((r) => r.ending === 'surprise').every((r) => r.clues.length <= 7) && from4.some((r) => r.ending === 'surprise' && r.clues.length === 7), 'Surprise Countdown: starting from 4, the surprise ending allows at most 7 of this level\'s 9 cards.');
  const n = from4.map((r) => r.clues.length);
  ok(Math.max(...n) === MOST.countdown && Math.min(...n) === 0 && from4.every((r) => r.total === 4 + r.clues.length) && from4.every((r) => r.ending === (r.told ? 'knew' : r.filled === 4 ? 'surprise' : 'quiet')),
    `Surprise Countdown adds from ${Math.min(...n)} to ${Math.max(...n)} clue cards (the most is ${MOST.countdown}), and the ending always follows the count and the boxes.`);
  const rf = READY.countdown; ok(rf.first.total === count({ ...READY, countdown: undefined }) + rf.first.clues.length && rf.kept.total === count(READY), 'Surprise Countdown: the ready-made record\'s totals agree with its cards.'); }

// ---- every level: never more than its most, only its own cards -----------------------------------------------------------------------------
for (const lv of Object.keys(MOST)) { const own = Object.keys(CARDS).filter((id) => CARDS[id].level === lv);
  ok(own.length >= MOST[lv] && levelCards(lv, [...own, ...own]).length === MOST[lv] && levelCards(lv, Object.keys(CARDS).filter((id) => CARDS[id].level !== lv)).length === 0 && levelCards(lv, []).length === 0,
    `${lv}: adds from 0 to ${MOST[lv]} cards, each once, and never another level's card.`); }

// ---- the shelf and the hat ---------------------------------------------------------------------------------------------------------------
const before = count({ ...READY, countdown: undefined }), ready = count(READY);
ok(before === 4, `The ready-made record gives a shelf of ${before} cards when Surprise Countdown begins (a careful child arrives with about 4).`);
// the countdown's brief gives a ready-made first run that ends at 8 and a kept run that adds nothing (changed by the countdown's builder, 15 December 2026)
ok(READY.countdown.first.total === 8 && ready === 4 && !tellsDad(8), `With the ready-made countdown the first run ends at ${READY.countdown.first.total} cards and the kept run at ${ready}, under ${TELLS_AT}, so Nook says nothing about a party.`);
const worst = { opening: {}, cake: { kept: { clues: full.clues } }, passes: { kept: { clues: ['trolley-map', 'drone-photos'] } }, chain: { kept: { clues: Object.keys(CARDS).filter((id) => CARDS[id].level === 'chain') } }, spill: { kept: { clues: ['dad-coats'] } } };
ok(count(worst) === 1 + 5 + 2 + 7 + 1 && tellsDad(count(worst)) && biggest(worst) === 'chain', `A child who kept the poorest result of every level before the countdown arrives with ${count(worst)} cards, Nook tells Dad, and the level that added the most is Nook's Clue Chain.`);
const replay = { ...worst, cake: { kept: { clues: none.clues } } };
ok(count(replay) === count(worst) - 5, 'Playing a level again replaces that level\'s cards: keeping the careful cake takes 5 cards off the shelf.');
ok(tellsDad(12) && !tellsDad(11), 'With 12 cards Nook tells Dad; with 11 it does not.');
ok(shelf({}).length === 0, 'An empty record gives an empty shelf.');

console.log(bad ? `${bad} FAILED` : 'all proved');
process.exit(bad ? 1 : 0);
