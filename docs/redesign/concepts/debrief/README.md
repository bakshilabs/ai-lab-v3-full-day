# The Mission Debrief and Florence's three questions: the shared code

This folder holds the code that every game uses for its Mission Debrief and for Florence's three questions, so that both behave the same in every game. It follows the plan in `docs/redesign/DEBRIEF-AND-QUIZ.md` (section 2) and was written on 7 December 2026. Every word in it is a placeholder from that plan.

The code gives the order, the cards, the answers and what happens when they are clicked. It gives no look of its own beyond plain defaults: each game draws its own board (a notice board, a poster, a book or a page) and places it over its own closing scene with its own style sheet.

## The files

- `debrief.js` gives `board()` and `question()`, and one small helper, `use()`, with which a game says once where its picture is, how Florence speaks, how its buttons look and which sounds to play.
- `debrief.css` gives the parts their order and sizes, and the rules that are the same in every game: yellow only on what can be clicked, plain ink words for the title, the headings, the word "but" and "Question 1 of 3", the states of an answer, and at least 14 pixels for every word. Since 12 December 2026 it also lays out the whole question sheet (see below). A page loads it after `docs/redesign/ui/tokens.css`.
- `one-sheet-check.mjs` is the check of section 5.4 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. Each game's `quiz-check.mjs` runs it with the flag `--one-sheet`. It takes the four states of each question (asked, hint, another answer, the answer Florence meant) at 1280 by 720, and question 1's four states again at 1366 by 768. It measures them against the pass rules and lays them out on one contact sheet, `pictures/quiz-rethink/sheet-one-sheet.jpg`, with the measurements in `one-sheet.txt` beside it.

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

`kind: 'pictures'` gives three picture cards in one row instead of words; each answer is then `{ pic, text }`. `right` may be a list when more than one answer is accepted. `hint` may be a function of the answer clicked. A game's class (`cls`) may dress the sheet, for example with pins, a clipboard or a book page. It does not place the sheet and does not change the order or the places inside it, because `debrief.css` lays them out.

`of` is the number of questions in "Question 1 of 3". It is optional and is 3 when it is left out, so every existing call works unchanged. A game that leaves a question out in a play passes the number of questions it really asks in that play, and numbers them 1, 2 and so on in the order it asks them.

## The question sheet (12 December 2026)

All the words of a question stand on one sheet of paper in the middle of the picture, in reading order (`docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`, section 5). The sheet (`.dq-q`) is centred over the picture, at most 1040 pixels wide, never nearer than 24 pixels to the picture's sides and 16 pixels from its top. It has a pale paper ground, a thin pale edge and a soft shadow, and no yellow. From the top down it holds "Question 1 of 3" in small soft words; the lead-in before the first question (`.dq-lead`); the question (`.dq-ask`), 24 pixels high; and under the question the evidence (`.dq-ev`) on the left with the answers (`.dq-answers`) on the right. Under the answers is the place for what Florence says (`.dq-fb`), which begins with her small face.

The evidence is drawn at its own size whenever it fits the room there really is (decided 12 Dec 2026, replacing the place of 400 by 250 pixels). The room is the sheet's inner width less a column for the answers of at least 320 pixels, and the height from the evidence's top down to 16 pixels above Florence's band, less the sheet's own edge; the sheet grows downward to hold the evidence. The answers' column narrows to 300 pixels only when that lets the evidence keep its words at 14 pixels. Picture answers share the column in one row and may be narrower than 180 pixels. Only an evidence larger than the room is drawn smaller, by the least amount that fits, and never so small that its smallest word falls under 14 pixels; when that cannot be kept inside the room, the evidence stays at the 14-pixel scale and `data-under` on `.dq-ev` holds the size the room would have allowed. The evidence's width is chosen so that the evidence and the answers both fit; when nothing fits, the width that leaves the least past the room is used and `data-over` holds how many pixels that is. Picture answers are given at least 150 pixels each when that still leaves the evidence at 14 pixels or more. Florence's words never narrow the evidence: they stand under the answers, and when that would take the sheet past the room they run across the whole sheet under both columns (class `is-wide` on `.dq-fb`), while the chosen answer stays under the question. While a question is open, `data-dq="on"` on the body makes Florence's band 110 pixels high in every game, with Florence drawn smaller and the buttons at their own size; the band gets its own height back when no question follows straight away, and the room is measured from the short band. The size the evidence will have after its movement (sentences that show after the answer, for example) is measured from the start on a hidden copy (class `dq-measure`) on which the movement is played at once, so nothing shrinks or jumps when the answer is shown. Its movement after the answer is worked out at its own full size. The scale it is drawn at is kept in `data-scale` on `.dq-ev`.

Florence's band keeps its height and holds no words while a question is open. The body carries `data-dq="on"`, and the band's empty speech area is hidden. The band holds only its buttons: "Give me a hint" and "Skip the questions" while the question is open; "Skip the questions" and a quiet "Go on" after another answer; and "Skip the questions" with "Next question" (on the last question, "Go on") after the answer Florence was looking for. There is no "Try again" and no "Show the question again".

## What the code does, so that a game does not have to

- "Give me a hint" shows the hint on the sheet under the answers, with the light-bulb before it, and gives the evidence its teal edge for 2 seconds. Pressing it again hides the hint. The question stays where it is.
- After the answer Florence was looking for, the ding plays, the two other answers fold away over a quarter of a second, and the chosen answer, with its teal edge, moves up under the question. Florence's `yes` stands under it, the evidence plays its movement, the game's reward plays, and one yellow button says "Next question" (on the last question, "Go on").
- After another answer, the soft note plays. The answer turns to pale paper and cannot be clicked again, the evidence gets a crisp teal edge for 2 seconds (no glow since 8 December 2026), and Florence's hint for that answer stands under the answers. Nothing else moves: the other answers stay yellow and can be pressed. A quiet "Go on" in the band leads to the next question and shows nothing more.
- After a second other answer, Florence says "Here is the one I meant.", the remaining answer moves up with the teal edge as above, she says the `yes` sentence without its first word "Yes.", and the evidence plays its movement.
- "Skip the questions" stands at the left end of the band on every question screen. Since 8 December 2026 it is a small, still yellow button with no glow.
- Once a question is answered, the answers that can no longer be clicked lose their yellow.
- The title, the headings, "but", the note, "Question 1 of 3", the large evidence and anything the game marks with `data-toy` are only alive: under the pointer they wobble a little with the soft note, and a click makes them hop. They have no yellow and no button look.
- Nothing is counted, added up, stored or sent anywhere. Keeping the first answers, if a game wants to, is the game's choice; Eco Town keeps them in memory only.

## What the code does not do

It does not say which words a game uses, how its board looks, where its board stands, or what its scene behind does. It lays out the question sheet itself, so a game's style sheet only dresses the sheet and the evidence. The Eco Town game in `../game/` (`notice-board.js` and `notice-board.css`) is the first game that uses it, and its code is the example to read.
