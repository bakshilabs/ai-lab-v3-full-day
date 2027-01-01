// Level 2, Balance Green Space and Density: every word a child reads, word for word from ../../WORDS-WRITTEN.md. Nothing is reworded here; a missing item would show its number in square brackets.
export const B = { ask: 'Ask Florence', use: 'Use Florence’s plan', another: 'Show me another', sat: 'Let Saturday happen', keep: 'Keep this yard', flat: 'Lay every frame flat', keepMine: 'Keep my plan', pause: 'Pause', carry: 'Carry on', map: 'Map' };
export const LABEL = { game: 'Community Planners', level: 'Balance Green Space and Density', goal: 'Florence’s goal', price: 'Price of one home' };   // W261
export const W47 = 'These poles and cloth show how tall each block would be before anyone builds it. Each coloured band is one floor, with one home on it.';
export const W48 = 'Drag a yellow ring up to add floors, and then drag it down to take them away.';
export const W49 = 'The notice on the fence asks for as many homes as will fit. My slip shows the goal that I am working to.';
export const W50 = 'The notice asks for as many homes as will fit, and this plan has as many as will fit.';
export const W51 = 'My plan did what the notice asked, and the notice asks only about homes.';
export const W52 = { list: 'You asked me for homes for twelve families, so I drew a plan that has them.', doors: 'You asked me for six front doors, so I drew a plan that has them.', play: 'You asked me for a big green, so I drew a plan that keeps room for one.', birds: 'You asked me to bring the birds up from the river, so I drew a plan that joins grass to the meadow.', sun: 'You asked me for sun on every home, so I drew a plan where no block shades another.', 'play birds': 'You asked me for a big green and for birds by the river, so I drew a plan that makes room for both.', general: 'I drew this plan for the wishes on my slip. Let Saturday happen to see what it does for everyone.' };
export const W53 = 'No plan with nine plots can make every group happy, because six front doors and a green big enough for a game pull against each other. This plan is one choice, and the choosing is yours.';
export const W54 = { doors: 'This plan has six front doors on the ground.', green: 'This plan keeps a big green for playing.', north: 'This plan puts the tall blocks along the north side, on the left of the picture.' };
export const W55 = 'This ground will carry four floors and no more, so four is as high as we can go.';
// W56 to W60, by mood: 0 not happy, 1 all right, 2 happy
export const RESULT = {
  list: ['A home would take four coins, which no purse holds, so the families are waiting at the gate.', 'A home takes all three coins, and one or two families are still waiting.', 'Every family has a home, and each one still has a coin in its purse.'],
  doors: ['There are not enough front doors on the ground for the six families who asked.', 'There are nearly enough front doors on the ground, but not one for all six families who asked.', 'There are enough front doors on the ground for all six families who asked for one.'],
  play: ['There was no sunny green big enough, so the children stood holding their ball.', 'The children found a sunny green, but it was a bit small for their game.', 'The children found a big sunny green, with room for a proper game.'],
  birds: ['The birds stayed down on the meadow, and Wilf had very little to watch.', 'Some birds came up from the meadow, but Wilf would like to see more.', 'The birds came up from the river meadow, and Wilf watched them through his binoculars.'],
  sun: ['Two or more blocks stood in the shade, and Marta pulled on her cardigan while the washing stayed damp.', 'One block stood in the shade, and washing was slow to dry there.', 'Every home got the sun, and Marta’s washing dried nicely.'] };
export const WISH = { list: 'We need a home that our purse can pay for, and we have three coins.', doors: 'Six of our families would love a front door on the ground, with no stairs.', play: 'We want a big sunny green, four plots joined together, so we can play!', birds: 'I’d love three plots of grass joined to the river meadow, so the birds will come.', sun: 'I want sun on every home, with no block standing in another one’s shadow.' };   // W61 to W65
export const W66 = 'What changed since your last Saturday?';
const SAD = { list: 'The families on the list are', doors: 'The families who asked for a front door are', play: 'The children are', birds: 'Wilf is', sun: 'Marta is' }, NAMES = { list: 'the families on the list', doors: 'the families who asked for a front door', play: 'the children', birds: 'Wilf', sun: 'Marta' };
export function W67(who) { if (who.length === 1) return `${SAD[who[0]]} not happy with this yard yet. You can change it later from the map.`; const n = who.map((w) => NAMES[w]), t = `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`; return `${t[0].toUpperCase()}${t.slice(1)} are not happy with this yard yet. You can change it later from the map.`; }
export const W68 = 'The crew is building your neighbourhood now, floor by floor, just as you planned it.';
export const W69 = 'People live here now. The first year will show us what the neighbourhood still needs.';
export const W73 = 'You are trying a change, and if you keep it, the neighbourhood will be built again to match.';
export const W74 = { head: 'Families on the list', price: 'Price of one home', purse: 'Each family has three coins', doors: 'Front doors on the ground, out of the six asked for' };
export const W75 = { head: 'Wilf’s bird post', plain: 'Grass', joined: 'Grass joined to the river meadow', green: 'Biggest sunny green' };
export const W76 = 'Homes wanted. Please build as many as will fit.';
export const CARD = { list: 'Homes for twelve families', doors: 'Six front doors', play: 'A big green', birds: 'Birds by the river', sun: 'Sun on every home', notice: 'As many homes as will fit' };   // W77
export const PEOPLE = { list: 'Families on the list', doors: 'Six front doors', play: 'A big green', birds: 'Birds by the river', sun: 'Sun on every home' };   // what a screen reader calls each tab: the writer's card names
export const W260 = 'The price of the yard is shared between its homes, so with fewer homes each one takes more coins.';
export const W278 = 'Watch the sun, the shadows, the families, the children, the birds and Marta’s washing.';
export const W279 = 'The list on the fence shows what happened to each group this Saturday.';
export const W280 = { ask: 'Do you want to lay every frame flat?', yes: 'Yes, lay them flat', no: 'No, leave them' };
// The button during the building film: W-CP-1 of docs/redesign/engagement/WORDS-WRITTEN.md, word for word.
export const W_CP1 = 'Hold to build faster';
