// What the Mission Debrief and Florence's three questions say and show in Eco Town (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 1; built on 7 Dec 2026).
// The shared code in ../debrief/debrief.js runs the board and the questions; this file only makes their content from the records that the six levels sent,
// and draws the board as the town notice board: a paper sheet on two wooden posts with a small roof. Nothing here counts or adds up anything the child answered.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan, used word for word. The part of a sentence made from the record is left out when the record does not hold it.
// A record is what a level sends with its end message (../level-kit/flow.js): { level, sentence, plans, rows, pick, tried, asks }.
import { SAMPLE } from './records.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MARK = { g: '✓', f: '–', p: '✕' };
export const LAND = 0, FOOD = 3, SCHOOL = 5;
const played = (r) => !!(r && r.plans && r.plans.length && Number.isInteger(r.pick) && r.plans[r.pick]);
const kept = (r) => r.plans[r.pick];
// the plan that the child tried and did not keep, or the first one tried when the child went back to it: the "first plan" of "you tried ... and then kept ..."
const otherTried = (r) => { const t = (r.tried || []).filter((i) => Number.isInteger(i) && r.plans[i]); return t.find((i) => i !== r.pick); };
const notPlayed = (names) => `You did not play ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]} this time.`;

// ---- small pictures made from the record -----------------------------------------------------------------------------------------------------
// a plan's tag: its picture and its two lines, as in the levels
const tag = (p, cls = '') => `<span class="et-tag ${cls}">${p.icon || ''}<span><b>${esc(p.lines[0] || p.name)}</b>${p.lines[1] ? `<b>${esc(p.lines[1])}</b>` : ''}</span></span>`;
// a plan's picture with the place's name under it, for the six places at once
const cell = (r, name, k) => (played(r) ? `<span class="et-cell" data-i="${k}">${kept(r).icon || ''}<small>${esc(name)}</small></span>` : `<span class="et-cell is-gap" data-i="${k}"><span class="et-blank"></span><small>${esc(name)}</small></span>`);
const bigCell = (r, name, k) => `<span class="et-bigcell" data-i="${k}"><small>${esc(name)}</small>${played(r) ? tag(kept(r)) : '<span class="et-tag is-gap"><span class="et-blank"></span></span>'}</span>`;
// the rows of a result card: the check, its evidence and the mark, and in the large view the sentence too, as the child saw them in the level
const row = (x, full) => `<span class="et-row"><span class="et-check">${esc(x.check)}.</span>${x.evidence ? `<span class="et-ev">${x.evidence}</span>` : ''}${full ? `<span class="et-says">${esc(x.text)}</span>` : ''}<i class="mark ${x.mark}">${MARK[x.mark] || ''}</i></span>`;
const card = (p, rows, full, cls = '') => `<span class="et-rc ${cls}">${tag(p)}${rows.map((x) => row(x, full)).join('')}</span>`;
// the sentence on a paper strip with the child's own words in bold
const strip = (r) => `<span class="et-strip">${r.sentence.map((s) => (typeof s === 'string' ? esc(s === '.' ? s : `${s} `) : `<b>${esc(s.word || '…')}</b> `)).join('').replace(/ \./g, '.')}</span>`;
// two tags with an arrow from the plan tried first to the plan kept. The arrow can draw itself again
const ARROW = '<svg class="et-arrow" viewBox="0 0 44 34" aria-hidden="true"><path pathLength="1" d="M22 3v24" /><path pathLength="1" d="M10 17l12 12 12-12" /></svg>';
const change = (r, a) => `<span class="et-change">${tag(r.plans[a])}${ARROW}${tag(kept(r))}</span>`;
const six = (recs, names) => `<span class="et-six">${names.map((n, k) => cell(recs[k], n, k)).join('')}</span>`, bigSix = (recs, names) => `<span class="et-six is-big">${names.map((n, k) => bigCell(recs[k], n, k)).join('')}</span>`;

// ---- what the records say --------------------------------------------------------------------------------------------------------------------
export function facts(recs, names) {
  const done = names.map((_, k) => played(recs[k])), missing = names.filter((_, k) => !done[k]);
  const notGood = names.findIndex((_, k) => done[k] && (recs[k].rows[recs[k].pick] || []).some((x) => x.mark !== 'g'));
  const asked = names.findIndex((_, k) => done[k] && recs[k].asks > 0);
  const changed = names.findIndex((_, k) => done[k] && otherTried(recs[k]) !== undefined);
  const lastDone = done.lastIndexOf(true);
  return { done, missing, notGood, asked, changed, lastDone, none: lastDone < 0 };
}

// ---- the Mission Debrief: three headings, always in this order ---------------------------------------------------------------------------------------
export function columns(recs, names) { const F = facts(recs, names), cards = { a: [], b: [], c: [] };
  // What happened, card 1: the six plans kept
  if (F.none) cards.a.push({ empty: true, text: notPlayed(names) });
  else cards.a.push({ id: 'six', pic: six(recs, names), big: bigSix(recs, names), text: F.missing.length ? notPlayed(F.missing) : 'You planned six places, and every one is now part of Eco Town.' });
  // What happened, card 2: the first plan kept, in the game's order, that has a row which is not good; if there is none, the School plan kept
  if (F.notGood >= 0) { const r = recs[F.notGood], x = r.rows[r.pick].find((q) => q.mark !== 'g'); cards.a.push({ id: 'rows', pic: card(kept(r), r.rows[r.pick], false), big: card(kept(r), r.rows[r.pick], true), text: `${names[F.notGood]}: ${x.text}` }); }
  else if (!F.none) { const k = F.done[SCHOOL] ? SCHOOL : F.lastDone, r = recs[k]; cards.a.push({ id: 'rows', pic: card(kept(r), r.rows[r.pick], false), big: card(kept(r), r.rows[r.pick], true), text: 'In every place, your plan did well on every check.' }); }
  // The important trade-off: the Food level's gardens and big farm, side by side with "but" between them
  let note = '';
  if (F.done[FOOD]) { const r = recs[FOOD]; cards.b.push({ id: 'gardens', pic: card(r.plans[0], r.rows[0], false), big: card(r.plans[0], r.rows[0], true), text: 'The gardens were close, but they had little food in winter.' },
    { id: 'farm', pic: card(r.plans[1], r.rows[1], false), big: card(r.plans[1], r.rows[1], true), text: 'The big farm had food all year, but its food came a long way.' }); note = `Florence suggested both. You kept ${kept(r).name}.`; }
  else cards.b.push({ empty: true, text: notPlayed([names[FOOD]]) });
  // What you did, card 1: the sentence of the first level where the child asked again, otherwise Land's
  { const k = F.asked >= 0 ? F.asked : LAND, r = recs[k]; if (F.done[k]) cards.c.push({ id: 'strip', pic: strip(r), text: F.asked >= 0 ? `In ${names[k]} you asked Florence again with different words.` : 'You asked Florence with your own words.' }); else cards.c.push({ empty: true, text: notPlayed([names[k]]) }); }
  // What you did, card 2: the first level where a second plan was tried; if there is none, the six plans and that every plan was tested first
  cards.c.push(wydTwo(recs, names, F));
  return [{ key: 'happened', heading: 'What happened', cards: cards.a }, { key: 'tradeoff', heading: 'The important trade-off', cards: cards.b, join: cards.b.length > 1 ? 'but' : '', note }, { key: 'did', heading: 'What you did', cards: cards.c }]; }
function wydTwo(recs, names, F) {
  if (F.changed >= 0) { const r = recs[F.changed], a = otherTried(r); return { id: 'change', pic: change(r, a), text: `In ${names[F.changed]} you tried ${r.plans[a].name} and then kept ${kept(r).name}.` }; }
  if (F.none) return { empty: true, text: notPlayed(names) };
  return { id: 'six2', pic: six(recs, names), big: bigSix(recs, names), text: "You tested Florence's plans in every place before you chose." }; }

// ---- Florence's three questions ------------------------------------------------------------------------------------------------------------------
// Each gives what question() in ../debrief/debrief.js needs, and the place whose windows flash after the answer Florence was looking for (-1: every place)
const hopIn = (el, sel) => el.querySelectorAll(sel).forEach((t, k) => { t.classList.remove('et-hop'); void t.offsetWidth; t.style.animationDelay = `${k * 0.32}s`; t.classList.add('et-hop'); });
export function questions(recs, names) { const F = facts(recs, names), land = F.done[LAND] ? recs[LAND] : SAMPLE[LAND], food = F.done[FOOD] ? recs[FOOD] : SAMPLE[FOOD];
  const q1 = { place: LAND, ask: 'Look at your sentence and my three plans. How did I help you plan the land?', kind: 'words',
    evidence: { pic: `<div class="et-q1">${F.done[LAND] ? strip(recs[LAND]) : `<span class="et-strip is-gap">${esc(notPlayed([names[LAND]]))}</span>`}<span class="et-three">${land.plans.map((p) => tag(p)).join('')}</span></div>`, move: (el) => hopIn(el, '.et-three .et-tag') },
    answers: [{ text: 'You suggested plans. I tested them and chose.' }, { text: 'You chose the plan for me.' }, { text: 'You built the town without me.' }], right: 0,
    yes: () => `Yes. You asked, I suggested three plans, and you tested them.${F.done[LAND] ? ` You chose ${kept(recs[LAND]).name}.` : ''}`,
    hint: 'Look at who did what. Who pressed the test button, and who chose?' };
  const q2 = { place: FOOD, ask: 'The town needed a short journey for its food, and food all year. Click a plan where one went well and the other did not.', kind: 'pictures',
    evidence: { pic: `<div class="et-q2">${food.plans.map((p, i) => card(p, food.rows[i], true, `et-fc" data-i="${i}`)).join('')}</div>` },
    answers: food.plans.map((p, i) => ({ text: p.name, pic: `<span class="et-pa">${p.icon || ''}<span>${food.rows[i].map((x) => `<span class="et-row"><span class="et-check">${esc(x.check)}.</span>${x.evidence ? `<span class="et-ev">${x.evidence}</span>` : ''}</span>`).join('')}</span></span>` })), right: [0, 1],
    yes: (i) => `Yes. ${i === 0 ? 'The gardens were close, but had little food in winter.' : 'The big farm had food all year, but its food came a long way.'} Those two needs pulled against each other.${F.done[FOOD] ? ` You kept ${kept(recs[FOOD]).name}.` : ''}`,
    hint: 'The indoor farm did well on both checks. Look for a card where one check went well and the other did not.',
    // the two rows of the chosen card pulse in turn
    pulse: (el, i) => { const c = el.querySelector(`.et-fc[data-i="${i}"]`); if (c) hopIn(c, '.et-row'); } };
  const wyd = wydTwo(recs, names, F);
  const q3 = { place: F.changed >= 0 ? F.changed : F.asked >= 0 ? F.asked : -1, ask: 'What did you do to end up with a good plan?', kind: 'words',
    evidence: { pic: `<div class="et-q3">${wyd.empty ? `<span class="et-strip is-gap">${esc(wyd.text)}</span>` : wyd.pic}<p class="et-qtext">${wyd.empty ? '' : esc(wyd.text)}</p></div>`,
      move: (el) => { const a = el.querySelector('.et-arrow'); if (a) { a.classList.remove('is-draw'); void a.offsetWidth; a.classList.add('is-draw'); } else hopIn(el, '.et-cell'); } },
    answers: [{ text: 'I looked at what the test showed, and then I chose or changed the plan.' }, { text: 'I took the first plan without looking.' }, { text: 'I asked Florence to choose.' }], right: 0,
    yes: () => { if (F.changed >= 0) { const r = recs[F.changed]; return `Yes. In ${names[F.changed]} you tried ${r.plans[otherTried(r)].name}, saw what changed, and kept ${kept(r).name}.`; }
      if (F.asked >= 0) return `Yes. In ${names[F.asked]} you asked me again, and my plans changed.`;
      return `Yes.${F.none ? '' : ' You tested my plans in every place before you chose.'} Next time, press 'Try another plan' to compare two plans in the town.`; },
    hint: 'Think about the test. What did you look at before you chose?' };
  return [q1, q2, q3]; }

// ---- the town notice board: a paper sheet with four pins, on two wooden posts, under a small roof --------------------------------------------------
// The roof, the posts and the pins are alive (data-toy): they wobble under the pointer and hop when clicked, with the soft note, and look like nothing that can be pressed
export const noticeBoard = (sheet) => { const nb = document.createElement('div'); nb.className = 'et-nb';
  nb.innerHTML = '<div class="et-posts"><i data-toy></i><i data-toy></i></div><div class="et-roof" data-toy><span></span></div>';
  sheet.classList.add('et-paper'); for (const c of ['tl', 'tr', 'bl', 'br']) sheet.insertAdjacentHTML('beforeend', `<i class="et-pin et-${c}" data-toy></i>`); nb.append(sheet); return nb; };
