// Florence's questions at the Harvest Supper. First thought through again on 10 December 2026 (../../QUIZ-RETHINK.md), and on 14 December 2026 made from
// each child's own record (../../game/BACKLOG-PLAN.md, section 9): each question has a short ladder of forms, and the first form that fits the record is asked.
// Since 27 December 2026 every child is asked three questions (../../game/PART-2-PLAN.md, section 5): why varied examples matter (form A, else B), what a false
// positive is (form D, else E, else the red apples in the shadow, form 3) and when a robot should ask for help (form C, for everybody). The sentences of `P2` are
// in ../../game/PART-2-WORDS-WRITTEN.md. Every other sentence a child reads here is the writer's, copied word
// for word from ../../game/WORDS-BACKLOG.md (items 68 to 100) and, for question 3's answers, labels and hints, ../../QUIZ-WORDS.md.
// The shared code in ../../../debrief/debrief.js runs each question (the answers, "Give me a hint", "Go on", "Skip the questions"); this file makes the
// questions from the record and stages them: each question's evidence, Grandad Joe dealing the picture answers of question 2 on to the table like cards,
// and, for the answer Florence was looking for, the evidence's own small movement, the robot's lamp turning green and the family clapping. Nothing is
// counted or added up. Florence is never wrong: the mistakes belong to Pip and Digby, and each answer marked right is the one the robot's brain gives.
import { use, question } from '../../../debrief/debrief.js';
import { says, setTray, btn, $ } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { portrait } from './thought.js';
import { example, cut } from './paint.js';
import { weedOf } from './book.js';
import { DATA, SPECS, weedPlant, digby, decide, see, asExample, sortAll } from '../../farm/brain.js';
import { READY } from '../../farm/record.js';
import { WEED_PATCH } from '../../farm/layout.js';
import { paintMosaic, paintThing } from '../../farm/produce.js';
import { TRIM } from '../../farm/robots.js';

export const QW = { lead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.', thanks: 'Thank you. Those were my three questions.' };
// the writer's words, WORDS-BACKLOG.md items 71 to 100 (questions 1 and 2 by form, question 3), and QUIZ-WORDS.md for question 3's answers, labels and hints
const QT = {
  // question 1, form A: the first belt put a tomato in the wrong crate (items 71 to 76)
  A: { ask: 'Pip was sure about this tomato and still put it in the wrong crate. Why?',
    answers: ['The page most like it in Pip’s book was under a different heading.', 'No page in Pip’s book looked anything like it.', 'Pip’s book had too many pages in it.'],
    joe: (label) => `Grandad Joe says: ${label}.`, sure: 'Pip was sure.', chose: 'The page Pip chose.',
    yes: 'Yes. Pip looks for the page in its book that is most like the tomato, and it copies that page’s heading. Here, the closest page was under a different heading.',
    fewer: (w) => `After your changes, Pip put ${w} in the wrong crate.`, notFewer: (w) => `Even after your changes, Pip put ${w} in the wrong crate.`, kept: 'You kept your first book, so Pip kept using the same pages.',
    clue: 'Look at the page that Pip chose. Which heading is it under?',
    hintNone: 'Pip was sure, so it found a page that looked like this tomato. Look at the page it chose.', hintMany: 'Pip looks at every page for every tomato. Look at the page it chose for this one.' },
  // question 1, form B: Kit's peppers (items 77 to 81)
  B: { ask: 'Kit’s book made Pip put good green peppers in the Too old crate. What did Pip look at?',
    answers: ['Pip looked at the colour of each pepper.', 'Pip looked at the skin of each pepper.', 'Pip looked at the size of each pepper.'],
    yes: 'Yes. The good green peppers went to “Too old” because they were green, even though their skin was smooth. In Kit’s book, green always meant old, so Pip looked at the colour.',
    all8: 'After your swaps, Pip sorted all 8 peppers rightly.', some: (k) => `After your swaps, Pip got ${k} of 8 right.`, kept: 'You kept Kit’s book as it was.',
    clue: 'Look at the pages under “Too old”. What is the same on every one of them?',
    hintSkin: 'The good green peppers have smooth skin, but Pip put them in “Too old”. Look at the colours on the pages.', hintSize: 'The peppers on the pages are all about the same size. Look at what is different between the two headings.' },
  // question 1, form C: Pip only asked (items 82 to 86)
  C: { ask: 'Pip asked Grandad Joe about this tomato. Why did Pip ask?',
    answers: ['No page in Pip’s book looked close to it.', 'Two pages with different headings looked equally close.', 'Pip asks about the first tomato every time.'],
    yesFar: 'Yes. This tomato was not like any page in Pip’s book, so Pip could not tell what it was, and it asked. Asking was the right thing to do.',
    yesTie: 'Yes. Two pages were equally close to this tomato, and they had different headings, so Pip could not choose, and it asked. Asking was the right thing to do.',
    clue: 'Look at the pages in Pip’s book that are nearest to this tomato.',
    hintTie: 'Two pages are very close to this tomato. What do their headings say?', hintFar: 'Look at how far this tomato is from every page. Is any page close?',
    hintFirst: 'Pip only asked about some tomatoes. Look at how this tomato is different from the pages in its book.',
    // the label beside Pip with its blue lamp, from QUIZ-WORDS.md (question 1 of 10 December)
    unsure: 'Pip was not sure, and asked.' },
  // question 2, form A: the first run pulled up a muddy crop (items 87 to 92)
  D: { ask: (plant) => `With only the plants you tagged, Digby pulled up this muddy ${plant}. Which tagged plant did it look most like to Digby?`,
    card: (plant, tag) => `The ${plant}, tagged “${tag}”.`,
    muddy: (plant) => `A ${plant}, covered in mud.`, saw: 'What Digby saw.', closest: 'Its closest example.',
    yes: (aPlant, theClosest, tag) => `Yes. To you it is ${aPlant}, but to Digby it was a brown shape. The closest plant you tagged was ${theClosest}, tagged “${tag}”, so Digby did what that tag says.`,
    fewer: (m) => `You then tagged muddy crops, and at the end Digby pulled up ${m}.`, notFewer: (m) => `You added muddy plants to the book, and at the end Digby pulled up ${m}.`, noMud: 'Your book still has no muddy crop in it.',
    clue: 'Digby does not see leaves the way you do. Look at the round window to see the colours Digby saw.',
    hintClean: 'That plant is clean and green. Digby saw this one as brown. Which tagged plant looks brown?', hintThird: 'Look at the round window. Which of your tagged plants is most like what Digby saw?' },
  // question 2, form B: an older record with no first tags, when Mina's pumpkin was pulled up (items 93 to 97)
  E: { ask: 'Digby pulled up Mina’s pumpkin seedling. Why did Digby pull it up?',
    answers: ['No tagged plant was a pumpkin, and the closest one was a weed.', 'The pumpkin was too small for Digby to see it.', 'Digby pulls up every plant that grows along the ground.'],
    yes: 'Yes. None of the plants you tagged was a pumpkin, and the closest one was a weed, so Digby pulled the seedling up. Digby only knows the plants you show it.',
    clue: 'Look at the plants you tagged. Is a pumpkin one of them?',
    hintSmall: 'Digby saw other small plants and kept some of them. Look at which plant Digby thought it was most like.', hintGround: 'Digby kept some plants and pulled up others. Look at which tagged plant this seedling was closest to.' },
  // question 3 (item 98 for the question, items 99 and 100 for the reply; QUIZ-WORDS.md items 18, 19, 22 and 23 stay)
  q3: { ask: 'In your first harvest, Pip picked the red apples in the sun and threw away the red apples in the shadow. Why?',
    answers: ['In the shadow, the apples looked dark to Pip.', 'Pip’s book had no pictures of red apples.', 'Pip had forgotten the examples in its book.'],
    sun: 'In the sun', shadow: 'In the shadow', closest: 'Its closest example.',
    yes: 'Yes. In your first harvest, Pip picked red apples in the sun, so it had not forgotten them. In the shadow a red apple looks dark to Pip, like the rotten apple in its book.',
    ripe: (k) => `You photographed a red apple in the shadow. At the end, Pip got ${k} of 12 apples right.`,
    none: (ph, k) => `You took ${ph}, but none of a red apple in the shadow. At the end, Pip got ${k} of 12 apples right.`,
    other: (k) => `You photographed a red apple in the shadow but gave it a different label. At the end, Pip got ${k} of 12 apples right.`,
    end: (k) => `At the end, Pip got ${k} of 12 apples right.`,
    clue: 'Look at the two round windows. They show what Pip saw in the sun and in the shadow.',
    hintNoRed: 'Look at Pip’s book. Two of its pages show red apples. And Pip picked the red apples in the sun.', hintForgot: 'Pip picked every red apple in the sun. What was different about the ones it threw away?' },
};
// the writer's sentences of ../../game/PART-2-WORDS-WRITTEN.md: Q-fp-digby and Q-fp-pip give the mistake of question 2 its name; Q3-ask-would and Q3-label-would
// stand in for form C's question and label when this child did not see Pip ask about the tomato that is shown
const P2 = { fpDigby: 'Digby said “weed” about a plant that was really a crop. People who build robots call this kind of mistake a false positive.',
  fpPip: 'Pip said “rotten” about apples that were really good. People who build robots call this kind of mistake a false positive.',
  askWould: 'With this book, Pip would ask Grandad Joe about this tomato. Why would Pip ask?', labelWould: 'With this book, Pip is not sure and would ask.' };
// the names of Weed Hunt's two tags, as its buttons say them (WORDS-BACKLOG.md, "How to read this file")
const TAGNAME = { Keep: 'Keep it', Pull: 'Pull it up' };
// the names on the crates and the plank are the signs of Training Table (1-training-table/scene.js); the book's three labels are those of every book
const SIGN = { ripe: 'Ripe', notRipe: 'Not ripe yet', rotten: 'Rotten', plank: 'Ask Grandad Joe', good: 'Good to eat', old: 'Too old' };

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
function crate(things, w = 112, h = 84, rail = 0.5) { const [c, x] = canvas(w, h), top = h * rail;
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
function plantCard(kind, label, w = 200, h = 150, k = 1.25) { const [c, x] = canvas(w, h); x.fillStyle = '#f4ecdc'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#6a4a2c'; x.fillRect(0, h - 22, w, 22); const s = h - 14; paintThing(x, weedPlant(kind, 'sun'), w * 0.06, h - 22 - s + 14, s, {});
  x.fillStyle = '#6a4a2c'; x.fillRect(0, h - 22, w, 22); tagOn(x, label, w * 0.84, h - 16, k); return c; }

// ---- the evidence of each question ---------------------------------------------------------------------------------------------------------
// (backlog plan 9.2, 14 Dec 2026; PART-2-PLAN.md section 5, 27 Dec 2026) Each question is made from this child's own record, with a short ladder of forms: the
// first form whose condition is true is used, and the last form of each ladder needs no record. Every answer marked right is the one the robot's own brain gives.
const TOM = Object.fromEntries([...DATA.table.crate, ...DATA.table.midnight].map((t) => [t.id, t]));
const HEADS = [SIGN.ripe, SIGN.notRipe, SIGN.rotten], LOWER = { [SIGN.ripe]: 'ripe', [SIGN.notRipe]: 'not ripe yet', [SIGN.rotten]: 'rotten' };
const wrongToms = (k) => (k === 0 ? 'none' : toms(k));
// the book as Pip remembers it, from the record's list of { id, label }; pages whose tomato is unknown are left out
const bookOf = (list) => (Array.isArray(list) ? list : []).filter((p) => p && TOM[p.id]).map((p) => asExample(TOM[p.id], p.label, SPECS.table));
// a book of pages under their headings, one heading to a row; the pages named in mark carry the dark outline
function pageBook(book, heads, robot, mark = [], size = 46) { const b = el('div', 'rf-abook rf-fbook'); b.style.setProperty('--trim', TRIM[robot]);
  for (const lab of heads) { const items = book.filter((e) => e.label === lab); if (!items.length) continue; const g = el('div', 'rf-agrp'); g.append(words('rf-alab', lab)); const ths = el('div', 'rf-aths');
    for (const e of items) { const c = example({ thing: e }, size); c.dataset.id = e.id; if (mark.includes(e.id)) c.classList.add('rf-chosen'); ths.append(c); } g.append(ths); b.append(g); }
  return b; }
const pipBox = (lamp, text) => { const p = el('div', 'rf-pip'); p.append(portrait('pip', 62, { lamp, close: true }), words('', text)); return p; };
const crateBox = (sign, things, w = 112, h = 84, rail) => { const c = el('div', 'rf-crate'); c.append(el('span', 'rf-sign', esc(sign)), crate(things, w, h, rail)); return c; };
// question 1, form A: the tomato in the crate Pip put it in, what Grandad Joe calls it and Pip with its green lamp; beside it the child's first book
// with the page Pip chose outlined, and under the book the outline's meaning
function evA(f) { const box = el('div', 'rf-ev rf-evA'), cols = el('div', 'rf-cols2');
  const a = el('div', 'rf-col'); a.append(crateBox(f.d.answer, [f.d.thing], 170, 150, 0.62), words('', QT.A.joe(LOWER[f.d.thing.truth])), pipBox('sure', QT.A.sure));
  const b = el('div', 'rf-col'); const key = el('div', 'rf-key'); key.append(el('i', 'rf-swatch'), words('', QT.A.chose));
  b.append(pageBook(f.book, HEADS, 'pip', [f.d.closest.id]), key); cols.append(a, b); box.append(cols); return box; }
// question 1, form B: Kit's six pages, and the three peppers Pip put in the wrong crate with Kit's book, in those crates
function evB(f) { const box = el('div', 'rf-ev rf-evB'); box.append(pageBook(f.book, [SIGN.good, SIGN.old], 'pip', [], 68));   // (repair, 14 Dec 2026) Kit's wrinkled peppers drawn larger so that their creases read
  const row = el('div', 'rf-crates'); for (const [sign, things] of f.crates) if (things.length) row.append(crateBox(sign, things, 64 * Math.max(2, things.length) + 30, 116, 0.56)); box.append(row); return box; }
// form C: the tomato Pip asks about, Pip with its blue lamp and its label, and the book Pip looks in under the headings that book has
function evC(f) { const box = el('div', 'rf-ev rf-evC'), cols = el('div', 'rf-cols2');
  const a = el('div', 'rf-col'); a.append(example({ thing: f.d.thing }, 104), pipBox('unsure', f.label));
  const b = el('div', 'rf-col'); b.append(pageBook(f.book, HEADS.concat(f.book.map((e) => e.label).filter((l, i, all) => !HEADS.includes(l) && all.indexOf(l) === i)), 'pip')); cols.append(a, b); box.append(cols); return box; }
// the child's tags, each a small plant in the sun with its tag planted beside it
function tagStrip(tags) { const s = el('div', 'rf-tagstrip'); for (const t of tags) { const c = plantCard(t.plant.kind, t.label, 76, 57, 0.55); c.dataset.id = t.plant.id; s.append(c); } return s; }
// question 2, form A: the muddy crop as a person sees it, beside Digby's eye; after the answer, the closest tagged plant as Digby sees it, joined to it.
// Under them, the child's own first tags
const digbySees = (plant) => ({ ...plant, ...see(plant, SPECS.weeds) });
function evD(f) { const box = el('div', 'rf-ev rf-ev2'), row = el('div', 'rf-row2');
  const f1 = el('figure', 'rf-fig'); f1.append(example({ thing: f.plant }, 150), words('', QT.D.muddy(f.plant.kind)));
  const f2 = el('figure', 'rf-fig'); f2.append(eyeWin('digby', digbySees(f.plant), {}, 168), words('', QT.D.saw));
  const f3 = el('figure', 'rf-fig rf-later'); f3.append(eyeWin('digby', digbySees(f.closest.plant), {}, 168), words('', QT.D.closest));
  row.append(f1, f2, el('i', 'rf-join rf-later'), f3); box.append(row, tagStrip(f.tags)); return box; }
// question 2, form B: Mina's pumpkin seedling, and the child's tags
function evE(f) { const box = el('div', 'rf-ev rf-evE'); box.append(example({ thing: f.plant }, 130), tagStrip(f.tags)); return box; }
// question 3: Pip's August book, over the first run's two rows "In the sun" and "In the shadow"
const RED = DATA.harvest.row.find((t) => t.kind === 'red' && !t.shadow), RED_SH = DATA.harvest.row.find((t) => t.kind === 'red' && t.shadow);
function ev3() { const box = el('div', 'rf-ev rf-ev3');
  const top = el('div', 'rf-booktop'), book = el('div', 'rf-abook'); book.style.setProperty('--trim', TRIM.pip);
  for (const lab of HEADS) { const g = el('div', 'rf-agrp'); g.append(words('rf-alab', lab)); const ths = el('div', 'rf-aths');
    for (const t of DATA.harvest.august.filter((a) => a.truth === lab)) { const c = example({ thing: t }, 52); c.dataset.id = t.id; ths.append(c); } g.append(ths); book.append(g); }
  top.append(book, words('rf-later rf-closest', QT.q3.closest)); box.append(top);
  const rows = el('div', 'rf-rows3');
  const mk = (lab, thing, cond, end, cls) => { const r = el('div', `rf-row3 ${cls}`); r.append(words('rf-rlab', lab), example({ thing }, 74), eyeWin('pip', thing, cond, 74), end); return r; };
  rows.append(mk(QT.q3.sun, RED, {}, crate([RED, RED], 104, 74), 'rf-sun'), mk(QT.q3.shadow, RED_SH, { shadow: true }, heap([RED], 104, 74), 'rf-shadow'));
  box.append(rows, el('div', 'rf-lines')); return box; }

// the small movement of each question's evidence, after the answer Florence was looking for
const hop = (e) => { if (!e) return; e.classList.remove('rf-hop'); void e.offsetWidth; e.classList.add('rf-hop'); };
const MOVE = {
  A: (box) => { hop(box.querySelector('.rf-chosen')); setTimeout(() => hop(box.querySelector('.rf-crate')), 300); },
  B: (box) => { box.querySelectorAll('.rf-crates .rf-crate').forEach((c, i) => setTimeout(() => hop(c), i * 250)); },
  C: (box) => { box.querySelectorAll('.rf-near').forEach((c) => c.classList.add('rf-chosen')); hop(box.querySelector('.rf-evC .rf-col canvas')); },
  D: (box) => { box.querySelectorAll('.rf-later').forEach((e) => e.classList.add('on')); hop(box.querySelectorAll('.rf-win')[1]); },
  E: (box) => { hop(box.querySelector('.rf-evE > canvas')); },
  3: (box) => { const ev = box.querySelector('.rf-ev3'), from = box.querySelector('.rf-shadow .rf-win'), to = box.querySelector('[data-id="a5"]'), L = box.querySelector('.rf-lines'); if (!ev || !from || !to || !L) return;
    // the line leaves the dark window at its right side, runs up the gap beside the window "In the sun", and reaches the brown rotten page from below
    const o = ev.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), sunWin = box.querySelector('.rf-sun .rf-win').getBoundingClientRect(), bk = box.querySelector('.rf-abook').getBoundingClientRect();
    const X = (v) => Math.round(v - o.left), Y = (v) => Math.round(v - o.top), x1 = X(a.right), y1 = Y(a.top + a.height / 2), gx = X(sunWin.right + 7), gy = Y(bk.bottom + 6), x2 = X(b.left + b.width / 2), y2 = Y(b.bottom);
    L.innerHTML = `<svg width="${Math.ceil(o.width)}" height="${Math.ceil(o.height)}"><path d="M${x1} ${y1} H${gx} V${gy} H${x2} V${y2}" stroke="#1f2a44" stroke-width="3" stroke-dasharray="7 5" stroke-linejoin="round" stroke-linecap="round" fill="none"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="#1f2a44"/></svg>`;
    L.classList.add('on'); box.querySelector('.rf-closest')?.classList.add('on'); to.classList.add('rf-meantpage'); setTimeout(() => hop(to), 300); },
};

// ---- the questions ---------------------------------------------------------------------------------------------------------------------------
// Weed Hunt's plants by their place: rows 1 and 2 are tagged by the child (book.js weedOf), rows 3 and 4 are worked by Digby, and column 9 of row 3 is
// Mina's pumpkin. Within each zone the first three plants of the brief's list stand in the nearer row of the pair (as Weed Hunt's level.js lays them out)
const workedOf = (row, col) => { if (col >= 9) return weedPlant('pumpkin', 'sun', 'pumpkin'); const zone = WEED_PATCH.zones[col] || 'sun', zi = Math.floor(col / 3), j = col % 3;
  const kind = DATA.weeds.testRows[zi][row === 3 ? j : 3 + j]; return weedPlant(kind, zone, `${kind}-${row}-${col}`); };
const tagPlants = (list) => (Array.isArray(list) ? list : []).filter((t) => t && (t.label === 'Keep' || t.label === 'Pull')).map((t) => ({ plant: weedOf(t), label: t.label, at: t }));

// question 1: form A when its condition is true in the record, else form B, which every child can be asked because Kit's book is the same for everybody
function q1Of(t, played) { if (!played.table || !t) t = {};
  const book = bookOf(t.firstBook), first = book.length ? sortAll(DATA.table.belt, book, SPECS.table) : null;
  // form A: the first belt put a tomato in the wrong crate; the first such tomato, and the page Pip chose for it
  const wrong = first && first.out.find((d) => d.sure && d.answer !== d.thing.truth);
  if (wrong && wrong.closest && wrong.closest.label !== wrong.thing.truth) {
    const changed = typeof t.firstTries === 'number' ? t.firstTries > 1 : JSON.stringify((t.book || []).filter((p) => TOM[p.id] && !p.id.startsWith('m'))) !== JSON.stringify(t.firstBook);
    const last = t.last ? t.last.wrong : null, firstWrong = t.first ? t.first.wrong : first.wrong;
    const end = !changed || last === null ? QT.A.kept : last < firstWrong ? QT.A.fewer(wrongToms(last)) : QT.A.notFewer(wrongToms(last));
    const f = { d: wrong, book };
    return { form: 'A', robot: 'pip', kind: 'words', ids: ['closest-other', 'nothing-like', 'too-many'], ask: QT.A.ask, answers: QT.A.answers.map((text) => ({ text })), right: 0,
      yes: () => [`${QT.A.yes} ${end}`], hint: (i) => (i === 1 ? QT.A.hintNone : QT.A.hintMany), clue: QT.A.clue, evidence: () => evA(f), move: MOVE.A,
      check: { form: 'A', tomato: wrong.thing.id, truth: wrong.thing.truth, answer: wrong.answer, page: wrong.closest.id, pageLabel: wrong.closest.label } }; }
  // form B: the wrong peppers are those of Kit's book, worked out by Pip's brain. When the record does not show that the child played the peppers, Florence's
  // reply has no closing sentence about what the child did
  { const kit = DATA.table.kitBook.map((k) => asExample(k, k.truth, SPECS.table)), r = sortAll(DATA.table.pepperBelt, kit, SPECS.table);
    const bad = r.out.filter((d) => d.sure && d.answer !== d.thing.truth), greenOld = bad.filter((d) => d.thing.colour === 'green' && d.answer === SIGN.old);
    { const did = !!(t.peppers && t.peppers.first), p = t.peppers || {}, sw = Array.isArray(p.swapped) ? p.swapped : [], lastR = p.last ? p.last.right : null;
      const end = !did ? '' : !sw.length || lastR === null ? QT.B.kept : lastR >= 8 ? QT.B.all8 : QT.B.some(lastR);
      const f = { book: kit, crates: [[SIGN.good, bad.filter((d) => d.answer === SIGN.good).map((d) => d.thing)], [SIGN.old, bad.filter((d) => d.answer === SIGN.old).map((d) => d.thing)]] };
      return { form: 'B', robot: 'pip', kind: 'words', ids: ['colour', 'skin', 'size'], ask: QT.B.ask, answers: QT.B.answers.map((text) => ({ text })), right: 0,
        yes: () => [end ? `${QT.B.yes} ${end}` : QT.B.yes], hint: (i) => (i === 1 ? QT.B.hintSkin : QT.B.hintSize), clue: QT.B.clue, evidence: () => evB(f), move: MOVE.B,
        check: { form: 'B', wrong: bad.map((d) => `${d.thing.id}:${d.answer}`), greenOld: greenOld.length, played: did } }; } } }
// question 2: form D, else form E, else the red apples in the shadow (form 3). Florence's reply ends by giving the mistake its name
function q2Of(rec, played) { const w = rec.weeds; return (played.weeds && w && weedsOf(w)) || applesOf(rec.harvest, played); }
function weedsOf(w) {
  // form A: the first run pulled up a muddy crop. Digby's own brain, given the child's first tags, names the closest tagged plant
  if (Array.isArray(w.firstTags) && w.firstTags.length) { const tags = tagPlants(w.firstTags);
    for (const x of (Array.isArray(w.firstWrong) ? w.firstWrong : []).filter((x) => x && x.did === 'pull')) { const plant = workedOf(x.row, x.col); if (!plant.crop || plant.zone !== 'mud') continue;
      const D = digby(plant, tags); if (D.act !== 'pull' || !D.closest) continue;
      const near = new Set(D.nearest.map((e) => e.id)), closest = tags.find((g) => g.plant.id === D.closest.id); if (!closest) continue;
      const same = tags.find((g) => !near.has(g.plant.id) && g.plant.kind === plant.kind), other = tags.find((g) => !near.has(g.plant.id) && g !== same && g.plant.kind !== 'pumpkin') || tags.find((g) => !near.has(g.plant.id) && g !== same);
      const third = same ? other : tags.find((g) => !near.has(g.plant.id) && g !== other && g.plant.kind !== 'pumpkin');
      const cards = [closest, same || third, other].filter(Boolean); if (new Set(cards).size < 3) continue;
      cards.sort((a, b) => tags.indexOf(a) - tags.indexOf(b)); const right = cards.indexOf(closest), cleanAt = same ? cards.indexOf(same) : -1;
      const mudKeep = (w.tags || []).some((g) => g && g.label === 'Keep' && weedOf(g).zone === 'mud' && weedOf(g).crop), n = w.first ? w.first.cropsPulled : null, m = w.last ? w.last.cropsPulled : null;
      const end = !mudKeep || m === null ? QT.D.noMud : n !== null && m < n ? QT.D.fewer(crops(m)) : QT.D.notFewer(crops(m));
      const f = { plant, closest, tags };
      return { form: 'D', robot: 'digby', kind: 'pictures', ids: cards.map((g) => g.plant.kind), ask: QT.D.ask(plant.kind),
        answers: cards.map((g) => ({ text: QT.D.card(g.plant.kind, TAGNAME[g.label]), pic: () => plantCard(g.plant.kind, g.label) })), right,
        yes: () => [`${QT.D.yes(`a ${plant.kind}`, `the ${closest.plant.kind}`, TAGNAME[closest.label])} ${end} ${P2.fpDigby}`], hint: (i) => (i === cleanAt ? QT.D.hintClean : QT.D.hintThird), clue: QT.D.clue,
        evidence: () => evD(f), move: MOVE.D, check: { form: 'D', plant: plant.id, act: D.act, closest: D.closest.id, dist: D.dist, cards: cards.map((g) => `${g.plant.id}:${g.label}`) } }; } }
  // form B: an older record with no first tags, when Mina's pumpkin was pulled up and the closest tagged plant was a weed
  if (!Array.isArray(w.firstTags) && w.pumpkin === 'pulled') { const tags = tagPlants(w.tags), plant = weedPlant('pumpkin', 'sun', 'pumpkin'), D = digby(plant, tags);
    if (D.act === 'pull' && D.closest && !D.closest.crop && !tags.some((g) => g.plant.kind === 'pumpkin')) { const f = { plant, tags };
      return { form: 'E', robot: 'digby', kind: 'words', ids: ['no-pumpkin', 'too-small', 'along-ground'], ask: QT.E.ask, answers: QT.E.answers.map((text) => ({ text })), right: 0,
        yes: () => [`${QT.E.yes} ${P2.fpDigby}`], hint: (i) => (i === 1 ? QT.E.hintSmall : QT.E.hintGround), clue: QT.E.clue, evidence: () => evE(f), move: MOVE.E,
        check: { form: 'E', act: D.act, closest: D.closest.id } }; } }
  return null; }

// the red apples in the shadow: the first harvest was the same for every child; Florence's reply says what this child did (item 100) when the harvest was played
function applesOf(h, played) { const did = !!(played.harvest && h); if (!did) h = {};
  const ph = Array.isArray(h.photos) ? h.photos : [], k = h.last ? h.last.right : 0;
  const of = (p) => DATA.harvest.photos.find((a) => a.id === p.apple) || {}, redShade = (p) => { const a = of(p); return a.kind === 'red' && a.shadow; };
  const end = !did ? '' : ph.some((p) => redShade(p) && p.label === SIGN.ripe) ? QT.q3.ripe(k) : ph.some(redShade) ? QT.q3.other(k) : ph.length ? QT.q3.none(photos(ph.length), k) : QT.q3.end(k);
  // the answer is confirmed with Pip's brain: a red apple in the evening shadow, against the August book
  const P3 = decide(RED_SH, DATA.harvest.august.map((a) => ({ ...a, label: a.truth })), SPECS.harvest);
  return { form: '3', robot: 'pip', kind: 'words', ids: ['dark', 'no-red', 'forgot'], ask: QT.q3.ask, answers: QT.q3.answers.map((text) => ({ text })), right: 0,
    yes: () => [[QT.q3.yes, end, P2.fpPip].filter(Boolean).join(' ')], hint: (i) => (i === 1 ? QT.q3.hintNoRed : QT.q3.hintForgot), clue: QT.q3.clue, evidence: () => ev3(), move: MOVE[3],
    check: { answer: P3.answer, closest: P3.closest && P3.closest.id } }; }

// question 3: form C for every child, with the first of four places that gives a tomato Pip is not sure of (PART-2-PLAN.md, section 5): the child's first book
// on the first belt; the child's last book on the belt of Midnight tomatoes; the ready-made first book on those two belts; the opening's green tomato against
// its one-tomato book. In the last two this child did not see it happen, so the question and the label say "would"
export const HELP = [
  (t) => unsureOf(DATA.table.belt, bookOf(t && t.firstBook), SPECS.table, false),
  (t) => unsureOf(DATA.table.midnight, bookOf(t && t.book), SPECS.table, false),
  () => { const b = bookOf(READY.table.firstBook || READY.table.book); return unsureOf(DATA.table.belt, b, SPECS.table, true) || unsureOf(DATA.table.midnight, b, SPECS.table, true); },
  () => unsureOf(DATA.opening.things.filter((x) => x.id === 'green-tomato'), [asExample(DATA.opening.example, 'Tomato', SPECS.opening)], SPECS.opening, true),
];
function unsureOf(things, book, spec, would) { if (!book.length) return null; const d = sortAll(things, book, spec).out.find((x) => !x.sure && (x.why === 'far' || x.why === 'tie')); return d ? { d, book, would, label: would ? P2.labelWould : QT.C.unsure } : null; }
function q3Of(t, played) { if (!played.table) t = null;
  let f = null, at = 0; for (; at < HELP.length && !f; at++) f = HELP[at](t);
  const asked = f.d, right = asked.why === 'far' ? 0 : 1;
  return { form: 'C', robot: 'pip', kind: 'words', ids: ['none-close', 'two-close', 'always-first'], ask: f.would ? P2.askWould : QT.C.ask, answers: QT.C.answers.map((text) => ({ text })), right,
    yes: () => [right === 0 ? QT.C.yesFar : QT.C.yesTie], hint: (i) => (i === 0 ? QT.C.hintTie : i === 1 ? QT.C.hintFar : QT.C.hintFirst), clue: QT.C.clue,
    evidence: () => { const box = evC(f); if (right === 1) for (const e of asked.nearest) box.querySelectorAll(`[data-id="${e.id}"]`).forEach((c) => c.classList.add('rf-near')); return box; }, move: MOVE.C,
    check: { form: 'C', place: at, tomato: asked.thing.id, why: asked.why, nearest: asked.nearest.map((e) => `${e.id}:${e.label}`) } }; }

// The three questions, in order, each with its slot (0, 1 or 2)
export function questions(rec, played) {
  return [q1Of(rec.table, played), q2Of(rec, played), q3Of(rec.table, played)].map((q, slot) => ({ ...q, slot })); }
// the list of the last ask(), for the play scripts: each question's slot, form, answer ids and the answer marked right
export let current = [];

// Asks the questions from slot n (0, 1 or 2). ctx gives the stage: { into, rec, played, robots, joeHand(), dealArm(), night(name), clap(), wait(s),
// onQuestion(slot, q), keep(quiz) }. Resolves with { quiz, thanked }: quiz holds, for each of the three slots, the id of the answer clicked first, or 'skipped';
// thanked is true when the third question was answered, and false after "Skip the questions"
export async function ask(ctx, n = 0) {
  use({ into: ctx.into, say: says, tray, button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
  const list = questions(ctx.rec, ctx.played), quiz = ['skipped', 'skipped', 'skipped'];
  current = list.map((q) => ({ slot: q.slot, form: q.form, ids: q.ids, right: q.right }));
  document.body.classList.add('rf-quiz');
  for (let k = 0; k < list.length; k++) { const q = list[k]; if (q.slot < n) continue; const R = ctx.robots[q.robot];
    if (R) R.lamp('unsure'); if (ctx.onQuestion) ctx.onQuestion(q.slot, q);
    const answers = q.answers.map((a, i) => (q.kind === 'pictures' ? { text: a.text, pic: (() => { const c = a.pic(); c.dataset.id = q.ids[i]; return c; })() } : { text: a.text }));
    const pending = question({ number: k + 1, of: list.length, lead: k === 0 ? QW.lead : undefined, ask: q.ask, kind: q.kind, answers, right: q.right, yes: q.yes, hint: q.hint, clue: q.clue, cls: `rf-q rf-q${q.slot + 1} rf-form-${q.form}`,
      evidence: { pic: q.evidence(), move: (box) => q.move(box) },
      reward: () => { if (R) { R.lamp('sure'); if (R.hop) R.hop(); } ctx.night('clap'); ctx.clap(); } });
    const scr = [...ctx.into.querySelectorAll('.dq-q')].pop();
    // the answers carry their ids, for the record and for the play scripts
    scr.querySelectorAll('.dq-ans').forEach((b, i) => { b.dataset.t = 'answer'; b.dataset.id = q.ids[i]; });
    if (q.kind === 'pictures') deal(ctx, scr, k);
    const a = await pending; if (R) R.lamp('sure');
    quiz[q.slot] = a === 'skipped' || a === undefined ? 'skipped' : q.ids[a] || 'skipped';
    // (PART-2-PLAN.md section 6.2) Florence's closing words come only when the third question was answered
    if (a === 'skipped') { ctx.keep([...quiz]); document.body.classList.remove('rf-quiz'); tray([]); return { quiz, thanked: false }; }
    ctx.keep([...quiz]); }
  document.body.classList.remove('rf-quiz'); tray([]); return { quiz, thanked: true };
}

// (backlog plan 9.2) the styles of the new evidence, kept here so that the shared sheet's style files stay as they are
{ const st = document.createElement('style'); st.dataset.rf = 'quiz-forms';
  st.textContent = `
.rf-cols2 { display: grid; grid-template-columns: auto auto; gap: 22px; align-items: start; }
.rf-fbook { flex-direction: column; gap: 6px; padding: 8px 12px 10px; }
.rf-fbook .rf-agrp { flex-direction: row; align-items: center; gap: 10px; }
.rf-fbook .rf-alab { width: 112px; flex: none; text-align: left; white-space: normal; }
.rf-fbook .rf-aths { flex-wrap: wrap; max-width: 310px; }
.rf-evC .rf-fbook .rf-aths { gap: 10px; } .rf-evC .rf-fbook { gap: 11px; }
.sup .rf-ev canvas.rf-chosen { outline: 3px solid #1f2a44; outline-offset: 2px; }
.rf-key { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
.rf-swatch { display: block; width: 18px; height: 18px; flex: none; border-radius: 4px; background: #f4ecdc; outline: 3px solid #1f2a44; outline-offset: 2px; margin: 0 4px; }
.rf-key .rf-w { text-align: left; }
.rf-crates { display: flex; gap: 26px; align-items: flex-end; justify-content: center; margin-top: 4px; }
.rf-tagstrip { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; max-width: 560px; }
.sup .rf-tagstrip canvas { border-radius: 6px; border: 2px solid #e6dcc6; }
.rf-evE { flex-direction: row; gap: 18px; }
.rf-evE .rf-tagstrip { max-width: 330px; }
.rf-evB .rf-fbook .rf-aths { max-width: none; flex-wrap: nowrap; }
/* (repair, 14 Dec 2026) question 2's picture answers stand in rows, one under another: the picture on the left and its words on the right */
.rf-form-D .dq-answers.dq-pictures { flex-direction: column; align-items: stretch; gap: 10px; }
.rf-form-D .dq-answers.dq-pictures .dq-picans { flex: 0 0 auto; flex-direction: row; align-items: stretch; width: 100%; min-width: 0; }
.rf-form-D .dq-picans .dq-pic { flex: none; width: 112px; padding: 6px; display: flex; align-items: center; }
.rf-form-D .dq-picans .dq-pic canvas { width: 100px !important; height: auto !important; }
.rf-form-D .dq-picans .dq-bar { flex: 1 1 auto; display: flex; align-items: center; padding: 8px 14px; font-size: 18px; }
.rf-form-D .dq-answers.dq-pictures .dq-ans.is-fold { max-width: none !important; max-height: 0 !important; flex: 0 0 0; padding-top: 0; padding-bottom: 0; margin: 0; border-width: 0; }
`; document.head.append(st); }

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
