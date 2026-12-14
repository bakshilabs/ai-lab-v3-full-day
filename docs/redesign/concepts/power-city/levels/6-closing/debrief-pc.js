// The Mission Debrief and Florence's three questions in Power City's closing (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 6; added on 7 Dec 2026 for the
// joined game). The shared code in ../../../debrief/debrief.js runs the board and the questions, unchanged; this file makes their content from the record
// powercity.v1 and draws the board as a length of the Forecaster's ribbon paper pegged to a copper line over the roof of the Grid Hall at 19:00.
// They come after the three reasons on the ribbon and before the keeper's lantern. Nothing is counted or added up. The first answers are kept in the
// record on the device as quiz (or 'skipped'); nothing reads them and nothing is sent anywhere.
// The board's sentences are as before. Florence's three questions were thought through again on 10 Dec 2026 (../../QUIZ-RETHINK.md); every sentence
// of the questions is word for word from ../../QUIZ-WORDS.md, and anything that could not be built as written is noted in ../../game/QUESTIONS.md.
import { use, board, question } from '../../../debrief/debrief.js';
import { btn, setTray, esc } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { runDay, runDayEngine, DEFAULT_JOBS, readShift, GOOD_NIGHT } from './shift.js';

const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
// the ready-made records for checking (?record=sample | poor | other | none), as the plan's section 3 and its programmer's list item 8 ask.
// sample: Weather Watch's two days, a plan whose evening needs no Old Engine. poor: Weather Watch's first day only, and the trams hung under the
// evening (18:00 to 21:00), so that the Old Engine makes 2 jars in the evening; the kept night has 1 jar left at 1:00.
// other: for the remaining forms of the replies: the Old Engine makes 1 jar in the evening, nothing waited at 23:00 and no jar was left at 1:00.
const SAMPLE = { colour: 'sky', done: [0, 1, 2, 3, 4, 5], weather: { days: [{ day: 1, said: [8, 6, 4, 3], real: [8, 6, 3, 2] }, { day: 2, said: [7, 7, 8, 2], real: [7, 8, 8, 2] }], kept: 1 },
  battery: { jobs: { trams: 3, glasshouses: 4, water: 7 }, wasted: 1 },
  night: { tries: [{}, {}], kept: 1, waits: [{ glasshouses: true }], engine: [false, false, false], engineUsed: false, waited: ['glasshouses'] } };
const POOR = { colour: 'mint', done: [0, 1, 2, 3, 4, 5], weather: { days: [{ day: 1, said: [6, 6, 6, 6], real: [8, 6, 3, 2] }], kept: 0 },
  battery: { jobs: { trams: 6, glasshouses: 1, water: 2 }, wasted: 2 },
  night: { tries: [{ jars: [7, 1, 0, 0, 0] }], kept: 0, waits: [], engine: [true, true, false], engineUsed: true, waited: [] } };
const OTHER = { colour: 'violet', done: [0, 1, 2, 3, 4, 5], weather: { days: [{ day: 1, said: [8, 6, 5, 4], real: [8, 6, 3, 2] }], kept: 0 },
  battery: { jobs: { trams: 0, glasshouses: 3, water: 4 }, wasted: 0 },
  night: { tries: [{ jars: [7, 0, 0, 0, 0] }], kept: 0, waits: [{}, {}, {}], engine: [false, false, false], engineUsed: false, waited: [] } };
// (12 Dec 2026) for the two new questions: lit, a night with costs in every part and the Old Engine at 3:00, the homes never dark (question 2, form A);
// dark, a night in which the homes went dark at 1:00 and 3:00 (question 2, form B)
const LIT = { ...SAMPLE, night: { tries: [{}], kept: 0, waits: [{ trams: true, glasshouses: true, wheel: true, stadium: true }, { trams: true, glasshouses: true, wheel: true }, { glasshouses: true, wheel: true }], engine: [false, false, true], engineUsed: true, dark: [], ranOut: false, tram: 7, waited: ['trams', 'glasshouses', 'wheel', 'stadium'] } };
const DARK = { ...SAMPLE, night: { tries: [{}, {}], kept: 1, waits: [{}, { glasshouses: true }, {}], engine: [false, false, false], engineUsed: false, dark: [1, 3], ranOut: true, tram: 6, waited: ['glasshouses'] } };
// (14 Dec 2026) for checking only: a night in which the child asked no place to wait (question 3's words for nothing waited)
const NOWAIT = { ...SAMPLE, night: { tries: [{}], kept: 0, waits: [{}, {}, {}], engine: [false, false, false], engineUsed: false, dark: [1, 3], ranOut: true, tram: 6, waited: [] } };
export const recordFor = (which, own) => (which === 'nowait' ? NOWAIT : which === 'sample' ? SAMPLE : which === 'poor' ? POOR : which === 'other' ? OTHER : which === 'lit' ? LIT : which === 'dark' ? DARK : which === 'none' ? {} : own);

// Weather Watch's first day, copied from levels/2-weather-watch/level.js (DAYS[0], SUN, WIND and jarsOf; the four lines under the pictures are from
// QUIZ-WORDS.md item 3). Do not change them here without changing them there. The best guesses are 8, 6, 5 and 4, and the real day 8, 6, 3 and 2.
const WSKY = (cloud, wind, night = false) => ({ cloud, wind, night });
const DAY1 = [{ name: 'Morning', sky: WSKY(0, 1), sure: true, guess: 8, real: 8, line: 'Clear sky. A breeze.' },
  { name: 'Midday', sky: WSKY(0, 0), sure: true, guess: 6, real: 6, line: 'Clear sky. No wind.' },
  { name: 'Afternoon', sky: WSKY(1, 1), sure: false, guess: 5, real: 3, line: 'Cloud half over. A breeze.' },
  { name: 'Evening', sky: WSKY(0, 2, true), sure: false, guess: 4, real: 2, line: 'Night. Clear sky. A strong wind.' }];
// the level's own names for the three rows and for the Forecaster's word (levels/2-weather-watch/level.js, W.names, W.sure and W.notSure)
const ROWS = ['You said', 'The Forecaster\'s best guess', 'The real day'], SURE = 'sure', NOT_SURE = 'not sure';
// level 3's evening: part 6, 18:00 to 21:00. The sun and wind fill 2 jars in it, and the city empties 10 on the real day before the big jobs
const EVE = 6, EVE_FILL = 2, EVE_EMPTY = 10, JOB_SIZE = { trams: 4, glasshouses: 4, water: 2 }, REAL_DAY_EMPTY = [1, 1, 6, 2, 2, 4, 10, 2];
const okJobs = (j) => isObj(j) && ['trams', 'glasshouses', 'water'].every((k) => Number.isInteger(j[k]) && j[k] >= 0 && j[k] < 8);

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
  // (QUIZ-RETHINK.md, programmer's list item 1) what the three questions need
  // Weather Watch: the child's four counts of the first entry with day 1, and whether a day 2 was played
  const wd = isObj(r.weather) && Array.isArray(r.weather.days) ? r.weather.days.filter(isObj) : [], d1 = wd.find((d) => d.day === 1);
  const said1 = d1 && Array.isArray(d1.said) && d1.said.length === 4 && d1.said.every((v) => v !== null && v !== '' && Number.isFinite(+v)) ? d1.said.map((v) => Math.max(0, Math.min(10, Math.round(+v)))) : null;
  const weather = !!said1, day2 = weather && wd.some((d) => d.day === 2);
  // Battery Boss: the kept plan through the real day: the jars before the evening (entry 5, at 18:00) and after it (entry 6, at 21:00), what the city
  // emptied in the evening (10 and any job hung under it), and what the Old Engine made in the evening
  const eJobs = battery && okJobs(b.jobs) ? b.jobs : DEFAULT_JOBS, day = runDayEngine(eJobs, REAL_DAY_EMPTY);
  const eve = { before: day.level[EVE - 1], after: day.level[EVE], engine: day.engine[EVE], emptied: EVE_EMPTY + Object.keys(JOB_SIZE).reduce((s, k) => s + (eJobs[k] === EVE ? JOB_SIZE[k] : 0), 0), levels: day.level };
  // Blackout Challenge: the jars that were really there at 1:00, and what waited at 23:00 (the good night of shift.js when the level was not played)
  const S = readShift(r), gaugeTrue = night ? S.gaugeTrue : GOOD_NIGHT.jars[1];
  const at23 = (night ? S.waitedAt23 : Object.keys(GOOD_NIGHT.waits[0])).filter((k) => NAMES[k]); const waited23 = Object.keys(NAMES).filter((k) => at23.includes(k));
  // (BACKLOG-PLAN section 10.3) the three storm parts of the kept night (23:00, 1:00 and 3:00): what waited, whether the Old Engine ran, whether the homes
  // were dark, and the child's own snapshot (night.strip, entries 1 to 3); the good night of shift.js when Blackout Challenge was not played
  const HRS = [23, 1, 3], nw = night && Array.isArray(n.waits) ? n.waits : GOOD_NIGHT.waits, ne = night && Array.isArray(n.engine) ? n.engine : GOOD_NIGHT.engine;
  const nd = night && Array.isArray(n.dark) ? n.dark.map(Number) : [], ns = night && Array.isArray(n.strip) ? n.strip : [];
  const storm = HRS.map((h, i) => ({ hour: h, waits: Object.keys(NAMES).filter((k) => isObj(nw[i]) && nw[i][k]), engine: !!ne[i], dark: nd.includes(h), pic: typeof ns[i + 1] === 'string' && ns[i + 1].startsWith('data:image') ? ns[i + 1] : null }));
  const darkHours = [21, 23, 1, 3, 5].filter((h) => nd.includes(h)), ranOut = night && (typeof n.ranOut === 'boolean' ? n.ranOut : darkHours.length > 0);
  const waitedStorm = night ? waited : Object.keys(NAMES).filter((k) => storm.some((p) => p.waits.includes(k)));
  const glassAll = storm.every((p) => p.waits.includes('glasshouses')), stadium = storm[0].waits.includes('stadium'), tramLate = night && Number.isFinite(+n.tram) && +n.tram > 6;
  return { battery, night, levels, wasted, waited, engineParts, tries, strip, weather, said1, day2, eve, gaugeTrue, waited23, storm, darkHours, ranOut, waitedStorm, glassAll, stadium, tramLate }; }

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
  // (QUIZ-RETHINK.md item 5) the Old Engine with its cloud, an arrow, a home; it replaces the jar and the wind
  () => `<svg viewBox="0 0 300 90" class="pc-apic" aria-hidden="true"><rect x="40" y="44" width="96" height="36" rx="6" fill="#5e5246" stroke="#1f2a44" stroke-width="2"/><rect x="108" y="16" width="16" height="32" fill="#4a4038" stroke="#1f2a44" stroke-width="2"/><rect x="52" y="54" width="30" height="16" rx="3" fill="#3a332c"/>
    <circle cx="128" cy="12" r="10" fill="#8a7d6c"/><circle cx="148" cy="9" r="13" fill="#8a7d6c" fill-opacity=".85"/><path d="M162 50h26m-8-8l8 8-8 8" stroke="#1f2a44" stroke-width="4" fill="none"/><path d="M204 76V44l30-22 30 22v32z" fill="#ffe3a8" stroke="#1f2a44" stroke-width="3"/><rect x="226" y="52" width="16" height="16" fill="#ffd48a" stroke="#1f2a44" stroke-width="2"/></svg>` ];

// ---- the evidence of the three questions (QUIZ-RETHINK.md section 2). Every caption is plain words with no box; nothing inside a picture is smaller
//      than 14 pixels on the screen
// question 1: a pale picture of a sky, drawn as Weather Watch draws its sky cards (levels/2-weather-watch/level.js, skySvg), with no words in it
function skySvg(k) {
  const nightBg = k.night ? '#cdd2e2' : '#e9f0f3', ink = '#7d8798', sun = k.night ? '<path d="M24 9a6 6 0 1 1-5-6 4.8 4.8 0 0 0 5 6z" fill="#9aa3b5"/><circle cx="34" cy="7" r="1" fill="#9aa3b5"/><circle cx="40" cy="12" r="0.8" fill="#9aa3b5"/>'
    : '<circle cx="17" cy="10" r="5.5" fill="#f6f0dc" stroke="#b9ad8a" stroke-width="1.2"/>';
  const cx = [78, 50, 38][k.cloud], cloudG = k.night && k.cloud === 0 ? '' : `<g fill="#ffffff" stroke="${ink}" stroke-width="1.1"><ellipse cx="${cx}" cy="15" rx="13" ry="6"/><ellipse cx="${cx - 7}" cy="12" rx="7" ry="5.5"/><ellipse cx="${cx + 5}" cy="11" rx="6" ry="5"/></g>`;
  const shade = k.night ? '' : k.cloud === 1 ? '<rect x="34" y="36" width="12" height="11" fill="#7d8798" opacity=".38"/>' : k.cloud === 2 ? '<rect x="22" y="34" width="34" height="13" fill="#7d8798" opacity=".42"/>' : '';
  const a = [0.1, 0.62, 1.12, 1.56][k.wind], px = 88, py = 23, tx = px - 13 * Math.sin(a), ty = py + 13 * Math.cos(a);
  const lines = k.wind ? Array.from({ length: k.wind }, (_, i) => `<path d="M${54 - i * 3} ${24 + i * 5} q6 -2 12 0" fill="none" stroke="${ink}" stroke-width="1.1" stroke-linecap="round"/>`).join('') : '';
  const storm = k.wind === 3 ? `<path d="M60 6 l-3 6 h4 l-3 6" fill="none" stroke="${ink}" stroke-width="1.2"/>` : '';
  return `<svg class="pc-skypic" viewBox="0 0 100 50" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="100" height="50" rx="3" fill="${nightBg}"/>${sun}${cloudG}${storm}${lines}
    <rect y="40" width="100" height="10" fill="${k.night ? '#b7bdc8' : '#dfe6d6'}"/><g fill="${k.night ? '#9aa3b5' : '#a9b6cf'}" stroke="${ink}" stroke-width=".8"><rect x="22" y="43" width="34" height="5"/><rect x="26" y="39" width="26" height="4"/><rect x="30" y="35.5" width="18" height="3.5"/></g>${shade}
    <path d="M${px} ${py} V48" stroke="${ink}" stroke-width="1.4"/><path d="M${px} ${py} L${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#e7a98c" stroke-width="4" stroke-linecap="round"/></svg>`; }
// a row of ten small jars with its number in figures: the child's in their colour, the best guess pale and dashed, the real day glowing on dark glass
function jarRow(v, kind, col) { const on = kind === 'you' ? col : kind === 'f' ? '#aab4c8' : col, off = kind === 'real' ? '#3a4660' : '#ffffff', edge = kind === 'f' ? '#8d97ab' : '#1f2a44';
  return `<span class="pc-jrow is-${kind}"><svg viewBox="0 0 120 16" aria-hidden="true">${kind === 'real' ? '<rect width="120" height="16" rx="3" fill="#1f2a44"/>' : ''}${Array.from({ length: 10 }, (_, i) => `<rect x="${2 + i * 11.8}" y="2.5" width="9" height="11" rx="2" fill="${i < v ? on : off}" stroke="${edge}" stroke-width="${kind === 'real' ? 0 : 1}"${kind === 'f' ? ' stroke-dasharray="2 1.5"' : ''}/>`).join('')}</svg><b class="pc-jnum">${v}</b></span>`; }
function skyCards(F, col) {
  return `<div class="pc-skies">${DAY1.map((p, i) => { const rows = [...(F.weather ? [['you', F.said1[i]]] : []), ['f', p.guess], ['real', p.real]];
    return `<div class="pc-sky${p.sure ? '' : ' is-unsure'}" data-part="${i}"><b class="pc-sky-name">${esc(p.name)}</b>${skySvg(p.sky)}<span class="pc-sky-line">${esc(p.line)}</span><span class="pc-sky-sure"><span class="pc-u">${esc(p.sure ? SURE : NOT_SURE)}</span></span>
      ${rows.map(([k, v]) => `<span class="pc-sky-row" data-row="${k}"><span class="pc-sky-lab">${esc(ROWS[k === 'you' ? 0 : k === 'f' ? 1 : 2])}</span>${jarRow(v, k, col)}</span>`).join('')}</div>`; }).join('')}</div>`; }
// question 2: the Jar Hall's day, with the hour at which each part ends under its jar; the jars at 18:00 and 21:00 stand out with their numbers in large
// figures above them, the others paler; a line of beads waits, hidden, above the last jar, from the evening's jar to the right-hand edge, towards the city
function dayJars(E, col) { const W = 600, H = 240, top = 84, jh = 114;
  const jarG = E.levels.map((v, i) => { const x = 36 + i * 70, h = (jh - 4) * v / 10, ev = i === EVE - 1 || i === EVE;
    return `<g class="pc-jar${ev ? ' is-eve' : ''}" data-k="${i}" opacity="${ev ? 1 : 0.5}"><rect x="${x}" y="${top}" width="48" height="${jh}" rx="10" fill="#ffffff22" stroke="#e9dcc4" stroke-width="4"/><rect x="${x + 5}" y="${top + jh - 5 - h}" width="38" height="${h}" rx="6" fill="${col}"/><rect x="${x + 12}" y="${top - 8}" width="24" height="10" rx="3" fill="#c8963e"/>
      ${ev ? `<text x="${x + 24}" y="${top - 18}" text-anchor="middle" class="pc-big">${v}</text>` : ''}<text x="${x + 24}" y="${top + jh + 26}" text-anchor="middle" class="pc-hour">${(i + 1) * 3}:00</text></g>`; }).join('');
  const beads = Array.from({ length: 6 }, (_, k) => `<circle class="pc-bead" style="animation-delay:${1.3 + k * 0.12}s" cx="${506 + k * 16}" cy="${top - 26}" r="5" fill="${col}" stroke="#1f2a44" stroke-width="1.5"/>`).join('');
  return `<svg class="pc-day" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Jar Hall's day, from 3:00 to 24:00">
    <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="14" fill="#2c2433"/><circle cx="40" cy="36" r="16" fill="#ffd48a"/><path d="M566 20a16 16 0 1 0 16 22a12 12 0 1 1-16-22z" fill="#e8ecff"/>${jarG}${beads}</svg>`; }
// (11 Dec 2026) the picture is cut to the engine and its puffs, at the same scale as before (0.75 pixels for each unit), so that "It made … jar(s)."
// stands close beside the engine it describes and not across an empty strip of the picture
function eveningEngine(e) { const k = Math.min(e, 3), x0 = 26, x1 = e ? 136 + 25 * (k - 1) + 11 + 4 : 144, vw = x1 - x0;
  return `<svg class="pc-eng2" viewBox="${x0} 0 ${vw} 90" style="width:${(vw * 0.75).toFixed(1)}px" role="img" aria-label="${e ? 'The Old Engine ran in the evening' : 'The Old Engine stayed cold in the evening'}">
  <rect x="30" y="44" width="110" height="38" rx="6" fill="${e ? '#5e5246' : '#4a4540'}"/><rect x="110" y="14" width="18" height="34" fill="#3f3a35"/><rect x="42" y="54" width="34" height="18" rx="3" fill="${e ? '#f0a24a' : '#3a332c'}"/>
  ${e ? Array.from({ length: Math.min(e, 3) }, (_, i) => `<circle class="pc-puff" style="animation-delay:${2.1 + i * 0.15}s" cx="${136 + i * 22}" cy="${16 - i * 2}" r="${11 + i * 3}" fill="#8a7d6c" fill-opacity=".85"/>`).join('') : ''}</svg>`; }
// question 3: the night at 1:00. The gauge from the Watch Room wall reads 10, with a lightning flash; the turbines stand still in the rain, blades
// edge-on; the Jar Hall is drawn with its glass wall dark, and only after the answer is it drawn lit with the true number of jars (hall())
function gauge() { return `<svg class="pc-gauge" viewBox="0 0 320 150" role="img" aria-label="The gauge on the Watch Room wall">
  <rect x="70" y="14" width="180" height="122" rx="14" fill="#2b3550" stroke="#1f2a44" stroke-width="4"/><rect x="92" y="34" width="136" height="82" rx="8" fill="#0f1626"/>
  <text x="160" y="102" text-anchor="middle" class="pc-gnum">10</text>
  <path class="pc-flash" d="M282 10l-22 46h18l-16 42 38-56h-20l16-32z" fill="#fff3a8" stroke="#1f2a44" stroke-width="2.5" stroke-linejoin="round"/></svg>`; }
function turbines() { const t = (x, s) => `<g transform="translate(${x} 0) scale(${s})"><path d="M-3 120L-1.5 40h3L3 120z" fill="#c9d0e0"/><circle cy="38" r="5" fill="#c9d0e0"/><path d="M-1.6 0V76" stroke="#e8ecf6" stroke-width="3.2" transform="translate(0 0)"/></g>`;
  return `<svg class="pc-turb" viewBox="0 0 320 120" role="img" aria-label="The turbines on the ridge, standing still in the rain">
  <rect width="320" height="120" rx="10" fill="#1c2236"/><path d="M0 112C60 84 120 78 170 88S270 104 320 92V120H0z" fill="#2c3550"/>
  ${t(90, 0.85)}${t(170, 0.95)}${t(250, 0.8)}
  ${Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 37) % 320 + 6} ${(i * 23) % 90 + 4}l-6 14" stroke="#9fb0d6" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`).join('')}</svg>`; }
function hall(n, col) { const lit = n != null;
  return `<svg class="pc-hall${lit ? ' is-lit' : ''}" viewBox="0 0 320 130" role="img" aria-label="${lit ? 'The Jar Hall, lit, with its jars' : 'The Jar Hall, with its glass wall dark'}">
  <path d="M20 40L160 8l140 32v84H20z" fill="#3a3330" stroke="#1f2a44" stroke-width="3"/><rect x="34" y="46" width="252" height="70" rx="6" fill="${lit ? '#2c2433' : '#0d0f17'}" stroke="#6a6258" stroke-width="2"/>
  ${lit ? `${Array.from({ length: 10 }, (_, i) => `<g class="pc-hjar" style="animation-delay:${i * 0.06}s"><rect x="${44 + i * 24}" y="58" width="18" height="48" rx="5" fill="${i < n ? col : '#3a3446'}" stroke="#e9dcc4" stroke-width="1.5"/></g>`).join('')}<text x="160" y="37" text-anchor="middle" class="pc-hnum">${n}</text>` : ''}</svg>`; }

// ---- the drawings of the two new questions (BACKLOG-PLAN sections 10.3 and 10.4); no words inside them ------------------------------------------------------
// one place that can wait, small, with its ribbon bow when it waited
const placeIcon = (k, col, bow) => `<svg class="pc-place" viewBox="-36 -40 72 70" aria-hidden="true"><g fill="${col}" stroke="${col}">${ICON[k]}</g>${bow ? '<g transform="translate(20 -26)"><path d="M0 0L-12-8V8z M0 0L12-8V8z" fill="#e0503a" stroke="#1f2a44" stroke-width="1.5"/><circle r="3.5" fill="#e0503a" stroke="#1f2a44" stroke-width="1.5"/></g>' : ''}</svg>`;
// the Old Engine, cold or with its cloud
const engSmall = (on) => `<svg class="pc-esmall" viewBox="0 0 90 60" aria-hidden="true"><rect x="6" y="28" width="60" height="26" rx="5" fill="${on ? '#5e5246' : '#4a4540'}"/><rect x="46" y="8" width="12" height="22" fill="#3f3a35"/><rect x="14" y="35" width="20" height="12" rx="2" fill="${on ? '#f0a24a' : '#3a332c'}"/>${on ? '<circle cx="62" cy="10" r="8" fill="#8a7d6c"/><circle cx="76" cy="7" r="10" fill="#8a7d6c" fill-opacity=".85"/>' : ''}</svg>`;
// the homes, lit or dark
const homes = (dark) => `<svg class="pc-homes" viewBox="0 0 70 60" aria-hidden="true"><path d="M6 56V26L24 10L42 26V56z" fill="${dark ? '#3a3446' : '#ffe3a8'}" stroke="#1f2a44" stroke-width="2.5"/><path d="M40 56V32L52 22L64 32V56z" fill="${dark ? '#3a3446' : '#ffe3a8'}" stroke="#1f2a44" stroke-width="2.5"/>${[[16, 32], [16, 44], [50, 38]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="8" fill="${dark ? '#151320' : '#ffc94a'}"/>`).join('')}</svg>`;
// a storm part when its snapshot is missing: the city at night in the rain, lit or dark
const nightPic = (dark) => `<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#1c2236"/>${[[14, 40, 26], [46, 28, 30], [82, 46, 22], [110, 34, 34]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${90 - y}" fill="#2c3550"/>${dark ? '' : `<rect x="${x + 6}" y="${y + 8}" width="6" height="6" fill="#ffc94a"/><rect x="${x + 14}" y="${y + 20}" width="6" height="6" fill="#ffc94a"/>`}`).join('')}${Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 29) % 160 + 4} ${(i * 17) % 60 + 2}l-4 10" stroke="#9fb0d6" stroke-opacity=".7" stroke-width="1.6"/>`).join('')}</svg>`;
function stormPart(p, col) { return `<div class="pc-spart"><b class="pc-shour">${p.hour}:00</b><span class="pc-spic">${p.pic ? `<img alt="" src="${p.pic}">` : nightPic(p.dark)}</span>
  <span class="pc-sunder">${p.waits.map((k) => `<span class="pc-hopper">${placeIcon(k, col, true)}</span>`).join('')}<span class="pc-hopper">${engSmall(p.engine)}</span><span class="pc-hopper">${homes(p.dark)}</span></span></div>`; }
// the Forecaster's second ribbon as it printed it at 23:00 (levels/5-blackout-challenge/level.js, drawRibbon): no wind, no wind, "not sure" with its soft
// band from 3:00 to 5:00, and wind
const WIND_I = '<svg viewBox="0 0 40 26" class="pc-wi"><path d="M3 8h20a4 4 0 1 0-4-4M3 14h28a4 4 0 1 1-4 4M3 20h14" fill="none" stroke-width="3" stroke-linecap="round"/></svg>';
const STILL_I = '<svg viewBox="0 0 40 26" class="pc-wi"><path d="M20 24V9" stroke-width="3" stroke-linecap="round"/><path d="M20 9V1M20 9l-7 4M20 9l7 4" stroke-width="2.4" stroke-linecap="round"/><path d="M6 4l4 4M34 4l-4 4" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>';
const fcRibbon = () => `<div class="pc-fcrib">${[['23:00', STILL_I], ['1:00', STILL_I], ['3:00', WIND_I], ['5:00', WIND_I]].map(([h, ic], i) => `<span class="pc-fcard${i === 2 ? ' is-unsure' : ''}"><b>${h}</b>${ic}</span>`).join('')}<span class="pc-fcband"><span>${NOT_SURE}</span></span></div>`;
// the two people's round pictures, small and plain in the block style
const face = (who) => { const skin = who === 'bao' ? '#d9a27a' : '#8a5a3c', hair = who === 'bao' ? '#2a1d14' : '#1f2a44', top = who === 'bao' ? '#6cc8ff' : '#e0503a';
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#e9f0f3" stroke="#1f2a44" stroke-width="2.5"/><rect x="16" y="46" width="32" height="18" fill="${top}"/><rect x="20" y="16" width="24" height="26" rx="3" fill="${skin}"/><rect x="19" y="12" width="26" height="9" fill="${hair}"/>${who === 'bao' ? '<rect x="22" y="9" width="20" height="5" fill="#ffffff" stroke="#1f2a44" stroke-width="1"/>' : '<rect x="17" y="13" width="30" height="5" fill="#e0503a"/>'}<rect x="25" y="26" width="3" height="4" fill="#1f2a44"/><rect x="36" y="26" width="3" height="4" fill="#1f2a44"/><rect x="27" y="35" width="10" height="2" fill="#1f2a44"/></svg>`; };
const THE = { trams: 'the trams', glasshouses: 'the glasshouses', wheel: 'the Big Wheel', stadium: 'the stadium' };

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
  const c = [F.battery ? { id: 'battery', pic: jars(F.levels, col), big: jars(F.levels, col, true), text: `In the Jar Hall you saved spare power for the evening. ${F.wasted === 0 ? 'No light spilled away.' : F.wasted === 1 ? 'Light for 1 jar spilled away.' : `Light for ${F.wasted} jars spilled away.`}` } : { empty: true, text: notPlayed('Battery Boss') },
    F.night ? { id: 'tries', pic: strip(F.strip, F.tries), text: F.tries > 1 ? `You tried the storm night ${F.tries} times and kept this one.` : 'You kept your first try of the storm night.' } : { empty: true, text: notPlayed('Blackout Challenge') }];
  return [{ key: 'happened', heading: 'What happened', cards: a }, { key: 'tradeoff', heading: 'The important trade-off', cards: b, join: b.length > 1 ? join : '' }, { key: 'did', heading: 'What you did', cards: c }]; }

// ---- Florence's three questions (QUIZ-RETHINK.md section 2; every sentence word for word from QUIZ-WORDS.md, items 1 to 21) -------------------------------
const restart = (t, c = 'pc-go') => { if (!t) return; t.classList.remove(c); void t.getBoundingClientRect(); t.classList.add(c); };
const later = (ms, fn) => setTimeout(fn, ms);
const jarsWord = (e) => (e === 1 ? '1 jar' : `${e} jars`);
export function questions(F, col) {
  // ---- question 1: Weather Watch. What was the same about the two parts that fell short? -------------------------------------------------------
  const ab = F.weather ? ` You said ${F.said1[2]} for the afternoon and ${F.said1[3]} for the evening.` : '';
  const q1 = { kind: 'words',
    ask: F.weather ? 'On your first day, the afternoon and the evening filled fewer jars than the Forecaster’s best guess. What was the same about those two parts?'
      : 'On the first day, the afternoon and the evening filled fewer jars than the Forecaster’s best guess. What was the same about those two parts?',
    evidence: { pic: `<div class="pc-qw1">${F.weather ? '' : `<p class="pc-qnote">${esc(notPlayed('Weather Watch'))}</p>`}${skyCards(F, col)}</div>`,
      // "not sure" is underlined on the afternoon card and then on the evening card, and the real day's rows of those two cards hop once
      move: (el) => { const c = el.querySelectorAll('.pc-sky'); [2, 3].forEach((k, n) => later(n * 700, () => { const u = c[k] && c[k].querySelector('.pc-u'); if (u) u.classList.add('is-under'); }));
        later(1500, () => [2, 3].forEach((k) => restart(c[k] && c[k].querySelector('[data-row="real"]')))); } },
    answers: [{ text: 'Both had a cloud over the panels.' }, { text: 'Both had a strong wind blowing.' }, { text: 'Both had “not sure” on their card.' }], right: 2,
    // (WORDS-BACKLOG.md section 8, 12 Dec 2026) the reply shortened; when the second-day sentence is shown, the child's own two counts are left out
    yes: () => `Yes. The Forecaster was sure about the morning and the midday, and they came true. It said “not sure” about the afternoon and the evening, and those two turned out differently. “Not sure” tells us where to be careful.${F.weather && F.day2 ? ' On your second day, the “not sure” midday filled more jars than the best guess. “Not sure” can go either way.' : ab}`,
    clue: 'Look at the afternoon card and the evening card. Find one thing that is on both of them, and is not on the morning card.',
    hint: (i) => (i === 0 ? 'The evening was a clear night, with no cloud over the panels. Look for something that is on both cards.'
      : 'The afternoon had only a breeze, like the morning, and the morning came true. Look for something that is on both cards.') };

  // ---- question 2 (BACKLOG-PLAN section 10.3, 12 Dec 2026): the trade-off in the child's own night. Every sentence is W57 to W63 of game/WORDS-BACKLOG.md
  const T = F.storm, played = F.night, formB = played && F.ranOut;
  const ev2 = `<div class="pc-qw2n">${played ? '' : `<p class="pc-qnote">${esc(notPlayed('Blackout Challenge'))}</p>`}
    <p class="pc-lines"><span>For six hours, the storm filled no jars.</span><span>With everything on, the city would have used 17 jars, and the Jar Hall held 7.</span><span>The places that can never wait use 2 jars in each part, which is 6 jars in the whole storm.</span></p>
    <div class="pc-parts">${T.map((p) => stormPart(p, col)).join('')}</div></div>`;
  // the three pictures hop in turn, and under each the bows, the cloud or the dark homes hop once
  const move2 = (el) => { el.querySelectorAll('.pc-spart').forEach((p, i) => later(i * 450, () => { restart(p.querySelector('.pc-spic')); later(250, () => p.querySelectorAll('.pc-hopper').forEach((x) => restart(x))); })); };
  const costs = []; if (played) { if (F.waited.includes('trams') && F.tramLate) costs.push('the first tram left late'); if (F.glassAll) costs.push('the plants will be a day late');
    if (F.waited.includes('wheel')) costs.push('the Big Wheel’s lights went off'); if (F.stadium) costs.push('the match will be finished tomorrow'); if (F.engineParts) costs.push('the Old Engine made pollution'); }
  const yesA = played && costs.length ? `Yes. With everything on, the city would have used 17 jars, but the hall held 7. Something had to give. In your night, ${list(costs)}. Keeping the homes lit had a price, and you chose it.`
    : 'Yes. With everything on, the city would have used 17 jars, but the hall held 7. Something had to give: places had to wait, or the Old Engine had to run and make pollution. Keeping the homes lit has a price, and a keeper chooses which price to pay.';
  const darkParts = list(F.darkHours.map((h) => `the ${h}:00 part`));
  const wind = 'The first line says the storm filled no jars for six hours. So no wind was coming to fill them.';
  const q2 = formB ? { kind: 'words', ask: 'What could have kept your homes lit?', evidence: { pic: ev2, move: move2 },
    answers: [{ text: 'Waiting for the wind to come back.' }, { text: 'Asking more places to wait, earlier in the night.' }, { text: 'Nothing could have kept them lit.' }], right: 1,
    yes: () => `The homes went dark in ${darkParts}. The places that can never wait needed only 6 of the 7 jars, so the night could have been got through. You can try the night again from the map.`,
    clue: 'Look at the third line. How many jars did the places that can never wait need, and how many did the hall hold?',
    hint: (i) => (i === 0 ? wind : 'The places that can never wait needed only 6 jars, and the hall held 7. So there was a way.') }
    : { kind: 'words', ask: 'In your night, what would have happened if everything had stayed on and the Old Engine had been off?', evidence: { pic: ev2, move: move2 },
      answers: [{ text: 'The jars would have run out, and the homes would have gone dark.' }, { text: 'The wind would have come back in time to fill the jars.' }, { text: 'The jars held enough light for the whole storm.' }], right: 0,
      yes: () => yesA,
      clue: 'Look at the second line. Which is bigger, the 17 jars the city would use or the 7 jars the Jar Hall held?',
      hint: (i) => (i === 1 ? wind : '17 is more than 7. The jars could not have held enough for the whole storm.') };

  // ---- question 3 (BACKLOG-PLAN section 10.4): what the Forecaster could not tell you. Every sentence is W64 to W67; the two people's sentences are
  //      the level's own (levels/5-blackout-challenge/level.js, W.ask.hospital and W.dara)
  const chose = F.waitedStorm;
  const ev3 = `<div class="pc-qw3n">${played ? '' : `<p class="pc-qnote">${esc(notPlayed('Blackout Challenge'))}</p>`}<div class="pc-q3row">
    <div class="pc-q3l">${fcRibbon()}</div>
    <div class="pc-q3r"><span class="pc-who"><span class="pc-face pc-nod">${face('bao')}</span><span class="pc-cap">Nurse Bao says the hospital can never wait. People there need its machines all night.</span></span>
      <span class="pc-who"><span class="pc-face pc-nod">${face('dara')}</span><span class="pc-cap">Coach Dara says the match can be finished tomorrow afternoon if the lights must go off. The way out has its own lamps.</span></span>
      <span class="pc-chose">${played && !chose.length ? `<span class="pc-none">${esc('You asked no place to wait in the storm.')}</span>` : chose.map((k) => `<span class="pc-hopper pc-bowed">${placeIcon(k, col, true)}</span>`).join('')}</span></div></div></div>`;   // (WORDS-BACKLOG, Added 14 December, C)
  const q3 = { kind: 'words', ask: 'The Forecaster could not tell you one of these things. Which one?',
    evidence: { pic: ev3, move: (el) => { el.querySelectorAll('.pc-nod').forEach((x) => restart(x)); el.querySelectorAll('.pc-bowed').forEach((x, i) => later(700 + i * 300, () => restart(x))); } },
    answers: [{ text: 'How much wind the storm would bring.' }, { text: 'Which places should wait.' }, { text: 'When the storm might ease.' }], right: 1,
    yes: () => (played ? `Yes. The Forecaster guesses the weather from patterns. It told you about the wind, and when the storm might ease, and said it was not sure. It cannot know what a hospital or a match needs. You asked the people and chose: ${chose.length ? `${list(chose.map((k) => THE[k]))} waited` : 'nothing waited'}. The choice was yours.`
      : 'Yes. The Forecaster guesses the weather from patterns. It told you about the wind, and when the storm might ease, and said it was not sure. It cannot know what a hospital or a match needs, so people have to decide that.'),
    clue: 'Read the four cards. What is each one about?',
    hint: (i) => (i === 0 ? 'The first two cards show no wind at all, so the Forecaster did say.' : 'The third card gives a time, from 3:00 to 5:00, and says “not sure”. That tells you honestly.') };
  return [q1, q2, q3]; }

// ---- the board's look: the Forecaster's ribbon paper, pegged to a copper line. The line and the pegs are only alive (data-toy) ------------------------------------------------
const pegLine = (sheet) => { const h = document.createElement('div'); h.className = 'pc-hang';
  h.innerHTML = '<i class="pc-wire" data-toy></i>' + [6, 30, 52, 74, 94].map((x) => `<i class="pc-peg" data-toy style="left:${x}%"></i>`).join('');
  sheet.classList.add('pc-paper'); h.append(sheet); return h; };

// (11 Dec 2026) after two other answers the shared code shows the answer Florence was looking for without the evidence's movement. Question 3 hides the
// true number of jars only until the child has answered (QUIZ-RETHINK.md, question 3), so when its answer is shown that way the same movement runs: the
// Jar Hall lights up and the gauge turns over to the true number. The shared code is not changed; this watches for the answer marked as meant
function revealing(Q) { let moved = false, obs = null; const mv = Q.evidence.move;
  const q = { ...Q, evidence: { ...Q.evidence, move: (el) => { moved = true; mv(el); } } };
  q.watch = (view) => { const scr = [...view.querySelectorAll('.dq-q')].pop(); if (!scr) return;
    obs = new MutationObserver(() => { if (moved || !scr.querySelector('.dq-ans.is-meant')) return; moved = true; obs.disconnect(); try { mv(scr.querySelector('.dq-ev')); } catch (e) { /* the movement is a small extra */ } });
    obs.observe(scr, { subtree: true, attributes: true, attributeFilter: ['class'] }); };
  q.stop = () => { if (obs) obs.disconnect(); }; return q; }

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
    const q = Q[i].revealAfter ? revealing(Q[i]) : { ...Q[i] };
    const asked = question({ ...q, number: i + 1, of: 3, lead: i === 0 ? 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.' : undefined, cls: `pc-q pc-qq${i + 1}`, reward: () => { try { reward(); } catch (e) { /* the reward is a small extra */ } } });
    if (q.watch) q.watch(view); const a = await asked; if (q.stop) q.stop();
    if (a === 'skipped') { skipped = true; while (quiz.length < 3) quiz.push('skipped'); break; } quiz.push(a); }
  if (!first) try { keep(quiz); } catch (e) { /* the level still plays */ }
  body.classList.remove('pc-quiz'); setTray([]);
  if (!skipped) { onStep('thanks'); say(['Thank you. Those were my three questions.']); await wait(1.6); }
  return { skipped, quiz }; }
