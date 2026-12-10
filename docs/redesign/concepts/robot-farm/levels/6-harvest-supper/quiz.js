// Florence's three questions at the Harvest Supper, as thought through again on 10 December 2026 (../../QUIZ-RETHINK.md, sections 2 and 3).
// Every sentence a child reads here is the writer's, copied word for word from ../../QUIZ-WORDS.md; the names in them (the crate signs, the
// tags, the levels, the robots and the people) are the game's own.
// The shared code in ../../../debrief/debrief.js runs each question (the answers, "Give me a hint", "Try again", "Go on", "Skip the questions");
// this file makes the questions from the record and stages them: each question's evidence at the top of the picture, Grandad Joe dealing the
// picture answers of question 2 on to the table like cards, and, for the answer Florence was looking for, the evidence's own small movement,
// the robot's lamp turning green and the family clapping. Nothing is counted or added up. Florence is never wrong: the mistakes belong to Pip and Digby.
// The record holds the first results as counts only, so questions 1 and 2 show a fixed scene from their level and use the child's counts only in
// Florence's reply; question 3 shows the first harvest run, which was the same for every child.
// The three old questions (the snowy cabbages, the false positive in words, the violet apple) and their round thought-pictures are no longer
// asked; their code stays in thought.js, unused.
import { use, question } from '../../../debrief/debrief.js';
import { says, setTray, btn, $ } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { portrait } from './thought.js';
import { example, cut } from './paint.js';
import { weedOf } from './book.js';
import { notPlayed } from './debrief-record.js';
import { DATA, SPECS, weedPlant, digby, decide, see } from '../../farm/brain.js';
import { paintMosaic, paintThing } from '../../farm/produce.js';
import { TRIM } from '../../farm/robots.js';

export const QW = {
  lead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',
  thanks: 'Thank you. Those were my three questions.',
};
// the writer's words (QUIZ-WORDS.md), by the numbers of the plan
const QT = {
  q1: { ask: 'Pip was sure about one tomato and asked Grandad Joe about the other. Which one ended up in the wrong crate?',
    answers: ['The tomato that Pip asked about.', 'The tomato that Pip was sure about.', 'Both of the two tomatoes on the belt.'],
    rotten: 'Grandad Joe says: rotten.', notRipe: 'Grandad Joe says: not ripe yet.', sure: 'Pip was sure.', unsure: 'Pip was not sure, and asked.', put: 'Grandad Joe put it here.',
    yes: ['Yes. Pip was sure about the mouldy tomato, and it still went in the Ripe crate. A rotten tomato does not belong there.', 'When Pip was not sure, it stopped and asked. Grandad Joe put that tomato in the right crate. Asking is never a mistake.'],
    clue: 'Look at what Grandad Joe calls each tomato. Then look at the crate it is in.',
    hintAsked: 'Grandad Joe looked at that tomato and put it in the right crate. Look at the other tomato.', hintBoth: 'One of the two tomatoes is in the right crate. Read the sign on each crate.' },
  q2: { ask: 'With only these three tagged plants, Digby pulled up this muddy lettuce. Which tagged plant did it look most like to Digby?',
    answers: ['The lettuce, tagged Keep.', 'The thistle, tagged Pull.', 'The dock, tagged Pull.'],
    muddy: 'A lettuce, covered in mud.', saw: 'What Digby saw.', closest: 'Its closest example.',
    yes: ['Yes. To you it is a lettuce, but to Digby it was a brown shape. The closest tagged plant was the brown dock, and the dock is a weed. So Digby said “weed”, and it was a crop. That is called a false positive.'],
    showed: 'I showed you what Digby saw, and you chose the tags.',
    clue: 'Digby does not see a lettuce. Look at the round window to see what colour Digby saw.',
    hintLettuce: 'To you, both are lettuces. But this lettuce is green, and Digby saw brown.', hintThistle: 'The thistle is a weed, but it is green and spiky. Which tagged plant is brown?' },
  q3: { ask: 'Pip picked the red apples in the sun, and threw away the red apples in the shadow. Why?',
    answers: ['In the shadow, the apples looked dark to Pip.', 'Pip’s book had no pictures of red apples.', 'Pip had forgotten the examples in its book.'],
    sun: 'In the sun', shadow: 'In the shadow', closest: 'Its closest example.',
    yes: ['Yes. Pip picked the red apples in the sun, so it had not forgotten anything. In the long evening shadow, a red apple looks dark to Pip. The closest example in its book was a brown, rotten apple.', 'All of Pip’s examples came from August, when there were no long shadows. So Pip needed examples of how the farm looks now.'],
    clue: 'Look at the two round windows. They show what Pip saw in the sun and in the shadow.',
    hintNoRed: 'Look at Pip’s book. Two of its pages show red apples. And Pip picked the red apples in the sun.', hintForgot: 'Pip picked every red apple in the sun. What was different about the ones it threw away?' },
};
// the names on the crates and the plank are the signs of Training Table (1-training-table/scene.js); the book's three labels are those of every book
const SIGN = { ripe: 'Ripe', notRipe: 'Not ripe yet', rotten: 'Rotten', plank: 'Ask Grandad Joe' };

const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const words = (cls, text) => el('span', `rf-w ${cls || ''}`, esc(text));
const count = (k, one, many) => `${k} ${k === 1 ? one : many}`;
const toms = (k) => count(k, 'tomato', 'tomatoes'), crops = (k) => (k === 0 ? 'none' : count(k, 'crop', 'crops')), photos = (k) => count(k, 'photograph', 'photographs');

// "Skip the questions" stands at the left end of the band, before Florence's words; every other button goes in the tray at the right end
let leftBtn = null;
function tray(els) { if (leftBtn) { leftBtn.remove(); leftBtn = null; } const rest = [];
  for (const e of els) { if (e.classList.contains('dq-skip')) { leftBtn = e; e.dataset.t = 'qskip'; $('say').before(e); } else { e.dataset.t = e.classList.contains('dq-hint') ? 'qhint' : e.classList.contains('sun') ? 'qsun' : 'qquiet'; rest.push(e); } }
  setTray(rest); }

// ---- small painted parts of the evidence --------------------------------------------------------------------------------------------------
const canvas = (w, h) => { const c = document.createElement('canvas'), r = 2; c.width = w * r; c.height = h * r; c.style.width = `${w}px`; c.style.height = `${h}px`; const x = c.getContext('2d'); x.scale(r, r); return [c, x]; };
// a wooden crate, with the things in it sitting over its top rail
function crate(things, w = 112, h = 84) { const [c, x] = canvas(w, h), top = h * 0.5;
  const sz = Math.min(w / Math.max(1.6, things.length + 0.4), h * 0.66); things.forEach((t, k) => x.drawImage(cut(t, sz), w / 2 - (things.length * sz) / 2 + k * sz, top - sz * 0.8, sz, sz));
  x.fillStyle = '#b08452'; x.fillRect(4, top, w - 8, h - top - 2); x.fillStyle = '#8f6a40'; x.fillRect(4, top + (h - top) * 0.45, w - 8, 3); x.fillRect(4, top, w - 8, 3);
  x.fillStyle = '#7a5634'; x.fillRect(4, top, 5, h - top - 2); x.fillRect(w - 9, top, 5, h - top - 2); return c; }
// the plank "Ask Grandad Joe": a flat board on two short legs, empty, because Grandad Joe took the tomato from it
function plank(w = 96, h = 40) { const [c, x] = canvas(w, h); x.fillStyle = '#7a5634'; x.fillRect(10, h * 0.45, 6, h * 0.55); x.fillRect(w - 16, h * 0.45, 6, h * 0.55);
  x.fillStyle = '#b08452'; x.fillRect(2, h * 0.3, w - 4, h * 0.22); x.fillStyle = '#8f6a40'; x.fillRect(2, h * 0.47, w - 4, 3); return c; }
// the compost heap, with the things on it
function heap(things, w = 112, h = 74) { const [c, x] = canvas(w, h);
  x.fillStyle = '#4a3220'; x.beginPath(); x.moveTo(6, h - 4); x.quadraticCurveTo(w * 0.3, h * 0.28, w / 2, h * 0.3); x.quadraticCurveTo(w * 0.72, h * 0.28, w - 6, h - 4); x.closePath(); x.fill();
  x.fillStyle = '#6a4a2c'; for (let i = 0; i < 14; i++) { x.fillRect(14 + ((i * 37) % (w - 34)), h * 0.55 + ((i * 13) % (h * 0.35)), 6, 3); } x.fillStyle = '#5f8a3a'; for (let i = 0; i < 5; i++) x.fillRect(22 + i * 15, h * 0.62 + (i % 2) * 8, 7, 3);
  const sz = h * 0.5; things.forEach((t, k) => x.drawImage(cut(t, sz), w / 2 - (things.length * sz) / 2 + k * sz, h * 0.16, sz, sz)); return c; }
// the robot's eye window (the dark window with the robot's trim round it, as farm/eye.js draws it), holding the 8 by 8 mosaic of a thing
function eyeWin(robot, thing, cond, size) { const w = el('div', 'rf-win'); w.style.setProperty('--trim', TRIM[robot]); const [c, x] = canvas(size, size); paintMosaic(x, thing, cond || {}, 0, 0, size); c.className = 'rf-mos'; w.append(c); return w; }
// a planted tag of Weed Hunt: the round green "Keep" tag or the square purple "Pull" tag, on its stick
function tagOn(x, label, cx, base, k) { x.fillStyle = '#c9b48a'; x.fillRect(cx - 2 * k, base - 46 * k, 4 * k, 46 * k); x.lineWidth = 3 * k; x.strokeStyle = '#1f2a44';
  if (label === 'Keep') { x.fillStyle = '#2f9a55'; x.beginPath(); x.arc(cx, base - 56 * k, 15 * k, 0, 7); x.fill(); x.stroke(); }
  else { x.fillStyle = '#7b3fb5'; x.beginPath(); x.rect(cx - 14 * k, base - 70 * k, 28 * k, 28 * k); x.fill(); x.stroke(); } }
// question 2's answer cards: one tagged plant in the sun, painted as a person sees it (as the book's pages paint it), with its tag planted beside it
function plantCard(kind, label, w = 200, h = 150) { const [c, x] = canvas(w, h); x.fillStyle = '#f4ecdc'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#6a4a2c'; x.fillRect(0, h - 22, w, 22); const s = h - 14; paintThing(x, weedPlant(kind, 'sun'), w * 0.06, h - 22 - s + 14, s, {});
  x.fillStyle = '#6a4a2c'; x.fillRect(0, h - 22, w, 22); tagOn(x, label, w * 0.84, h - 16, 1.25); return c; }

// ---- the evidence of each question ---------------------------------------------------------------------------------------------------------
const B5 = DATA.table.belt.find((t) => t.id === 'b5'), B6 = DATA.table.belt.find((t) => t.id === 'b6');
// question 1: the mouldy tomato that Pip was sure about (in the Ripe crate), beside the half-ripe tomato that Pip asked about (put right by Grandad Joe)
function ev1(played) { const box = el('div', 'rf-ev rf-ev1'); if (!played.table) box.append(words('rf-np', notPlayed('table')));
  const cols = el('div', 'rf-cols');
  const a = el('div', 'rf-col'); a.append(example({ thing: B6 }, 104), words('', QT.q1.rotten));
  const pa = el('div', 'rf-pip'); pa.append(portrait('pip', 62, { close: true }), words('', QT.q1.sure)); a.append(pa);
  const ca = el('div', 'rf-crate'); ca.append(el('span', 'rf-sign', esc(SIGN.ripe)), crate([B6])); ca.append(el('i', 'rf-mark rf-ring', '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="#c8402f" stroke-width="3"/></svg>'), el('i', 'rf-mark rf-cross', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#c8402f"/><path d="M7.5 7.5l9 9M16.5 7.5l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>')); a.append(ca);
  const b = el('div', 'rf-col'); b.append(example({ thing: B5 }, 104), words('', QT.q1.notRipe));
  const pb = el('div', 'rf-pip'); pb.append(portrait('pip', 62, { lamp: 'unsure', close: true }), words('', QT.q1.unsure)); b.append(pb);
  const way = el('div', 'rf-way'); const pl = el('div', 'rf-crate rf-plank'); pl.append(el('span', 'rf-sign', esc(SIGN.plank)), plank(110, 40));
  const cb = el('div', 'rf-crate'); cb.append(el('span', 'rf-sign', esc(SIGN.notRipe)), crate([B5]), el('i', 'rf-mark rf-tick', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2f9a55"/><path d="M6.5 12.5l3.6 3.6 7.4-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'));
  way.append(pl, el('i', 'rf-arrow', '<svg viewBox="0 0 40 20"><path d="M2 10h30" stroke="#1f2a44" stroke-width="3.5" stroke-linecap="round"/><path d="M27 3l9 7-9 7" fill="none" stroke="#1f2a44" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'), cb);
  b.append(way, words('rf-put', QT.q1.put));
  cols.append(a, b); box.append(cols); return box; }
// question 2: the muddy lettuce as a person sees it, beside Digby's eye; after the answer, the dock as Digby sees it, joined to it
const MUDDY = weedPlant('lettuce', 'mud');
// Digby's window is drawn from the traits Digby's brain sees (the mud turns the lettuce's tone brown), so that it shows the brown shape Digby
// matched; both windows of question 2 are drawn this way so that they can be compared
const digbySees = (plant) => ({ ...plant, ...see(plant, SPECS.weeds) });
function ev2(played) { const box = el('div', 'rf-ev rf-ev2'); if (!played.weeds) box.append(words('rf-np', notPlayed('weeds')));
  const row = el('div', 'rf-row2');
  const f1 = el('figure', 'rf-fig'); f1.append(example({ thing: MUDDY }, 150), words('', QT.q2.muddy));
  const f2 = el('figure', 'rf-fig'); f2.append(eyeWin('digby', digbySees(MUDDY), {}, 168), words('', QT.q2.saw));
  const f3 = el('figure', 'rf-fig rf-later'); f3.append(eyeWin('digby', digbySees(weedPlant('dock', 'sun')), {}, 168), words('', QT.q2.closest));
  row.append(f1, f2, el('i', 'rf-join rf-later'), f3); box.append(row); return box; }
// question 3: Pip's August book, over the first run's two rows "In the sun" and "In the shadow"
const RED = DATA.harvest.row.find((t) => t.kind === 'red' && !t.shadow), RED_SH = DATA.harvest.row.find((t) => t.kind === 'red' && t.shadow);
function ev3(played) { const box = el('div', 'rf-ev rf-ev3'); if (!played.harvest) box.append(words('rf-np', notPlayed('harvest')));
  const top = el('div', 'rf-booktop'), book = el('div', 'rf-abook'); book.style.setProperty('--trim', TRIM.pip);
  for (const lab of [SIGN.ripe, SIGN.notRipe, SIGN.rotten]) { const g = el('div', 'rf-agrp'); g.append(words('rf-alab', lab)); const ths = el('div', 'rf-aths');
    for (const t of DATA.harvest.august.filter((a) => a.truth === lab)) { const c = example({ thing: t }, 52); c.dataset.id = t.id; ths.append(c); } g.append(ths); book.append(g); }
  top.append(book, words('rf-later rf-closest', QT.q3.closest)); box.append(top);
  const rows = el('div', 'rf-rows3');
  const mk = (lab, thing, cond, end, cls) => { const r = el('div', `rf-row3 ${cls}`); r.append(words('rf-rlab', lab), example({ thing }, 74), eyeWin('pip', thing, cond, 74), end); return r; };
  rows.append(mk(QT.q3.sun, RED, {}, crate([RED, RED], 104, 74), 'rf-sun'), mk(QT.q3.shadow, RED_SH, { shadow: true }, heap([RED], 104, 74), 'rf-shadow'));
  box.append(rows, el('div', 'rf-lines')); return box; }

// the small movement of each question's evidence, after the answer Florence was looking for
const hop = (e) => { if (!e) return; e.classList.remove('rf-hop'); void e.offsetWidth; e.classList.add('rf-hop'); };
const MOVE = {
  1: (box) => { box.querySelector('.rf-ring')?.classList.add('on'); box.querySelector('.rf-cross')?.classList.add('on'); setTimeout(() => box.querySelector('.rf-tick')?.classList.add('on'), 650); },
  2: (box) => { box.querySelectorAll('.rf-later').forEach((e) => e.classList.add('on')); hop(box.querySelectorAll('.rf-win')[1]); },
  3: (box) => { const ev = box.querySelector('.rf-ev3'), from = box.querySelector('.rf-shadow .rf-win'), to = box.querySelector('[data-id="a5"]'), L = box.querySelector('.rf-lines'); if (!ev || !from || !to || !L) return;
    // the line leaves the dark window at its right side, runs up the gap beside the window "In the sun", and reaches the brown rotten page from below
    const o = ev.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), sunWin = box.querySelector('.rf-sun .rf-win').getBoundingClientRect(), bk = box.querySelector('.rf-abook').getBoundingClientRect();
    const X = (v) => Math.round(v - o.left), Y = (v) => Math.round(v - o.top), x1 = X(a.right), y1 = Y(a.top + a.height / 2), gx = X(sunWin.right + 7), gy = Y(bk.bottom + 6), x2 = X(b.left + b.width / 2), y2 = Y(b.bottom);
    L.innerHTML = `<svg width="${Math.ceil(o.width)}" height="${Math.ceil(o.height)}"><path d="M${x1} ${y1} H${gx} V${gy} H${x2} V${y2}" stroke="#1f2a44" stroke-width="3" stroke-dasharray="7 5" stroke-linejoin="round" stroke-linecap="round" fill="none"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="#1f2a44"/></svg>`;
    L.classList.add('on'); box.querySelector('.rf-closest')?.classList.add('on'); to.classList.add('rf-meantpage'); setTimeout(() => hop(to), 300); },
};

// ---- the three questions -------------------------------------------------------------------------------------------------------------------
// Each gives the robot it is about, the kind of answers, the ids kept in the record for its answers, the words, the evidence and its movement
export function questions(rec, played) {
  const t = rec.table, w = rec.weeds, h = rec.harvest;
  // question 1: Florence's reply, and one sentence from the record (QUIZ-WORDS.md items 6 and 7)
  const yes1 = () => { const out = [...QT.q1.yes]; if (!played.table) return out; const wr = t.first.wrong, as = t.first.asked; let s;
    if (wr > 0 && as > 0) s = `The first time, Pip put ${toms(wr)} in the wrong crate and asked Grandad Joe about ${toms(as)}.`;
    else if (wr > 0) s = `The first time, Pip put ${toms(wr)} in the wrong crate and did not ask about any.`;
    else if (as > 0) s = `The first time, Pip asked Grandad Joe about ${toms(as)} and put none in the wrong crate.`;
    else s = 'The first time, Pip sorted every tomato into the right crate.';
    if (t.last && t.last.wrong < wr) s += ` With the examples you chose after that, it was ${t.last.wrong} at the end.`; out.push(s); return out; };
  // question 2: the closest tagged plant is worked out by Digby's own brain, given the muddy lettuce and the three tags
  const TAGS = [['lettuce', 'Keep'], ['thistle', 'Pull'], ['dock', 'Pull']].map(([k, label]) => ({ plant: weedPlant(k, 'sun'), label }));
  const D = digby(MUDDY, TAGS), right2 = Math.max(0, TAGS.findIndex((x) => D.closest && x.plant.kind === D.closest.kind));
  const yes2 = () => { const out = [...QT.q2.yes]; if (!played.weeds) return out; out.push(QT.q2.showed); const n = w.first.cropsPulled, m = w.last.cropsPulled;
    const mudKeep = (w.tags || []).some((g) => g.label === 'Keep' && weedOf(g).zone === 'mud');
    if (n === 0) out.push('Your tags kept Digby from doing that.');
    else if (m < n && mudKeep) out.push(`The first time, Digby pulled up ${crops(n)} by mistake. You gave Digby tags from the mud, and at the end it pulled up ${crops(m)}.`);
    else if (m < n) out.push(`The first time, Digby pulled up ${crops(n)} by mistake, and at the end it pulled up ${crops(m)}.`);
    else out.push(`The first time, Digby pulled up ${crops(n)} by mistake, and ${crops(m)} at the end.`); return out; };
  // question 3: the part from the record (item 21). A photograph of a red apple in the shadow labelled anything but "Ripe" has no sentence of
  // its own in the words; it gets the nearest one that is still true (NEW-WORDS.md)
  const yes3 = () => { const out = [...QT.q3.yes]; if (!played.harvest) return out; const ph = h.photos || [], end = `At the end, Pip got ${h.last.right} of 12 apples right.`;
    const of = (p) => DATA.harvest.photos.find((a) => a.id === p.apple) || {}, redShade = (p) => { const a = of(p); return a.kind === 'red' && a.shadow; };
    if (ph.some((p) => redShade(p) && p.label === 'Ripe')) out.push(`I showed you what Pip saw, and you took a photograph of a red apple in the shadow. ${end}`);
    else if (ph.some(redShade)) out.push(`I showed you what Pip saw, and you took a photograph of a red apple in the shadow. You gave it a different label, so Pip’s book still has no example of a ripe red apple in the shadow. ${end}`);
    else if (ph.length && !ph.some(redShade)) out.push(`You took ${photos(ph.length)}. None was of a red apple in the shadow, so Pip’s book still has no example of one. ${end}`);
    else out.push(end); return out; };
  const q1 = { robot: 'pip', kind: 'words', ids: ['asked', 'sure', 'both'], ask: QT.q1.ask, answers: QT.q1.answers.map((text) => ({ text })), right: 1, yes: yes1,
    hint: (i) => (i === 0 ? QT.q1.hintAsked : QT.q1.hintBoth), clue: QT.q1.clue, evidence: () => ev1(played), move: MOVE[1] };
  const q2 = { robot: 'digby', kind: 'pictures', ids: ['lettuce', 'thistle', 'dock'], ask: QT.q2.ask, answers: QT.q2.answers.map((text, i) => ({ text, pic: () => plantCard(TAGS[i].plant.kind, TAGS[i].label) })), right: right2, yes: yes2,
    hint: (i) => (i === 0 ? QT.q2.hintLettuce : QT.q2.hintThistle), clue: QT.q2.clue, evidence: () => ev2(played), move: MOVE[2], check: { act: D.act, closest: D.closest && D.closest.kind, dist: D.dist } };
  // question 3's answer is confirmed with Pip's brain: a red apple in the evening shadow, against the August book
  const P3 = decide(RED_SH, DATA.harvest.august.map((a) => ({ ...a, label: a.truth })), SPECS.harvest);
  const q3 = { robot: 'pip', kind: 'words', ids: ['dark', 'no-red', 'forgot'], ask: QT.q3.ask, answers: QT.q3.answers.map((text) => ({ text })), right: 0, yes: yes3,
    hint: (i) => (i === 1 ? QT.q3.hintNoRed : QT.q3.hintForgot), clue: QT.q3.clue, evidence: () => ev3(played), move: MOVE[3], check: { answer: P3.answer, closest: P3.closest && P3.closest.id } };
  return [q1, q2, q3];
}

// Asks the questions from number n (0, 1 or 2). ctx gives the stage: { into, rec, played, robots, joeHand(), dealArm(), night(name), clap(), wait(s),
// onQuestion(k, q), keep(quiz) }. Resolves with { quiz, thanked }: quiz holds, for each question, the id of the answer clicked first or 'skipped';
// thanked is true when the child went through all three
export async function ask(ctx, n = 0) {
  use({ into: ctx.into, say: says, tray, button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
  document.body.classList.add('rf-quiz'); const list = questions(ctx.rec, ctx.played), quiz = [];
  while (quiz.length < n) quiz.push('skipped');
  for (let k = n; k < 3; k++) { const q = list[k], R = ctx.robots[q.robot];
    if (R) R.lamp('unsure'); if (ctx.onQuestion) ctx.onQuestion(k, q);
    const answers = q.answers.map((a) => (q.kind === 'pictures' ? { text: a.text, pic: (() => { const c = a.pic(); c.dataset.id = q.ids[q.answers.indexOf(a)]; return c; })() } : { text: a.text }));
    const pending = question({ number: k + 1, of: 3, lead: k === 0 ? QW.lead : undefined, ask: q.ask, kind: q.kind, answers, right: q.right, yes: q.yes, hint: q.hint, clue: q.clue, cls: `rf-q rf-q${k + 1}`,
      evidence: { pic: q.evidence(), move: (box) => q.move(box) },
      reward: () => { if (R) { R.lamp('sure'); if (R.hop) R.hop(); } ctx.night('clap'); ctx.clap(); } });
    const scr = [...ctx.into.querySelectorAll('.dq-q')].pop();
    // the answers carry their ids, for the record and for the play scripts
    scr.querySelectorAll('.dq-ans').forEach((b, i) => { b.dataset.t = 'answer'; b.dataset.id = q.ids[i]; });
    if (q.kind === 'pictures') deal(ctx, scr, k);
    place(scr); requestAnimationFrame(() => place(scr)); const onResize = () => place(scr); window.addEventListener('resize', onResize);
    pending.then(() => window.removeEventListener('resize', onResize));
    const a = await pending; if (R) R.lamp('sure');
    quiz[k] = a === 'skipped' || a === undefined ? 'skipped' : q.ids[a] || 'skipped';
    if (a === 'skipped') { for (let j = k + 1; j < 3; j++) quiz[j] = 'skipped'; ctx.keep(quiz); document.body.classList.remove('rf-quiz'); tray([]); return { quiz, thanked: false }; }
    ctx.keep([...quiz]); }
  document.body.classList.remove('rf-quiz'); tray([]); return { quiz, thanked: true };
}

// The evidence stands at the top of the picture. Questions 1 and 3 keep it to the left of the answers in words; question 2 keeps it in the middle,
// over the cards that Grandad Joe deals. It never covers "Question n of 3", the corner button or the corner chip: where it cannot stand beside
// them, it moves down below them
function place(scr) { const ev = scr.querySelector('.dq-ev'), box = scr.getBoundingClientRect(); if (!ev || !box.width) return;
  const side = scr.classList.contains('rf-q1') || scr.classList.contains('rf-q3'), rect = (e) => (e && e.getClientRects().length ? e.getBoundingClientRect() : null);
  // the joined game lays its round map button (48 pixels, 14 from the corner: pressable.css .press-corner) over the level's top left corner,
  // from outside the level's frame, so that corner is kept free here as if the button were there
  const mapCorner = { left: box.left, top: box.top, right: box.left + 76, bottom: box.top + 76, width: 76 };
  const corner = [document.querySelector('.chip'), document.getElementById('label'), scr.querySelector('.dq-place')].map(rect).filter((r) => r && r.width).concat([mapCorner]);
  const leftOnes = corner.filter((r) => r.left - box.left < box.width / 2), rightOnes = corner.filter((r) => r.left - box.left >= box.width / 2);
  const w = ev.offsetWidth, h = ev.offsetHeight, ans = scr.querySelector('.dq-answers.dq-words'), ar = side ? rect(ans) : null;
  const lo = Math.max(12, ...leftOnes.map((r) => r.right - box.left + 14)) + w / 2;
  const hi = Math.min(box.width - 12, ...rightOnes.map((r) => r.left - box.left - 14), ...(ar ? [ar.left - box.left - 16] : [])) - w / 2;
  const want = box.width * (side ? 0.36 : 0.5), top = 8;
  if (lo <= hi) { ev.style.left = `${Math.min(hi, Math.max(lo, want))}px`; ev.style.top = `${top}px`; }
  else { ev.style.left = `${Math.max(w / 2 + 12, Math.min((ar ? ar.left - box.left - 16 : box.width - 12) - w / 2, want))}px`; ev.style.top = `${Math.max(top, ...leftOnes.map((r) => r.bottom - box.top + 8))}px`; }
  ev.dataset.h = h; }

// Grandad Joe takes the three pictures from his waistcoat and deals them on to the table like cards; a picture can be clicked once it has landed
async function deal(ctx, scr, k) { const from = ctx.joeHand(), cards = [...scr.querySelectorAll('.dq-picans')];
  cards.forEach((c, i) => { c.style.setProperty('--fx', `${from.x}px`); c.style.setProperty('--fy', `${from.y}px`); c.style.setProperty('--rot', `${[-4, 2, 5][i]}deg`); c.style.setProperty('--k', i); c.classList.add('rf-deal'); });
  for (const c of cards) { if (!c.isConnected) return; ctx.dealArm(); ctx.night('deal'); await ctx.wait(0.34); c.classList.add('down'); setTimeout(() => c.classList.add('ready'), 450); }
}
