// The words of the finale (levels/6-finale/BRIEF.md) and the facts it makes from the child's record. Every sentence is the brief's own or the writer's
// (../../WORDS-WRITTEN.md, W14 to W54, W85, W86). Sentences that the brief gives only as an example with the child's figures in them ("You taught Tip
// with 17 actions.") are filled in here in the same pattern, and the forms the brief does not give word for word are listed in ../../game/NEW-WORDS.md.
// This file has no DOM in it, so words-check.mjs can run it under Node.
import { A, KIND, KINDS } from '../../ground/layout.js';
import { tipRoute, VISITORS, WHEEL, hour, INES_BUBBLE, viral, PLANS, CARDS, fake, BO } from '../../ground/tip.js';

export const W = {
  // steps 1 and 2
  start: 'The finale is ready. The drones from Sky Routes are waiting behind the stage. Click Marlo’s button to start the show.',
  emblem: 'That is your emblem, over your festival.',
  // step 3, the Mission Debrief
  title: 'Mission Debrief', happened: 'What happened', trade: 'The important trade-off', did: 'What you did',
  debrief: 'There was no perfect setting. You tested, and chose.',
  tipLearned: 'Tip learned from what people did.',
  clip: 'A clip was watched 9,400 times, and it was not true.',
  tradeNote: 'More of what someone already likes, or the chance to find something new.',
  none: 'None of the festival’s parts have been played yet, so this card is empty for now.',   // W14
  turn: 'Turn the page', back: 'Turn back', goOn: 'Go on',                                    // W85, W86
  moreSame: 'Tip showed more of the same, and shouted about what was popular.',
  plansSay: 'These were my two plans, and this is the one you kept.',
  planShare: 'Share the crowd', planRoom: 'Give her room', planYours: 'Your plan',
  // step 4, before the first question
  lead3: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',
  lead2: 'I have two questions about today. There is no score. If you are not sure, press “Give me a hint”.',   // W15
  lead1: 'I have one question about today. There is no score. If you are not sure, press “Give me a hint”.',    // W16
  // question 1
  wrenSays: 'This morning I went where Bo wanted to go. Now it is my turn. I like making things.',
  wrenRoute: 'Tip’s first route for Wren', tariqRoute: 'Tip’s first route for Tariq',                          // W17, W18
  q1: 'Wren says she likes making things. Why did Tip’s first route send her to four game tents?',              // W19
  q1a: ['Tip always sends every visitor to the game tents first.', 'Tip’s jars for Wren were empty, so Tip had nothing to go on.', 'Tip counted where Wren went this morning, not what she likes.'],
  q1yes: 'Yes. The six marbles in Wren’s games jar came from the morning she spent following Bo. Tip counts what people do. It cannot hear what they say.',   // W23
  q1rose: (a, b) => `You changed Wren’s route, and her smiles rose from ${a} to ${b}. You put something she likes in front of her.`,   // W24
  q1still: 'Wren’s route is still Tip’s first one. You can go back and put something Wren likes on her route.',   // W25
  q1you: (n) => `Tip learned about you in the same way, from your own actions. You gave it ${n} marbles in Pick the Line-up.`,   // W26
  q1clue: 'Look at which of Wren’s jars is full. Think about where those marbles came from.',   // W27
  q1h: ['Look at Tariq’s route, then at Wren’s. What do you notice?', 'Count the marbles in Wren’s games jar. Where did they come from?'],   // W28, W29
  // question 2
  inesSays: 'I love good food and a good tune. I am not as quick as I was.',
  boSmiles: (n) => `Bo’s smiles: ${n} of 24`,
  inesSmiles: (n) => `Ines’s smiles: ${n} of 24`,      // made in the pattern of "Bo's smiles: 18 of 24" (NEW-WORDS.md)
  q2: 'Ines is in a bubble of food. Which window would you open for her first?',   // W30
  q2a: ['The sport window, with the Climbing Wall', 'The music window, with the Little Stage', 'The making window, with the Pottery Wheel'],   // W31 to W33
  q2yes: 'Yes. Ines told us she loves a good tune, so music is the thing to let in first. With the music window and two new ideas in every four, her hour gives 18 smiles out of 24.',   // W34
  q2sport: 'The window that was right for Bo would have given Ines 9 smiles. What is right for one person can be wrong for another.',   // W35
  q2kept: (b) => `For Bo, you kept ${b}. Each person needs a test of their own.`,   // W36
  q2clue: 'Read what Ines says about herself.',   // W37
  q2h: ['What does Ines say about how quick she is?', 'Ines has not said a word about making things. What did she say?'],   // W38, W39
  // question 3
  yours: 'Your notice', other: 'Another notice, not yours',   // W43, W44
  q3mine: 'Both notices said the clip was not true. Why did more people turn back after your notice?',      // W45
  q3other: 'Both notices said the clip was not true. Why did more people turn back after the other notice?',   // W46
  q3a: ['Its cards showed what people who would really know had said.', 'It had more cards on it than the other notice.', 'It went up sooner, before so many people had set off.'],   // W47 to W49
  q3yesMine: (s) => `Yes. Both notices had the same number of cards, and both went up when the same number of people had set off. You checked with ${s}, who would really know. That is why people turned back. Watching and sharing cannot tell anybody whether a thing is true.`,   // W50
  q3yesOther: (s) => `Yes. Both notices had the same number of cards, and both went up when the same number of people had set off. The other notice had proof from ${s}, who would really know. That is why people turned back. You can go back and post a notice with proof from a source.`,   // W51
  q3clue: 'Look at where each card came from.',   // W52
  q3h: ['Count the cards on each notice.', 'Read how many people had set off under each notice.'],   // W53, W54
  setOff: (n) => `Set off for the Boathouse: ${n}`, believed: (n) => `Still believed it after the notice: ${n}`,
  // step 5, the fact card
  cardTitle: 'Machines count how long you look',   // W40
  faceDown: 'One card in “My discoveries” is still face down. Play a part again and look closely, and it may turn over.',   // W41
  // step 6, three jobs
  jobs: [['Festival organiser', 'plans a festival so that thousands of people can enjoy it safely.'], ['Fact-checker', 'finds out whether a story or a clip is true before it is passed on.'], ['App designer', 'decides how an app chooses what to show you next.']],
  jobsSay: 'People do these jobs every day. You did a little of all three today.',
  // step 7, the class question
  classSay: 'Here is something to talk about with your class. What is the difference between recommended a lot, popular, and true?',
  signs: ['recommended a lot', 'popular', 'true'],
  // step 8
  endSay: 'The city is coming to life. I wonder what that is, over there?',
  toMap: 'To the world map',   // W42
};

// ---- the facts of the record --------------------------------------------------------------------------------------------------------------------
// The levels that were really played: a level is played when the joined game lists it as finished (festival.game.v1), or when its own field is in
// the record, because a level writes its field only while it is being played (QUESTIONS.md). Ready-made values are used only to draw a picture.
export const ORDER = ['lineup', 'routes', 'bubble', 'viral', 'fake'];
const obj = (v) => v && typeof v === 'object' && !Array.isArray(v);
export const bare = (s) => String(s).replace(/^the /i, ''); // an attraction's name without its leading "the"
const num = (v, d = 0) => (Number.isFinite(v) ? v : d);
export const TIP_WREN = tipRoute(VISITORS.wren.jars), TIP_TARIQ = tipRoute(VISITORS.tariq.jars);
export const sameRoute = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => x === b[i]);
export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const andList = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
export const sourcesOf = (cards) => andList([...new Set(cards.filter((c) => CARDS[c] && CARDS[c].proof).map((c) => CARDS[c].source))]);
export const isProof = (c) => !!(CARDS[c] && CARDS[c].proof);
export const NOT_PROOF = ['watched', 'friends', 'odd'], PROOF = ['programme', 'radio', 'camera'];
// the marks beside a notice's two counts, by the same rule as Fake Out! (levels/5-fake-out/words.js, noticeResult)
export const marksOf = (setOff, believed) => [setOff === 40 ? 'g' : setOff <= 80 ? 'f' : 'p', believed <= 10 ? 'g' : believed <= 20 ? 'f' : 'p'];

export function facts(rec = {}, steps = []) {
  const r = obj(rec) ? rec : {}, played = new Set(ORDER.filter((id) => steps.includes(id) || obj(r[id])));
  const F = { played, has: (id) => played.has(id) };
  // Pick the Line-up: the jars and the number of actions
  const L = obj(r.lineup) ? r.lineup : {};
  F.lineup = { jars: obj(L.jars) ? Object.fromEntries(KINDS.map((k) => [k, num(L.jars[k])])) : { music: 4, games: 0, food: 0, sport: 0, making: 0 }, actions: Array.isArray(L.actions) ? L.actions.length : 0 };
  // For You Festival: Wren's first and last smiles, her kept route, and Ines's last walk
  const R = obj(r.routes) ? r.routes : {}, wr = obj(R.wren) ? R.wren : {}, ir = obj(R.ines) ? R.ines : {};
  const wRoute = Array.isArray(wr.route) ? wr.route.filter((id) => A[id]) : TIP_WREN;
  F.routes = { wrenRoute: wRoute, wrenFirst: obj(wr.first) ? num(wr.first.smiles, null) : null, wrenLast: obj(wr.last) ? num(wr.last.smiles, null) : null,
    wrenStill: sameRoute(wRoute, TIP_WREN), wrenMaking: wRoute.some((id) => A[id].kind === 'making'), inesBench: !!(obj(ir.last) && Number.isInteger(ir.last.sat)) };
  F.routes.wrenRose = !F.routes.wrenStill && F.routes.wrenFirst !== null && F.routes.wrenLast !== null && F.routes.wrenLast > F.routes.wrenFirst;
  // The Bubble: the wheel, the windows and the last hour
  const B = obj(r.bubble) ? r.bubble : {};
  const windows = Array.isArray(B.windows) ? B.windows.filter((k) => KIND[k]).slice(0, 2) : [];
  F.bubble = { wheel: Number.isInteger(B.wheel) && B.wheel >= 0 && B.wheel <= 3 ? B.wheel : 0, windows, smiles: obj(B.last) ? num(B.last.smiles, null) : null, found: obj(B.last) && typeof B.last.found === 'string' && B.last.found ? bare(B.last.found) : null };
  if (!played.has('bubble')) Object.assign(F.bubble, { wheel: 2, windows: ['sport'], smiles: 18, found: 'Climbing Wall', ready: true });
  if (F.bubble.smiles === null) F.bubble.smiles = hour(BO.jars, BO.liking, { wheel: F.bubble.wheel, windows: F.bubble.windows }).smiles;
  F.bubble.closed = F.bubble.windows.length === 0 || F.bubble.wheel === 0;
  F.bubble.climbing = F.bubble.found === bare(A.climbingWall.name);
  // Go Viral!: the plans held, where Luna Loop sings, and whether Florence was asked for her two plans
  const V = obj(r.viral) ? r.viral : {};
  const tries = Array.isArray(V.tries) ? V.tries : [];
  const last = obj(V.last) ? V.last : null;
  const desk = { order: Array.isArray(V.order) ? V.order : undefined, megaphone: V.megaphone, lunaStage: V.lunaStage, secondShow: !!V.secondShow };
  const now = viral(desk), lunaPlace = now.places.find((p) => p.place === 'luna');
  F.viral = { held: tries.length, last: last ? { outside: num(last.outside), missed: num(last.missed), nobody: num(last.nobody) } : null, lunaMain: V.lunaStage === 'main', asked: !!V.askedFlorence,
    lunaFull: !!(lunaPlace && lunaPlace.outside > 0) };
  F.viral.nobodyOutside = !!(F.viral.last && F.viral.last.outside === 0 && F.viral.held > 0);
  // Fake Out!: the kept notice, and the newest notice that says the clip is not true and holds at least one card
  const K = obj(r.fake) ? r.fake : {};
  const cardsOf = (n) => (obj(n) && Array.isArray(n.cards) ? n.cards.filter((c) => CARDS[c]).slice(0, 3) : []);
  const kept = obj(K.notice) ? { says: K.notice.says, cards: cardsOf(K.notice), setOff: obj(K.last) ? num(K.last.setOff, 40) : 40, believed: obj(K.last) ? num(K.last.believed, null) : null } : null;
  if (kept && kept.believed === null) kept.believed = fake({ checksBeforePause: (kept.setOff - 40) / 20, cards: kept.cards, says: kept.says }).believed;
  const fits = (n) => n && n.says === 'not true' && n.cards.length >= 1;
  let q3 = fits(kept) ? kept : null;
  if (!q3 && Array.isArray(K.tries)) for (let i = K.tries.length - 1; i >= 0 && !q3; i--) { const t = K.tries[i]; if (!obj(t)) continue;
    const n = { says: t.says, cards: cardsOf(t), setOff: num(t.setOff, 40), believed: num(t.believed, null) }; if (n.believed === null) n.believed = fake({ checksBeforePause: (n.setOff - 40) / 20, cards: n.cards, says: n.says }).believed; if (fits(n)) q3 = n; }
  F.fake = { kept, q3, proof: kept ? kept.cards.filter(isProof).length : 0 };
  return F; }

// ---- the lines of "What you did" and of the second page (only for a level that was played, and only when the sentence is true) -------------------------
export function deeds(F) { const out = {};
  if (F.has('lineup') && F.lineup.actions > 0) out.lineup = `You taught Tip with ${plural(F.lineup.actions, 'action', 'actions')}.`;
  if (F.has('routes')) { if (F.routes.wrenRose) out.routes = `You changed Wren’s route, and her smiles went from ${F.routes.wrenFirst} to ${F.routes.wrenLast}.`; else if (F.routes.wrenStill) out.routes = 'Wren’s route is still Tip’s first try.'; }
  if (F.has('bubble')) { if (F.bubble.found && !F.bubble.closed) out.bubble = `You opened a window in Bo’s bubble, and he found the ${F.bubble.found}.`; else if (F.bubble.closed) out.bubble = 'Bo’s bubble is still closed.'; }
  if (F.has('viral') && F.viral.held > 0) { if (F.viral.nobodyOutside) out.viral = `You changed the Big Board ${plural(F.viral.held, 'time', 'times')}, and in the end nobody was outside the ropes.`; else if (F.viral.lunaFull) out.viral = 'Luna Loop’s stage is still too full.'; }
  if (F.has('fake') && F.fake.kept && F.fake.kept.says === 'not true' && F.fake.kept.cards.length) { const p = F.fake.proof, b = F.fake.kept.believed;
    if (p >= 1) out.fake = `You posted a notice with proof from ${plural(p, 'source', 'sources')}, and all but ${b} people turned back.`; else out.fake = `Your notice had no proof from a source, and ${b} people still believed the clip.`; }
  return out; }
// the two cards of "What you did": The Bubble's and Fake Out!'s, and in place of one that cannot be shown, the next in the order Go Viral!, For You Festival, Pick the Line-up
export function didCards(F) { const d = deeds(F), pick = []; for (const id of ['bubble', 'fake']) if (d[id]) pick.push(id);
  for (const id of ['viral', 'routes', 'lineup']) { if (pick.length >= 2) break; if (d[id] && !pick.includes(id)) pick.push(id); }
  return pick.map((id) => ({ id, text: d[id] })); }
// the noun phrase for W36: what the child kept for Bo
export function keptPhrase(windows) { if (!windows.length) return 'no windows open'; return windows.length === 1 ? `the ${KIND[windows[0]].name} window` : `the ${KIND[windows[0]].name} and ${KIND[windows[1]].name} windows`; }
export const chose = (w) => `For Bo, you chose ${WHEEL[w].charAt(0).toLowerCase()}${WHEEL[w].slice(1)}.`;

// ---- the questions that are asked, in order, from the record ---------------------------------------------------------------------------------------------
export function asked(F) { const q = []; if (F.has('routes')) q.push('wren'); if (F.has('bubble')) q.push('ines'); if (F.has('fake') && F.fake.q3) q.push('notices'); return q; }
export const leadFor = (n) => (n >= 3 ? W.lead3 : n === 2 ? W.lead2 : W.lead1);
// question 1's reply: W23, then W24 or W25 from the record, then W26 if Pick the Line-up was played
export function q1Yes(F) { const p = [W.q1yes]; if (F.routes.wrenRose) p.push(W.q1rose(F.routes.wrenFirst, F.routes.wrenLast)); else if (F.routes.wrenStill) p.push(W.q1still);
  if (F.has('lineup') && F.lineup.actions > 0) p.push(W.q1you(F.lineup.actions)); return p.join(' '); }
// question 2: Ines's hour with each window, and the reply
export const inesHour = (k) => hour(INES_BUBBLE.jars, INES_BUBBLE.liking, { wheel: 2, windows: [k] });
export function q2Yes(F) { return `${W.q2yes} ${F.bubble.windows.includes('sport') ? W.q2sport : W.q2kept(keptPhrase(F.bubble.windows))}`; }
// question 3: the other notice, made so that it differs from the child's in one thing only
export function notices(F) { const mine = F.fake.q3; if (!mine) return null; const n = mine.cards.length, mineProof = mine.cards.some(isProof);
  const otherCards = (mineProof ? NOT_PROOF : PROOF).slice(0, n), r = fake({ checksBeforePause: (mine.setOff - 40) / 20, cards: otherCards, says: 'not true' });
  const other = { says: 'not true', cards: otherCards, setOff: r.setOff, believed: r.believed };
  const mineBetter = mine.believed < other.believed;
  return { mine: { ...mine, marks: marksOf(mine.setOff, mine.believed) }, other: { ...other, marks: marksOf(other.setOff, other.believed) }, mineBetter,
    ask: mineBetter ? W.q3mine : W.q3other, yes: mineBetter ? W.q3yesMine(sourcesOf(mine.cards)) : W.q3yesOther(sourcesOf(otherCards)) }; }
// Florence's two plans of Go Viral!, with their three counts
export const planCounts = () => ({ share: viral(PLANS.share), room: viral(PLANS.room) });
export const countLines = (c) => [`Outside the ropes: ${c.outside}`, `Fans who missed Luna Loop: ${c.missed}`, `Places with nobody watching: ${c.nobody} of 15`];   // as in Go Viral!

// ---- the ready-made record, for a picture only (the ?at= addresses use it when the device holds no record) ---------------------------------------------
export const READY = {
  emblem: 'kite',
  lineup: { actions: Array.from({ length: 17 }, () => ({ act: 'littleStage', kind: 'music', did: 'more' })), jars: { music: 9, games: 1, food: 2, sport: 0, making: 3 } },
  routes: { wren: { route: ['potteryWheel', 'badgeBench', 'ukuleleTree', 'noodleCart'], first: { smiles: 4 }, last: { smiles: 11 } }, ines: { route: ['pizzaWheel', 'noodleCart', 'ukuleleTree', 'iceLollyLab'], last: { smiles: 12, sat: null } }, tariq: {} },
  bubble: { wheel: 2, windows: ['sport'], first: { smiles: 9, found: null }, last: { smiles: 18, found: 'Climbing Wall' }, tries: [] },
  viral: { order: ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'], megaphone: 'quiet', lunaStage: 'little', secondShow: true, askedFlorence: true, first: { outside: 90, missed: 60, nobody: 15 }, last: { outside: 0, missed: 0, nobody: 0 }, tries: [{}, {}, {}, {}] },
  fake: { notice: { says: 'not true', cards: ['programme', 'radio'] }, first: { setOff: 40, believed: 10 }, last: { setOff: 40, believed: 10 }, tries: [{ checks: 0, cards: ['programme', 'radio'], says: 'not true', setOff: 40, believed: 10 }] },
};
export const STEPS = ['opening', 'lineup', 'routes', 'bubble', 'viral', 'fake'];
