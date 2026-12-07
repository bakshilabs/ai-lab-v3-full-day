// The Mission Debrief and Florence's three questions in Wildlife Detective (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 5).
// The shared code in ../../../debrief/debrief.js runs the board and the questions, unchanged. This file only makes their content from the record `wildlife.v1`
// and draws the board as a spread of the child's detective notebook (a spiral notebook in the child's colour), laid over Kingfisher Pool at dawn.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan, used word for word. The part of a sentence made from the record is left out when the record does not hold it,
// and a level that was not played gives the dashed card "You did not play {level} this time." Words marked (builder) are this builder's and are listed in QUESTIONS.md.
// Florence is never wrong: the mistakes in these cards belong to Spotter, Buoy 3 and the other machines.
import { use, board, question } from '../../../debrief/debrief.js';
import { sureHTML } from '../../reserve/machines.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LEVEL = { quiet: 'The Quiet River', cameras: 'Night Cameras', water: 'Rain on the River', picture: 'The Whole Picture', board: 'The Case Board', rescue: 'The Rescue Plan' };
const notPlayed = (part) => ({ empty: true, text: `You did not play ${LEVEL[part]} this time.` });
const PLAN = { mink: 'Move the mink away', pipe: 'Block the Old Pipe', weed: 'Clear the carpet weed' };
const THEORY = { hunter: 'A hunter is eating the fish.', pipe: 'The Old Pipe is making the water dirty.', weed: 'Carpet weed has covered Kingfisher Pool.' };
const NUMW = ['no', 'one', 'two', 'three', 'four'];
const WORDS = {
  debrief: 'Here is your mission debrief. It shows what happened, and what you did.',
  turn: 'Turn the page',                                                                                     // (builder) the debrief comes first in this game, then the page
  lead: 'I have three questions about today. There is no score. If you are not sure, I will give you a hint.',
  thanks: 'Thank you. Those were my three questions.',
};

// ---- what the record holds ------------------------------------------------------------------------------------------------------------------------
// The Rescue Plan (levels/6-the-rescue-plan) writes rescue: { tries: [{ plan, barrier, clear, patch }], kept: { plan, barrier } | null, clear, patch, ... }.
// tried is the plans in the order the child first tried them, with the kept plan last; clear is true only when a plan was kept and the pool came back.
function facts(rec) {
  const cam = rec.cameras && Array.isArray(rec.cameras.photos) ? rec.cameras : null, visited = new Set(cam && Array.isArray(cam.visited) ? cam.visited : []);
  const pike = cam ? cam.photos.find((p) => p && p.n === 3) || null : null;
  const pikeVisited = !!(pike && pike.visited) || visited.has('jetty') || visited.has('anglersJetty');
  const rs = rec.rescue && typeof rec.rescue === 'object' ? rec.rescue : null;
  const tries = rs && Array.isArray(rs.tries) ? rs.tries.filter((t) => t && PLAN[t.plan]) : [];
  const keptPlan = rs && rs.kept && typeof rs.kept === 'object' && PLAN[rs.kept.plan] ? rs.kept.plan : null;
  const tried = [...new Set(tries.map((t) => t.plan).filter((p) => p !== keptPlan))];
  if (keptPlan) tried.push(keptPlan);
  const clear = !!(keptPlan && rs.clear === true);
  const pic = rec.picture && typeof rec.picture === 'object' ? rec.picture : null;
  const lit = pic ? (Number.isFinite(pic.lit) ? pic.lit : pic.threads ? Object.values(pic.threads).filter(Boolean).length : 0) : 0;
  const threads = pic && pic.threads ? pic.threads : pic ? { cameras: lit > 0, ripple: lit > 1, water: lit > 2, air: lit > 3 } : null;
  const water = rec.water && typeof rec.water === 'object' ? rec.water : null, b3 = water && water.buoy3 ? water.buoy3 : {};
  return { cam, pikeVisited, rs, tried, keptPlan, clear, pic, lit, threads, water, b3, pinned: rec.board && THEORY[rec.board.pinned] ? rec.board.pinned : null, board: rec.board || null };
}

// ---- small pictures made from the record (each at least 180 pixels wide on the board) ------------------------------------------------------------
const svg = (vb, body, cls = '') => `<svg class="wd-svg ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${body}</svg>`;
const SKY = '<defs><linearGradient id="wdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#bfe3f2"/></linearGradient><linearGradient id="wdWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dcef"/><stop offset="1" stop-color="#5fa9c9"/></linearGradient></defs>';
// the animals that came back, filled in the child's colour
function animalsPic(list, shapes) { const k = list.length ? list : ['kingfisher', 'otter', 'fish', 'heron'];
  return `<span class="wd-animals">${k.map((a) => `<span class="wd-an">${svg('0 0 100 100', shapes[a] ? shapes[a].svg : '')}<small>${esc({ kingfisher: 'Kingfisher', otter: 'Otters', fish: 'Fish', heron: 'Heron' }[a] || a)}</small></span>`).join('')}</span>`; }
// Kingfisher Pool full of sky again
const poolPic = () => svg('0 0 240 110', `${SKY}<rect width="240" height="52" fill="url(#wdSky)"/><circle cx="188" cy="40" r="13" fill="#ffe9a8"/><rect y="50" width="240" height="60" fill="url(#wdWater)"/>
  <path d="M0 50h240" stroke="#3e6b3a" stroke-width="6"/><g fill="#ffe9a8" opacity=".75"><ellipse cx="188" cy="70" rx="15" ry="4"/></g><g stroke="#fff" stroke-width="2" fill="none" opacity=".8"><ellipse cx="70" cy="84" rx="14" ry="4"/><ellipse cx="70" cy="84" rx="25" ry="7"/></g>
  <path d="M120 50v-26" stroke="#5d4a36" stroke-width="5"/><path d="M112 24l14-4 10 4-10 6z" fill="#2c7bd6"/><path d="M114 27h12l-4 6h-6z" fill="#f08a3c"/><g fill="#3e6b3a"><path d="M10 50l4-30 4 30zM20 50l3-22 4 22zM218 50l4-26 4 26z"/></g>`, 'wd-wide');
// Spotter's label: a guess, violet and dotted
const slipPic = (big) => `<span class="wd-slip${big ? ' big' : ''}"><b>Spotter:</b> Pike. <span class="lamps">${sureHTML(5)}</span></span>`;
// the dawn photograph of the sunken branch
const branchPic = (looked) => svg('0 0 240 110', `${SKY}<rect width="240" height="40" fill="url(#wdSky)"/><rect y="38" width="240" height="72" fill="url(#wdWater)"/><path d="M0 38h240" stroke="#3e6b3a" stroke-width="5"/>
  <g transform="rotate(-8 120 80)"><rect x="52" y="72" width="140" height="13" rx="5" fill="#8a7a62"/><path d="M90 74l-14-16M150 74l18-14M120 84l10 14" stroke="#6e5c48" stroke-width="6" stroke-linecap="round"/></g>
  <g fill="#2f4a26" opacity=".8"><rect x="70" y="60" width="3" height="14"/><rect x="104" y="58" width="3" height="16"/><rect x="160" y="62" width="3" height="12"/></g>
  ${looked ? '<g fill="#5d4a36"><ellipse cx="22" cy="24" rx="5" ry="7"/><ellipse cx="34" cy="16" rx="5" ry="7"/></g>' : '<text x="20" y="28" font-size="20" font-weight="800" fill="#4a5570">?</text>'}`, 'wd-wide');
// the plans tried in The Rescue Plan, in order, with an arrow between
const PLANPIC = { mink: '<rect x="8" y="16" width="28" height="20" rx="3" fill="#c79b62" stroke="#1f2a44" stroke-width="2.5"/><path d="M8 24h28" stroke="#1f2a44" stroke-width="2"/><circle cx="22" cy="12" r="5" fill="#5a3b26"/>',
  pipe: '<rect x="4" y="18" width="26" height="14" fill="#8b8f96" stroke="#1f2a44" stroke-width="2.5"/><rect x="30" y="15" width="8" height="20" rx="2" fill="#4a5570" stroke="#1f2a44" stroke-width="2.5"/>',
  weed: '<path d="M6 32c6-6 12-6 18 0s12 6 16 0" stroke="#3f8a3a" stroke-width="5" fill="none"/><path d="M28 6l-8 22" stroke="#7a5a3a" stroke-width="3.5"/><path d="M12 28h16" stroke="#1f2a44" stroke-width="3"/>' };
const plansPic = (tried, colour, kept = true) => `<span class="wd-plans">${tried.map((p, i) => `${i ? '<span class="wd-arrow">→</span>' : ''}<span class="wd-plan${kept && i === tried.length - 1 ? ' kept' : ''}" style="--c:${colour}">${svg('0 0 44 40', PLANPIC[p])}<small>${esc(PLAN[p])}</small></span>`).join('')}</span>`;
// the case board with the pinned theory
const boardPic = (pinned, colour) => `<span class="wd-cork">${['hunter', 'pipe', 'weed'].map((t) => `<span class="wd-th${t === pinned ? ' pinned' : ''}" style="--c:${colour}">${t === pinned ? '<i></i>' : ''}${esc({ hunter: 'A hunter', pipe: 'The Old Pipe', weed: 'Carpet weed' }[t])}</span>`).join('')}</span>`;
// the ring and its threads from The Whole Picture
const KIND = { cameras: { x: 30, y: 26, d: '<rect x="-9" y="-7" width="18" height="14" rx="2"/><circle r="4"/>' }, ripple: { x: 210, y: 26, d: '<ellipse cy="3" rx="5" ry="4"/><circle cx="-6" cy="-4" r="2"/><circle cx="-2" cy="-7" r="2"/><circle cx="2" cy="-7" r="2"/><circle cx="6" cy="-4" r="2"/>' },
  water: { x: 30, y: 104, d: '<path d="M-4 -10h8M-3 -10v15a3 3 0 0 0 6 0v-15"/>' }, air: { x: 210, y: 104, d: '<rect x="-7" y="-3" width="14" height="6" rx="2"/><path d="M-12 -7h8M4 -7h8"/>' } };
function ringPic(threads, colour) { const t = threads || {};
  return svg('0 0 240 130', `<rect width="240" height="130" rx="8" fill="#eaf3e2"/><path d="M0 70c40-16 80 10 120-4s80-18 120 0v20c-40-14-80-4-120 8S40 82 0 92z" fill="#9ccfe4"/>
    <circle cx="120" cy="68" r="26" fill="none" stroke="${colour}" stroke-width="5"/>
    ${Object.entries(KIND).map(([k, v]) => `<line x1="${v.x}" y1="${v.y}" x2="120" y2="68" stroke="${t[k] ? colour : '#9aa3b5'}" stroke-width="${t[k] ? 4 : 2.5}" ${t[k] ? '' : 'stroke-dasharray="5 5"'}/>
      <g transform="translate(${v.x} ${v.y})"><circle r="15" fill="#fff" stroke="${t[k] ? colour : '#9aa3b5'}" stroke-width="3"/><g fill="none" stroke="#1f2a44" stroke-width="2">${v.d}</g></g>`).join('')}`, 'wd-wide'); }
// Buoy 3 as the child left it, beside the child's own sample
function buoyPic(b3, water) { const lifted = !!b3.lifted, sample = !!(water && Array.isArray(water.sampled) && water.sampled.length);
  return `<span class="wd-buoy">${svg('0 0 150 150', `<rect width="150" height="150" rx="8" fill="#dff0f6"/>${lifted ? '<rect y="112" width="150" height="38" fill="#7ab36a"/>' : '<rect y="96" width="150" height="54" fill="#8fc8de"/>'}
      <g transform="translate(75 ${lifted ? 60 : 52})"><rect x="-26" y="0" width="52" height="46" rx="8" fill="#f3c33a" stroke="#1f2a44" stroke-width="3"/><path d="M0 0v-26" stroke="#1f2a44" stroke-width="4"/>
      <rect x="-18" y="10" width="36" height="18" rx="3" fill="#1f2a44"/><path d="M-10 46c-4 14 4 20 0 34M8 46c4 12-4 18 2 30" stroke="#3f8a3a" stroke-width="${lifted ? 6 : 0}" fill="none"/></g>`)}
    <span class="wd-said"><b>Buoy 3:</b> Oxygen good.</span></span>
    <span class="wd-tube">${svg('0 0 60 150', `<rect width="60" height="150" rx="8" fill="#f4f1ea"/><path d="M18 14h24M20 14v104a10 10 0 0 0 20 0V14" fill="#fff" stroke="#1f2a44" stroke-width="3"/><path d="M21 60v58a9 9 0 0 0 18 0V60z" fill="#a6b57a"/>`)}
    <span class="wd-said"><b>${sample ? 'Your sample:' : 'A sample:'}</b> Too little oxygen for fish.</span></span>`; }      // the second label (builder)
// the three answers of question 2, as pictures
const ONE_PHOTO = svg('0 0 200 80', '<rect x="70" y="10" width="60" height="44" rx="5" fill="#fff" stroke="#1f2a44" stroke-width="3"/><circle cx="100" cy="32" r="12" fill="#bfe3f2" stroke="#1f2a44" stroke-width="3"/><path d="M84 10l6-7h20l6 7" fill="none" stroke="#1f2a44" stroke-width="3"/>', 'wd-ans');
const ONE_SENSOR = svg('0 0 200 80', '<rect x="78" y="14" width="44" height="40" rx="7" fill="#f3c33a" stroke="#1f2a44" stroke-width="3"/><rect x="85" y="22" width="30" height="14" rx="2" fill="#1f2a44"/><path d="M100 14V2" stroke="#1f2a44" stroke-width="3"/><path d="M60 64c10-6 20-6 30 0s20 6 30 0 20-6 30 0" stroke="#5fa9c9" stroke-width="4" fill="none"/>', 'wd-ans');
const THREE_KINDS = svg('0 0 200 80', '<rect x="16" y="14" width="44" height="34" rx="4" fill="#fff" stroke="#1f2a44" stroke-width="3"/><circle cx="38" cy="31" r="9" fill="#bfe3f2" stroke="#1f2a44" stroke-width="3"/><path d="M92 8h16M94 8v44a6 6 0 0 0 12 0V8" fill="#fff" stroke="#1f2a44" stroke-width="3"/><path d="M95 30v22a5 5 0 0 0 10 0V30z" fill="#9ccfe4"/><g fill="#5a3b26"><ellipse cx="160" cy="38" rx="9" ry="8"/><circle cx="148" cy="24" r="4"/><circle cx="156" cy="19" r="4"/><circle cx="164" cy="19" r="4"/><circle cx="172" cy="24" r="4"/></g><path d="M38 60c20 12 44 12 62 2M100 62c20 10 42 10 60-4" stroke="#16a3a3" stroke-width="4" fill="none" stroke-linecap="round"/>', 'wd-ans');

// ---- the board: a spread of the child's notebook ---------------------------------------------------------------------------------------------------
function notebookFrame(sheet) { const nb = document.createElement('div'); nb.className = 'wd-nb';
  nb.innerHTML = `<div class="wd-rings" data-toy="">${'<i></i>'.repeat(18)}</div><span class="wd-ribbon" data-toy=""></span><span class="wd-strap" data-toy=""></span>`;
  sheet.classList.add('wd-paper'); nb.insertBefore(sheet, nb.children[1]); return nb; }

export function initDebrief({ into, say, tray, button, note, ding }) { use({ into, say, tray, button, note, ding }); }

// the Mission Debrief. onNext is the one yellow button's action. Gives back { close }
export function showDebrief({ rec, colour, shapes, found, back, onNext }) {
  const f = facts(rec), say = use({}).say, tray = use({}).tray, mk = use({}).button;
  const happened = { heading: 'What happened', cards: [
    Array.isArray(rec.quiet) ? { pic: animalsPic(found, shapes), text: back } : notPlayed('quiet'),
    // the dashed card for The Rescue Plan stands here only, and only when no plan was tried, so that it is never shown twice
    f.clear ? { pic: poolPic(), text: 'The crew cleared the carpet weed, and Kingfisher Pool is full of sky again.' } : f.tried.length ? null : notPlayed('rescue')].filter(Boolean) };
  const trade = f.cam ? { heading: 'The important trade-off', join: 'but', cards: [
    { pic: slipPic(), text: 'Spotter was very sure, and that was quick,' },
    f.pikeVisited ? { pic: branchPic(true), text: 'going to look took longer and showed a branch.' } : { pic: branchPic(false), text: 'nobody went to look that time, and the pike was a branch.' }] }
    : { heading: 'The important trade-off', cards: [notPlayed('cameras')] };
  const first = f.tried[0];
  const did = { heading: 'What you did', cards: [
    f.tried.length ? { pic: plansPic(f.tried, colour, !!f.keptPlan), text: first === 'weed' && f.tried.length === 1 ? 'You chose to clear the carpet weed.' : `You tried ${PLAN[first]} first. The river lost three weeks, and you looked at the case again.` } : null,
    f.pinned ? { pic: boardPic(f.pinned, colour), text: `You pinned this theory: ${THEORY[f.pinned]}` } : notPlayed('board')].filter(Boolean) };
  const b = board({ title: 'Mission Debrief', cls: 'wd-board', frame: notebookFrame, columns: [happened, trade, did] });
  document.body.classList.add('debrief');
  say([WORDS.debrief]); tray([mk(WORDS.turn, 'sun', () => { b.close(); document.body.classList.remove('debrief'); onNext(); })]);
  return b; }

// Florence's three questions, one after another. Resolves with the list of first answers (or 'skipped'), which the level keeps in its own record.
// moves are the level's small movements in the scene: { q1, q2, q3 } (the trout rises, the kingfisher dives, Ripple rolls)
// from (for checking only, ?at=q2 or ?at=q3) starts at a later question
export async function askQuestions({ rec, colour, pageEvidence, moves = {}, onAnswer, from = 1 }) {
  const f = facts(rec), say = use({}).say, answers = Array.from({ length: from - 1 }, () => null), hop = (el) => { el.classList.remove('wd-hopping'); void el.offsetWidth; el.classList.add('wd-hopping'); };
  document.body.classList.add('quiz');
  const done = (v) => { answers.push(v); if (onAnswer) onAnswer([...answers]); return v; };
  const skipRest = () => { while (answers.length < 3) answers.push('skipped'); if (onAnswer) onAnswer([...answers]); document.body.classList.remove('quiz'); return answers; };
  // 1. Is being sure the same as proof?
  const ev1 = `<div class="wd-q1">${slipPic(true)}<div class="wd-q1pic">${branchPic(f.pikeVisited)}${pageEvidence ? `<p class="wd-cap">${esc(pageEvidence)}</p>` : ''}</div></div>`;
  if (from <= 1) {
  const a1 = await question({ number: 1, lead: WORDS.lead, ask: 'Spotter said ‘Pike. Very sure.’ Does ‘very sure’ mean that it is true?', kind: 'words', cls: 'wd-q',
    evidence: { pic: ev1, move: (el) => hop(el.querySelector('.wd-slip')) },
    answers: [{ text: 'Yes. Very sure always means true.' }, { text: 'No. It is still a guess until someone checks.' }, { text: 'No. Machines are always wrong.' }], right: 1,
    yes: () => `Yes. Spotter was very sure, and the pike was a branch.${f.pikeVisited ? ' You went to look, and that is how you found out.' : ''}`,
    hint: 'Look at the slip, and at what was really in the water.', reward: () => moves.q1 && moves.q1() });
  if (done(a1) === 'skipped') return skipRest(); }
  // 2. Why use several sources?
  if (from <= 2) {
  const n = f.lit, ev2 = `<div class="wd-q2">${ringPic(f.threads, colour)}</div>`;
  const a2 = await question({ number: 2, ask: 'Click the card that gives the strongest reason to believe something.', kind: 'pictures', cls: 'wd-q wd-qpics',
    evidence: { pic: ev2, move: (el) => hop(el.querySelector('svg')) },
    answers: [{ pic: ONE_PHOTO, text: 'One photograph' }, { pic: ONE_SENSOR, text: 'One sensor reading' }, { pic: THREE_KINDS, text: 'A photograph, a water test and tracks that agree' }], right: 2,
    yes: () => `Yes. When different kinds of evidence agree, the answer is stronger.${f.pic && n > 0 ? ` You joined ${NUMW[n] || n} ${n === 1 ? 'thread' : 'threads'} in The Whole Picture.` : ''}`,
    hint: 'One piece of evidence can be mistaken by itself. Which card has more than one kind?', reward: () => moves.q2 && moves.q2() });
  if (done(a2) === 'skipped') return skipRest(); }
  // 3. What should happen when evidence disagrees?
  const did3 = [f.b3.secondSample ? 'You took a second sample.' : '', f.b3.lifted ? 'You lifted Buoy 3 out to look at it.' : ''].filter(Boolean).join(' ');
  // "your water sample" only when the child took samples in Rain on the River; otherwise "a water sample" (joined game, QUESTIONS.md)
  const yours = f.water && Array.isArray(f.water.sampled) && f.water.sampled.length ? 'your' : 'a';
  const a3 = await question({ number: 3, ask: `Buoy 3 said one thing and ${yours} water sample said another. What is the best thing to do?`, kind: 'words', cls: 'wd-q',
    evidence: { pic: `<div class="wd-q3">${buoyPic(f.b3, f.water)}</div>`, move: (el) => hop(el.querySelector('.wd-buoy svg')) },
    answers: [{ text: 'Believe the machine, because it is a machine.' }, { text: 'Check again, and find out why they differ.' }, { text: 'Throw both away and stop.' }], right: 1,
    yes: () => `Yes. Checking again shows which one to trust.${did3 ? ` ${did3}` : ''}`,
    hint: 'Neither one is right just because it is louder. How could you find out which to trust?', reward: () => moves.q3 && moves.q3() });
  if (done(a3) === 'skipped') return skipRest();
  document.body.classList.remove('quiz'); say([WORDS.thanks]); return answers; }
