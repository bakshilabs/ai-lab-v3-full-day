// The Mission Debrief and Florence's three questions in Power City's closing (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 6; added on 7 Dec 2026 for the
// joined game). The shared code in ../../../debrief/debrief.js runs the board and the questions, unchanged; this file makes their content from the record
// powercity.v1 and draws the board as a length of the Forecaster's ribbon paper pegged to a copper line over the roof of the Grid Hall at 19:00.
// They come after the three reasons on the ribbon and before the keeper's lantern. Nothing is counted or added up. The first answers are kept in the
// record on the device as quiz (or 'skipped'); nothing reads them and nothing is sent anywhere.
// EVERY SENTENCE BELOW IS A PLACEHOLDER. Those in quotation marks in the plan are used word for word; the few the plan does not give are listed in
// ../../game/QUESTIONS.md.
import { use, board, question } from '../../../debrief/debrief.js';
import { btn, setTray, esc } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { runDay, DEFAULT_JOBS } from './shift.js';

const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
// the ready-made records for checking (?record=sample | poor | none), as the plan's section 3 asks
const SAMPLE = { colour: 'sky', done: [0, 1, 2, 3, 4, 5], battery: { jobs: { trams: 3, glasshouses: 4, water: 7 }, wasted: 1 },
  night: { tries: [{}, {}], kept: 1, waits: [{ glasshouses: true }], engine: [false, false, false], engineUsed: false, waited: ['glasshouses'] } };
const POOR = { colour: 'mint', done: [0, 1, 2, 3, 4, 5], battery: { jobs: { trams: 0, glasshouses: 1, water: 2 }, wasted: 4 },
  night: { tries: [{}], kept: 0, waits: [], engine: [true, true, false], engineUsed: true, waited: [] } };
export const recordFor = (which, own) => (which === 'sample' ? SAMPLE : which === 'poor' ? POOR : which === 'none' ? {} : own);

// the names of the things that can wait in Blackout Challenge, in a sentence
const NAMES = { trams: 'the tram charging', glasshouses: 'the glasshouse lamps', wheel: 'the Big Wheel', stadium: 'the stadium floodlights' };
const list = (a) => (a.length < 2 ? a[0] || '' : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
// level 3's real day when the record has no kept try with its levels (the numbers of levels/3-battery-boss/sums.js, as in shift.js)
const REAL_EMPTY = [1, 1, 6, 2, 2, 4, 10, 2];

// ---- what the record holds ------------------------------------------------------------------------------------------------------------------------
export function facts(rec) { const r = isObj(rec) ? rec : {}, b = isObj(r.battery) ? r.battery : null, n = isObj(r.night) ? r.night : null;
  const battery = !!(b && isObj(b.jobs)), night = !!(n && (Array.isArray(n.waits) || (Array.isArray(n.tries) && n.tries.length)));
  const jobs = battery ? b.jobs : DEFAULT_JOBS, keptTry = battery && Array.isArray(b.tries) ? b.tries.filter((t) => isObj(t) && Array.isArray(t.real) && t.real.length === 8).pop() : null;
  const levels = (keptTry ? keptTry.real : runDay(jobs, REAL_EMPTY)).map((v) => Math.max(0, Math.min(10, Math.round(+v) || 0)));
  const wasted = battery && Number.isFinite(+b.wasted) ? Math.max(0, Math.round(+b.wasted)) : 0;
  let waited = []; if (night) { if (Array.isArray(n.waited)) waited = n.waited.filter((k) => NAMES[k]); else if (Array.isArray(n.waits)) for (const k of Object.keys(NAMES)) if (n.waits.some((w) => isObj(w) && w[k])) waited.push(k); }
  const engineParts = night ? (Array.isArray(n.engine) ? n.engine.filter(Boolean).length : n.engineUsed ? 1 : 0) : 0;
  const tries = night && Array.isArray(n.tries) && n.tries.length ? n.tries.length : 1;
  const strip = night && Array.isArray(n.strip) ? n.strip.filter((s) => typeof s === 'string' && s.startsWith('data:image')).slice(0, 5) : [];
  return { battery, night, levels, wasted, waited, engineParts, tries, strip }; }

// ---- small pictures made from the record (no words inside them, so that every word stays at least 14 pixels) --------------------------------------------------
// the Forecaster's ribbon: the pale guess and the bright real line, which part at three places, each marked with a small ink ring
const PARTS = [0.22, 0.47, 0.6];
function ribbon(col, big = false) { const W = 600, H = 170, y0 = 92, xs = Array.from({ length: 61 }, (_, i) => i / 60);
  const bump = (u) => PARTS.reduce((s, p, k) => s + (k === 2 ? 26 : -30) * Math.exp(-Math.pow((u - p) / 0.035, 2)), 0);
  const line = (f) => xs.map((u, i) => `${i ? 'L' : 'M'}${(24 + u * (W - 48)).toFixed(1)} ${(y0 + 14 * Math.sin(u * 5.2) + f(u)).toFixed(1)}`).join(' ');
  const rings = PARTS.map((p, k) => `<circle class="pc-ring" style="animation-delay:${k * 0.45}s" cx="${(24 + p * (W - 48)).toFixed(1)}" cy="${(y0 + 14 * Math.sin(p * 5.2) + (k === 2 ? 13 : -15)).toFixed(1)}" r="25" fill="none" stroke="#1f2a44" stroke-width="4"/>`).join('');
  const ticks = Array.from({ length: 14 }, (_, i) => `<line x1="${24 + i * (W - 48) / 13}" y1="${H - 20}" x2="${24 + i * (W - 48) / 13}" y2="${H - 8}" stroke="#8a7a5c" stroke-width="2"/>`).join('');
  return `<svg class="pc-rib${big ? ' is-big' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="The ribbon of the whole shift, with the three places where the guess and the real line parted">
    <rect x="4" y="8" width="${W - 8}" height="${H - 16}" rx="10" fill="#fffdf6" stroke="#c9bb98" stroke-width="2"/>${ticks}
    <path d="${line(() => 0)}" fill="none" stroke="#c9c2b0" stroke-width="7" stroke-dasharray="12 9" stroke-linecap="round"/>
    <path d="${line(bump)}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>
    <path d="${line(bump)}" fill="none" stroke="#1f2a44" stroke-opacity=".25" stroke-width="1.5"/>${rings}</svg>`; }
// the Jar Hall's day: eight jars, each filled to the level of that part of the day (level 3's kept plan)
function jars(levels, col, big = false) { const W = 600, H = 200;
  return `<svg class="pc-jars${big ? ' is-big' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Jar Hall's day: the jars fill in the morning and empty in the evening">
    <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="14" fill="#2c2433"/>
    <circle cx="70" cy="40" r="18" fill="#ffd48a"/><path d="M520 26a18 18 0 1 0 18 24a14 14 0 1 1-18-24z" fill="#e8ecff"/>
    ${levels.map((v, i) => { const x = 36 + i * 70, h = 110 * v / 10; return `<g class="pc-jar" style="animation-delay:${i * 0.3}s"><rect x="${x}" y="68" width="48" height="114" rx="10" fill="#ffffff22" stroke="#e9dcc4" stroke-width="4"/><rect x="${x + 5}" y="${177 - h}" width="38" height="${h}" rx="6" fill="${col}"/><rect x="${x + 12}" y="60" width="24" height="10" rx="3" fill="#c8963e"/></g>`; }).join('')}</svg>`; }
// what waited in the night: the four things that could wait, each with a ribbon bow if it waited, the others lit
const ICON = { trams: '<rect x="-26" y="-16" width="52" height="30" rx="8"/><rect x="-18" y="-10" width="14" height="10" rx="2" fill="#1f2a44" fill-opacity=".35"/><rect x="4" y="-10" width="14" height="10" rx="2" fill="#1f2a44" fill-opacity=".35"/><circle cx="-14" cy="18" r="5" fill="#1f2a44"/><circle cx="14" cy="18" r="5" fill="#1f2a44"/>',
  glasshouses: '<path d="M-28 20V-2L0-22L28-2V20z"/><path d="M-14 20V-8M0 20V-20M14 20V-8" stroke="#1f2a44" stroke-opacity=".35" stroke-width="3"/>',
  wheel: '<circle r="22" fill="none" stroke-width="7"/><path d="M0-22V22M-22 0H22M-15-15L15 15M15-15L-15 15" stroke-width="3"/>',
  stadium: '<path d="M-30 20L-26-2H26L30 20z"/><rect x="-24" y="-30" width="5" height="30" fill="#1f2a44"/><rect x="19" y="-30" width="5" height="30" fill="#1f2a44"/><rect x="-28" y="-34" width="13" height="7" rx="2"/><rect x="15" y="-34" width="13" height="7" rx="2"/>' };
function waits(waited, col) { const keys = Object.keys(ICON);
  return `<svg class="pc-waits" viewBox="0 0 320 90" role="img" aria-label="The things that waited in the night">${keys.map((k, i) => { const w = waited.includes(k), x = 40 + i * 80;
    return `<g transform="translate(${x} 48)" fill="${w ? '#9a917f' : col}" stroke="${w ? '#9a917f' : col}">${ICON[k]}</g>${w ? `<g transform="translate(${x + 18} 18)"><path d="M0 0L-12-8V8z M0 0L12-8V8z" fill="#e0503a" stroke="#1f2a44" stroke-width="1.5"/><circle r="3.5" fill="#e0503a" stroke="#1f2a44" stroke-width="1.5"/></g>` : ''}`; }).join('')}</svg>`; }
// the Old Engine: grey-brown puffs over its chimney for each part of the night it ran, or none
function engine(parts) { return `<svg class="pc-engine" viewBox="0 0 320 90" role="img" aria-label="${parts ? 'The Old Engine ran and made pollution' : 'The Old Engine stayed cold'}">
  <rect x="96" y="44" width="110" height="38" rx="6" fill="#5e5246"/><rect x="176" y="14" width="18" height="34" fill="#4a4038"/><rect x="108" y="54" width="34" height="18" rx="3" fill="#3a332c"/>
  ${Array.from({ length: Math.min(parts, 3) }, (_, i) => `<circle cx="${200 + i * 30}" cy="${16 - i * 2}" r="${12 + i * 3}" fill="#8a7d6c" fill-opacity=".85"/>`).join('')}
  ${parts ? '' : '<circle cx="250" cy="24" r="10" fill="#e8ecff"/>'}</svg>`; }
// the storm night: the five small pictures the child kept, or a small stack of tries
const strip = (pics, n) => (pics.length ? `<span class="pc-strip">${pics.map((s) => `<img alt="" src="${s}">`).join('')}</span>`
  : `<svg class="pc-tries" viewBox="0 0 320 90" role="img" aria-label="The tries of the storm night">${Array.from({ length: Math.min(n, 4) }, (_, i) => `<rect x="${110 + i * 14}" y="${12 + i * 8}" width="100" height="60" rx="6" fill="#26304e" stroke="#e9dcc4" stroke-width="3"/>`).join('')}</svg>`);
// the three picture answers of question 2
const ANSWER_PICS = [
  (col) => `<svg viewBox="0 0 300 90" class="pc-apic" aria-hidden="true"><circle cx="40" cy="40" r="18" fill="#ffd48a"/><path d="M66 40h26m-8-8l8 8-8 8" stroke="#1f2a44" stroke-width="4" fill="none"/><rect x="108" y="16" width="40" height="62" rx="8" fill="#fff" stroke="#1f2a44" stroke-width="3"/><rect x="113" y="40" width="30" height="33" rx="4" fill="${col}"/><path d="M162 40h26m-8-8l8 8-8 8" stroke="#1f2a44" stroke-width="4" fill="none"/><path d="M204 76V44l30-22 30 22v32z" fill="#ffe3a8" stroke="#1f2a44" stroke-width="3"/><rect x="226" y="52" width="16" height="16" fill="#ffd48a" stroke="#1f2a44" stroke-width="2"/></svg>`,
  (col) => `<svg viewBox="0 0 300 90" class="pc-apic" aria-hidden="true"><rect x="130" y="16" width="40" height="62" rx="8" fill="#fff" stroke="#1f2a44" stroke-width="3"/><rect x="135" y="30" width="30" height="43" rx="4" fill="${col}"/>${[[100, 20], [196, 24], [92, 62], [206, 66], [150, 6]].map(([x, y]) => `<path d="M${x} ${y - 9}l3 7 7 2-7 3-3 7-3-7-7-3 7-2z" fill="${col}" stroke="#1f2a44" stroke-width="1.5"/>`).join('')}</svg>`,
  (col) => `<svg viewBox="0 0 300 90" class="pc-apic" aria-hidden="true"><rect x="70" y="16" width="40" height="62" rx="8" fill="#fff" stroke="#1f2a44" stroke-width="3"/><rect x="75" y="40" width="30" height="33" rx="4" fill="${col}"/>${[26, 46, 66].map((y, i) => `<path d="M124 ${y}c30-${8 + i * 2} 60 ${8 + i * 2} 120 0" stroke="#7a9cc8" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</svg>` ];

// ---- the board: three headings, always in this order ------------------------------------------------------------------------------------------------------------
const notPlayed = (name) => `You did not play ${name} this time.`;
export function columns(F, col, happened) {
  const a = [{ id: 'ribbon', pic: ribbon(col), big: ribbon(col, true), text: happened }];
  let b, join = 'but';
  if (!F.night) b = [{ empty: true, text: notPlayed('Blackout Challenge') }];
  else { join = F.engineParts ? 'but' : 'and';
    b = [{ id: 'waited', pic: waits(F.waited, col), text: F.waited.length ? `You kept the lights on by making ${list(F.waited.map((k) => NAMES[k]))} wait,` : 'You kept the lights on without making anything wait,' },
      // (PROUD-PLAN round 2, item 8) the joining word is shown once, as the large word between the two cards, so the second card's sentence is shown
      // without it (it was "but the Old Engine …" / "and the Old Engine …"); the writer's words (WORDS-WRITTEN.md 4, 9 Dec 2026) begin it with a capital
      { id: 'engine', pic: engine(F.engineParts), text: F.engineParts ? (F.engineParts === 1 ? 'The Old Engine ran in 1 part of the night and made pollution.' : `The Old Engine ran in ${F.engineParts} parts of the night and made pollution.`) : 'The Old Engine never ran.' }]; }
  const c = [F.battery ? { id: 'battery', pic: jars(F.levels, col), big: jars(F.levels, col, true), text: `In the Jar Hall you saved spare power for the evening. ${F.wasted === 0 ? 'No jars were wasted.' : F.wasted === 1 ? '1 jar was wasted.' : `${F.wasted} jars were wasted.`}` } : { empty: true, text: notPlayed('Battery Boss') },
    F.night ? { id: 'tries', pic: strip(F.strip, F.tries), text: F.tries > 1 ? `You tried the storm night ${F.tries} times and kept this one.` : 'You kept your first try of the storm night.' } : { empty: true, text: notPlayed('Blackout Challenge') }];
  return [{ key: 'happened', heading: 'What happened', cards: a }, { key: 'tradeoff', heading: 'The important trade-off', cards: b, join: b.length > 1 ? join : '' }, { key: 'did', heading: 'What you did', cards: c }]; }

// ---- Florence's three questions ----------------------------------------------------------------------------------------------------------------------------------
const hopIn = (el, sel) => el.querySelectorAll(sel).forEach((t) => { t.classList.remove('pc-go'); void t.getBoundingClientRect(); t.classList.add('pc-go'); });
export function questions(F, col) {
  const q1 = { ask: 'The Forecaster\'s guess and the real night parted three times. Why can a good guess still turn out differently?', kind: 'words',
    evidence: { pic: `<div class="pc-q1">${ribbon(col, true)}</div>`, move: (el) => hopIn(el, '.pc-ring') },
    answers: [{ text: 'The weather, people and machines can do something new.' }, { text: 'The Forecaster did not try.' }, { text: 'Guesses are always wrong.' }], right: 0,
    yes: () => 'Yes. The evening was colder, the match went on late, and lightning made a gauge stick. The guess was a good guess, and you stayed ready.',
    hint: 'Click the three rings on your ribbon again. What changed each time?' };
  const q2 = { ask: 'The Jar Hall is the city\'s battery. Click the picture that shows what it does.', kind: 'pictures',
    evidence: { pic: `<div class="pc-q2">${jars(F.levels, col, true)}</div>`, move: (el) => hopIn(el, '.pc-jar') },
    answers: [{ text: 'It saves spare power and gives it back later.', pic: ANSWER_PICS[0](col) }, { text: 'It makes new power by itself.', pic: ANSWER_PICS[1](col) }, { text: 'It makes the wind blow.', pic: ANSWER_PICS[2](col) }], right: 0,
    yes: () => `Yes. The jars fill when the sun and wind give more than the city needs, and empty when it needs more.${F.battery ? ` On your day, ${F.wasted === 0 ? 'no jars were wasted' : F.wasted === 1 ? '1 jar was wasted' : `${F.wasted} jars were wasted`}.` : ''}`,
    hint: 'Watch your jars again. When did they fill, and when did they empty?' };
  const q3 = { ask: 'At 1 o\'clock the gauge stuck, and the plan no longer fitted. What did you do?', kind: 'words',
    evidence: { pic: `<div class="pc-q3">${F.night ? strip(F.strip, F.tries) : `<p class="pc-gap">${esc(notPlayed('Blackout Challenge'))}</p>`}</div>`, move: (el) => hopIn(el, '.pc-strip img, .pc-tries rect') },
    answers: [{ text: 'I looked at the real jars and changed the plan.' }, { text: 'I kept the old plan and waited.' }, { text: 'I switched the whole city off.' }], right: 0,
    yes: () => `Yes. You looked at what was really there and chose what could wait${F.night && F.waited.length ? `: ${list(F.waited.map((k) => NAMES[k]))}` : ''}.`,
    hint: 'The gauge said 10. What did the real jars show?' };
  return [q1, q2, q3]; }

// ---- the board's look: the Forecaster's ribbon paper, pegged to a copper line. The line and the pegs are only alive (data-toy) ------------------------------------------------
const pegLine = (sheet) => { const h = document.createElement('div'); h.className = 'pc-hang';
  h.innerHTML = '<i class="pc-wire" data-toy></i>' + [6, 30, 52, 74, 94].map((x) => `<i class="pc-peg" data-toy style="left:${x}%"></i>`).join('');
  sheet.classList.add('pc-paper'); h.append(sheet); return h; };

// ---- the whole part, from the board to Florence's thanks. It resolves when the child goes on to the keeper's lantern -------------------------------------------------------
//   view      the element over the picture;  say(paragraphs) Florence's band;  onStep(name) tells the level which screen is showing ('debrief', 'q1', 'q2', 'q3', 'thanks')
//   rec       the record to read;  keep(quiz) writes the first answers to the record;  reward() the beacon's ring of light;  happened  the sentence under the ribbon card
//   col       the child's colour
//   first     for checking only (?at=q1 | q2 | q3): the question to open at, with the board left out
export async function runDebrief({ view, say, onStep, rec, keep, reward, happened, col, wait, first = 0 }) {
  use({ into: view, say: (ps) => say(ps), tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09, 'sine', 0.05), ding: () => chime() });
  const F = facts(rec), body = document.body;
  if (!first) { body.classList.add('pc-debrief'); onStep('debrief');
    const b = board({ title: 'Mission Debrief', cls: 'pc-board', frame: pegLine, columns: columns(F, col, happened) });
    say(['Here is your mission debrief. It shows what happened, and what you did.']);
    await new Promise((go) => { const q = btn('Florence\'s three questions', 'sun', go); q.classList.add('pc-right'); setTray([q]); });
    b.close(); body.classList.remove('pc-debrief'); }
  body.classList.add('pc-quiz');
  const Q = questions(F, col), quiz = []; let skipped = false;
  for (let i = first; i < 3; i++) { onStep(`q${i + 1}`);
    const a = await question({ ...Q[i], number: i + 1, of: 3, lead: i === 0 ? 'I have three questions about today. There is no score. If you are not sure, I will give you a hint.' : undefined, cls: 'pc-q', reward: () => { try { reward(); } catch (e) { /* the reward is a small extra */ } } });
    if (a === 'skipped') { skipped = true; while (quiz.length < 3) quiz.push('skipped'); break; } quiz.push(a); }
  if (!first) try { keep(quiz); } catch (e) { /* the level still plays */ }
  body.classList.remove('pc-quiz'); setTray([]);
  if (!skipped) { onStep('thanks'); say(['Thank you. Those were my three questions.']); await wait(1.6); }
  return { skipped, quiz }; }
