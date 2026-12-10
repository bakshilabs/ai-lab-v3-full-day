// What the Mission Debrief and Florence's three questions say and show in Eco Town (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 1; built on 7 Dec 2026).
// The shared code in ../debrief/debrief.js runs the board and the questions; this file only makes their content from the records that the six levels sent,
// and draws the board as the town notice board: a paper sheet on two wooden posts with a small roof. Nothing here counts or adds up anything the child answered.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan, used word for word. The part of a sentence made from the record is left out when the record does not hold it.
// A record is what a level sends with its end message (../level-kit/flow.js): { level, sentence, plans, rows, pick, tried, asks }.
import { SAMPLE } from './records.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MARK = { g: '✓', f: '–', p: '✕' };
export const LAND = 0, GETTING_AROUND = 1, FOOD = 3, SCHOOL = 5;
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

// ---- Florence's three questions (rethought on 10 Dec 2026: QUIZ-RETHINK.md section 2, words from QUIZ-WORDS.md items 5 to 19, copied word for word) --------------
// Each gives what question() in ../debrief/debrief.js needs: the evidence, the question, the answers, which answers Florence is looking for (worked out from the marks
// in the record, never written in), her replies, the hint for the button (clue) and the hints after another answer (hint), and the place whose windows flash (place).
const hopIn = (el, sel) => el.querySelectorAll(sel).forEach((t, k) => { t.classList.remove('et-hop'); void t.offsetWidth; t.style.animationDelay = `${k * 0.32}s`; t.classList.add('et-hop'); });
const later = (ms, fn) => setTimeout(fn, ms);
const pulse = (t) => { if (!t) return; t.classList.remove('et-pulse'); void t.offsetWidth; t.classList.add('et-pulse'); };
const allGood = (rows) => !!(rows && rows.length && rows.every((x) => x.mark === 'g'));
const hasAllGood = (r) => !!(r && r.rows && r.rows.some(allGood));
const notTick = (rows) => (rows || []).find((x) => x.mark !== 'g');
const q = (name) => `“${name}”`;
// the words the child chose in a sentence, joined
const chosen = (r) => r.sentence.filter((s) => s && typeof s === 'object').map((s) => s.word).filter(Boolean).join(' and ');
// the caption of a piece of evidence: the words of its aria-label, shown as visible words under the bar (QUIZ-RETHINK.md item 8)
const caption = (html) => { const m = /aria-label="([^"]*)"/.exec(html || ''); return m ? m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') : ''; };
// in the Food level's "Food all year" picture, each season stands on its own line with a small plain label beside the sun and the snowflake (QUIZ-WORDS.md item 19)
const SEASON = ['Summer', 'Winter'];
function seasons(html) { if (typeof document === 'undefined') return html; const t = document.createElement('template'); t.innerHTML = html || ''; const bars = [...t.content.querySelectorAll('.mbar')]; if (bars.length !== 2) return html;
  bars.forEach((b, k) => { const icon = b.previousElementSibling && b.previousElementSibling.tagName.toLowerCase() === 'svg' ? b.previousElementSibling : null, line = document.createElement('span'); line.className = 'et-season-line';
    b.parentNode.insertBefore(line, icon || b); if (icon) line.append(icon); line.insertAdjacentHTML('beforeend', `<small class="et-season">${SEASON[k]}</small>`); line.append(b); });
  for (const n of [...t.content.querySelectorAll('*')].flatMap((e) => [...e.childNodes])) if (n.nodeType === 3 && !n.textContent.trim()) n.remove();
  const box = document.createElement('div'); box.append(t.content.cloneNode(true)); return box.innerHTML; }
// one result card of the questions: the plan's picture and its two lines, and for each row the check's name, its evidence picture, the caption where asked for,
// and the row's sentence and mark, which stay hidden until the card has the class is-shown (QUIZ-RETHINK.md item 8). The card of the Mission Debrief is card() above
const qrow = (x, o) => `<span class="et-qrow"><span class="et-check">${esc(x.check)}.</span><i class="mark ${x.mark}">${MARK[x.mark] || ''}</i>${x.evidence ? `<span class="et-ev">${o.seasons ? seasons(x.evidence) : x.evidence}</span>` : ''}${o.caption && caption(x.evidence) ? `<span class="et-cap">${esc(caption(x.evidence))}</span>` : ''}<span class="et-says">${esc(x.text)}</span></span>`;
const qcard = (p, rows, i, o = {}) => `<div class="et-qc${o.shown ? ' is-shown' : ''}" data-i="${i}"><span class="et-qhead">${p.icon || ''}<span><b>${esc(p.lines[0] || p.name)}</b>${p.lines[1] ? `<b class="et-l2">${esc(p.lines[1])}</b>` : ''}</span></span>${rows.map((x) => qrow(x, o)).join('')}</div>`;

export function questions(recs, names) { const F = facts(recs, names);

  // ---- question 1: Land. Why did the homes on the hill stay dry? The record is used only when the level's three plans are the ones the answers are written for
  const sameLand = (r) => r.plans.length === SAMPLE[LAND].plans.length && r.plans.every((p, i) => p.name === SAMPLE[LAND].plans[i].name);
  const landMine = F.done[LAND] && sameLand(recs[LAND]), land = landMine ? recs[LAND] : SAMPLE[LAND];
  const q1 = { place: LAND, kind: 'words',
    ask: landMine ? 'You made it rain, and the river rose. Which of these kept the homes dry?' : 'When the river rises, which of these keeps homes dry?',
    evidence: { pic: `<div class="et-q1n">${F.done[LAND] ? '' : `<p class="et-qnote">${esc(notPlayed([names[LAND]]))}</p>`}<div class="et-qcards et-n3">${land.plans.map((p, i) => qcard(p, land.rows[i], i, { shown: true })).join('')}</div></div>`,
      // the second lines of the far meadow and the far hill are underlined one after the other, and the hill's card hops once
      move: (el) => { const c = el.querySelectorAll('.et-qc'); [1, 2].forEach((k, n) => later(n * 700, () => { const l = c[k] && c[k].querySelector('.et-l2'); if (l) l.classList.add('is-under'); }));
        later(1400, () => { if (c[2]) { c[2].classList.remove('et-hop'); void c[2].offsetWidth; c[2].classList.add('et-hop'); } }); } },
    answers: [{ text: 'Building far from the river.' }, { text: 'Building high up.' }, { text: 'Building on a raised bank.' }], right: 1,
    yes: () => { if (!landMine) return 'Yes. Building high up keeps homes dry. The far meadow is far from the river too, but it is low, and the water reaches it.';
      const r = recs[LAND], x = notTick(r.rows[r.pick]); return `Yes. Building high up kept the homes dry. The far meadow was far from the river too, but it is low, and the water reached it. You asked for land that is ${chosen(r)}, and you kept ${q(kept(r).name)}.${x ? ` ${x.text}` : ''}`; },
    clue: 'Look at the far meadow. It is far from the river. What happened to its homes?',
    hint: (i) => (i === 0 ? 'The far meadow was far from the river too. Look at what the water did there.' : 'Look at the homes beside the river. What did the river do to their bank?') };

  // ---- question 2: Getting around. Which plan did both things? Florence is looking for every plan whose rows are all ticks
  const gaMine = F.done[GETTING_AROUND] && hasAllGood(recs[GETTING_AROUND]), ga = gaMine ? recs[GETTING_AROUND] : SAMPLE[GETTING_AROUND];
  const both = ga.plans.map((_, i) => i).filter((i) => allGood(ga.rows[i]));
  const gaStrip = gaMine ? strip(ga) : `${F.done[GETTING_AROUND] ? '' : `<p class="et-qnote">${esc(notPlayed([names[GETTING_AROUND]]))}</p>`}<span class="et-strip">${esc(String(SAMPLE[GETTING_AROUND].sentence[0]).replace(/^(.*?\.)\s.*$/, '$1'))}</span>`;
  const gaEnd = (i) => { const r = recs[GETTING_AROUND], k = r.pick, a = otherTried(r), x = allGood(r.rows[k]) ? null : notTick(r.rows[k]), tail = x ? ` ${x.text}` : '';
    if (a !== undefined) return `You tried ${q(r.plans[a].name)} first, and then kept ${q(kept(r).name)}.${tail}`;
    if (k === i) return 'You kept it.'; return `You kept ${q(kept(r).name)}.${tail}`; };
  const q2 = { place: GETTING_AROUND, kind: 'pictures',
    ask: 'The town wanted people to walk to the shops, and it wanted to keep its old trees. Which plan did both?',
    evidence: { pic: `<div class="et-q2n">${gaStrip}<div class="et-qcards et-n3">${ga.plans.map((p, i) => qcard(p, ga.rows[i], i, { caption: true })).join('')}</div></div>`,
      // the ticks, dashes and crosses appear on the three columns, one column after another
      move: (el) => el.querySelectorAll('.et-qc').forEach((c, k) => later(k * 450, () => c.classList.add('is-shown'))) },
    answers: ga.plans.map((p) => ({ text: p.name, pic: `<span class="et-pa2">${p.icon || ''}</span>` })), right: both,
    yes: (i) => { const [a, b] = ga.rows[i].map((x) => x.text); return gaMine ? `Yes. ${a} ${b} I suggested all three plans, and your test showed which one did both. ${gaEnd(i)}` : `Yes. ${a} ${b} I suggested all three plans, and the test showed which one did both.`; },
    clue: 'Take one need at a time. First find the plans where all ten old trees stayed. Then look at the walking in those plans.',
    hint: (i) => { const x = notTick(ga.rows[i]); return `${x ? `${x.text} ` : ''}Look for the plan where both bars are full.`; },
    // the two bars of the chosen plan pulse in turn, after the marks have appeared
    pulse: (el, i) => { const c = el.querySelector(`.et-qc[data-i="${i}"]`); if (c) c.querySelectorAll('.et-ev').forEach((t, k) => later(1500 + k * 600, () => pulse(t))); } };

  // ---- question 3: Food. What did the indoor farm do better? The right-hand card is the plan that is good on every check; the left-hand card is the plan the child
  // kept if it is not that one, otherwise the plan the child tried and did not keep, otherwise plan 0
  const foodMine = F.done[FOOD] && hasAllGood(recs[FOOD]), food = foodMine ? recs[FOOD] : SAMPLE[FOOD];
  const R = food.plans.findIndex((_, i) => allGood(food.rows[i]));
  let L = 0; if (foodMine) { const r = recs[FOOD], a = otherTried(r); L = !allGood(r.rows[r.pick]) ? r.pick : a !== undefined ? a : 0; }
  if (L === R) L = food.plans.findIndex((_, i) => !allGood(food.rows[i]));
  // the answers stand for checks: answer 0 is "Food all year" (winter), answer 1 is "Short journey", answer 2 (summer) is never one Florence is looking for
  const rowOf = (ans) => food.rows[L].findIndex((x) => (ans === 1 ? /journey/i.test(x.check) : /all year/i.test(x.check)));
  const differ = [0, 1].filter((ans) => { const d = rowOf(ans); return d >= 0 && food.rows[L][d].mark !== 'g'; });
  const foodEnd = () => { const r = recs[FOOD], a = otherTried(r); if (r.pick === L) return `You kept ${q(food.plans[L].name)}.`;
    if (r.pick === R && a === L) return `You tried ${q(food.plans[L].name)} first, and then kept the indoor farm.`; return 'You kept the indoor farm.'; };
  const q3 = { place: FOOD, kind: 'words',
    ask: `Look at ${q(food.plans[L].name)} and the indoor farm. What did the indoor farm do better?`,
    evidence: { pic: `<div class="et-q3n">${F.done[FOOD] ? '' : `<p class="et-qnote">${esc(notPlayed([names[FOOD]]))}</p>`}<div class="et-qcards et-n2">${[L, R].map((k) => qcard(food.plans[k], food.rows[k], k, { seasons: true })).join('')}</div></div>`,
      // the row that differs pulses on the left-hand card and then on the right-hand card, and then the marks appear on both cards
      move: (el) => { const c = el.querySelectorAll('.et-qc'), d = differ.map(rowOf); [0, 1].forEach((n) => later(n * 700, () => d.forEach((k) => pulse(c[n] && c[n].querySelectorAll('.et-qrow')[k]))));
        later(1500, () => c.forEach((x) => x.classList.add('is-shown'))); } },
    answers: [{ text: 'The indoor farm gave food in winter too.' }, { text: 'The indoor farm’s food had a shorter journey.' }, { text: 'The indoor farm gave more food in summer.' }], right: differ.length ? differ : [0],
    yes: (i) => { const d = rowOf(i), a = food.rows[L][d].text, b = food.rows[R][d].text;
      return foodMine ? `Yes. ${a} ${b} I suggested both plans, and your test showed the difference. ${foodEnd()}` : `Yes. ${a} ${b} I suggested both plans, and the test showed the difference.`; },
    clue: 'Look at one row at a time. Find the row where the two pictures are different.',
    hint: (i) => (i === 2 ? 'Both plans were full in summer. Look at the other pictures.' : i === 1 ? 'Both journeys were short. Look at the winter picture.' : 'Both plans had food in winter. Look at the journey pictures.') };
  return [q1, q2, q3]; }

// ---- the town notice board: a paper sheet with four pins, on two wooden posts, under a small roof --------------------------------------------------
// The roof, the posts and the pins are alive (data-toy): they wobble under the pointer and hop when clicked, with the soft note, and look like nothing that can be pressed
export const noticeBoard = (sheet) => { const nb = document.createElement('div'); nb.className = 'et-nb';
  nb.innerHTML = '<div class="et-posts"><i data-toy></i><i data-toy></i></div><div class="et-roof" data-toy><span></span></div>';
  sheet.classList.add('et-paper'); for (const c of ['tl', 'tr', 'bl', 'br']) sheet.insertAdjacentHTML('beforeend', `<i class="et-pin et-${c}" data-toy></i>`); nb.append(sheet); return nb; };
