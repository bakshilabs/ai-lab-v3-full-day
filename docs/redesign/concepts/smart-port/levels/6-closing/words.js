// The words of the closing, "Lights on the water" (BRIEF.md and ../../WORDS-WRITTEN.md items 32 to 81). This file holds no picture and can be
// imported by Node. Every sentence is the brief's working words or the writer's words; where a sentence is put together from the writer's pieces
// (a form the writer did not give), it is listed in ../../game/NEW-WORDS.md under "The closing". Every figure comes from the record given.
import { lines as rushLines, marks as rushMarks } from '../5-port-rush/words.js';
export { rushLines, rushMarks };

export const W = {
  marlaOpen: 'A good shift. The port is running by itself.',
  open: 'The day is done. Let us look at what happened. Click the canister.',
  debrief: 'Here is your mission debrief. It shows what happened, and what you did.',
  turn: 'Turn the page', back: 'Turn back', questions: 'Florence’s three questions',
  title: 'Mission Debrief', heads: ['What happened', 'The important trade-off', 'What you did'], but: 'but',
  first: 'Your first try', kept: 'What you kept',
  lead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',
  thanks: 'Thank you. Those were my three questions.',
  goOn: 'Go on',   // E-after-questions of ../../game/PART-2-WORDS-WRITTEN.md
  photo: 'This one has come all the way down the tube from the city.',
  finn: 'Your box got there.',
  lamp: 'Kittiwake is leaving on the tide. Beacon will see her out. Click Beacon’s lamp to say goodnight.',
  end: 'Goodnight, Smart Port. Something is stirring across the river, but that is for another day.',
  world: 'Go to the map of the whole world',
  map: 'Go to the map of the port',
  doNote: 'This is what you did today. The agents lifted, carried and loaded. You gave them their jobs, mended their message and chose what they had to ask.',
  empty: (name) => `You did not play ${name} this time.`,
};
export const LEVEL = { jobs: 'Agent Jobs', sort: 'Container Sort', cranes: 'Crane Scheduler', handoff: 'Hand-off Debugger', rush: 'Port Rush' };
export const FLAG_NAME = { stripes: 'coral and white stripes', cross: 'a teal cross on white', diamond: 'a violet diamond on white', squares: 'deep blue and white squares' };
export const FLAG_COLOUR = { stripes: '#ec6a52', cross: '#1f9a96', diamond: '#7f5ac2', squares: '#2c4f9a' };
export const SHIP = { star: 'Northern Star', otter: 'Sea Otter', puffin: 'Puffin' };
const AGENT = { atlas: 'Atlas', beacon: 'Beacon', lofty: 'Lofty', tally: 'Tally', rumble: 'Rumble', marla: 'Marla' };

const join = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const things = (n) => (n === 1 ? '1 thing' : `${n} things`);
// the three things that can go wrong in Port Rush, in the writer's order (item 35)
export function wrongList(r) { const a = []; if (!r.onTime) a.push('the medicine reached the hospital late'); if ((r.wrong || []).includes('dinners')) a.push('the school dinners went warm'); if ((r.wrong || []).includes('wind')) a.push('a box swung in the wind'); return a; }
export const rushGood = (r) => r.onTime && !(r.wrong || []).length;
export const rushAskedAll = (r) => rushGood(r) && r.asks >= 6;

// ---- the Mission Debrief ------------------------------------------------------------------------------------------------------------------------
// "What happened", card 1 (from rush.last): the working sentence, or item 45 when the medicine was late
export function happened1(r) { const t = r.medicine;
  if (!r.onTime) return r.asks === 0 ? `The team did not ask you anything. The medicine reached the hospital at ${t}, after it was needed.` : `The team asked you ${things(r.asks)}. The medicine reached the hospital at ${t}, after it was needed.`;
  return r.asks === 0 ? `The team did not ask you anything. The medicine reached the hospital at ${t}.` : `The team asked you ${things(r.asks)}. The medicine reached the hospital at ${t}.`; }
// "What happened", card 2 (from handoff): the working sentence when three of three boxes got through, or item 46
export function happened2(h) { const k = (h.lines || []).length, g = h.last.right;
  const added = k === 0 ? 'You did not add a line to the message' : k === 1 ? 'You added 1 line to one message' : `You added ${k} lines to one message`;
  if (g >= 3) return `Your box 07 was lost in the fog. ${added} and 3 of 3 boxes got through.`;
  return `Your box 07 was lost in the fog. ${added}, and ${g === 0 ? 'none of the 3 boxes got through' : `${g} of 3 boxes got through`}.`; }
// "The important trade-off": item 33, then item 34, 35 or 36
export const moved = (r) => (r.moved === 0 ? 'The port moved none of the 30 boxes in the shift you kept.' : `The port moved ${r.moved} of 30 boxes in the shift you kept.`);
export function protectedLine(r) {
  if (rushAskedAll(r)) return r.asks === 1 ? 'Nothing went wrong, and the port waited for a person 1 time.' : `Nothing went wrong, and the port waited for a person ${r.asks} times.`;
  if (rushGood(r)) return 'That shift got the medicine to the hospital in time, kept the school dinners cold and kept every box steady in the wind.';
  return `In that shift, ${join(wrongList(r))}.`; }
// Florence's note across the trade-off column (the brief's three forms, with the child's own figures); alone is what the agents alone moved
export function tradeNote(r, alone) {
  if (rushAskedAll(r)) return `In the rush nothing went wrong, but the port waited for you ${r.asks} times and moved ${r.moved} of 30 boxes. A person who decides everything slows the team down, just as Atlas did.`;
  if (rushGood(r)) { const d = alone - r.moved; return `In the rush your port moved ${r.moved} of 30 boxes. The agents alone would have moved ${alone}.${d > 0 ? ` You gave up ${d === 1 ? '1 box' : `${d} boxes`} so that the medicine was in time and nobody lifted in a dangerous wind.` : ''} The quickest port is not always the best port.`; }
  return `In the rush your port moved ${r.moved} of 30 boxes, but ${join(wrongList(r))}. The agents were quick. Some things matter more than quick.`; }
// "What you did": items 39 and 40 (the message), items 37 and 38 (the switches)
const LINE_NAME = { number: 'which box', pad: 'which pad', colour: 'what colour', time: 'what time' };
export function messageLine(h) { const ls = ['number', 'pad', 'colour', 'time'].filter((l) => (h.lines || []).includes(l)).map((l) => LINE_NAME[l]);
  return ls.length ? `You added ${join(ls)} to Lofty’s message.` : 'You did not add any line to Lofty’s message.'; }
const KIND_NAME = { 1: 'a lorry that came early or late', 2: 'boxes that could swap rows', 3: 'a slip that could not be read', 4: 'wind over the safe limit', 5: 'an urgent box', 6: 'a late ship that wanted another ship’s cranes' };
export function switchesLine(sw) { const ks = [1, 2, 3, 4, 5, 6].filter((k) => sw[k] === 'ask');
  if (ks.length === 6) return 'You told the agents to ask you first about everything.';
  return ks.length ? `You told the agents to ask you first about ${join(ks.map((k) => KIND_NAME[k]))}.` : 'You let the agents decide everything on their own.'; }
// the page of notes: Agent Jobs, Container Sort and Crane Scheduler, each with its poor form (items 47 to 49)
export function jobsLine(atlasMoved, reached) { const a = `Atlas alone moved ${atlasMoved} of 12 boxes.`;
  if (reached >= 6) return `${a} Your team moved 6 of 6 in one hour.`;
  return `${a} ${reached === 0 ? 'None of the 6 boxes reached their lorries.' : reached === 1 ? 'Only 1 of the 6 boxes reached its lorry.' : `Only ${reached} of the 6 boxes reached their lorries.`}`; }
export function sortLine(good, of, stamped) { const n = (stamped || []).length;
  if (good >= of && n) return `${of} of ${of} boxes went on in good order, after you put ${n === 1 ? '1 slip' : `${n} slips`} right.`;
  const a = good >= of ? `${of} of ${of} boxes went on in good order.` : good === 0 ? `None of the ${of} boxes went on in good order.` : `Only ${good} of the ${of} boxes went on in good order.`;
  return n ? a : `${a} No slip was put right.`; }
export function cranesLine(last) { const late = ['star', 'otter', 'puffin'].filter((s) => last.done && last.done[s] == null);
  if (!late.length && (last.onTime == null || last.onTime >= 3)) return 'With one plan on the Port Board, 3 of 3 ships sailed on time.';
  return late.map((s) => `${SHIP[s]} missed the tide.`).join(' '); }
// the three plain lines: items 41, 42, 43 and 44
export const flagLine = (f) => `Your flag was ${FLAG_NAME[f.flag]}, and box 07 was full of ${f.inside}.`;
export const ownerLine = (o) => `You gave the job of deciding about a box nobody can read to ${o === 'nobody' || !o ? 'nobody' : AGENT[o]}.`;
export function stampLine(stamped) { const s = (stamped || []).map((n) => String(n).padStart(2, '0'));
  if (!s.length) return 'You did not stamp any slip.';
  return s.length === 1 ? `You stamped the slip of box ${s[0]}.` : `You stamped the slips of ${join(s.map((n) => `box ${n}`))}.`; }

// ---- Florence's three questions (items 50 to 78) --------------------------------------------------------------------------------------------------
// question 1: why the work is shared between agents that are each made for one job (game/PART-2-PLAN.md section 7.4; the words are Q-spec-* of ../../game/PART-2-WORDS-WRITTEN.md)
export const Q1 = { rows: ['Atlas has every job', 'Every job is with the one it fits', 'Beacon was given the lifting'],
  ask: 'Why did the team in the second row get every box to its lorry?',
  answers: ['Because the new agents are quicker machines than Atlas, so they finished in time.',
    'Each job is with the one who can see and reach its place, so jobs happen at the same time.',
    'Because the second team had fewer boxes from Sea Otter to move than the first team had.'],
  clue: 'Look at the third row. Beacon is a new agent too.',
  hint: { 0: 'Beacon is one of the new agents, and when it had the lifting, not one box moved. So being quick is not the reason.', 2: 'All three rows had the same six boxes from Sea Otter.' },
  yes: 'One machine can only be in one place, and a new agent cannot do a job that does not fit it. A team works when every job has an owner who can see and reach its place.',
  own: ['The team you kept is like the one in the first row.', 'The team you kept is like the one in the second row.', 'The team you kept is like the one in the third row.'] };
// row: the number of the row that is the child's own kept team, or -1
export const q1Yes = (row) => (row >= 0 ? [Q1.yes, Q1.own[row]] : [Q1.yes]);
// question 2: the three messages
export const Q2 = { ask: 'Which of these three messages left out something the next agent needed?',
  slips: ['Box 08 to Long Stay. Box 07 to the lorry at 16:00. Box 09 is cold.', 'A box is on the quay.', 'Box 07 is in row B, place 4, for the lorry at 16:00.'],
  names: ['Beacon to Lofty', 'Lofty to Tally', 'Tally to Rumble'],
  clue: 'Read each message. Could the next agent tell from it which box was meant and where it stood?',
  hint: { 0: 'Look at how much that message names. Is it the same as in the others?', 2: 'This message names a box, a place and a time. What had Tally been told before writing it?' } };
export function q2Yes(h) { const base = 'Yes. Every agent did its own job, and the gap was in what Lofty passed on.'; if (!h) return base;
  const ls = h.lines || [];
  if (ls.includes('number') && ls.includes('pad')) return `${base} You added which box and which pad, so Tally went straight to each box.`;
  if (ls.includes('number')) return `${base} You added which box, so Tally found each one by looking at the pads in turn.`;
  const n = h.last.right; return `${base} Your message still does not say which box, ${n === 0 ? 'and no box reached the right place' : n === 1 ? 'and 1 box reached the right place' : `and ${n} boxes reached the right place`}. You can mend it from the port map.`; }
export const Q3 = { ask: 'Which of these three evenings is the best one for the city?',
  answers: ['The evening when the agents asked a person about nothing.', 'The evening when the agents asked a person about the four things that matter.', 'The evening when the agents asked a person about everything.'],
  clue: 'Read all four lines for each evening, and not only the largest number.',
  hint: { 0: 'Look at the time the medicine arrived beside the time it was needed. Then look at what went wrong.', 2: 'Set that evening beside the second one. What is the same, and what did the extra questions cost?' } };
export function q3Yes(r) { const base = 'Yes. The agents did the work, and a person took the few decisions that weigh one need against another.'; if (!r) return base;
  if (rushGood(r) && r.asks <= 5) return `${base} That is how you ran your evening. The medicine reached the hospital at ${r.medicine}, nothing went wrong, and ${r.asks === 0 ? 'the port did not need to ask you' : r.asks === 1 ? 'the port asked you 1 time' : `the port asked you ${r.asks} times`}.`;
  if (rushGood(r)) return `${base} Your evening was safe, and the port waited for you ${r.asks} times.`;
  return `${base} In the shift you kept, ${join(wrongList(r))}. You can set the board again from the port map.`; }
