// What the Mission Debrief and Florence's three questions say and show in City Streets (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 2; built on 7 Dec 2026).
// The shared code in ../../debrief/debrief.js runs the board and the questions; this file makes their content from the record "citystreets.v1" that the parts
// write, and draws the board as a poster in the glass case of a bus shelter, with a teal top rail, two grey posts and the Goal frame with its lamp.
// Nothing here counts or adds up anything the child answered.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan, used word for word. The part of a sentence made from the record is left out when the record does not hold it,
// and a part that was not played gets the dashed card "You did not play ... this time."
import { cardPic, WORDS } from './common.js';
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
  return { goal, route, street, shuttle, rush, detective };
}
// the ready-made records for checking (?record=sample and ?record=poor). The sample is the whole game's own ready-made record (../game/game.js, READY) with the
// words that Traffic Detective's play script asks for. The poor record is a child who changed nothing and tried nothing twice
export const SAMPLE = {
  goal: 'crossing', detective: { asked: ['cars', 'vehicles', 'people'] },
  route: { stops: ['Shops', 'School', 'Crossroads', 'Far homes', 'Offices'], servesFarHomes: true },
  street: ['walking', 'trees', 'cars', 'cars', 'bus', 'walking'],
  shuttle: { passed: ['clear', 'rain', 'cones', 'cyclist', 'dog', 'crossing', 'dark', 'dog+dark', 'cyclist+rain'], notPassed: [], untested: ['fog', 'snow', 'ice'] },
  rush: { change: 'A second bus stop at the far homes', concert: ['Straight to the far homes and back, a bus every three minutes', 'The park road is closed to cars for the evening', 'The shuttles take people who cannot walk far'] } };
export const POOR = {
  goal: 'cars', detective: { asked: ['cars'] },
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
// a person as Traffic Detective draws its five people: a block figure in the clothes that tell the five apart (things.js, WHO), never by a name
const FIG = { driver: ['#2e9b5a', '#4a556e', '#5a3a26'], child: ['#e0503a', '#2b3a55', '#3a2a1a', 'cap'], parent: ['#8a5fc2', '#2b3a55', '#1f1a16'], nurse: ['#7fd0c8', '#5fb5ad', '#d8b08a', 'hat'], rider: ['#c2408a', '#5a3a6a', '#e9e6df'], van: ['#f08a1c', '#3a3f52', '#1f1a16', 'dark'] };
const figure = (x, kind, h = 64) => { const [shirt, legs, hair, top] = FIG[kind], u = h / 64, X = (v) => x + v * u, Y = (v) => 70 - h + v * u;
  return `<g class="cs-fig"><rect x="${X(-7)}" y="${Y(40)}" width="${6 * u}" height="${24 * u}" fill="${legs}"/><rect x="${X(1)}" y="${Y(40)}" width="${6 * u}" height="${24 * u}" fill="${legs}"/><rect x="${X(-10)}" y="${Y(18)}" width="${20 * u}" height="${24 * u}" rx="${3 * u}" fill="${shirt}" stroke="#1f2a44" stroke-width="2"/>
    <rect x="${X(-7)}" y="${Y(2)}" width="${14 * u}" height="${15 * u}" rx="${2 * u}" fill="#f1c9a0" stroke="#1f2a44" stroke-width="2"/><rect x="${X(-7)}" y="${Y(1)}" width="${14 * u}" height="${5 * u}" fill="${hair}"/>
    ${top === 'cap' ? `<rect x="${X(-8)}" y="${Y(-2)}" width="${16 * u}" height="${5 * u}" fill="#3f78b5"/>` : top === 'hat' ? `<rect x="${X(-8)}" y="${Y(-3)}" width="${16 * u}" height="${6 * u}" fill="#ffffff" stroke="#1f2a44" stroke-width="1.5"/>` : top === 'dark' ? `<rect x="${X(-8)}" y="${Y(-2)}" width="${16 * u}" height="${5 * u}" fill="#1f2a44"/>` : ''}
    <rect x="${X(-4)}" y="${Y(8)}" width="${2 * u}" height="${2 * u}" fill="#1f2a44"/><rect x="${X(2)}" y="${Y(8)}" width="${2 * u}" height="${2 * u}" fill="#1f2a44"/></g>`; };
const FIVE = [['driver', ['driver']], ['walk', ['child', 'parent']], ['nurse', ['nurse']], ['rider', ['rider']], ['van', ['van']]];
const FIVE_NAMES = { driver: 'The driver', walk: 'The walk to school', nurse: 'The nurse', rider: 'The bus rider', van: 'The van driver' };
// the five people in a row, and the bus that the rider is on. The forty small people step out of the bus as the movement after the answer Florence was looking for
const fivePic = () => { let crowd = ''; for (let i = 0; i < 40; i++) { const c = ['#2e6fb5', '#c2408a', '#2e9b5a', '#d9482f', '#7a55b8', '#b9781c'][i % 6], x = 6 + (i % 20) * 11, y = 4 + Math.floor(i / 20) * 20;
    crowd += `<g class="cs-tiny" style="--d:${(i % 20) * 0.05 + Math.floor(i / 20) * 0.35}s"><circle cx="${x}" cy="${y + 4}" r="3.6" fill="${c}"/><rect x="${x - 4}" y="${y + 9}" width="8" height="9" rx="2.5" fill="${c}"/></g>`; }
  return `<div class="cs-five"><div class="cs-people">${FIVE.map(([id, who]) => `<span class="cs-who" data-who="${id}"><svg viewBox="0 0 ${who.length > 1 ? 56 : 36} 72" aria-hidden="true">${who.map((k, i) => figure(who.length > 1 ? 14 + i * 26 : 18, k, k === 'child' ? 48 : 64)).join('')}</svg><b>${esc(FIVE_NAMES[id])}</b></span>`).join('')}</div>
    <div class="cs-busrow"><svg class="cs-bigbus" viewBox="0 0 150 70" aria-hidden="true"><rect x="4" y="8" width="140" height="52" rx="8" fill="#16a3a3" stroke="#1f2a44" stroke-width="3"/><rect x="4" y="30" width="140" height="6" fill="#fff8ea"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${12 + i * 21}" y="14" width="15" height="12" fill="#cfe9f4"/><rect x="${12 + i * 21}" y="40" width="15" height="12" fill="#cfe9f4"/>`).join('')}<circle cx="30" cy="62" r="7" fill="#1f2a44"/><circle cx="118" cy="62" r="7" fill="#1f2a44"/></svg>
    <svg class="cs-crowd" viewBox="0 0 226 44" aria-hidden="true">${crowd}</svg></div></div>`; };
// the three answers of question 2, each drawn as Traffic Detective draws its counts on the noticeboard: grey cars, the teal bus and the van, or rows of people
const carIcon = (x, y) => `<rect x="${x}" y="${y}" width="34" height="17" rx="6" fill="#5c6675" stroke="#1f2a44" stroke-width="2.5"/><rect x="${x + 11}" y="${y + 3}" width="13" height="11" rx="3" fill="#cfe3f2"/>`;
const countPics = [
  `<svg class="cs-count" viewBox="0 0 200 80" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => carIcon(4 + i * 39, 14)).join('')}${[0, 1, 2, 3, 4].map((i) => carIcon(4 + i * 39, 48)).join('')}</svg>`,
  `<svg class="cs-count" viewBox="0 0 200 80" aria-hidden="true">${[0, 1, 2, 3].map((i) => carIcon(4 + i * 39, 10)).join('')}<rect x="4" y="42" width="110" height="32" rx="6" fill="#16a3a3" stroke="#1f2a44" stroke-width="2.5"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${12 + i * 20}" y="48" width="14" height="10" fill="#cfe9f4"/>`).join('')}<rect x="126" y="42" width="66" height="32" rx="6" fill="#f1ece0" stroke="#1f2a44" stroke-width="2.5"/><rect x="170" y="48" width="14" height="10" fill="#cfe9f4"/><rect x="126" y="60" width="66" height="5" fill="#f08a1c"/></svg>`,
  `<svg class="cs-count" viewBox="0 0 200 80" aria-hidden="true">${Array.from({ length: 30 }, (_, i) => { const c = ['#2e6fb5', '#c2408a', '#2e9b5a', '#d9482f', '#7a55b8', '#b9781c'][i % 6], x = 10 + (i % 10) * 19, y = 4 + Math.floor(i / 10) * 25; return `<circle cx="${x}" cy="${y + 5}" r="4.6" fill="${c}"/><rect x="${x - 5}" y="${y + 11}" width="10" height="11" rx="3" fill="${c}"/>`; }).join('')}</svg>` ];

// ---- Florence's three questions -------------------------------------------------------------------------------------------------------------------------------
const goalWords = (id) => `“${WORDS[id]}”`;
export function questions(D) {
  const others = ['cars', 'bus', 'crossing'].filter((g) => g !== D.goal);
  const q1 = { ask: D.goal ? `This morning you gave me one goal: ${low(WORDS[D.goal])}. What was missing from a goal like that?` : 'What was missing from a goal like that?', kind: 'words',
    evidence: { pic: `<div class="cs-q1">${D.goal ? `<span class="cs-mine">${goalPic(D.goal, 200)}</span>` : `<span class="cs-gap">${esc(notPlayed('goal').text)}</span>`}<span class="cs-others">${(D.goal ? others : ['cars', 'bus', 'crossing']).map((g) => `<span class="cs-other">${goalPic(g, 112)}</span>`).join('')}</span></div>`,
      move: (el) => slide(el, '.cs-other', 'cs-slide') },
    answers: [{ text: 'It looked at only one group of people.' }, { text: 'It was too hard for Florence to follow.' }, { text: 'It had too many words.' }], right: 0,
    yes: () => `Yes.${D.goal ? ` I worked towards ${goalWords(D.goal)} exactly as you asked.` : ''} The people that the goal did not mention were left out until you added them.`,
    hint: 'I followed the goal exactly. Think about who the goal did not mention.' };
  const askedPeople = !!(D.detective && D.detective.asked.includes('people'));
  const q2 = { ask: 'In Traffic Detective I could count cars, vehicles or people. Click the count that showed how the street worked for everyone.', kind: 'pictures',
    evidence: { pic: fivePic(), move: (el) => slide(el, '.cs-tiny', 'cs-out') },
    answers: [{ text: 'Count the cars', pic: countPics[0] }, { text: 'Count the vehicles', pic: countPics[1] }, { text: 'Count the people', pic: countPics[2] }], right: 2,
    yes: () => `Yes. A bus is one vehicle, but it carries many people. Counting people shows everyone's journey.${askedPeople ? ' You asked me to count people.' : ''}`,
    hint: 'A bus is one vehicle with forty people in it. Which count sees all forty?' };
  const sh = D.shuttle, n = sh ? sh.passed.length : 0, m = sh ? sh.untested.length : 0;
  const q3 = { ask: 'The shuttle passed on a clear road. Why was that not enough to say it was ready?', kind: 'words',
    evidence: { pic: `<div class="cs-q3">${sh ? testsPic(sh, 40) : `<span class="cs-gap">${esc(notPlayed('shuttle').text)}</span>`}</div>`, move: (el) => slide(el, '.g-untested .cs-tile', 'cs-tip') },
    answers: [{ text: 'It had only been tested in one kind of situation.' }, { text: 'The shuttle was too slow.' }, { text: 'One test is always wrong.' }], right: 0,
    yes: () => `Yes.${sh ? ` The shuttle passed ${n ? num(n) : 'none'} of your tests${m ? `, and ${num(m)} ${m === 1 ? 'situation is' : 'situations are'} still untested` : ''}.` : ''} Each new situation needs its own test.`,
    hint: 'Look at your tiles. Does a pass on a clear road tell you about the dark, or about a dog?' };
  return [q1, q2, q3]; }
// plays a small movement on the things in the evidence, one after another
function slide(el, sel, cls) { el.querySelectorAll(sel).forEach((t, k) => { t.classList.remove(cls); void t.getBoundingClientRect(); if (!t.style.getPropertyValue('--d')) t.style.animationDelay = `${k * 0.18}s`; t.classList.add(cls); }); }

// ---- the bus shelter: the poster sits in its glass case, under a teal top rail, on two grey posts. The Goal frame hangs from the rail with its lamp -----------
// The rail, the posts, the "Bus stop" flag and the Goal frame are only alive (data-toy): they wobble under the pointer and hop when clicked, with the soft note,
// and look like nothing that can be pressed. lamp(colour) sets the Goal frame's lamp
const goalFrame = (goal) => `<span class="cs-gf" data-toy><span class="cs-gfcard">${goal ? goalPic(goal, 58) : '<i class="cs-gfempty"></i>'}</span><i class="cs-lamp"></i></span>`;
export const shelter = (goal) => (sheet) => { const s = document.createElement('div'); s.className = 'cs-shelter';
  s.innerHTML = `<div class="cs-posts"><i data-toy></i><i data-toy></i></div><div class="cs-rail" data-toy><span class="cs-flag" data-toy>Bus stop</span></div>${goalFrame(goal)}`;
  sheet.classList.add('cs-poster'); const glass = document.createElement('div'); glass.className = 'cs-glass'; glass.append(sheet); s.append(glass); return s; };
// the same Goal frame over a question's evidence, which also sits in the glass case
export const questionCase = (scr, goal) => { const ev = scr.querySelector('.dq-ev'); if (!ev) return; ev.insertAdjacentHTML('afterbegin', `<span class="cs-evrail"></span>${goalFrame(goal)}`); };
export const lamp = (root, colour) => { for (const l of root.querySelectorAll('.cs-lamp')) { l.className = `cs-lamp is-${colour}`; } };
