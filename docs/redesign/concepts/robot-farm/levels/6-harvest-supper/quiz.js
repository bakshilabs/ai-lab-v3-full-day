// Florence's three questions at the Harvest Supper (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 4). They take the place of the brief's
// three small puzzles; the puzzles' code stays in level.js, unused, so that it can be put back.
// The shared code in ../../../debrief/debrief.js runs each question (the answers, the hint, "Try again", "Go on", "Skip the questions");
// this file makes the questions from the record and stages them as the brief staged its puzzles: the robot's trouble in a round picture like
// a thought, Grandad Joe dealing the three photographs on to the table like cards, and, for the answer Florence was looking for, the robot's
// lamp turning green and the family clapping. Nothing is counted or added up. Florence is never wrong: the mistakes belong to the robots.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan or the brief, used word for word.
import { use, question } from '../../../debrief/debrief.js';
import { says, setTray, btn, $ } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { photo, thought, portrait } from './thought.js';
import { example, result } from './paint.js';
import { pages } from './book.js';
import { notPlayed } from './debrief-record.js';

export const QW = {
  lead: 'I have three questions about today. There is no score. If you are not sure, I will give you a hint.',
  thanks: 'Thank you. Those were my three questions.',
};
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const gapCard = (text) => el('div', 'rf-gap', esc(text));
const crops = (k) => `${k} ${k === 1 ? 'crop' : 'crops'}`;
const toms = (k) => `${k} ${k === 1 ? 'tomato' : 'tomatoes'}`;

// "Skip the questions" stands at the left end of the band, before Florence's words; every other button goes in the tray at the right end
let leftBtn = null;
function tray(els) { if (leftBtn) { leftBtn.remove(); leftBtn = null; } const rest = [];
  for (const e of els) { if (e.classList.contains('dq-skip')) { leftBtn = e; e.dataset.t = 'qskip'; $('say').before(e); } else { e.dataset.t = e.classList.contains('sun') ? 'qsun' : 'qquiet'; rest.push(e); } }
  setTray(rest); }

// the evidence of each question, made from the record
function pipPage(rec, played) { const box = el('div', 'rf-page'); const head = el('div', 'rf-pagehead'); head.append(portrait('pip', 44)); box.append(head);
  if (!played.table) { head.append(el('span', '', '<b>Pip</b>')); box.append(gapCard(notPlayed('table'))); return box; }
  const pg = pages(rec, played)[0]; head.append(el('span', '', `<b>Pip</b>`)); const ths = el('div', 'rf-ths');
  for (const g of pg.left.groups) for (const it of g.items) ths.append(example(it, 34)); box.append(ths); return box; }
function thoughtBox(T) { const w = el('div', 'rf-thought'); w.append(T.el, el('i', 'b1'), el('i', 'b2')); return w; }
function field(rec, played) { const box = el('div', 'rf-field'); box.append(portrait('digby', 56));
  if (!played.weeds) { box.append(gapCard(notPlayed('weeds'))); return box; }
  const f = rec.weeds.first; box.append(result({ kind: 'weeds', n: f.right, outOf: 18, crops: f.cropsPulled }, 300, 169)); return box; }

// the three questions. Each gives the robot it is about, the round picture it shows (if any), and the ids kept in the record for its answers
export function questions(rec, played) {
  const t = rec.table, w = rec.weeds;
  const T1 = thought(200), T3 = thought(200);
  const q1 = { robot: 'digby', T: T1, scene: 'winter', ids: ['snowman', 'snow-cabbage', 'summer-cabbage'], kind: 'pictures',
    ask: "In winter, snow lies on the cabbages, and Digby is not sure what they are. Which photograph should go in Digby's book?",
    evidence: () => { const e = el('div', 'rf-ev rf-ev1'); e.append(thoughtBox(T1), pipPage(rec, played)); return e; },
    answers: [{ id: 'snowman', text: 'A snowman' }, { id: 'snow-cabbage', text: 'A cabbage with snow on it' }, { id: 'summer-cabbage', text: 'A cabbage in summer sun' }], right: 1,
    // the personal part claims that more kinds of examples helped Pip, so it is said only when the record shows that Pip did better at the end
    yes: () => (played.table && t.last.right > t.first.right ? `Yes. Digby needs to see what is new. You did the same for Pip: Pip sorted ${t.first.right} of 12 the first time, and ${t.last.right} of 12 with more kinds of examples.` : 'Yes. Digby needs to see what is new.'),
    hint: (i) => (i === 0 ? 'A snowman is snowy, but it is not something Digby will meet in the rows.' : 'Digby already has summer cabbages. It is the snow that is new.') };
  const q2 = { robot: 'digby', ids: ['crop-pulled', 'weed-pulled', 'weed-left'], kind: 'pictures',
    ask: "Digby pulls what it thinks is a weed. Click the picture where Digby said 'weed' and was wrong.",
    evidence: () => { const e = el('div', 'rf-ev rf-ev2'); e.append(field(rec, played)); return e; },
    answers: [{ id: 'crop-pulled', text: 'A crop that Digby pulled' }, { id: 'weed-pulled', text: 'A weed that Digby pulled' }, { id: 'weed-left', text: 'A weed that Digby left in the ground' }], right: 0,
    yes: () => { const base = "Yes. Digby said 'weed', but it was a crop. That is called a false positive."; if (!played.weeds) return base;
      return w.first.cropsPulled > 0 ? `${base} The first time, Digby pulled ${crops(w.first.cropsPulled)}.` : `${base} Your tags kept Digby from doing that.`; },
    hint: (i) => (i === 1 ? "Digby was right about that one. Look for where Digby said 'weed' and was wrong." : "Digby missed that weed, which is a different mistake. Look for where Digby said 'weed' and was wrong.") };
  const q3 = { robot: 'pip', T: T3, scene: 'ask', ids: ['ask', 'guess', 'throw'], kind: 'words',
    ask: 'Pip meets an apple that looks like nothing in its book. What should Pip do?',
    evidence: () => { const e = el('div', 'rf-ev rf-ev3'); e.append(thoughtBox(T3)); return e; },
    answers: [{ id: 'ask', text: 'Stop and ask a person.' }, { id: 'guess', text: 'Guess and carry on.' }, { id: 'throw', text: 'Throw it away to be safe.' }], right: 0,
    yes: () => { const base = 'Yes. When nothing in the book matches, asking is the safe thing to do.'; return played.table && t.first.asked > 0 ? `${base} The first time, Pip asked about ${toms(t.first.asked)}.` : base; },
    hint: 'A guess could send a bad apple to the city. Who on the farm knows apples?' };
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
    if (q.T) q.T.show(q.scene); if (R) R.lamp('unsure'); if (ctx.onQuestion) ctx.onQuestion(k, q);
    const answers = q.answers.map((a) => (q.kind === 'pictures' ? { text: a.text, pic: (() => { const c = photo(a.id, 208, 156); c.dataset.id = a.id; return c; })() } : { text: a.text }));
    const pending = question({ number: k + 1, of: 3, lead: k === 0 ? QW.lead : undefined, ask: q.ask, kind: q.kind, answers, right: q.right, yes: q.yes, hint: q.hint, cls: `rf-q rf-q${k + 1}`,
      evidence: { pic: q.evidence(), move: (box) => { const th = box.querySelector('.rf-thought'); if (th) { th.classList.remove('rf-hop'); void th.offsetWidth; th.classList.add('rf-hop'); } } },
      reward: () => { if (q.T) q.T.lamp(true); if (R) { R.lamp('sure'); if (R.hop) R.hop(); } ctx.night('clap'); ctx.clap(); } });
    const scr = [...ctx.into.querySelectorAll('.dq-q')].pop();
    // the answers carry their ids, for the record and for the play scripts
    scr.querySelectorAll('.dq-ans').forEach((b, i) => { b.dataset.t = 'answer'; b.dataset.id = q.answers[i].id; });
    if (q.kind === 'pictures') deal(ctx, scr, k);
    place(scr); requestAnimationFrame(() => place(scr)); const onResize = () => place(scr); window.addEventListener('resize', onResize);
    pending.then(() => window.removeEventListener('resize', onResize));
    const a = await pending; if (q.T) q.T.hide(); if (R) R.lamp('sure');
    quiz[k] = a === 'skipped' || a === undefined ? 'skipped' : q.ids[a] || q.answers[a].id;
    if (a === 'skipped') { for (let j = k + 1; j < 3; j++) quiz[j] = 'skipped'; ctx.keep(quiz); document.body.classList.remove('rf-quiz'); tray([]); return { quiz, thanked: false }; }
    ctx.keep([...quiz]); }
  document.body.classList.remove('rf-quiz'); tray([]); return { quiz, thanked: true };
}

// The evidence stands over the barn doors, between the corner chip and the placeholder label, so that it covers neither. Where it does not fit
// between them (a narrow screen), it moves down below them
function place(scr) { const ev = scr.querySelector('.dq-ev'), box = scr.getBoundingClientRect(); if (!ev || !box.width) return;
  const chip = document.querySelector('.chip'), lab = document.getElementById('label'), c = chip ? chip.getBoundingClientRect() : null, l = lab ? lab.getBoundingClientRect() : null;
  const w = ev.offsetWidth, want = box.width * (scr.classList.contains('rf-q3') ? 0.34 : 0.5), lo = (c ? c.right - box.left : 0) + 14 + w / 2, hi = (l ? l.left - box.left : box.width) - 14 - w / 2;
  if (lo <= hi) { ev.style.left = `${Math.min(hi, Math.max(lo, want))}px`; ev.style.top = '8px'; }
  else { ev.style.left = `${Math.max(w / 2 + 12, Math.min(box.width - w / 2 - 12, want))}px`; ev.style.top = `${Math.max(c ? c.bottom : 0, l ? l.bottom : 0) - box.top + 8}px`; } }

// Grandad Joe takes the three photographs from his waistcoat and deals them on to the table like cards; a photograph can be clicked once it has landed
async function deal(ctx, scr, k) { const from = ctx.joeHand(), cards = [...scr.querySelectorAll('.dq-picans')];
  cards.forEach((c, i) => { c.style.setProperty('--fx', `${from.x}px`); c.style.setProperty('--fy', `${from.y}px`); c.style.setProperty('--rot', `${[-4, 2, 5][i]}deg`); c.style.setProperty('--k', i); c.classList.add('rf-deal'); });
  for (const c of cards) { if (!c.isConnected) return; ctx.dealArm(); ctx.night('deal'); await ctx.wait(0.34); c.classList.add('down'); setTimeout(() => c.classList.add('ready'), 450); }
}
