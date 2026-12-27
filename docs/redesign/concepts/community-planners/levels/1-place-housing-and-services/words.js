// Level 1, Place Housing and Services: every word a child reads, word for word from ../../WORDS-WRITTEN.md. Nothing is reworded here; a missing item would show its number in square brackets.
export const NAME = { wilf: 'Wilf', novak: 'Marta and the twins', amir: 'Amir', halima: 'Halima', tovi: 'Tovi' };
export const B = { watch: 'Watch a morning walk', ask: 'Ask Florence', use: 'Use Florence’s plan', keepMine: 'Keep my plan', keep: 'Keep this plan', clear: 'Clear the table', yes: 'Yes, clear it', no: 'No, leave it', pause: 'Pause', carryOn: 'Carry on', next: 'Next', back: 'Back', map: 'Map', everyone: 'Everyone' /* W276 */ };
export const LABEL = { spare: 'Spare coins for walls', mine: 'Your plan', hers: 'Florence’s plan', /* W275 */ game: 'Community Planners', level: 'Place Housing and Services' };
export const W15 = 'This table is First Street. Each square on it is one plot of land where a building can go.';
export const W16 = 'Drag Wilf’s home onto one of the plots.';
export const W17 = 'The white dots show how far Wilf has to walk. When his walk is short, he stands differently.';
export const W18 = 'The dots show how far a neighbour has to walk from home, with one dot for each plot.';
export const W19 = 'The ground by the river is soft, so nothing heavy can stand there. The Old Bus stays where it is, and lorries use the Port Road along the front.';
export const MISS = { soft: 'That ground is too soft for a building, so the piece has gone back to where it was.', bus: 'The Old Bus is staying just there, so try another plot.', off: 'That one missed the table, so here it is again, ready for another go.',   // W20 to W22
  taken: 'Each plot holds only one piece, so that one has gone back to where it was.', road: 'The lorries need the road clear, so that piece has gone back to where it was.' };   // W273 and W274
export const NEED = { wilf: 'Wilf needs the doctor’s and the shop to be no more than two plots’ walk from his home.', novak: 'Marta and the twins need the school no more than two plots from home, and away from the Port Road.', amir: 'Amir needs all seven homes within two plots of his shop, so that everybody can buy his bread.', halima: 'Halima sleeps in the daytime, so she needs to live away from the Port Road and at least three plots from the school and the shop.', tovi: 'Tovi needs the school, the shop and the Old Bus to be no more than three plots from his home.' };   // W23 to W27
export const W28 = 'I can draw a plan for one neighbour, or a plan for everyone. Click a face, or click the button for everyone.';
export const W29 = 'Do you want to take every piece off the table?';
const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export function W30(who, n, same) { const N = NAME[who], a = `You asked me to think about ${N}, `;
  const t = n === 0 ? (who === 'novak' ? 'You asked me to think about Marta and the twins, who are happy with your plan already, so I have not moved anything.' : `${a}who is happy with your plan already, so I have not moved anything.`)
    : same ? (n === 1 ? `${a}so I moved one piece, and nobody else has changed.` : `${a}so I moved ${NUM[n]} pieces, and nobody else has changed.`)
      : n === 1 ? `${a}so I moved one piece. Look at the other faces before you decide.` : `${a}so I moved ${NUM[n]} pieces. Look at the other faces before you decide.`;
  return t; }
export const W31 = 'In this plan everybody is happy or all right. Amir and Halima cannot both be happy on this street, because he wants every home near his bakery and she needs to live away from it. Who is happy is for you to decide.';
// W32 to W36, by mood: 0 not happy, 1 all right, 2 happy
export const RESULT = {
  wilf: ['Wilf had too far to walk to get to the doctor’s or the shop.', 'Wilf reached the doctor’s and the shop, but the walk was longer than he would like.', 'Wilf walked to the doctor’s and the shop, and both were only a short way from home.'],
  novak: ['The school was so far away that the twins were still walking when the bell rang.', 'The twins got to school, but it was quite a long walk.', 'Bram and Esme had a short walk and got to school with time to play.'],
  amir: ['Fewer than half the homes were close to the bakery, so most of Amir’s loaves stayed on his counter.', 'More than half the homes were close to the bakery, but some loaves stayed on Amir’s counter.', 'Every home was close to the bakery, and a loaf left Amir’s counter for all seven.'],
  halima: ['The noise outside was too close, and it woke Halima up.', 'Halima got some sleep, but the school or the bakery was near enough for her to hear.', 'Halima’s shutter stayed closed, and nothing woke her.'],
  tovi: ['At least one place was too far for Tovi to reach before the morning was over.', 'Tovi got to all three places by himself, but at least one trip was long.', 'Tovi rolled to the school, the shop and the Old Bus by himself, and none of them was far.'] };
export const NOVAK_ROAD = 'The school is beside the Port Road, so the twins heard lorries rumbling past all morning.';
export const W37 = { '0 0': 'On this walk, all five neighbours are all right.', '0 1': 'On this walk, nobody is happy yet, and one neighbour is not happy.', '0 2': 'On this walk, nobody is happy yet, and two neighbours are not happy.', '0 3': 'On this walk, nobody is happy yet, and three neighbours are not happy.', '0 4': 'On this walk, nobody is happy yet, and four neighbours are not happy.', '0 5': 'On this walk, all five neighbours are not happy.',
  '1 0': 'On this walk, one neighbour is happy and four are all right.', '1 1': 'On this walk, one neighbour is happy and one is not happy.', '1 2': 'On this walk, one neighbour is happy and two are not happy.', '1 3': 'On this walk, one neighbour is happy and three are not happy.', '1 4': 'On this walk, one neighbour is happy and four are not happy.',
  '2 0': 'On this walk, two neighbours are happy and three are all right.', '2 1': 'On this walk, two neighbours are happy and one is not happy.', '2 2': 'On this walk, two neighbours are happy and two are not happy.', '2 3': 'On this walk, two neighbours are happy and three are not happy.',
  '3 0': 'On this walk, three neighbours are happy and two are all right.', '3 1': 'On this walk, three neighbours are happy and one is not happy.', '3 2': 'On this walk, three neighbours are happy and two are not happy.', '4 0': 'On this walk, four neighbours are happy and one is all right.', '4 1': 'On this walk, four neighbours are happy and one is not happy.', '5 0': 'On this walk, all five neighbours are happy.' };
export const W38 = 'What changed since your last walk?';
const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
export const W39 = (who) => (who.length === 1 && who[0] !== 'novak' ? `${NAME[who[0]]} is not happy with this plan yet. You can change it later from the map.` : `${list(who.map((w) => NAME[w]))} are not happy with this plan yet. You can change it later from the map.`);
export const W40 = 'The crew is painting your plan on the ground, just where you put each piece.';
export const W41 = 'Twelve more families want to come and live here. The Top Yard is the only land we have left.';
export const W253 = { 1: 'The spare coin is holding up a wall already. Move that piece off the slope and you will have it back.', 2: 'Both spare coins are holding up walls already. Move a piece off the slope and you will have one free.' };
export const W254 = 'Every piece takes coins from Greta’s tin, and the tag on each piece shows how many.';
export const W255 = { 2: 'The three plots under the bank slope, so a piece there needs a wall that takes one more coin. The tin has two spare coins for walls.', 1: 'The three plots under the bank slope, so a piece there needs a wall that takes one more coin. The tin has one spare coin left for another wall.' };
export const W256 = ['There are no spare coins left in the tin.', 'There is one spare coin left in the tin.', 'There are two spare coins left in the tin.'];
export const W257 = ['No spare coins left', 'One spare coin left', 'Two spare coins left'];
export const W277 = 'Watch the small people, count Amir’s loaves, and keep an eye on Halima’s shutter.';
