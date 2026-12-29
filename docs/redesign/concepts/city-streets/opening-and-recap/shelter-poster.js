// What the Mission Debrief and Florence's three questions say and show in City Streets (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 2; built on 7 Dec 2026).
// The shared code in ../../debrief/debrief.js runs the board and the questions; this file makes their content from the record "citystreets.v1" that the parts
// write, and draws the board as a poster in the glass case of a bus shelter, with a teal top rail, two grey posts and the Goal frame with its lamp.
// Nothing here counts or adds up anything the child answered.
// The sentences of the Mission Debrief are placeholders from the plan, used word for word. Florence's three questions were rethought on 10 Dec 2026
// (../QUIZ-RETHINK.md), and every sentence of the questions, the answers, the hints and her replies is from ../QUIZ-WORDS.md, word for word.
// The part of a sentence made from the record is left out when the record does not hold it, and a part that was not played gets the dashed card
// "You did not play ... this time." on the debrief, and the same sentence as plain words above the evidence of a question.
import { cardPic, pic as goalArt, WORDS } from './common.js';
import { iconEl } from '../shuttle-test/icons.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], num = (n) => NUM[n] || String(n);
const low = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);
// the names of the parts, as the whole game names them, for the dashed card of a part that was not played
export const PART = { goal: 'The town opens', detective: 'Traffic Detective', route: 'Plan the Bus Route', street: 'Redesign the Street', shuttle: 'The Shuttle Test', rush: 'Morning Rush' };
const notPlayed = (k) => ({ empty: true, text: `You did not play ${PART[k]} this time.` });

// ---- the record: only what the parts really wrote. A field that is missing or malformed counts as a part that was not played ------------------------------
const KINDS = ['cars', 'bus', 'bikes', 'trees', 'parking', 'walking'], list = (a) => (Array.isArray(a) ? a.map(String) : null);
export function facts(rec) { rec = rec && typeof rec === 'object' ? rec : {};
  const goal = ['cars', 'bus', 'crossing'].includes(rec.goal) ? rec.goal : null;
  const route = rec.route && Array.isArray(rec.route.stops) && rec.route.stops.length ? { stops: list(rec.route.stops), servesFarHomes: !!rec.route.servesFarHomes } : null;
  const street = Array.isArray(rec.street) && rec.street.length === 6 && rec.street.every((k) => KINDS.includes(k)) ? rec.street : null;
  const shuttle = rec.shuttle && Array.isArray(rec.shuttle.passed) ? { passed: list(rec.shuttle.passed), notPassed: list(rec.shuttle.notPassed) || [], untested: list(rec.shuttle.untested) || [] } : null;
  const rush = rec.rush && typeof rec.rush.change === 'string' && rec.rush.change ? { change: rec.rush.change, concert: list(rec.rush.concert) || [] } : null;
  const detective = rec.detective && Array.isArray(rec.detective.asked) ? { asked: rec.detective.asked.filter((w) => ['cars', 'vehicles', 'people'].includes(w)) } : null;
  // 10 Dec 2026: every goal tried in the opening and what it did to the street (opening.js, finish). Kept only when every result is whole; an older record has none
  const goals = (() => { const g = rec.goals; if (!g || typeof g !== 'object' || !Array.isArray(g.tried) || !g.tried.length || !g.results || typeof g.results !== 'object') return null;
    const tried = g.tried.filter((id) => ['cars', 'bus', 'crossing'].includes(id)); if (tried.length !== g.tried.length || new Set(tried).size !== tried.length) return null;
    const whole = (v) => Number.isInteger(v) && v >= 0, results = {};
    for (const id of tried) { const r = g.results[id]; if (!r || !whole(r.cars) || !whole(r.crossed) || !whole(r.waiting) || !(r.busMin === null || Number.isInteger(r.busMin))) return null;
      results[id] = { cars: r.cars, busMin: r.busMin, crossed: r.crossed, waiting: r.waiting }; }
    return { tried, results }; })();
  return { goal, goals, route, street, shuttle, rush, detective };
}
// the ready-made records for checking (?record=sample and ?record=poor). The sample is the whole game's own ready-made record (../game/game.js, READY) with the
// words that Traffic Detective's play script asks for. The poor record is a child who changed nothing and tried nothing twice.
// goals are the results of real plays of the opening (10 Dec 2026; the same on three plays): the sample tried all three goals, the poor record cars and the bus
const OPENED = { cars: { cars: 52, busMin: null, crossed: 0, waiting: 11 }, bus: { cars: 33, busMin: 1, crossed: 0, waiting: 11 }, crossing: { cars: 20, busMin: 3, crossed: 11, waiting: 0 } };
export const SAMPLE = {
  goal: 'crossing', goals: { tried: ['cars', 'bus', 'crossing'], results: { ...OPENED } }, detective: { asked: ['cars', 'vehicles', 'people'] },
  route: { stops: ['Shops', 'School', 'Crossroads', 'Far homes', 'Offices'], servesFarHomes: true },
  street: ['walking', 'trees', 'cars', 'cars', 'bus', 'walking'],
  shuttle: { passed: ['clear', 'rain', 'cones', 'cyclist', 'dog', 'crossing', 'dark', 'dog+dark', 'cyclist+rain'], notPassed: [], untested: ['fog', 'snow', 'ice'] },
  rush: { change: 'A second bus stop at the far homes', concert: ['Straight to the far homes and back, a bus every three minutes', 'The park road is closed to cars for the evening', 'The shuttles take people who cannot walk far'] } };
export const POOR = {
  goal: 'cars', goals: { tried: ['cars', 'bus'], results: { cars: OPENED.cars, bus: OPENED.bus } }, detective: { asked: ['cars'] },
  route: { stops: ['Shops', 'Crossroads', 'Offices'], servesFarHomes: false },
  street: ['walking', 'parking', 'cars', 'cars', 'parking', 'walking'],
  shuttle: { passed: ['clear', 'cones', 'cyclist'], notPassed: ['rain', 'dog', 'crossing', 'dark'], untested: ['fog', 'snow', 'ice'] },
  rush: { change: 'Longer green lights on Cross Street', concert: [] } };

// ---- small pictures made from the record ---------------------------------------------------------------------------------------------------------------
// Pictures are given as HTML (canvases turned into images), so that the enlarged view of a card can show them again
const img = (c, cls = '') => `<img class="${cls}" alt="" src="${c.toDataURL()}" style="width:${c.style.width}${c.style.height ? `;height:${c.style.height}` : ''}">`;
const SHORT = { cars: 'Cars', bus: 'Bus lane', bikes: 'Cycle lane', trees: 'Trees', parking: 'Parking', walking: 'Walking' };
// Cross Street as six bands, from the northern shops to the southern shops, in the colours the street has in the scene
const streetPic = (street) => `<span class="cs-street">${street.map((k) => `<span class="cs-lane k-${k}"><b>${esc(SHORT[k])}</b></span>`).join('')}</span>`;
// the shuttle's tests in three groups, each tile drawn with the Shuttle Test's own small pictures
const ICON = { clear: 'sun', rain: 'rain', cones: 'cone', cyclist: 'bike', dog: 'dog', crossing: 'cross', dark: 'moon', fog: 'fog', snow: 'snow', ice: 'ice' };
const iconsOf = (id) => String(id).split('+').map((k) => ICON[k]).filter(Boolean);
const tile = (id, size) => { const ic = iconsOf(id); if (!ic.length) return ''; return `<span class="cs-tile${ic.length > 1 ? ' is-mix' : ''}">${img(iconEl(ic, ic.length > 1 ? size * 1.5 : size, size * 0.8))}</span>`; };
const GROUPS = [['passed', 'Passed'], ['notPassed', 'Did not pass'], ['untested', 'Not tested']];
// Many tests (a child who tested every mix) would make the card taller than the board, so the tiles get smaller.
const cardTile = (sh) => { const n = sh.passed.length + sh.notPassed.length + sh.untested.length; return n > 18 ? 16 : n > 12 ? 18 : 24; };
const testsPic = (sh, size = 28) => `<span class="cs-tests">${GROUPS.filter(([k]) => k !== 'notPassed' || sh[k].length).map(([k, name]) => `<span class="cs-group g-${k}"><small>${esc(name)}</small><span class="cs-tiles">${sh[k].map((id) => tile(id, size)).join('')}</span></span>`).join('')}</span>`;
// the bus route as a line with its stops
const routePic = (stops) => `<span class="cs-route">${stops.map((n) => `<span class="cs-stop"><i></i><b>${esc(n)}</b></span>`).join('')}</span>`;
// the far homes, with or without a bus stop beside them
const farPic = (served) => `<svg class="cs-far" viewBox="0 0 220 96" aria-hidden="true"><rect x="0" y="80" width="220" height="16" fill="#8d93a0"/><rect x="0" y="74" width="220" height="7" fill="#f0e2c6"/>
  ${[[14, '#d2553a'], [58, '#e9ad1c'], [102, '#3f78b5']].map(([x, c]) => `<rect x="${x}" y="44" width="34" height="30" fill="#f6e1bd" stroke="#1f2a44" stroke-width="2.5"/><path d="M${x - 5} 46 L${x + 17} 26 L${x + 39} 46 Z" fill="${c}" stroke="#1f2a44" stroke-width="2.5" stroke-linejoin="round"/><rect x="${x + 13}" y="56" width="9" height="18" fill="#1f2a44"/>`).join('')}
  ${served ? '<rect x="160" y="22" width="5" height="54" fill="#2f3a55"/><rect x="148" y="12" width="30" height="18" rx="5" fill="#16a3a3" stroke="#1f2a44" stroke-width="2.5"/><rect x="154" y="17" width="18" height="3.5" rx="1.5" fill="#fff"/><rect x="154" y="23" width="12" height="3.5" rx="1.5" fill="#fff"/><g class="cs-farbus"><rect x="176" y="56" width="40" height="22" rx="4" fill="#16a3a3" stroke="#1f2a44" stroke-width="2.5"/><rect x="181" y="60" width="9" height="7" fill="#cfe9f4"/><rect x="193" y="60" width="9" height="7" fill="#cfe9f4"/><rect x="205" y="60" width="8" height="7" fill="#cfe9f4"/><circle cx="186" cy="79" r="4" fill="#1f2a44"/><circle cx="207" cy="79" r="4" fill="#1f2a44"/></g>'
    : '<rect x="150" y="30" width="40" height="40" rx="6" fill="none" stroke="#5a6072" stroke-width="3" stroke-dasharray="6 5"/><path d="M196 77 H216" stroke="#5a6072" stroke-width="3" stroke-dasharray="3 5"/>'}</svg>`;
// the goal card the child gave Florence in the opening
const goalPic = (id, w = 120) => img(cardPic(id, w), 'cs-goal');
// the change the child kept in the morning rush, on a paper slip, and the concert settings when there are any
const rushPic = (rush, big) => `<span class="cs-slips"><span class="cs-slip"><b>${esc(rush.change)}</b></span>${big && rush.concert.length ? `<span class="cs-slip is-concert">${rush.concert.map((c) => `<b>${esc(c)}</b>`).join('')}</span>` : ''}</span>`;

// ---- the Mission Debrief: three headings, always in this order ------------------------------------------------------------------------------------------------
// say gives the closing's own sentences for the street and the shuttle, so that the board and the ride home say the same thing
export function columns(D, say) { const a = [], b = [], c = [];
  // What happened: Cross Street as the child laid it out, and the shuttle's tests
  a.push(D.street ? { id: 'street', pic: streetPic(D.street), text: say.street() } : notPlayed('street'));
  a.push(D.shuttle ? { id: 'shuttle', pic: testsPic(D.shuttle, cardTile(D.shuttle)), big: testsPic(D.shuttle, 40), text: say.shuttle() } : notPlayed('shuttle'));
  // The important trade-off: more stops reach more people, but each stop makes the ride longer
  if (D.route) { const n = D.route.stops.length;
    b.push({ id: 'stops', pic: routePic(D.route.stops), text: `Your bus route has ${num(n)} stop${n === 1 ? '' : 's'}. More stops reach more people,` },
      { id: 'far', pic: farPic(D.route.servesFarHomes), text: `and each stop makes the ride longer. Your route ${D.route.servesFarHomes ? 'reaches' : 'does not reach'} the far homes.` }); }
  else b.push(notPlayed('route'));
  // What you did: the goal of the morning, and the change kept in the morning rush
  c.push(D.goal ? { id: 'goal', pic: goalPic(D.goal, 104), big: goalPic(D.goal, 220), text: `This morning you gave Florence one goal: ${low(WORDS[D.goal])}.` } : notPlayed('goal'));
  c.push(D.rush ? { id: 'rush', pic: rushPic(D.rush, false), big: rushPic(D.rush, true), text: `In the morning rush you made one change: ${low(D.rush.change)}.${D.rush.concert.length ? ' When the concert came, you changed the plan again.' : ''}` } : notPlayed('rush'));
  return [{ key: 'happened', heading: 'What happened', cards: a }, { key: 'tradeoff', heading: 'The important trade-off', cards: b, join: b.length > 1 ? 'but' : '' }, { key: 'did', heading: 'What you did', cards: c }]; }

// ---- pictures for the three questions --------------------------------------------------------------------------------------------------------------------------
// Rethought on 10 Dec 2026 (../QUIZ-RETHINK.md, sections 2 and 3). Every sentence is from ../QUIZ-WORDS.md, word for word; the item numbers are that file's
const goalWords = (id) => `“${WORDS[id]}”`;
const minute = (m) => `8:0${m}`;
// plays one small movement on one thing after a delay in seconds
const play = (t, cls, delay) => { if (!t) return; t.classList.remove(cls); void t.getBoundingClientRect(); t.style.animationDelay = `${delay}s`; t.classList.add(cls); };
const note = (text) => (text ? `<p class="cs-qnote">${esc(text)}</p>` : '');

// Question 1: the opening's own results, one row for each goal the child tried, in the order tried (items 2 and 3)
const ABOVE = { 1: 'This is the same street, from 8:00 to 8:05, with the goal you tried.', 2: 'This is the same street, from 8:00 to 8:05, with each of the two goals you tried.', 3: 'This is the same street, from 8:00 to 8:05, with each of the three goals you tried.' };
const ABOVE_READY = 'This is the same street, from 8:00 to 8:05, with each of the three goals in the rows.';   // the rows are the ready-made ones, not this child's own (NEW-WORDS.md)
const carsLine = (n) => (n === 0 ? 'No cars got through.' : n === 1 ? '1 car got through.' : `${n} cars got through.`);
const busLine = (m) => (m === null ? 'The bus was still waiting at 8:05.' : `The bus got across at ${minute(m)}, ${m <= 2 ? 'on time' : 'late'}.`);
const footLine = (n, m) => `${n === 0 ? 'Nobody on foot crossed,' : n === 1 ? '1 person on foot crossed,' : `${n} people on foot crossed,`} ${m === 0 ? 'and nobody was still waiting.' : m === 1 ? 'and 1 was still waiting.' : `and ${m} were still waiting.`}`;
// the waiting row: a goal tried, other than "People cross safely", under which people on foot were still waiting ("Cars go faster" first). The crossing row: a goal
// tried under which fewer were still waiting ("People cross safely" first). Without both, there is nothing for the question to stand on
function rowsOf(goals) { if (!goals) return null; const r = goals.results;
  const waiting = ['cars', 'bus'].find((g) => goals.tried.includes(g) && r[g].waiting > 0); if (!waiting) return null;
  const fewer = goals.tried.filter((g) => r[g].waiting < r[waiting].waiting); if (!fewer.length) return null;
  return { goals, waiting, crossing: fewer.includes('crossing') ? 'crossing' : fewer[0] }; }
// 11 Dec 2026: the goal in a row cannot be pressed, so it is shown as the card's own small picture with its words under it as plain words (CLICKABLE-AND-CLUTTER.md,
// section 2): no yellow, no dark edge, no box. The pressable goal cards of the opening keep their card look
const rowCard = (g) => `<span class="cs-rowcard">${img(goalArt(g, 96))}<span class="cs-rowname">${esc(WORDS[g])}</span></span>`;
const rowsPic = (R, gap) => `<div class="cs-q1">${note(gap)}<p class="cs-above">${esc(R.ready ? ABOVE_READY : ABOVE[R.goals.tried.length])}</p><div class="cs-rows">${R.goals.tried.map((g) => { const r = R.goals.results[g];
  return `<div class="cs-row" data-row="${g}">${rowCard(g)}<span class="cs-rowsay"><span>${esc(carsLine(r.cars))}</span><span>${esc(busLine(r.busMin))}</span><span class="cs-foot">${esc(footLine(r.crossed, r.waiting))}</span></span></div>`; }).join('')}</div></div>`;

// Question 2: the vehicles at 8 o'clock as Traffic Detective draws them, with the people inside them as heads in the windows: 11 cars with one person and 3 with two
// (17), the bus with twenty windows and one person in each (20), and the van with one. The people step out after the answer Florence was looking for
const INK = '#1f2a44', head = (x, y, r = 5.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f1c9a0" stroke="${INK}" stroke-width="1.6"/>`;
const TWO = [1, 6, 10];   // the three cars with two people in them
const carAt = (x, y, heads) => `<rect x="${x}" y="${y + 13}" width="64" height="19" rx="6" fill="#5c6675" stroke="${INK}" stroke-width="2.5"/><rect x="${x + 11}" y="${y}" width="40" height="17" rx="5" fill="#cfe3f2" stroke="${INK}" stroke-width="2.2"/>
  ${heads >= 1 ? head(x + 21, y + 9) : ''}${heads >= 2 ? head(x + 40, y + 9) : ''}<circle cx="${x + 14}" cy="${y + 33}" r="5" fill="${INK}"/><circle cx="${x + 50}" cy="${y + 33}" r="5" fill="${INK}"/>`;
const carsSvg = (people) => `<svg class="cs-cars" viewBox="0 0 518 84" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => carAt(2 + (i % 7) * 74, 4 + Math.floor(i / 7) * 42, people ? (TWO.includes(i) ? 2 : 1) : 0)).join('')}</svg>`;
const busSvg = (people, cls = 'cs-bus') => `<svg class="${cls}" viewBox="0 0 360 100" aria-hidden="true"><rect x="4" y="4" width="352" height="80" rx="10" fill="#16a3a3" stroke="${INK}" stroke-width="3"/><rect x="4" y="40" width="352" height="6" fill="#fff8ea"/>
  ${[12, 50].map((y) => Array.from({ length: 10 }, (_, i) => `<rect x="${20 + i * 33}" y="${y}" width="28" height="24" rx="3" fill="#cfe9f4" stroke="${INK}" stroke-width="1.6"/>${people ? head(34 + i * 33, y + 14, 6) : ''}`).join('')).join('')}
  <circle cx="64" cy="88" r="9" fill="${INK}"/><circle cx="296" cy="88" r="9" fill="${INK}"/></svg>`;
const vanSvg = (people, cls = 'cs-van') => `<svg class="${cls}" viewBox="0 0 130 70" aria-hidden="true"><rect x="4" y="12" width="120" height="44" rx="8" fill="#f1ece0" stroke="${INK}" stroke-width="2.5"/><rect x="4" y="40" width="120" height="6" fill="#f08a1c"/>
  <rect x="90" y="18" width="26" height="18" rx="3" fill="#cfe9f4" stroke="${INK}" stroke-width="1.6"/>${people ? head(103, 28, 5.6) : ''}<circle cx="28" cy="60" r="7" fill="${INK}"/><circle cx="100" cy="60" r="7" fill="${INK}"/></svg>`;
// a row of small people, who step out one after another from start seconds on
const folk = (n, start) => `<svg class="cs-folk" viewBox="0 0 ${n * 11 + 2} 26" style="width:${n * 11 + 2}px" aria-hidden="true">${Array.from({ length: n }, (_, i) => { const c = ['#2e6fb5', '#c2408a', '#2e9b5a', '#d9482f', '#7a55b8', '#b9781c'][i % 6], x = 6 + i * 11;
  return `<g class="cs-tiny" style="--d:${(start + i * 0.04).toFixed(2)}s"><circle cx="${x}" cy="6" r="4" fill="${c}"/><rect x="${x - 4.5}" y="11" width="9" height="13" rx="2.5" fill="${c}"/></g>`; }).join('')}</svg>`;
const group2 = (g, svg, label, n, start, count) => `<div class="cs-vg" data-g="${g}">${svg}<div class="cs-vl"><b>${esc(label)}</b></div><div class="cs-folkline">${folk(n, start)}<b class="cs-pc" style="--d:${(start + n * 0.04 + 0.1).toFixed(2)}s">${esc(count)}</b></div></div>`;
const vehiclesPic = (gap) => `<div class="cs-q2">${note(gap)}<div class="cs-vtop">${group2('bus', busSvg(true), '1 bus', 20, 0, '20 people')}${group2('van', vanSvg(true), '1 van', 1, 2.1, '1 person')}</div>
  ${group2('cars', carsSvg(true), '14 cars', 17, 1.0, '17 people')}</div>`;
// the three answer cards: the bus, a small group of cars and the van, without people
const carsCard = `<svg class="cs-count" viewBox="0 0 160 84" aria-hidden="true">${[0, 1, 2, 3].map((i) => carAt(4 + (i % 2) * 80, 4 + Math.floor(i / 2) * 42, 0)).join('')}</svg>`;

// Question 3: the child's test tiles in their three groups, with the Shuttle Test's own names under them (shuttle-test/game.js, SIT and mixName), and the three
// situations that are never run, named as QUIZ-WORDS.md item 25 gives them
const NAME = { clear: 'Clear road', rain: 'Rain', cones: 'Roadworks', cyclist: 'Cyclist', dog: 'Dog', crossing: 'School crossing', dark: 'Darkness', fog: 'Fog', snow: 'Snow', ice: 'Ice' };
const tileName = (id) => { const [t, w] = String(id).split('+'); if (!w) return NAME[t] || ''; return NAME[t] && (w === 'rain' || w === 'dark') ? `${NAME[t]} ${w === 'rain' ? 'in rain' : 'in the dark'}` : ''; };
// With 12 tiles or fewer every tile is named. With more, the tiles under "Not tested" are named, and the others only where the names fit at 14 pixels or more
const NAME_ALL_ABOVE_12 = true;
const namedTile = (id, size, named) => { const t = tile(id, size); return t ? `<span class="cs-nt" data-id="${esc(id)}">${t}${named && tileName(id) ? `<span class="cs-tname">${esc(tileName(id))}</span>` : ''}</span>` : ''; };
const testsNamed = (sh, size) => { const all = sh.passed.length + sh.notPassed.length + sh.untested.length <= 12 || NAME_ALL_ABOVE_12;
  return `<span class="cs-tests">${GROUPS.filter(([k]) => k !== 'notPassed' || sh[k].length).map(([k, name]) => `<span class="cs-group g-${k}"><small>${esc(name)}</small><span class="cs-tiles">${sh[k].map((id) => namedTile(id, size, all || k === 'untested')).join('')}</span></span>`).join('')}</span>`; };

// ---- Florence's three questions -------------------------------------------------------------------------------------------------------------------------------
export function questions(D) {
  // Question 1 (items 2 to 10). Without a record that holds the rows (the opening not played, or played before the opening wrote them), the rows are the sample's
  const own = rowsOf(D.goals), R = own || { ...rowsOf(SAMPLE.goals), ready: true }, crossW = goalWords(R.crossing), crossed = R.goals.results[R.crossing].crossed;
  const q1 = { ask: `When my goal was ${goalWords(R.waiting)}, people on foot were still waiting at 8:05. Why were they still waiting?`, kind: 'words',
    evidence: { pic: rowsPic(R, D.goal ? '' : notPlayed('goal').text),
      move: (el) => [R.waiting, R.crossing].forEach((g, k) => { play(el.querySelector(`[data-row="${g}"] .cs-rowcard`), 'cs-hop', k * 0.45); play(el.querySelector(`[data-row="${g}"] .cs-foot`), 'cs-under', 1.1 + k * 0.8); }) },
    answers: [{ text: 'Because there were too many cars on the street.' }, { text: 'Because the five minutes were too short to finish.' }, { text: 'Because the goal said nothing about people on foot.' }], right: 2,
    yes: () => `Yes. I did exactly what the goal said, and it named only ${R.waiting === 'cars' ? 'cars' : 'the bus'}. With ${crossW}, on the same street, ${crossed === 1 ? '1 person' : `${crossed} people`} on foot crossed. ${D.goal ? `You chose ${goalWords(D.goal)} for me to start with. ` : ''}On the goal board, you were able to give the town more than one goal.`,
    clue: `Look at the row for ${crossW}. The cars and the five minutes were the same there, so what was different?`,
    hint: (i) => (i === 0 ? `The street had the same cars every time. Look at what the people on foot did with ${crossW}.` : `Every row is the same five minutes, from 8:00 to 8:05. Look at what the people on foot did with ${crossW}.`) };
  // Question 2 (items 11 to 18). The numbers are fixed in the game, so the picture is the same for every child
  const asked = D.detective ? D.detective.asked : [], last = asked[asked.length - 1];
  const mine = asked.includes('people') ? 'You asked me to count the people, and then my map showed all 20 on the bus.' : last === 'vehicles' ? 'You asked me to count the vehicles. I counted exactly that, so my map showed the bus as one.' : last === 'cars' ? 'You asked me to count the cars. I counted exactly that, so my map did not show the bus at all.' : '';
  const q2 = { ask: 'At 8:00 there were 14 cars, 1 bus and 1 van. Which of them carried the most people?', kind: 'pictures',
    evidence: { pic: vehiclesPic(D.detective ? '' : notPlayed('detective').text), move: (el) => { slide(el, '.cs-tiny', 'cs-out'); el.querySelectorAll('.cs-pc').forEach((c) => c.classList.add('is-on')); } },
    answers: [{ text: 'The 1 bus', pic: busSvg(false, 'cs-count') }, { text: 'The 14 cars', pic: carsCard }, { text: 'The 1 van', pic: vanSvg(false, 'cs-count') }], right: 0,
    yes: () => `Yes. The 1 bus carried 20 people, and the 14 cars carried 17. When I count vehicles, the bus counts as one, the same as one car.${mine ? ` ${mine}` : ''}`,
    clue: 'Do not count the vehicles. Count the heads in the windows.',
    hint: (i) => (i === 1 ? 'There are 14 cars, but most of them carry one person. Count the heads on the bus.' : 'The van has one person in it. Look for the windows that are all full.') };
  // Question 3 (items 19 to 25). Without the Shuttle Test, the tiles are the sample's and the reply leaves out the child's numbers
  const sh = D.shuttle || SAMPLE.shuttle, n = sh.passed.length, k = sh.notPassed.length;
  const nums = !D.shuttle || (!n && !k) ? '' : !k ? (n === 1 ? 'The shuttle passed 1 of your tests, and that test was not in fog.' : `The shuttle passed ${n} of your tests, and none of them was in fog.`)
    : !n ? `The shuttle did not pass ${k} of your tests, and none of them was in fog.` : `The shuttle passed ${n} of your tests and did not pass ${k}, and none of them was in fog.`;
  const q3 = { ask: 'Tomorrow morning is foggy. What do your tests tell us about the shuttle in fog?', kind: 'words',
    evidence: { pic: `<div class="cs-q3">${note(D.shuttle ? '' : notPlayed('shuttle').text)}${testsNamed(sh, 40)}</div>`,
      move: (el) => [...el.querySelectorAll('.g-untested .cs-nt')].sort((a, b) => (b.dataset.id === 'fog') - (a.dataset.id === 'fog')).forEach((t, i) => play(t.querySelector('.cs-tile'), 'cs-tip', i ? 0.5 + i * 0.22 : 0)) },
    answers: [{ text: 'It will drive safely in fog, because it passed the other tests.' }, { text: 'We do not know yet, because the shuttle has not been tested in fog.' }, { text: 'It will not drive safely in fog, because it did not pass in fog.' }], right: 1,
    yes: () => ['Yes. Fog is under “Not tested”.', nums, 'Each new situation needs its own test. I can only report what the tests showed.'].filter(Boolean).join(' '),
    clue: 'Find the fog tile. Which group is it in?',
    hint: (i) => (i === 0 ? 'A pass in the rain tells us about rain. Is fog among the tiles the shuttle passed?' : k ? 'Look under “Did not pass”. Is fog there?' : 'Nobody has seen the shuttle in fog. Which group is the fog tile in?') };
  return [q1, q2, q3]; }
// plays a small movement on the things in the evidence, one after another
function slide(el, sel, cls) { el.querySelectorAll(sel).forEach((t, k) => { t.classList.remove(cls); void t.getBoundingClientRect(); if (!t.style.getPropertyValue('--d')) t.style.animationDelay = `${k * 0.18}s`; t.classList.add(cls); }); }

// ---- the bus shelter: the poster sits in its glass case, under a teal top rail, on two grey posts. The Goal frame hangs from the rail with its lamp -----------
// The rail, the posts, the "Bus stop" flag and the Goal frame are only alive (data-toy): they wobble under the pointer and hop when clicked, with the soft note,
// and look like nothing that can be pressed. lamp(colour) sets the Goal frame's lamp
// plain (11 Dec 2026, the question screens): the goal is only alive there, so it is shown as in question 1's rows, its small picture on the cream ground with
// its words in ink under it, with no yellow (CLICKABLE-AND-CLUTTER.md); the Mission Debrief's frame keeps the card
const gfCard = (goal, plain) => (!goal ? '<i class="cs-gfempty"></i>' : plain ? `${img(goalArt(goal, 72))}<span class="cs-rowname">${esc(WORDS[goal])}</span>` : goalPic(goal, 58));
const goalFrame = (goal, plain = false) => `<span class="cs-gf" data-toy><span class="cs-gfcard${plain && goal ? ' is-plain' : ''}">${gfCard(goal, plain)}</span><i class="cs-lamp"></i></span>`;
export const shelter = (goal) => (sheet) => { const s = document.createElement('div'); s.className = 'cs-shelter';
  s.innerHTML = `<div class="cs-posts"><i data-toy></i><i data-toy></i></div><div class="cs-rail" data-toy><span class="cs-flag" data-toy>Bus stop</span></div>${goalFrame(goal)}`;
  sheet.classList.add('cs-poster'); const glass = document.createElement('div'); glass.className = 'cs-glass'; glass.append(sheet); s.append(glass); return s; };
// the same Goal frame over a question's evidence, which also sits in the glass case
export const questionCase = (scr, goal) => { const ev = scr.querySelector('.dq-ev'); if (!ev) return; ev.insertAdjacentHTML('afterbegin', `<span class="cs-evrail"></span>${goalFrame(goal, true)}`); };
export const lamp = (root, colour) => { for (const l of root.querySelectorAll('.cs-lamp')) { l.className = `cs-lamp is-${colour}`; } };
