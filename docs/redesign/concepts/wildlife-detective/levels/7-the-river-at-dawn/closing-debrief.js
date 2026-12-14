// The Mission Debrief and Florence's three questions in Wildlife Detective (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 5).
// The shared code in ../../../debrief/debrief.js runs the board and the questions, unchanged. This file only makes their content from the record `wildlife.v1`
// and draws the board as a spread of the child's detective notebook (a spiral notebook in the child's colour), laid over Kingfisher Pool at dawn.
// The Mission Debrief's sentences are placeholders from the plan, used word for word. Words marked (builder) are this builder's and are listed in QUESTIONS.md.
// Florence's three questions were thought through again on 10 Dec 2026: the plan is ../../QUIZ-RETHINK.md, and every sentence of the questions is the writer's,
// word for word from ../../QUIZ-WORDS.md. The part of a sentence made from the record is left out when the record does not hold it,
// and a level that was not played gives the plain words "You did not play {level} this time."
// Florence is never wrong: the mistakes in these questions belong to Spotter and to Buoy 3.
import { use, board, question } from '../../../debrief/debrief.js';
import { sureHTML } from '../../reserve/machines.js';
import { PLACES } from '../../reserve/layout.js';
import { THEORY_NAME } from '../../reserve/findings.js';
import { savedPics, drawings } from '../../reserve/finding-pics.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LEVEL = { quiet: 'The Quiet River', cameras: 'Night Cameras', water: 'Rain on the River', picture: 'The Whole Picture', board: 'The Case Board', rescue: 'The Rescue Plan' };
const notPlayed = (part) => ({ empty: true, text: `You did not play ${LEVEL[part]} this time.` });
const PLAN = { mink: 'Move the mink away', pipe: 'Block the Old Pipe', weed: 'Clear the carpet weed' };
const THEORY = { hunter: 'A hunter is eating the fish.', pipe: 'The Old Pipe is making the water dirty.', weed: 'Carpet weed has covered Kingfisher Pool.' };
const NUMW = ['no', 'one', 'two', 'three', 'four'];
const WORDS = {
  debrief: 'Here is your mission debrief. It shows what happened, and what you did.',
  turn: 'Turn the page',                                                                                     // (builder) the debrief comes first in this game, then the page
  lead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',          // Eco Town's sentence, word for word (QUIZ-RETHINK.md section 3)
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
  const water = rec.water && typeof rec.water === 'object' ? rec.water : null, b3 = water && water.buoy3 && typeof water.buoy3 === 'object' ? water.buoy3 : {};
  // for the questions (QUIZ-RETHINK.md, programmer's item 3). Every read is safe when the part is missing
  const photoOf = (n) => (cam ? cam.photos.find((p) => p && p.n === n) || null : null);
  const went = { 1: false, 2: !!(photoOf(2) && photoOf(2).visited) || visited.has('footbridge'), 3: pikeVisited };   // print 1 has no place to visit
  const p3 = photoOf(3), pinnedBranch = !!(p3 && p3.answer === 'else' && p3.choice === 'branch');
  const sampled = new Set(water && Array.isArray(water.sampled) ? water.sampled : []);
  const ringPlace = pic && pic.ring && typeof pic.ring === 'object' && typeof pic.ring.place === 'string' && pic.ring.place ? pic.ring.place : null;
  const asked = b3.askedAgain === true ? 1 : Number.isFinite(b3.askedAgain) ? Math.max(0, Math.round(b3.askedAgain)) : 0;
  // (backlog plan 11, Q13 and Q14) what the child did, for the rebuilt debrief and the third question
  const photos = cam ? cam.photos : [], guide = photos.some((p) => p && Array.isArray(p.checks) && p.checks.includes('guide'));
  const rp = rec.ripple && typeof rec.ripple === 'object' ? rec.ripple : null, rtries = rp && Array.isArray(rp.tries) && rp.tries.length ? rp.tries : rp ? [rp] : [];
  const trackerFirst = !!(rtries[0] && rtries[0].wentInPool), saidCannot = !!(photoOf(6) && photoOf(6).answer === 'cannot');
  return { cam, guide, dawnVisit: visited.size > 0, ripple: rp, trackerFirst, saidCannot, pikeVisited, rs, tried, keptPlan, clear, pic, lit, threads, water, b3, pinned: rec.board && THEORY[rec.board.pinned] ? rec.board.pinned : null, board: rec.board || null,
    went, pinnedBranch, s1: sampled.has('S1'), s2: sampled.has('S2'), s4: sampled.has('S4'), sample: sampled.size > 0, ringPlace, asked, second: !!b3.secondSample, lifted: !!b3.lifted };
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
  ${looked === null ? '' : looked ? '<g fill="#5d4a36"><ellipse cx="22" cy="24" rx="5" ry="7"/><ellipse cx="34" cy="16" rx="5" ry="7"/></g>' : '<text x="20" y="28" font-size="20" font-weight="800" fill="#4a5570">?</text>'}`, 'wd-wide');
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
// ---- the pictures of Florence's three questions (QUIZ-RETHINK.md section 2), drawn simply; the photograph maker of Night Cameras is not loaded -------------
const INK = 'stroke="#1f2a44" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
// question 1: the three night photographs, as they hung on the cork wall of the Hide (a night camera's grey-green picture)
const NIGHT = '<defs><linearGradient id="wdNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55665a"/><stop offset="1" stop-color="#8a9a86"/></linearGradient><linearGradient id="wdDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e5a5c"/><stop offset="1" stop-color="#22383c"/></linearGradient><filter id="wdBlur"><feGaussianBlur stdDeviation="2.4"/></filter></defs>';
const PHOTO = [
  // 1. Otter Holt, 22:14: an otter on the bank with a fish
  `${NIGHT}<rect width="240" height="130" fill="url(#wdNight)"/><path d="M0 92c50-10 120-14 240-6v44H0z" fill="#46574a"/><path d="M0 104c60 4 140 4 240-4v30H0z" fill="#7d9590" opacity=".7"/>
   <g transform="translate(118 74)"><path d="M-46 14c4-20 26-30 50-26 16 2 26 10 30 20l-6 8c-20 4-52 6-74-2z" fill="#3a2d24"/><circle cx="30" cy="-2" r="13" fill="#3a2d24"/><circle cx="35" cy="-5" r="2.4" fill="#e8f0d8"/><circle cx="24" cy="-12" r="3.5" fill="#3a2d24"/>
   <path d="M-46 14c-14 2-24 8-32 14" stroke="#3a2d24" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M36 10l22 -2 8-6 0 16-8-6-22 2z" fill="#c9d3bd"/></g>`,
  // 2. Footbridge, 23:40: a blurred long animal beside a banded measuring stick
  `${NIGHT}<rect width="240" height="130" fill="url(#wdNight)"/><path d="M0 70h240v60H0z" fill="#5f7778"/><path d="M0 70h240" stroke="#9fb3a8" stroke-width="3"/>
   <g filter="url(#wdBlur)"><path d="M40 72c10-10 50-14 90-10 14 2 22 6 26 10-26 6-80 8-116 0z" fill="#2a211c"/><circle cx="158" cy="68" r="8" fill="#2a211c"/><path d="M40 72c-14 0-22 6-30 10" stroke="#2a211c" stroke-width="6" fill="none"/></g>
   <g transform="translate(196 18)"><rect x="0" y="0" width="12" height="92" fill="#f4f1ea" stroke="#1f2a44" stroke-width="2"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="0" y="${i * 18.4}" width="12" height="9.2" fill="#c0473a"/>`).join('')}</g>`,
  // 3. Kingfisher Pool underwater, 01:05: a long dark shape in dim water
  `${NIGHT}<rect width="240" height="130" fill="url(#wdDeep)"/><g fill="#6f8f84" opacity=".35"><circle cx="40" cy="30" r="3"/><circle cx="190" cy="22" r="2"/><circle cx="120" cy="16" r="2.5"/></g>
   <g filter="url(#wdBlur)" opacity=".92"><path d="M34 74c30-12 110-14 156-6 10 2 16 6 16 10-40 8-120 8-172-4z" fill="#141f22"/><path d="M84 66l-14-14M150 64l14-12" stroke="#141f22" stroke-width="5"/></g>
   <path d="M0 112c40-6 80-6 120 0s80 6 120 0v18H0z" fill="#2b2a22"/>`,
];
const photoPic = (i) => svg('0 0 240 130', PHOTO[i], 'wd-photo-pic');
// what was really there: an otter, a mink, and the branch of the dawn photograph
const TRUTH = [
  svg('0 0 60 36', `<rect width="60" height="36" rx="5" fill="#dfeedd"/><path d="M8 26c2-8 12-12 24-10 8 1 12 4 14 8l-3 3c-10 2-24 2-35-1z" fill="#6b4a32" ${INK}/><circle cx="46" cy="19" r="6" fill="#6b4a32" ${INK}/><circle cx="48" cy="18" r="1.2" fill="#1f2a44"/>`, 'wd-truth-pic'),
  svg('0 0 60 36', `<rect width="60" height="36" rx="5" fill="#dfeedd"/><path d="M6 24c4-6 16-8 30-7 6 1 10 3 12 6-12 3-30 4-42 1z" fill="#2a211c" ${INK}/><circle cx="50" cy="21" r="4" fill="#2a211c" ${INK}/><path d="M6 24c-2 2-3 5-3 8" ${INK} fill="none"/>`, 'wd-truth-pic'),
];
const truthPic = (i) => (i === 2 ? `<span class="wd-truth-pic">${branchPic(null)}</span>` : TRUTH[i]);
const MARK = { tick: '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#2e8b57" stroke="#1f2a44" stroke-width="2.5"/><path d="M9 17.5l5.5 5.5L25.5 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cross: '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#c0473a" stroke="#1f2a44" stroke-width="2.5"/><path d="M11 11l12 12M23 11L11 23" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>' };
// question 2: the three places at the head of the columns, the four kinds of evidence at the head of the rows, and a quiet picture in each cell
const placePic = { pipe: svg('0 0 64 36', `<rect width="64" height="36" rx="5" fill="#cfe7ef"/><path d="M0 22h64v14H0z" fill="#8fc8de"/><rect x="30" y="8" width="32" height="10" fill="#8a5236" ${INK}/><path d="M30 16c-6 4-12 6-20 8" stroke="#e07a2a" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  pool: svg('0 0 64 36', `<rect width="64" height="36" rx="5" fill="#cfe7ef"/><ellipse cx="32" cy="24" rx="28" ry="10" fill="#8fc8de" ${INK}/><path d="M8 16l2-10 2 10M54 16l2-9 2 9" stroke="#3e6b3a" stroke-width="2.5"/>`),
  riffle: svg('0 0 64 36', `<rect width="64" height="36" rx="5" fill="#cfe7ef"/><path d="M0 14h64v22H0z" fill="#8fc8de"/><g fill="#d8d2c2" ${INK}><ellipse cx="14" cy="26" rx="7" ry="4"/><ellipse cx="36" cy="30" rx="8" ry="4"/><ellipse cx="52" cy="22" rx="6" ry="3.5"/></g><path d="M6 18c6-3 10-3 16 0M30 20c6-3 10-3 16 0" stroke="#fff" stroke-width="2" fill="none"/>`) };
const kindPic = (k) => svg('-17 -17 34 34', `<circle r="15" fill="#fff" stroke="#9aa3b5" stroke-width="2.5"/><g fill="none" stroke="#1f2a44" stroke-width="2">${KIND[k].d}</g>`, 'wd-kind');
const cell = (d) => svg('0 0 32 32', d, 'wd-cellpic');
const tube = (fill, level) => `<path d="M11 3h10M12 3v21a4 4 0 0 0 8 0V3" fill="#fff" ${INK}/>${level ? `<path d="M13 ${27 - level}v${level - 3}a3 3 0 0 0 6 0V${27 - level}z" fill="${fill}"/>` : ''}`;
const CELL = {
  cameras: { pipe: cell(`<rect x="6" y="10" width="20" height="14" rx="2" fill="none" stroke="#9aa3b5" stroke-width="2.5" stroke-dasharray="3 3"/><circle cx="16" cy="17" r="4" fill="none" stroke="#9aa3b5" stroke-width="2.5" stroke-dasharray="3 3"/>`),
    pool: cell(`<rect x="6" y="10" width="20" height="14" rx="2" fill="#fff" ${INK}/><circle cx="16" cy="17" r="4" fill="#cfe7ef" ${INK}/>`),
    riffle: cell(`<g fill="#7a8a96" ${INK}><ellipse cx="11" cy="10" rx="6" ry="3"/><ellipse cx="22" cy="17" rx="6" ry="3"/><ellipse cx="11" cy="24" rx="6" ry="3"/></g>`) },
  ripple: { pipe: cell(`<path d="M3 22c4-3 8-3 12 0s8 3 14 0" fill="none" stroke="#5fa9c9" stroke-width="2.5"/><circle cx="17" cy="15" r="5" fill="#6b4a32" ${INK}/>`),
    pool: cell(`<g fill="#6b4a32"><ellipse cx="10" cy="22" rx="3" ry="2.5"/><circle cx="7" cy="18" r="1.3"/><circle cx="10" cy="17" r="1.3"/><circle cx="13" cy="18" r="1.3"/></g><path d="M16 14h12M24 10l4 4-4 4" fill="none" ${INK}/>`),
    riffle: cell(`<circle cx="12" cy="14" r="5" fill="#6b4a32" ${INK}/><path d="M17 16l8-1 4-3v8l-4-3-8 1z" fill="#7a8a96" ${INK}/><path d="M3 24c4-3 8-3 12 0s8 3 14 0" fill="none" stroke="#5fa9c9" stroke-width="2.5"/>`) },
  air: { pipe: cell(`<rect x="3" y="6" width="26" height="20" rx="3" fill="#cfe7ef"/><path d="M8 18c2-6 10-8 14-4s0 8-6 8-9-1-8-4z" fill="#e07a2a"/>`),
    pool: cell(`<rect x="3" y="6" width="26" height="20" rx="3" fill="#cfe7ef"/><path d="M5 20c3-6 8-8 13-6s9 0 9 4-4 6-11 6-12 0-11-4z" fill="#7fae5a"/>`),
    riffle: cell(`<rect x="3" y="6" width="26" height="20" rx="3" fill="#cfe7ef"/><path d="M8 13c3-2 5-2 8 0M14 19c3-2 5-2 8 0" fill="none" stroke="#fff" stroke-width="2"/>`) },
};
const waterCell = (state, colour) => cell(state === 'none' ? `<path d="M11 3h10M12 3v21a4 4 0 0 0 8 0V3" fill="none" stroke="#9aa3b5" stroke-width="2.5" stroke-dasharray="3 3"/>`
  : state === 'low' ? tube(colour || '#a6b57a', 9) : tube('#9ccfe4', 19));
// question 3: the two machine words at the top, and the three ways to check
const tubeSmall = (fill = '#a6b57a') => svg('0 0 32 40', `<path d="M11 4h10M12 4v26a4 4 0 0 0 8 0V4" fill="#fff" ${INK}/><path d="M13 22v8a3 3 0 0 0 6 0v-8z" fill="${fill}"/>`, 'wd-tube-pic');
const liftedPic = () => svg('0 0 110 90', `<rect width="110" height="90" rx="6" fill="#dff0f6"/><rect y="70" width="110" height="20" fill="#7ab36a"/>
  <g transform="translate(55 14)"><rect x="-22" y="0" width="44" height="36" rx="7" fill="#f3c33a" ${INK}/><rect x="-14" y="8" width="28" height="13" rx="2" fill="#1f2a44"/>
  <g class="wd-weed"><path d="M-12 36c-4 12 4 16 0 26M6 36c4 10-4 16 2 24M-2 36c2 8-2 12 0 20" stroke="#3f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-2" cy="46" rx="16" ry="8" fill="#5aa04a" opacity=".85"/></g></g>`, 'wd-lift-pic');

// ---- the board: a spread of the child's notebook ---------------------------------------------------------------------------------------------------
function notebookFrame(sheet) { const nb = document.createElement('div'); nb.className = 'wd-nb';
  nb.innerHTML = `<div class="wd-rings" data-toy="">${'<i></i>'.repeat(18)}</div><span class="wd-ribbon" data-toy=""></span><span class="wd-strap" data-toy=""></span>`;
  sheet.classList.add('wd-paper'); nb.insertBefore(sheet, nb.children[1]); return nb; }

export function initDebrief({ into, say, tray, button, note, ding }) { use({ into, say, tray, button, note, ding }); }

// (backlog plan 11, words Q14 from ../../game/WORDS-BACKLOG.md) "What happened" walks the chain with the child's own findings, and "What you did" names the
// checks the child made. Each sentence is said only when the record holds what it says; the sentences stand under the column's cards as its note.
const D = {
  cams: 'The cameras saw many fish at the Upper Riffle, and no animal alive in Kingfisher Pool.',
  ripple: 'Ripple left the pool and now fishes at the Upper Riffle, so the animals moved.',
  waterPipe: 'The water in the pool has too little oxygen for fish, and the water below the Old Pipe is clean.',
  waterNoPipe: 'The water in the pool has too little oxygen for fish. We did not test the water below the Old Pipe.',
  air: 'A green carpet of weed covers the pool, and it is growing downstream.',
  so: 'So the evidence points to the carpet weed, and not to a hunter or to the Old Pipe.',
  guide: 'You checked photographs with the field guide.', dawn: 'You went to look at dawn.',
  signs: 'You followed the signs on the water, and not only the Tracker’s guess.', trackerFirst: 'You followed the Tracker’s guess into the pool first, and then you followed the signs.',
  samples: 'You took samples of the river water yourself.', buoy: 'You checked Buoy 3 with a second sample or by lifting it out, and not only by asking it again.',
  ring: 'You drew a ring round the place where the evidence meets.', board: (name) => `You pinned your case on the ${name} theory.`,
};
function happenedNote(rec, f) { const out = [];
  if (f.cam) out.push(D.cams); if (f.ripple) out.push(D.ripple); if (f.water) out.push(f.s2 ? D.waterPipe : D.waterNoPipe); if (f.pic) out.push(D.air);
  if (f.water && f.pic) out.push(D.so); return out.join(' ') || null; }
function didNote(f) { const out = [];
  if (f.guide) out.push(D.guide); if (f.dawnVisit) out.push(D.dawn); if (f.ripple) out.push(f.trackerFirst ? D.trackerFirst : D.signs);
  if (f.sample) out.push(D.samples); if (f.water && (f.second || f.lifted)) out.push(D.buoy); if (f.pic && f.ringPlace) out.push(D.ring);
  return out.join(' ') || null; }

// the Mission Debrief. onNext is the one yellow button's action. Gives back { close }
export function showDebrief({ rec, colour, shapes, found, back, onNext }) {
  const f = facts(rec), say = use({}).say, tray = use({}).tray, mk = use({}).button;
  const happened = { heading: 'What happened', cards: [
    Array.isArray(rec.quiet) ? { pic: animalsPic(found, shapes), text: back } : notPlayed('quiet'),
    // the dashed card for The Rescue Plan stands here only, and only when no plan was tried, so that it is never shown twice
    f.clear ? { pic: poolPic(), text: 'The crew cleared the carpet weed, and Kingfisher Pool is full of sky again.' } : f.tried.length ? null : notPlayed('rescue')].filter(Boolean),
  };
  const trade = f.cam ? { heading: 'The important trade-off', join: 'but', cards: [
    { pic: slipPic(), text: 'Spotter was very sure, and that was quick,' },
    f.pikeVisited ? { pic: branchPic(true), text: 'going to look took longer and showed a branch.' } : { pic: branchPic(false), text: 'nobody went to look that time, and the pike was a branch.' }] }
    : { heading: 'The important trade-off', cards: [notPlayed('cameras')] };
  const first = f.tried[0];
  const did = { heading: 'What you did', cards: [
    f.tried.length ? { pic: plansPic(f.tried, colour, !!f.keptPlan), text: first === 'weed' && f.tried.length === 1 ? 'You chose to clear the carpet weed.' : `You tried ${PLAN[first]} first. The river lost three weeks, and you looked at the case again.` } : null,
    f.pinned ? { pic: boardPic(f.pinned, colour), text: D.board(THEORY_NAME[f.pinned]) } : notPlayed('board')].filter(Boolean),
  };
  const b = board({ title: 'Mission Debrief', cls: 'wd-board', frame: notebookFrame, columns: [happened, trade, did] });
  document.body.classList.add('debrief');
  // (repair pass, 14 Dec 2026, main session's decision) the two paragraphs of the debrief stand on a page of their own after the board, each at the full width
  // of the page under its column's heading; "Turn the page" leads from the board to this page and from this page to the questions
  const notes = [[happened.heading, happenedNote(rec, f)], [did.heading, didNote(f)]].filter(([, t]) => t);
  const live = { close: () => b.close() }, finish = () => { live.close(); document.body.classList.remove('debrief'); onNext(); };
  const notesPage = () => { b.close(); const p = board({ title: 'Mission Debrief', cls: 'wd-board wd-notesboard', frame: notebookFrame, columns: [] });
    for (const [h, t] of notes) { const sec = document.createElement('section'); sec.className = 'wd-para'; const hh = document.createElement('h3'); hh.className = 'dq-head'; hh.textContent = h; hh.dataset.toy = '';
      const pp = document.createElement('p'); pp.textContent = t; pp.dataset.toy = ''; sec.append(hh, pp); p.sheet.append(sec); }
    live.close = () => p.close(); tray([mk(WORDS.turn, 'sun', finish)]); };
  say([WORDS.debrief]); tray([mk(WORDS.turn, 'sun', () => { if (notes.length) notesPage(); else finish(); })]);
  return live; }

// ---- the words of the three questions, word for word from ../../QUIZ-WORDS.md (the numbers are that file's items) -----------------------------------
const Q = {
  ask1: 'Here are three of Spotter’s guesses. Click the one where Spotter was very sure, and was mistaken.',                                   // 1
  really: ['Really there: an otter', 'Really there: a mink', 'Really there: a branch'],                                                         // 2
  went: 'You went to look.',                                                                                                                     // 3
  cards: ['Otter Holt, 22:14', 'Footbridge, 23:40', 'Kingfisher Pool, 01:05'],                                                                   // 4
  yes1: 'Yes. Spotter lit all five lamps for the pike, and it was a branch. Spotter lit five lamps for the otter too, and that time it was right. The lamps show how sure Spotter is. They do not show whether Spotter is right.',   // 5
  end1went: 'You went to look, and the ranger lifted the branch out of the water.', end1pinned: 'You checked the photograph and pinned “A branch” on it.',   // 6
  clue1: 'Look at each photograph for two things. How many lamps did Spotter light? What was really there?',                                    // 7
  hint1: ['Spotter lit five lamps here, and it really was an otter. Look for five lamps and something different really there.',
    'Spotter was mistaken here, but it lit only two lamps, so it was not sure. Look for a mistake with five lamps.'],                            // 8
  ask2: 'Look at what each kind of evidence said in these three places. Where did all four show trouble?',                                       // 9
  rows: { cameras: 'What the cameras saw', ripple: 'Where Ripple went', water: 'What the water said', air: 'The picture from the air' },          // 10
  // (backlog plan 11, words Q8 from ../../game/WORDS-BACKLOG.md) a cell that matches a finding uses the finding's own words; the others are as they were
  cells: { pipe: { cameras: 'There is no camera here', ripple: 'Ripple still swims here', water: 'The water is clean', air: 'There is an orange stain' },   // 11
    pool: { cameras: 'The camera is too dark to show a fish', ripple: 'Ripple left Kingfisher Pool', water: 'Too little oxygen for fish', air: 'A green carpet covers the pool' },
    riffle: { cameras: 'Many fish live here', ripple: 'Ripple now fishes here', water: 'Plenty of oxygen', air: 'The water is clear' } },
  untested: 'Not tested',
  answers2: ['At the Old Pipe.', 'At Kingfisher Pool.', 'At the Upper Riffle.'],                                                                // 12
  yes2: 'Yes. At Kingfisher Pool the cameras, Ripple, the water and the picture from the air all showed trouble. At the Old Pipe only the picture from the air did.',   // 13
  own2: 'Your own sample showed clean water there.',                                                                                             // 14
  ring2: (place, n) => (n > 0 ? `Your ring lay round ${place} and held ${NUMW[n]} of the four kinds.` : `Your ring lay round ${place} and held none of the four kinds.`),
  clue2: 'Take one place at a time and go down its column. What did the cameras say? What did Ripple do? What did the water say? What did the picture from the air show?',   // 15
  hint2: { pipeTested: 'The orange stain is only one kind of evidence. Look at what the water said there. Then look for the place where all four agree.',   // 16
    pipeUntested: 'The orange stain is only one kind of evidence. Look at what Ripple did there. Then look for the place where all four agree.',
    riffle: 'There are many fish there, and plenty of oxygen, so that place is well. Look for the place where every row shows trouble.' },
  ask3: (yours) => (yours ? 'Buoy 3 said the oxygen was good. Your sample said there was too little. Here are three ways to check. Which one told us nothing new?'
    : 'Buoy 3 said the oxygen was good. A sample said there was too little. Here are three ways to check. Which one told us nothing new?'),        // 17
  panels: ['Buoy 3 said “Good” again', 'The second sample also showed too little oxygen', 'Weed was wrapped round its sensor'],                  // 18
  did: 'You did this.',                                                                                                                          // 19
  answers3: ['Asking Buoy 3 again.', 'Taking a second sample.', 'Lifting Buoy 3 out to look.'],                                                 // 20
  yes3: 'Yes. Buoy 3 is the same machine, so it gave the same answer. A real check is a different piece of evidence.',                           // 21
  asked1: 'You asked Buoy 3 again, and it said “Good” again.',                                                                                   // 22
  askedN: (n) => `You asked Buoy 3 again ${n <= 4 ? `${NUMW[n]} times` : 'many times'}, and it said “Good” each time.`,
  second3: 'You took a second sample, and it agreed with the first.', lifted3: 'You lifted Buoy 3 out, and the weed round its sensor showed why it was mistaken.',
  general3: 'A second sample, or a look at the buoy itself, would have told us something new.',
  clue3: 'Look at each of the three ways to check. Did it give us something we did not have before?',                                            // 23
  hint3: ['That was new water from the pool, and it agreed with the first sample. Now two samples say the same. Look for the check that only asked the same thing again.',   // 24
    'That showed weed round the sensor, which nobody had seen before. Look for the check that showed nothing we did not already have.'],
};
// (backlog plan 11, 12 Dec 2026) questions 1 and 3 replaced: words Q1 to Q7 and Q9 to Q13 of ../../game/WORDS-BACKLOG.md, word for word. The Buoy 3 question is retired
const N = {
  ask1: 'Which of these was seen, and not guessed?',                                                                                              // Q1
  a: { title: 'Spotter said: Pike. Very sure.', line: 'Spotter is the camera’s computer. It names what it thinks a photograph shows.' },          // Q2
  b: { title: 'The Tracker said: Ripple will swim to Kingfisher Pool.', line: 'The Tracker worked this out from thirty earlier nights.' },
  c: { branch: { title: 'The ranger lifted the branch out of the water.', line: 'You saw it at dawn, and it was a branch, not a pike.' },            // Q3
    mink: { title: 'You saw a mink at dawn by the Footbridge.', line: 'It was in front of your eyes, so nobody had to guess.' },
    bottle: { title: 'Your own bottle from Kingfisher Pool.', line: 'You tested it, and the tube showed too little oxygen.' },
    pole: { title: 'The ranger pushed a pole through the green carpet.', line: 'The pole went through into water, so the ranger saw what lay under it.' } },
  clue1: 'A guess is worked out by a machine. Something seen is in front of a person’s eyes. Which one was seen?',                                 // Q4
  hint1: ['The lamps show how sure Spotter is. They do not show that Spotter looked.', 'Thirty earlier nights are not tonight. The Tracker did not see tonight.'],   // Q5, Q6
  yes1: { branch: 'Yes. This one was seen. The ranger lifted the branch out of the water, and you saw that it was not a pike. Spotter was very sure, and the Tracker guessed from old nights. Seeing settled it.',   // Q7
    mink: 'Yes. This one was seen. You saw the mink at dawn with your own eyes. Spotter only guessed from a photograph, and the Tracker only guessed from old nights. Seeing settles more than a guess.',
    bottle: 'Yes. This one was seen. You took a bottle from the pool and saw the tube for yourself. Spotter and the Tracker only guessed. What you see for yourself is stronger than a very sure guess.',
    pole: 'Yes. This one was seen. The ranger pushed a pole through the carpet and found water under it. Spotter and the Tracker only guessed. Seeing is stronger than a very sure guess.' },
  ask3: 'What can this photograph really tell us about the fish?',                                                                                // Q9
  dark: 'Kingfisher Pool camera. Spotter said: No animals.', bright: 'Upper Riffle camera. Spotter said: Brown trout.',                          // Q10
  both: 'Both cameras are the same kind, but the one in Kingfisher Pool is in murky water.',
  answers3: ['There were no fish in the pool.', 'A fish was hiding in the dark.', 'The photograph is too dark to tell us about any fish.'],      // Q11
  clue3: 'Look at how much of the dark photograph you can make out. Could a fish be shown in it?',                                                // Q12
  hint3: ['An empty photograph is not the same as one that is too dark to show anything. Could you see a fish here if one was there?', 'Nothing in the photograph shows a fish. Look at what you can really see in it.'],
  yes3: 'Yes. The photograph is too dark to show a fish, so it cannot tell us whether there were fish or not.',                                   // Q13
  saidP: 'You said the same in Night Cameras: nobody can tell from this picture.',
  ownS: 'What did tell us about the pool was your own sample, which showed too little oxygen.', sciX: 'What did tell us about the pool was the scientist’s sample, which showed too little oxygen.',
};
// the small pictures of question 1 and question 3: the photographs the levels made of the reserve when the record holds them (reserve/finding-pics.js), and
// otherwise the drawings of finding-pics.js and of this file
const imgOf = (url) => (url ? `<img class="wd-qimg" alt="" src="${url}">` : '');
const picOf = (key) => { const saved = savedPics(); if (saved[key]) return saved[key]; try { return drawings()[key] || null; } catch (e) { return null; } };
// the Tracker's violet dotted guess into Kingfisher Pool, drawn simply (builder)
const trackerPic = () => svg('0 0 240 130', `<rect width="240" height="130" rx="6" fill="#1f2a44"/><path d="M20 30c40 10 60 30 90 34s60 0 110 20" stroke="#5fa9c9" stroke-width="16" fill="none" stroke-linecap="round"/>
  <ellipse cx="176" cy="96" rx="34" ry="16" fill="#3f6a6c" stroke="#9ccfe4" stroke-width="2"/><path d="M30 34c40 12 70 36 100 44s30 12 46 18" stroke="#a98bff" stroke-width="5" stroke-dasharray="2 9" fill="none" stroke-linecap="round"/>
  <circle cx="30" cy="34" r="7" fill="#fff" stroke="#a98bff" stroke-width="3"/>`, 'wd-wide');
// the ranger's pole pushed through the green carpet into dark water, drawn simply (builder)
const polePic = () => svg('0 0 240 130', `${SKY}<rect width="240" height="44" fill="url(#wdSky)"/><rect y="42" width="240" height="88" fill="#6fa84a"/><g fill="#5c9a3c"><ellipse cx="40" cy="70" rx="26" ry="6"/><ellipse cx="190" cy="96" rx="30" ry="7"/></g>
  <ellipse cx="128" cy="88" rx="22" ry="8" fill="#2b4a55" stroke="#1f2a44" stroke-width="2"/><path d="M168 10L130 92" stroke="#7a5a3a" stroke-width="6" stroke-linecap="round"/>
  <g stroke="#9ccfe4" stroke-width="2" fill="none"><ellipse cx="128" cy="88" rx="30" ry="11"/></g>`, 'wd-wide');
// the thing that was seen (card C): the first that the record holds, in the plan's order
function seenThing(f) { if (f.pikeVisited) return 'branch'; if (f.went[2]) return 'mink'; if (f.s4) return 'bottle'; return 'pole'; }
const seenPic = (k) => (k === 'branch' ? imgOf(picOf(3)) || branchPic(true) : k === 'mink' ? imgOf(picOf(2)) || TRUTH[1] : k === 'bottle' ? imgOf(picOf(6)) || tubeSmall() : imgOf(picOf(9)) || polePic());
// the facts of the three photographs, the same for every child (Night Cameras, photographs 1 to 3)
const PRINTS = [{ name: 'Otter', lamps: 5, mark: 'tick' }, { name: 'Otter', lamps: 2, mark: 'cross' }, { name: 'Pike', lamps: 5, mark: 'cross' }];
const plain = (t, cls = 'wd-plain') => `<p class="${cls}">${esc(t)}</p>`;
const timed = (els, ms, fn) => els.forEach((e, i) => setTimeout(() => fn(e, i), i * ms));

// Florence's three questions, one after another. Resolves with the list of first answers (or 'skipped'), which the level keeps in its own record.
// moves are the level's small movements in the scene: { q1, q2, q3 } (the trout rises, the kingfisher dives, Ripple rolls)
// from (for checking only, ?at=q2 or ?at=q3) starts at a later question. pageEvidence is no longer used (QUIZ-RETHINK.md item 8); level.js still passes it
export async function askQuestions({ rec, colour, moves = {}, onAnswer, from = 1 }) {
  const f = facts(rec), say = use({}).say, answers = Array.from({ length: from - 1 }, () => null), hop = (el) => { if (!el) return; el.classList.remove('wd-hopping'); void el.offsetWidth; el.classList.add('wd-hopping'); };
  document.body.classList.add('quiz');
  const done = (v) => { answers.push(v); if (onAnswer) onAnswer([...answers]); return v; };
  const skipRest = () => { while (answers.length < 3) answers.push('skipped'); if (onAnswer) onAnswer([...answers]); document.body.classList.remove('quiz'); return answers; };

  // 1. (backlog plan 11, 12 Dec 2026) Which of these was seen, and not guessed? Three plain cards side by side: Spotter's slip, the Tracker's line, and one thing the
  // child saw (from the record). The three cards are the answers; the tick stands on the card that was seen only after the answer Florence was looking for
  if (from <= 1) {
    const k = seenThing(f), C = N.c[k], cards = [{ pic: imgOf(picOf('3alt')) || photoPic(2), ...N.a, slip: true }, { pic: trackerPic(), ...N.b }, { pic: seenPic(k), ...C }];
    const card = (c, i) => `<div class="wd-print wd-qcard" data-i="${i}"><span class="wd-photo">${c.pic}${i === 2 ? `<i class="wd-mark tick">${MARK.tick}</i>` : ''}</span>
      ${c.slip ? `<span class="wd-slip"><b>Spotter:</b> Pike. <span class="lamps">${sureHTML(5)}</span></span>` : ''}<span class="wd-qline">${esc(c.line)}</span></div>`;
    const ev1 = `<div class="wd-q1">${f.cam ? '' : plain(notPlayed('cameras').text)}<div class="wd-prints">${cards.map(card).join('')}</div></div>`;
    const a1 = await question({ number: 1, lead: WORDS.lead, ask: N.ask1, kind: 'pictures', cls: 'wd-q wd-qpics wd-q1q',
      evidence: { pic: ev1, move: (el) => { const pr = el.querySelectorAll('.wd-print'); hop(pr[2].querySelector('.wd-photo')); setTimeout(() => pr[2].classList.add('is-shown'), 500); } },
      answers: cards.map((c) => ({ pic: c.pic, text: c.title })), right: 2, clue: N.clue1,
      yes: () => N.yes1[k], hint: (i) => N.hint1[i] || N.clue1, reward: () => moves.q1 && moves.q1() });
    if (done(a1) === 'skipped') return skipRest(); }

  // 2. Where did all four kinds of evidence show trouble? A table of three places and four kinds, with no sign of trouble before the answer
  if (from <= 2) {
    const cols = ['pipe', 'pool', 'riffle'], names = { pipe: PLACES.oldPipe.name, pool: PLACES.kingfisherPool.name, riffle: PLACES.upperRiffle.name };
    const water = { pipe: f.s2 ? 'clean' : 'none', pool: 'low', riffle: f.s1 ? 'clean' : 'none' };
    const text = (c, k) => (k === 'water' && water[c] === 'none' ? Q.untested : Q.cells[c][k]);
    const pic = (c, k) => (k === 'water' ? waterCell(water[c], c === 'pool' && f.s4 ? colour : null) : CELL[k][c]);
    const table = `<div class="wd-table" role="table"><span class="wd-corner"></span>${cols.map((c) => `<span class="wd-colhead" data-col="${c}">${placePic[c]}<b>${esc(names[c])}</b></span>`).join('')}
      ${['cameras', 'ripple', 'water', 'air'].map((k) => `<span class="wd-rowhead">${kindPic(k)}<b>${esc(Q.rows[k])}</b></span>${cols.map((c) => `<span class="wd-cell" data-col="${c}">${pic(c, k)}<span>${esc(text(c, k))}</span></span>`).join('')}`).join('')}</div>`;
    const ring = f.pic ? `<div class="wd-ringslot">${ringPic(f.threads, colour)}</div>` : '';
    const ev2 = `<div class="wd-q2">${f.pic ? '' : plain(notPlayed('picture').text)}${table}${ring}</div>`;
    const a2 = await question({ number: 2, ask: Q.ask2, kind: 'words', cls: 'wd-q wd-q2q',
      evidence: { pic: ev2, move: (el) => { timed([...el.querySelectorAll('.wd-cell[data-col="pool"]')], 260, (c) => { c.classList.remove('wd-pulse'); void c.offsetWidth; c.classList.add('wd-pulse'); });
        const slot = el.querySelector('.wd-ringslot'); if (slot) setTimeout(() => { slot.classList.add('is-shown'); hop(slot.querySelector('svg')); }, 4 * 260 + 500); } },
      answers: Q.answers2.map((t) => ({ text: t })), right: 1, clue: Q.clue2,
      yes: () => [Q.yes2, f.s2 ? Q.own2 : '', f.ringPlace ? Q.ring2(f.ringPlace, f.lit) : ''].filter(Boolean).join(' '),
      hint: (i) => (i === 0 ? (f.s2 ? Q.hint2.pipeTested : Q.hint2.pipeUntested) : i === 2 ? Q.hint2.riffle : Q.clue2), reward: () => moves.q2 && moves.q2() });
    if (done(a2) === 'skipped') return skipRest(); }

  // 3. (backlog plan 11, 12 Dec 2026) What can this photograph really tell us about the fish? The dark photograph of the pool's camera beside the bright one of the
  // Upper Riffle; on the answer Florence was looking for, the dark photograph brightens a little and still shows nothing
  const ev3 = `<div class="wd-q3n">${f.cam ? '' : plain(notPlayed('cameras').text)}<div class="wd-twin">
      <figure class="wd-shot wd-dark"><span class="wd-photo">${imgOf(picOf(4))}</span><span class="wd-slip"><b>Spotter:</b> No animals. <span class="lamps">${sureHTML(4)}</span></span><figcaption>${esc(N.dark)}</figcaption></figure>
      <figure class="wd-shot"><span class="wd-photo">${imgOf(picOf(1))}</span><figcaption>${esc(N.bright)}</figcaption></figure></div>${plain(N.both, 'wd-both')}</div>`;
  const a3 = await question({ number: 3, ask: N.ask3, kind: 'words', cls: 'wd-q wd-q3q',
    evidence: { pic: ev3, move: (el) => { const d = el.querySelector('.wd-dark .wd-photo'); if (d) d.classList.add('is-lit'); } },
    answers: N.answers3.map((t) => ({ text: t })), right: 2, clue: N.clue3,
    yes: () => [N.yes3, f.saidCannot ? N.saidP : '', f.s4 ? N.ownS : N.sciX].filter(Boolean).join(' '), hint: (i) => N.hint3[i] || N.clue3, reward: () => moves.q3 && moves.q3() });
  if (done(a3) === 'skipped') return skipRest();
  document.body.classList.remove('quiz'); say([WORDS.thanks]); return answers; }
