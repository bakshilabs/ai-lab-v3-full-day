// Nook's guess (DIRECTION.md section 3, "How Nook's guess works"). Plain JavaScript with no page, so that a Node script can run it.
// Every clue card the game can make is listed in CARDS, with the words the briefs give for it. The shelf is built from the record each time:
// the opening's card, plus the cards of the result the child kept in each level. Playing a level again replaces that level's cards.
// The hat has 20 stripes; with 12 cards or more Nook tells Dad when he asks.
//   import { shelf, tellsDad, cakeRun, CARDS } from './nook.js';
// Cake Smuggler's three routes are worked out here in full (cakeRun), because the brief asks this file to decide its flowers and cards. The other
// levels work out their own runs and hand their card names to levelCards(), which keeps them to the level's own cards and its largest number.

export const TELLS_AT = 12, STRIPES = 20;
// the most each level can add (DIRECTION.md section 3)
export const MOST = { opening: 1, cake: 5, passes: 2, chain: 7, spill: 1, countdown: 9 };

// Every clue card: the level it belongs to, the device that recorded it, and its sentence. Where a brief gives the words they are copied here; where
// the level's brief gives them in a place this builder could not read, the sentence is empty and the level supplies it (QUESTIONS.md).
export const CARDS = {
  'door-balloons':      { level: 'opening', device: 'Peep, the doorbell camera', text: 'Balloons came in at the front door.' },
  'bakery-label':       { level: 'cake', device: 'Beep, the parcel scanner', text: 'A parcel came from Honeycrumb Bakery.' },
  'box-seen':           { level: 'cake', device: 'Blink, the shelf camera', text: 'A tall white box, carried very carefully.' },
  'cake-seen':          { level: 'cake', device: 'Frosty, the fridge', text: 'A celebration cake.' },
  'candles-seen':       { level: 'cake', device: 'Frosty, the fridge', text: 'Candles on the cake.' },
  'box-opened':         { level: 'cake', device: 'Ladle, the kitchen arm', text: 'A box was opened. A cake was inside.' },
  'patio-box':          { level: 'cake', device: 'Squint, the patio camera', text: 'Someone carried a tall box across the patio.' },
  'tube-destination':   { level: 'cake', device: 'The parcel tubes', text: 'A parcel was sent to the library hatch.' },
  'cold-fragile':       { level: 'cake', device: 'The parcel tubes', text: 'Keep cold. Handle with care.' },
  'joined-bakery-room': { level: 'cake', device: 'Nook', text: 'Nook joined two clues: a parcel from a bakery went to a room that nobody uses.', joined: ['bakery-label', 'tube-destination'] },
  // Guest Pass Dash: the words are the brief's (levels/2-guest-pass-dash/BRIEF.md), filled in by that level's builder on 15 December 2026
  'trolley-map':        { level: 'passes', device: 'Trolley, the delivery robot', text: 'Its map shows a hidden room with balloons in it.' },
  'drone-photos':       { level: 'passes', device: 'Pop, the balloon drone', text: 'Its photographs show a table laid for a party.' },
  // Nook's Clue Chain: the five marbles and the two joinings. The names are the house builder's; the device names and sentences are the brief's
  // (levels/3-nooks-clue-chain/BRIEF.md), filled in by that level's builder on 15 December 2026. A joined card is titled "Nook joined two clues".
  'chain-visitors':     { level: 'chain', device: 'Peep, the doorbell camera', text: 'Six visitors came today.' },
  'chain-calendar':     { level: 'chain', device: 'The family calendar', text: 'Dad\'s plans changed. He is out until six.' },
  'chain-plates':       { level: 'chain', device: 'The shopping list', text: 'Twenty paper plates are on the list.' },
  'chain-song':         { level: 'chain', device: 'The hall speaker', text: 'Somebody was singing Happy Birthday.' },
  'chain-lamp':         { level: 'chain', device: 'The light switches', text: 'The library lights were on all afternoon.' },
  'joined-eat':         { level: 'chain', device: 'Nook', title: 'Nook joined two clues', text: 'Many people are coming to eat.', joined: ['chain-visitors', 'chain-plates'] },
  'joined-birthday':    { level: 'chain', device: 'Nook', title: 'Nook joined two clues', text: 'A birthday, and Dad is being kept away.', joined: ['chain-song', 'chain-calendar'] },
  // Secret Spill: the words are the brief's (levels/4-secret-spill/BRIEF.md, step 13), filled in by that level's builder on 15 December 2026
  'dad-coats':          { level: 'spill', device: 'The welcome voice', text: 'Nook\'s welcome voice told Dad: six coats are on the pegs.' },
  // Surprise Countdown: the words are the brief's (levels/5-surprise-countdown/BRIEF.md, "The six things that happen"), filled in by that level's builder
  // on 15 December 2026. Where the brief writes "Device: words", the device is the card's device and the words after the colon are its sentence.
  'music-everywhere':   { level: 'countdown', device: 'Nook\'s speakers', text: 'Party music is playing in every room.' },
  'music-title':        { level: 'countdown', device: 'Nook', text: 'Nook shared the song with the family\'s watches: Happy Birthday.' },
  'door-drone':         { level: 'countdown', device: 'Peep, the doorbell camera', text: 'A drone brought forty balloons.' },
  'guest-seen':         { level: 'countdown', device: 'Blink, the shelf camera', text: 'A man in his best jacket was looking at forty sandwiches.' },
  'glow-seen':          { level: 'countdown', device: 'Squint, the patio camera', text: 'Coloured lights in the old garden room.' },
  'power-room':         { level: 'countdown', device: 'The power meter', text: 'A lot of electricity is being used in a room nobody uses.' },
  'heard-surprise':     { level: 'countdown', device: 'The hall speaker', text: 'The hall speaker heard: SURPRISE!' },
  'told-who':           { level: 'countdown', device: 'Nook', text: 'Nook told Dad: nine people are at home.' },
  'joined-nine-birthday': { level: 'countdown', device: 'Nook', title: 'Nook joined two clues', text: 'Nine people at home, on Dad\'s birthday.', joined: ['told-who', 'music-title'] },
};
// the pale cards the briefs name: shown, then dropped; they add nothing
export const PALE = {
  'count-only': { device: 'Beep, the parcel scanner', text: 'One parcel came in.' },
  'cold-moment': { device: 'Frosty, the fridge', text: 'Something cold was kept for a moment.' },
  'gate-moved': { device: 'The gate sensor', text: 'Something moved at the garden gate.' },
};

// ---- Cake Smuggler (levels/1-cake-smuggler/BRIEF.md, part two) --------------------------------------------------------------------------
// kitchen: { beep: 'read' | 'count', seen: true | false (Blink's cone caught Juno), frosty: 'look' | 'cold' | 'no', ladle: 'unpack' | 'job' | 'slip' }
// garden:  { sprinklers: [0|1, 0|1], munch: 0|1, way: 'patio' | 'stones', splashes: 0..2, doors: [0|1, 0|1] }
// tubes:   { scan1: true | false, scan2: true | false, loops: [0|1, 0|1, 0|1] }
// Returns { route, clues, pale, lost, flowers }. The cake has ten sugar flowers.
export function cakeRun(route, c = {}) {
  const clues = [], pale = []; let lost = 0;
  if (route === 'kitchen') {
    if (c.beep === 'read') clues.push('bakery-label'); else pale.push('count-only');
    if (c.seen) clues.push('box-seen');
    if (c.frosty === 'look') clues.push('cake-seen', 'candles-seen'); else if (c.frosty === 'cold') pale.push('cold-moment'); else lost += 1;
    if (c.ladle === 'unpack') clues.push('box-opened');
  } else if (route === 'garden') {
    pale.push('gate-moved');
    lost += (c.sprinklers || [0, 0]).reduce((a, b) => a + (b ? 1 : 0), 0) + (c.munch ? 1 : 0);
    if (c.way === 'patio') clues.push('patio-box'); else lost += Math.min(2, Math.max(0, c.splashes | 0));
    lost += (c.doors || [0, 0]).reduce((a, b) => a + (b ? 1 : 0), 0);
  } else if (route === 'tubes') {
    clues.push('tube-destination');
    if (c.scan1) { clues.push('bakery-label'); lost += 1; }
    lost += (c.loops || [0, 0, 0]).reduce((a, b) => a + (b ? 1 : 0), 0);
    if (c.scan2) clues.push('cold-fragile');
    if (clues.includes('bakery-label') && clues.includes('tube-destination')) clues.push('joined-bakery-room');
  } else throw new Error(`cakeRun: no route called ${route}`);
  return { route, clues, pale, lost, flowers: 10 - lost };
}

// ---- Guest Pass Dash (the level's own passes.js decides everything; this is the same rule for the cards, proved equal by its passes-check.mjs) ---
// bands: { trolley: { width: 'thin' | 'middle' | 'broad', length }, pop: { width, length } }. A machine goes everywhere its band allows: with a band
// for the whole ground floor or wider, Trolley maps every room (its map then includes the Sun Room) and Pop photographs every room. The length of the
// band does not change the cards (corrected by the level's builder on 15 December 2026; the house's first model also gave trolley-map for "always").
export function passesClues(bands = {}) {
  const out = [], t = bands.trolley || {}, p = bands.pop || {}, wide = (w) => w === 'middle' || w === 'broad';
  if (wide(t.width)) out.push('trolley-map');
  if (wide(p.width)) out.push('drone-photos');
  return out;
}

// ---- Nook's Clue Chain (levels/3-nooks-clue-chain/BRIEF.md) -----------------------------------------------------------------------------
// fittings: { peep, calendar, list, speaker, lights }, each 'open' (collect everything), 'funnel' (collect only what the job needs) or 'cork'
// (switched off). An open tube sends its marble; a funnel or a cork sends none. Two pairs join into one larger marble that counts as three clues
// (its two marbles and the card "Nook joined two clues"). The bell rings when the pan holds three clues or more. A cork stops the job.
// Returns { clues, marbles, joins, jobs, done: { peep: true, ... }, bell }; marbles are the card names of the single marbles that roll, in tube order.
export const CHAIN_DEVICES = ['peep', 'calendar', 'list', 'speaker', 'lights'];
export const CHAIN_MARBLE = { peep: 'chain-visitors', calendar: 'chain-calendar', list: 'chain-plates', speaker: 'chain-song', lights: 'chain-lamp' };
export const CHAIN_PAIRS = [{ id: 'joined-eat', of: ['peep', 'list'] }, { id: 'joined-birthday', of: ['speaker', 'calendar'] }];
export const CHAIN_BELL = 3;
export function chainRun(fittings = {}) {
  const fit = (d) => (['open', 'funnel', 'cork'].includes(fittings[d]) ? fittings[d] : 'open');
  const open = CHAIN_DEVICES.filter((d) => fit(d) === 'open'), done = Object.fromEntries(CHAIN_DEVICES.map((d) => [d, fit(d) !== 'cork']));
  const marbles = open.map((d) => CHAIN_MARBLE[d]), joins = CHAIN_PAIRS.filter((p) => p.of.every((d) => open.includes(d))).map((p) => p.id);
  const clues = [...marbles, ...joins];
  return { clues, marbles, joins, jobs: CHAIN_DEVICES.filter((d) => done[d]).length, done, bell: clues.length >= CHAIN_BELL };
}

// ---- Secret Spill (levels/4-secret-spill/BRIEF.md; added by the level's builder on 15 December 2026) -------------------------------------------
// ear and stand: the tag hung on the smoke alarm's ear and on the toothbrush stand, 'job' ("Use it only for its job"), 'ask' ("Ask the person
// first") or 'off' ("Switch it off"). dial: the welcome box's dial, 'anything', 'hello' or 'nothing'. Ravi and Teddy are greeted again after their
// tags are hung, so neither hears anything unwanted; Dad hears about the coats only when the dial says anything Nook knows, and is not greeted at all
// when it says nothing. "Switch it off" stops that device's own job; the other two tags never do. The lamp and the tap never sent the words.
// Returns { clues, unwanted, jobs, greeted, dadGreeted, done: { ear, stand }, mark } where mark is 'g' (tick), 'f' (dash) or 'p' (cross).
export const SPILL_TAGS = ['job', 'ask', 'off'], SPILL_DIAL = ['anything', 'hello', 'nothing'];
export const SPILL_SOURCE = { fork1: 'smokeEar', fork2: 'toothbrush' };
export const spillSource = (fork, device) => SPILL_SOURCE[fork] === device;
export function spillRun({ ear = 'job', stand = 'job', dial = 'anything' } = {}) {
  const done = { ear: ear !== 'off', stand: stand !== 'off' }, jobs = (done.ear ? 1 : 0) + (done.stand ? 1 : 0), dadGreeted = dial !== 'nothing';
  const unwanted = dial === 'anything' ? 1 : 0, clues = dial === 'anything' ? ['dad-coats'] : [], greeted = 2 + (dadGreeted ? 1 : 0);
  const mark = clues.length ? 'p' : !unwanted && jobs === 2 && dadGreeted ? 'g' : 'f';
  return { clues, unwanted, jobs, greeted, dadGreeted, done, mark };
}

// ---- Surprise Countdown (levels/5-surprise-countdown/BRIEF.md; added by the level's builder on 15 December 2026) ------------------------------
// The six things that happen in the last half hour, in the order of the clock, and what each collects. A choice that is null was not set and not
// answered: the machine then does what it would have done by itself (the choice that collects); Mr Okoro with no band waits on the step.
//   music: 'speakers' | 'player' | 'none'           peep: 'record' | 'chime' | 'off' (from Nook's Clue Chain: open, funnel, cork)
//   band: 'sun' | 'ground' | 'whole'                 blinds: 'open' | 'closed'          meter: 'rooms' | 'house'
//   speaker: 'open' | 'funnel' | 'cork'              teddy: true when Juno hushed him    dial: 'anything' | 'hello' | 'nothing' (from Secret Spill)
//   dad: 'who' | 'somebody'                          hide: true when the child pressed Juno's button before the key turned
//   off: whether Nook's main switch was off at each moment, { music, balloons, guest, early, lights, teddy, question }, or true for the whole run
//   start: the clue cards Nook held when the level opened
// Returns { clues, boxes: { music, balloons, guest, hidden }, filled, total, told, ending: 'surprise' | 'knew' | 'quiet', home: '17:54' | '17:52', each }
// where each holds what happened at each moment, for the pictures and the sentences of the result.
export const COUNT_MOMENTS = ['music', 'balloons', 'guest', 'early', 'lights', 'teddy', 'question'];
export function countdownRun(c = {}) {
  const off = (m) => (c.off === true ? true : !!(c.off && c.off[m])), clues = [], each = {};
  const add = (...ids) => { for (const id of ids) if (!clues.includes(id)) clues.push(id); };
  // 17:33, the music
  const music = c.music || 'speakers';
  if (music === 'speakers' && !off('music')) add('music-everywhere', 'music-title');
  each.music = { choice: music, asked: !c.music, plays: music === 'player' || (music === 'speakers' && !off('music')), off: off('music') };
  // 17:38, the balloons: Peep decides, and the front door will not open with Nook switched off
  const peep = c.peep || 'chime', doorBal = !off('balloons');
  if (peep === 'record' && doorBal) add('door-drone');
  each.balloons = { choice: peep, in: doorBal && peep !== 'off', off: off('balloons') };
  // 17:41, the last guest
  const band = c.band || null, doorG = !off('guest');
  if (doorG && (band === 'ground' || band === 'whole')) add('guest-seen');
  each.guest = { choice: band, in: doorG && !!band, wandered: doorG && (band === 'ground' || band === 'whole'), off: off('guest') };
  // 17:43, Dad is early; Nook asks only when the welcome dial says anything Nook knows
  const dial = c.dial || 'hello', asks = dial === 'anything' && !off('early'), dad = asks ? (c.dad || 'who') : null;
  if (dad === 'who') add('told-who', 'joined-nine-birthday');
  each.early = { dial, asks, choice: dad, asked: asks && !c.dad, off: off('early') };
  // 17:45, the lights: the blinds decide what Squint sees, the meter what it measures
  const blinds = c.blinds || 'open', meter = c.meter || 'rooms';
  if (!off('lights')) { if (blinds === 'open') add('glow-seen'); if (meter === 'rooms') add('power-room'); }
  each.lights = { blinds, meter, askedBlinds: !c.blinds, askedMeter: !c.meter, off: off('lights') };
  // 17:47, Teddy practises
  const speaker = c.speaker || 'funnel', hushed = !!c.teddy;
  if (!hushed && speaker === 'open' && !off('teddy')) add('heard-surprise');
  each.teddy = { hushed, speaker, heard: !hushed && speaker === 'open' && !off('teddy'), off: off('teddy') };
  // 17:50, Dad's question; with Nook switched off nobody answers, and Dad hurries home at 17:52, before anyone has hidden
  const start = c.start | 0, total = start + clues.length, answered = !off('question'), told = answered && tellsDad(total), home = answered ? '17:54' : '17:52';
  each.question = { total, answered, told };
  const boxes = { music: each.music.plays, balloons: each.balloons.in, guest: each.guest.in, hidden: !!c.hide && answered };
  const filled = Object.values(boxes).filter(Boolean).length;
  const ending = told ? 'knew' : filled === 4 ? 'surprise' : 'quiet';
  return { clues: levelCards('countdown', clues), boxes, filled, total, told, ending, home, each };
}
// the fitting of Peep and the hall speaker kept in Nook's Clue Chain, in this level's words
export const COUNT_PEEP = { open: 'record', funnel: 'chime', cork: 'off' };

// A level hands over the cards of a run; this keeps only the level's own cards, each once, and never more than the level's most.
export function levelCards(level, ids = []) {
  const seen = new Set(), out = [];
  for (const id of ids) { const c = CARDS[id]; if (!c || c.level !== level || seen.has(id)) continue; seen.add(id); out.push(id); }
  return out.slice(0, MOST[level]);
}

// The shelf from the record: the opening's card, plus each level's kept cards. A level with no record adds nothing here; the levels that need a
// ready-made earlier result take it from record.js.
export function shelf(rec = {}) {
  const out = [];
  if (rec.opening) out.push(...levelCards('opening', ['door-balloons']));
  for (const lv of ['cake', 'passes', 'chain', 'spill', 'countdown']) { const kept = rec[lv] && rec[lv].kept; if (kept && kept.clues) out.push(...levelCards(lv, kept.clues)); }
  return out;
}
export const count = (rec) => shelf(rec).length;
export const tellsDad = (n) => n >= TELLS_AT;
// the cards of one level in the record, and the level whose kept result added the most (the house map offers it when the hat is at 12 or more)
export const cardsOf = (rec, lv) => (lv === 'opening' ? (rec.opening ? ['door-balloons'] : []) : levelCards(lv, (rec[lv] && rec[lv].kept && rec[lv].kept.clues) || []));
export function biggest(rec) { let best = null, n = 0; for (const lv of ['cake', 'passes', 'chain', 'spill', 'countdown']) { const k = cardsOf(rec, lv).length; if (k > n) { n = k; best = lv; } } return best; }
