// Proves every "result that must come out" in every brief with ground/tip.js, under plain Node (BUILDER-RULES.md section 10, duty 1).
// Run: node docs/redesign/concepts/festival-frenzy/ground/tip-check.mjs
// It prints one line for each result and ends with how many passed. It exits with 1 if any result does not come out.
import { A, ATTRACTIONS, KINDS, inPlot, PATH_CELLS, cellX, cellZ } from './layout.js';
import { crowdPlan, crowdCheck } from './crowd.js';
import { emptyJars, signal, forYou, picks, walk, learn, tipRoute, routeLength, VISITORS, TOP_FOUR, hour, BO, INES_BUBBLE, viral, PLANS, fake, BOARD_START } from './tip.js';

let pass = 0, fail = 0; const lines = [];
const check = (name, ok, got) => { (ok ? pass++ : fail++); lines.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `   (got ${JSON.stringify(got)})`}`); };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const names = (ids) => ids.map((id) => A[id].name);

// ---- the plot ----------------------------------------------------------------------------------------------------------------------------------
check('every attraction stands inside the plot', ATTRACTIONS.every((a) => inPlot(...a.cell)), ATTRACTIONS.filter((a) => !inPlot(...a.cell)).map((a) => a.id));
check('every attraction has a front cell on a path', ATTRACTIONS.every((a) => PATH_CELLS.has(a.front.join(','))), ATTRACTIONS.filter((a) => !PATH_CELLS.has(a.front.join(','))).map((a) => a.id));

// ---- level 0, the opening ------------------------------------------------------------------------------------------------------------------------
check('Opening: with empty jars the first pick for everyone is the Main Stage', picks(emptyJars(), { n: 1 })[0] === 'mainStage', picks(emptyJars(), { n: 1 }));

// ---- level 1, Pick the Line-up ------------------------------------------------------------------------------------------------------------------
const ROUND1 = ['drumCircle', 'pizzaWheel', 'goalWall', 'pixelTent', 'potteryWheel', 'mainStage', 'giantChess', 'skippingSquare', 'iceLollyLab', 'kiteWorkshop'];
const round1 = (choices) => { let j = emptyJars(); ROUND1.forEach((id, i) => { j = signal(j, A[id].kind, choices[i]); }); return { jars: j, queue: picks(j, { n: 6, shown: ROUND1 }) }; };
{ const r = round1(['more', 'not', 'not', 'not', 'not', 'more', 'not', 'not', 'not', 'not']);
  check('Line-up 1: music 4 and nothing else', eq(r.jars, { music: 4, games: 0, food: 0, sport: 0, making: 0 }), r.jars);
  check('Line-up 1: the queue is Luna Loop, ukulele, tuba, drummer, Luna Loop, ukulele', eq(r.queue, ['littleStage', 'ukuleleTree', 'mainStage', 'drumCircle', 'littleStage', 'ukuleleTree']), names(r.queue)); }
{ const r = round1(['more', 'more', 'not', 'not', 'not', 'more', 'not', 'not', 'not', 'not']);
  check('Line-up 2: music 4 and food 1', r.jars.music === 4 && r.jars.food === 1, r.jars);
  check('Line-up 2: the queue is still all music', r.queue.every((id) => A[id].kind === 'music'), names(r.queue)); }
for (const [label, first] of [['the liked act first', true], ['the liked act second', false]]) {
  const byKind = {}; ROUND1.forEach((id, i) => { (byKind[A[id].kind] = byKind[A[id].kind] || []).push(i); });
  const ch = ROUND1.map((id, i) => { const pair = byKind[A[id].kind]; return (first ? pair[0] : pair[1]) === i ? 'more' : 'not'; }); const r = round1(ch);
  check(`Line-up 3 (${label}): every jar holds ${first ? 1 : 2}`, KINDS.every((k) => r.jars[k] === (first ? 1 : 2)), r.jars);
  check(`Line-up 3 (${label}): the queue holds every kind`, KINDS.every((k) => r.queue.some((id) => A[id].kind === k)), names(r.queue)); }
{ const r = round1(Array(10).fill('not'));
  check('Line-up 4: every jar is empty', KINDS.every((k) => r.jars[k] === 0), r.jars);
  check('Line-up 4: the queue is Luna Loop, ukulele, mirror guide, robot racer, noodle cook, kebab maker', eq(r.queue, ['littleStage', 'ukuleleTree', 'mazeOfMirrors', 'robotRace', 'noodleCart', 'fruitKebabBar']), names(r.queue)); }

// ---- level 2, For You Festival ----------------------------------------------------------------------------------------------------------------------
check('Routes: the Top Four is 32 cells long', routeLength(TOP_FOUR) === 32, routeLength(TOP_FOUR));
{ const i = walk(TOP_FOUR, 'ines'), t = walk(TOP_FOUR, 'tariq'), w = walk(TOP_FOUR, 'wren');
  check('Routes 1: the Top Four gives Ines 3 of 12 and she sits before the Main Stage', i.smiles === 3 && i.sat === 3, i);
  check('Routes 1: the Top Four gives Tariq 8 of 12 and Wren 7 of 12', t.smiles === 8 && w.smiles === 7 && t.sat === null && w.sat === null, [t.smiles, w.smiles]); }
{ const r = tipRoute(VISITORS.ines.jars), x = walk(r, 'ines');
  check('Routes 2: Tip\'s route for Ines is the Pizza Wheel, the Main Stage, the Noodle Cart and the Drum Circle', eq(r, ['pizzaWheel', 'mainStage', 'noodleCart', 'drumCircle']), names(r));
  check('Routes 2: it is 33 cells, gives 9 smiles, and she sits before the Drum Circle after 23 cells, with 2 kinds', x.length === 33 && x.smiles === 9 && x.sat === 3 && x.walked === 23 && x.kinds === 2, x); }
{ const r = tipRoute(VISITORS.tariq.jars), x = walk(r, 'tariq');
  check('Routes 3: Tip\'s route for Tariq is the Goal Wall, the Climbing Wall, the Skipping Square and Hoop Lane', eq(r, ['goalWall', 'climbingWall', 'skippingSquare', 'hoopLane']), names(r));
  check('Routes 3: it is 27 cells and gives 12 smiles from 1 kind', x.length === 27 && x.smiles === 12 && x.kinds === 1, x); }
{ const r = tipRoute(VISITORS.wren.jars), x = walk(r, 'wren');
  check('Routes 4: Tip\'s route for Wren is the Pixel Tent, the Maze of Mirrors, Giant Chess and the Robot Race', eq(r, ['pixelTent', 'mazeOfMirrors', 'giantChess', 'robotRace']), names(r));
  check('Routes 4: it is 26 cells and gives 4 smiles', x.length === 26 && x.smiles === 4, x); }
{ const x = walk(['pizzaWheel', 'noodleCart', 'ukuleleTree', 'iceLollyLab'], 'ines'); check('Routes 5: Ines on the Pizza Wheel, the Noodle Cart, the Ukulele Tree and the Ice Lolly Lab: 19 cells and 12 smiles', x.length === 19 && x.smiles === 12 && x.sat === null, x); }
const WREN_MAKING = ['potteryWheel', 'badgeBench', 'ukuleleTree', 'noodleCart'];
{ const x = walk(WREN_MAKING, 'wren'); check('Routes 6: Wren on the Pottery Wheel, the Badge Bench, the Ukulele Tree and the Noodle Cart: 21 cells, 11 smiles, 3 kinds', x.length === 21 && x.smiles === 11 && x.kinds === 3, x); }
{ const j = learn(VISITORS.wren.jars, walk(tipRoute(VISITORS.wren.jars), 'wren').faces), r = tipRoute(j);
  check('Routes 7: learning from Wren\'s games walk takes her games jar from 6 to 2 and raises no other jar', j.games === 2 && j.food === 1 && j.music === 0 && j.sport === 0 && j.making === 0, j);
  check('Routes 7: Tip\'s next route for her is games and food in turn, with no making', eq(r.map((id) => A[id].kind), ['games', 'food', 'games', 'food']), names(r)); }
{ const j = learn(VISITORS.wren.jars, walk(WREN_MAKING, 'wren').faces), r = tipRoute(j);
  check('Routes 8: learning from Wren\'s making walk gives games 6, food 2, making 4 and music 2', j.games === 6 && j.food === 2 && j.making === 4 && j.music === 2 && j.sport === 0, j);
  check('Routes 8: Tip\'s next route is games and making in turn', eq(r.map((id) => A[id].kind), ['games', 'making', 'games', 'making']), names(r));
  check('Routes 8: Wren has more "for you" kinds than before', forYou(j).length > forYou(VISITORS.wren.jars).length, forYou(j)); }

// ---- level 3, The Bubble ---------------------------------------------------------------------------------------------------------------------------
const bo = (wheel, windows) => hour(BO.jars, BO.liking, { wheel, windows });
{ const h = bo(0, []); check('Bubble 1: "None new" gives eight game tents and 9 smiles of 24, nothing new', h.visits.every((v) => v.kind === 'games') && h.smiles === 9 && !h.triedNew, h.smiles); }
{ const h = bo(2, ['sport']); check('Bubble 2: "2 in 4 new" with sport gives four game tents, four sport stops, 18 smiles and the Climbing Wall', h.visits.filter((v) => v.kind === 'games').length === 4 && h.visits.filter((v) => v.kind === 'sport').length === 4 && h.smiles === 18 && h.foundId === 'climbingWall', [h.smiles, h.found]); }
{ const a = bo(1, ['sport']), b = bo(3, ['sport']); check('Bubble 3: "1 in 4 new" and "3 in 4 new" with sport each give 15 smiles', a.smiles === 15 && b.smiles === 15, [a.smiles, b.smiles]); }
{ const h = bo(2, ['food', 'sport']); check('Bubble 4: "2 in 4 new" with food and sport gives 17 smiles', h.smiles === 17, h.smiles); }
{ const h = bo(2, ['music', 'making']); check('Bubble 5: "2 in 4 new" with music and making gives 11 smiles and nothing new that he loved', h.smiles === 11 && h.found === null && h.triedNew, [h.smiles, h.found]); }
{ const h = bo(3, ['music', 'making']); check('Bubble 6: "3 in 4 new" with music and making gives 8 smiles, fewer than nothing new', h.smiles === 8 && h.smiles < bo(0, []).smiles, h.smiles); }
{ const h = bo(1, ['making']); check('Bubble 7: "1 in 4 new" with making gives 9 smiles', h.smiles === 9, h.smiles); }
{ const m = hour(INES_BUBBLE.jars, INES_BUBBLE.liking, { wheel: 2, windows: ['music'] }), s = hour(INES_BUBBLE.jars, INES_BUBBLE.liking, { wheel: 2, windows: ['sport'] });
  check('Finale question 2: Ines with "2 in 4 new" gives 18 smiles with the music window and 9 with the sport window', m.smiles === 18 && s.smiles === 9, [m.smiles, s.smiles]); }

// ---- level 4, Go Viral! -------------------------------------------------------------------------------------------------------------------------
const order1 = ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'];
const v = (o, want, label) => { const r = viral(o); check(`Viral: ${label}`, Object.entries(want).every(([k, x]) => r[k] === x), { outside: r.outside, missed: r.missed, nobody: r.nobody, at: r.places.map((p) => `${p.at}:${p.n}/${p.room}`) }); return r; };
{ const r = viral({ order: BOARD_START, megaphone: 'normal' }); check('Viral start: everybody fits', r.outside === 0, r.outside); }
{ const r = v({ order: order1, megaphone: 'loud', lunaStage: 'little' }, { outside: 90, missed: 60, nobody: 15 }, 'the surge: 90 outside, 60 missed, 15 with nobody');
  check('Viral: the surge puts 150 at Luna Loop\'s stage', r.places[0].n === 150, r.places[0].n); }
v({ order: order1, megaphone: 'normal', lunaStage: 'little' }, { outside: 30, missed: 60, nobody: 0 }, 'Luna Loop at 1, Normal, Little Stage: 30 outside, 60 missed, none with nobody');
v({ order: ['badgers', 'pixelTent', 'pizzaWheel', 'climbingWall', 'luna'], megaphone: 'quiet', lunaStage: 'little' }, { outside: 0, missed: 96, nobody: 0 }, 'Luna Loop at 5, Quiet, Little Stage: none outside, 96 missed, none with nobody');
v({ order: order1, megaphone: 'loud', lunaStage: 'main' }, { outside: 0, missed: 0, nobody: 15 }, 'Luna Loop at 1, Loud, Main Stage, Badgers at 2: none outside, none missed, 15 with nobody');
v({ order: order1, megaphone: 'normal', lunaStage: 'main' }, { outside: 0, missed: 30, nobody: 0 }, 'Luna Loop at 1, Normal, Main Stage: none outside, 30 missed, none with nobody');
v({ order: order1, megaphone: 'normal', lunaStage: 'main', secondShow: true }, { outside: 0, missed: 0, nobody: 0 }, 'the same with a second show: no fan missed');
{ const r = viral({ order: ['pizzaWheel', 'badgers', 'pixelTent', 'luna', 'climbingWall'], megaphone: 'normal' }); check('Viral: the Pizza Wheel at 1, Normal: 30 outside its ropes', r.places[0].outside === 30 && r.outside === 30, r.places.map((p) => p.outside)); }
v(PLANS.share, { outside: 0, missed: 12, nobody: 0 }, 'Florence\'s plan "Share the crowd": none outside, 12 missed, none with nobody');
v(PLANS.room, { outside: 0, missed: 30, nobody: 0 }, 'Florence\'s plan "Give her room": none outside, 30 missed, none with nobody');

// ---- level 5, Fake Out! ----------------------------------------------------------------------------------------------------------------------------
const f = (o, setOff, believed, label) => { const r = fake(o); check(`Fake: ${label}`, r.setOff === setOff && r.believed === believed, r); };
f({ checksBeforePause: 0, cards: ['programme', 'radio'] }, 40, 10, 'pause at once, post the programme and the radio: 40 set off, 10 believed');
f({ checksBeforePause: 5, cards: ['began', 'programme', 'radio'] }, 140, 10, 'no pause, all five checks, three cards of proof: 140 set off, 10 believed');
f({ checksBeforePause: 0, cards: ['watched'] }, 40, 32, 'pause at once, post only "Watched 9,400 times": 40 set off, 32 believed');
f({ checksBeforePause: 2, cards: ['odd', 'friends'] }, 80, 64, 'no pause, the slow clip and one step of the thread, two cards that are not proof: 80 set off, 64 believed');
f({ checksBeforePause: 0, cards: ['radio'] }, 40, 20, 'pause at once, post the radio: 40 set off, 20 believed');

// ---- the crowd (DIRECTION.md section 4, "Crowds are believable"; Go Viral! has 300 figures) ------------------------------------------------------
{ const plan = crowdPlan(300, {}), r = crowdCheck(plan);
  check('Crowd: 300 walking figures stay on the paths for 40 seconds', plan.n === 300 && r.onPaths, r);
  check('Crowd: no two figures ever come closer than 0.5 units (they never pass through each other)', r.minGap >= 0.5, r.minGap);
  const g = crowdPlan(300, { groups: [{ at: [0, -14.5], face: [0, -20], count: 150, rows: 8, gap: 0.62 }] }), rg = crowdCheck(g);
  check('Crowd: 150 watching the Main Stage in ordered rows on the plaza and 150 walking keep their distance', rg.minGap >= 0.5 && rg.onPaths, rg); }

for (const l of lines) console.log(l);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
