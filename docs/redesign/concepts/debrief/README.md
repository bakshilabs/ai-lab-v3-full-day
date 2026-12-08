# The Mission Debrief and Florence's three questions: the shared code

This folder holds the code that every game uses for its Mission Debrief and for Florence's three questions, so that both behave the same in every game. It follows the plan in `docs/redesign/DEBRIEF-AND-QUIZ.md` (section 2) and was written on 7 December 2026. Every word in it is a placeholder from that plan.

The code gives the order, the cards, the answers and what happens when they are clicked. It gives no look of its own beyond plain defaults: each game draws its own board (a notice board, a poster, a book or a page) and places it over its own closing scene with its own style sheet.

## The files

- `debrief.js` gives `board()` and `question()`, and one small helper, `use()`, with which a game says once where its picture is, how Florence speaks, how its buttons look and which sounds to play.
- `debrief.css` gives the parts their order and sizes, and the rules that are the same in every game: yellow only on what can be clicked, plain ink words for the title, the headings, the word "but" and "Question 1 of 3", the states of an answer, and at least 14 pixels for every word. A page loads it after `docs/redesign/ui/tokens.css`.

## How a game uses it

First tell the code, once, about the game's page. A game built on the Eco Town level kit passes the kit's own parts:

```js
import { use, board, question } from '../debrief/debrief.js';
import { $, btn, says, setTray } from '../level-kit/shell.js';
import { beep, chime } from '../level-kit/sound.js';
use({ into: $('view'), say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
```

A game that does not use the kit passes its own: `into` is the element over its picture, `say(paragraphs)` puts Florence's words in her band, `tray(elements)` puts buttons in the band, `button(label, kind, onClick)` makes a button of the game's look (`kind` is `'sun'` for the yellow button or `'quiet'`), and `note()` and `ding()` play its soft note and its ding. If `button` is left out, plain buttons are made that `debrief.css` draws.

Then show the board. Each column is one heading with one or two evidence cards, always in the order "What happened", "The important trade-off", "What you did". A column with no cards is left out.

```js
const b = board({ title: 'Mission Debrief', cls: 'my-board', frame: (sheet) => myPosterAround(sheet), columns: [
  { heading: 'What happened', cards: [{ pic: '<svg>…</svg>', text: 'A full sentence.', big: '<div>a larger picture</div>' }] },
  { heading: 'The important trade-off', join: 'but', note: 'A sentence across the column.', cards: [{ pic: '…', text: '…' }, { pic: '…', text: '…' }] },
  { heading: 'What you did', cards: [{ empty: true, text: 'You did not play Thirty in the Sky this time.' }] } ] });
// later: b.close()
```

A card can be clicked: it lifts under the pointer with the soft note, and a click shows its picture 520 pixels wide with its sentence (`big`, or `pic` when there is no `big`); a click anywhere closes it. A card with `empty: true` is the dashed card for a level that was not played, and cannot be clicked. `frame(sheet)` is given the paper sheet and gives back the element that is laid over the picture, so the game can put the sheet on posts, in a glass case or between the pages of a book.

Then ask the three questions, one after another. `question()` resolves with the number of the answer clicked first, or with `'skipped'` when the child pressed "Skip the questions"; the game then goes straight to its farewell.

```js
const a = await question({ number: 1, of: 3, lead: 'The words before the first question.', ask: 'The question.', kind: 'words',
  evidence: { pic: '<div>…</div>', move: (el) => { /* its small movement, up to 3 seconds */ } },
  answers: [{ text: 'The answer Florence is looking for.' }, { text: 'Another answer.' }, { text: 'A third answer.' }], right: 0,
  yes: (i) => 'Yes. A sentence made from the child\'s record.', hint: 'A kind hint.', reward: (i, el) => { /* the game's own reward */ }, cls: 'my-question' });
if (a === 'skipped') return farewell();
```

`kind: 'pictures'` gives three picture cards instead of words; each answer is then `{ pic, text }`. `right` may be a list when more than one answer is accepted. `hint` may be a function of the answer clicked. The game places the question screen with its own class (`cls`), for example below its top row.

## What the code does, so that a game does not have to

- After the answer Florence was looking for, the ding plays, the answer gets a teal edge and rises, the evidence plays its movement, the game's reward plays, Florence says `yes`, and one yellow button says "Next question" (on the last question, "Go on").
- After another answer, the soft note plays. The answer turns pale cream with a dashed ink edge and cannot be clicked again, the evidence gets a crisp teal edge for 2 seconds (no glow since 8 December 2026), and Florence gives the hint. "Try again" (yellow) and "Go on" (quiet) stand in the band. The other answers stay clickable, so clicking one is the same as "Try again". "Go on" leads to the next question and shows nothing more.
- After a second other answer, Florence says "Here is the one I meant.", the remaining answer rises with the teal edge, and she says the `yes` sentence without its first word "Yes.".
- "Skip the questions" stands at the left end of the band on every question screen. Since 8 December 2026 it is a small, still yellow button with no glow.
- Once a question is answered, the answers that can no longer be clicked lose their yellow.
- The title, the headings, "but", the note, "Question 1 of 3", the large evidence and anything the game marks with `data-toy` are only alive: under the pointer they wobble a little with the soft note, and a click makes them hop. They have no yellow and no button look.
- Nothing is counted, added up, stored or sent anywhere. Keeping the first answers, if a game wants to, is the game's choice; Eco Town keeps them in memory only.

## What the code does not do

It does not say which words a game uses, how its board looks, where its board stands, or what its scene behind does. Florence's question must be at least 20 pixels in the game's band; the code cannot set the size of a band it does not own, so the game's style sheet makes sure of it. The Eco Town game in `../game/` (`notice-board.js` and `notice-board.css`) is the first game that uses it, and its code is the example to read.
