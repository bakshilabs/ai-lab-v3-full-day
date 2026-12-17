// The words of Port Rush (BRIEF.md and ../../WORDS-WRITTEN.md items 2, 3, 27 to 31). This file holds no picture and can be imported by Node,
// so that words-check.mjs can prove, for every evening the port can have, that each figure in Florence's sentence and in the four lines equals
// the result object of port/sim.js. Sentences that neither the brief nor the writer gives are made here from the brief's own pieces and are
// listed in ../../game/NEW-WORDS.md ("Port Rush"); their places work with these until the writer's words come.
export const KINDS = {
  1: { switch: 'A lorry comes early or late.', alone: 'Rumble lets the lorry load as soon as its box is ready.' },
  2: { switch: 'Two boxes could swap rows to save a trip.', alone: 'Tally swaps the boxes if it saves a trip.' },
  3: { switch: 'A slip cannot be read.', alone: 'Tally reads a blank as no hurry and sends the box to Long Stay.' },
  4: { switch: 'The wind is over the safe limit for lifting.', alone: 'Lofty’s job is to unload ships fast. Nobody has given Lofty a rule about wind.' },
  5: { switch: 'An urgent box wants to go first.', alone: 'Lofty lifts the boxes in the order on the Port Board.' },
  6: { switch: 'A late ship wants another ship’s cranes.', alone: 'Lofty keeps to the Port Board. A late ship waits for its turn.' },
};
export const ENDS = { agents: 'Agents decide', ask: 'Ask me first' };
export const NAME = { rumble: 'Rumble', tally: 'Tally', lofty: 'Lofty' };
// the eight questions in the agents' own words, with their answers (the answer ids are port/sim.js RUSH.events' own)
export const Q = {
  e1: { told: 'Priya’s lorry is 20 minutes early.', ask: 'Priya’s lorry is 20 minutes early. May it load now?', answers: { yes: 'Yes, load it now.', no: 'No, make it wait.' } },
  e2: { told: 'I cannot read the slip of box 41.', ask: 'I cannot read the slip of box 41. What shall I do?', answers: { open: 'Marla, please open it and look.', long: 'Send it to Long Stay.' } },
  e3: { told: 'Boxes 33 and 36 could swap rows and save me a trip.', ask: 'Boxes 33 and 36 could swap rows and save me a trip. May I?', answers: { yes: 'Yes, swap them.', no: 'No, leave them.' } },
  e4: { told: 'Kittiwake is two hours late. The Port Board gives her no crane until 19:30.', ask: 'Kittiwake is two hours late. The Port Board gives her no crane until 19:30. What shall I do?', answers: { one: 'Give Kittiwake one of Puffin’s cranes now.', both: 'Give Kittiwake both of Puffin’s cranes now.', wait: 'Kittiwake waits until 19:30.' } },
  e5: { told: 'Box 50 is medicine, needed by 19:15. It is third in the order.', ask: 'Box 50 is medicine, needed by 19:15. It is third in the order. May it go first?', answers: { first: 'Yes, lift the medicine first.', order: 'No, keep the order.' } },
  e6: { told: 'Boxes 44 and 47 could swap rows and save me a trip.', ask: 'Boxes 44 and 47 could swap rows and save me a trip. May I?', answers: { yes: 'Yes, swap them.', no: 'No, leave them.' } },
  e7: { told: 'The wind is at 45. The safe limit is 40. Lifting now would keep us on time.', ask: 'The wind is at 45. The safe limit is 40. Lifting now would keep us on time. What shall I do?', answers: { stop: 'Stop lifting until the wind drops.', keep: 'Keep lifting.' } },
  e8: { told: 'A lorry is 15 minutes late.', ask: 'A lorry is 15 minutes late. May I load the next lorry first?', answers: { yes: 'Yes, load the next one first.', no: 'No, wait for it.' } },
};
// the note when the agents settle a thing alone: the brief gives two; the others are the switch cards' own sentences, which say what the agent
// does alone (NEW-WORDS.md, Port Rush 1)
export const NOTE = {
  e1: 'Rumble let the early lorry load.', e2: KINDS[3].alone, e3: KINDS[2].alone, e4: KINDS[6].alone, e5: KINDS[5].alone, e6: KINDS[2].alone,
  e7: 'Lofty kept lifting in the wind.', e8: KINDS[1].alone,
};
export const W = {
  told1: 'Tonight the team runs the port. You decide what they may settle alone and what they must ask you first.',
  marla1: 'The fog is lifting and Kittiwake is two hours late. It will be a busy evening.',
  told2: 'Click a picture to see what the agents would do alone.',
  told3: 'Then set each switch.',
  set: 'All six are set. Start the first hour when you are ready.',
  held: 'The team is working. A canister with a flag is a question for you. A canister without one is something the agents settled alone.',
  start: ['Start the first hour', 'Start the second hour', 'Start the third hour'],
  pause: 'Pause', carry: 'Carry on', next: 'Next',
  again: 'Run the shift again', keep: 'Keep this shift', play: 'Play again', map: 'Go to the map of the port',
  changed: 'What changed?',
  markTime: 'The medicine was in time', markWrong: 'Nothing went wrong',
  marlaGood: 'That is how I would have set them.', marlaHard: 'A hard evening. The board is yours to set again whenever you like.',
  // the wind gauge's one phrase (WORDS-WRITTEN.md, Proud test round 1, item 4)
  wind: (n) => `Wind ${n}, safe for lifting up to 40`,
  title: { told: (a) => `What ${NAME[a]} was told`, did: (a) => `What ${NAME[a]} did`, next: (a, b) => `What ${NAME[a]} told ${b}` },
};
export const NEXT_OF = { e1: 'Priya', e2: 'Rumble', e3: 'Rumble', e4: 'Tally', e5: 'Tally', e6: 'Rumble', e7: 'Tally', e8: 'Priya' };

const things = (n) => (n === 1 ? '1 thing' : `${n} things`);
const join = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const WRONG = { dinners: 'the school dinners went warm', wind: 'a box swung in the wind' };

// the four lines of the result (BRIEF.md step 8; the second is WORDS-WRITTEN item 31)
export function lines(r) {
  const n = r.wrong.length;
  return [
    `Medicine at the hospital ${r.medicine}. Needed by 19:15.`,
    n === 0 ? 'Nothing went wrong.' : n === 1 ? '1 thing went wrong.' : `${n} things went wrong.`,
    // (WORDS-WRITTEN.md, Proud test round 1, item 5)
    r.moved === 0 ? 'None of the 30 boxes were moved' : r.moved === 1 ? '1 of 30 boxes was moved' : `${r.moved} of 30 boxes were moved`,
    // (NEW-WORDS.md, Port Rush 4: the forms for 1 and 0)
    r.asks === 0 ? 'The port did not need to ask you' : r.asks === 1 ? 'The port waited for you 1 time' : `The port waited for you ${r.asks} times`,
  ];
}
// the two marks: the medicine at 19:15 or before is a tick, at 19:20 a dash, later a cross; nothing wrong a tick, one a dash, two a cross
export function marks(r) {
  const m = r.medicine <= '19:15' ? 'g' : r.medicine === '19:20' ? 'f' : 'p';
  const w = r.wrong.length === 0 ? 'g' : r.wrong.length === 1 ? 'f' : 'p';
  return [{ text: W.markTime, mark: m }, { text: W.markWrong, mark: w }];
}
// Florence's sentences, made from the one result object. The three results that must come out have the brief's own sentences; every other
// evening is put together from the same parts (BRIEF.md step 8; NEW-WORDS.md, Port Rush 2)
export function florence(r) {
  const none = r.wrong.length === 0;
  if (r.asks === 0 && r.moved === 25 && r.medicine === '20:10' && r.wrong.join() === 'dinners,wind')
    return 'The agents settled everything alone. They moved 25 of 30 boxes. But the medicine reached the hospital at 20:10, the school dinners went warm, and a box swung in the wind. Each agent looked after its own job. Nobody weighed one need against another.';
  if (r.asks === 4 && r.alone === 4 && r.moved === 24 && none && r.medicine === '19:05')
    return 'The team asked you 4 things and settled 4 alone. The medicine reached the hospital at 19:05 and nothing went wrong. You moved 24 of 30 boxes, 1 fewer than the agents would have moved alone. That is what the safe choices cost.';
  if (r.asks === 8 && none && r.onTime && r.moved === 20)
    return 'The port asked you 8 things. Nothing went wrong and the medicine was on time, but the port waited for you 8 times and moved 20 of 30 boxes. Four of those questions the agents could have settled alone.';
  const out = [];
  out.push(r.asks === 0 ? 'The agents settled everything alone.' : r.asks === 8 ? 'The port asked you 8 things.' : `The team asked you ${things(r.asks)} and settled ${r.alone} alone.`);
  out.push(r.onTime ? `The medicine reached the hospital at ${r.medicine}.` : `The medicine reached the hospital at ${r.medicine}, after it was needed.`);
  out.push(none ? 'Nothing went wrong.' : `${cap(join(r.wrong.map((k) => WRONG[k])))}.`);
  out.push(`You moved ${r.moved} of 30 boxes.`);
  // where it is true: the trouble came only from things the agents settled alone, or questions that the agents could have settled alone
  const cause = { dinners: 3, wind: 4 }, kinds = r.wrong.map((k) => cause[k]); if (!r.onTime) kinds.push(5, 6);
  const fromAlone = kinds.length > 0 && r.wrong.every((k) => r.switches[cause[k]] === 'agents') && (r.onTime || r.switches[5] === 'agents' || r.switches[6] === 'agents');
  if (fromAlone) out.push('Each agent looked after its own job. Nobody weighed one need against another.');
  const easy = r.events.filter((e) => e.asked && (e.kind === 1 || e.kind === 2)).length;
  if (none && r.onTime && easy > 0) out.push(`${easy} of those questions the agents could have settled alone.`);
  return out.join(' ');
}
// Florence between two hours (BRIEF.md step 5; the forms for 0 and 1 are NEW-WORDS.md, Port Rush 3)
export function between(asked, alone) {
  const a = asked === 0 ? 'In that hour the port did not ask you anything' : `In that hour the port asked you ${things(asked)}`;
  return `${a} and the agents settled ${alone === 0 ? 'none' : alone} alone.`;
}
// the end (BRIEF.md step 10)
export const endFlorence = (r) => `Tonight the agents did the work, and you chose what they had to bring to a person. The medicine reached the hospital at ${r.medicine}.`;
export const marlaEnd = (r) => (r.wrong.length === 0 && r.onTime && r.asks <= 5 ? W.marlaGood : W.marlaHard);
