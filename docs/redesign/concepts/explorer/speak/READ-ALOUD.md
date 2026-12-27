# Read-aloud: how to use it, and what was proved

`../speak.js` and `../speak.css` are the whole of it. The plan is `docs/redesign/PART-2-SHARED-PLAN.md`, section 6. The edits that connect them to the kit, the music and the debrief wait in `../PENDING-EDITS.md` (edits 31 to 39).

## The calls

```js
import { speakable, speaker, stopReading } from '../../explorer/speak.js';
speakable(sheet);                                   // a button on the top left corner of a sheet of the game's own; it reads the sheet's words, not its buttons
const s = speaker({ read: () => [title, text] });   // the button by itself, to put where a sheet wants it: s is a <span class="spk"> of 40 by 40 pixels
```

- `read` is an element, a list of elements, or a function that gives either. It is asked at each press, so the button always reads the present words. An element that is not shown is passed over.
- The span stays empty and takes no room while the device offers no voice that is allowed. A browser may name its voices a moment late, and the button then appears by itself. A sheet that measures itself can give `onShow`.
- If a sheet's contents are written again with `innerHTML`, its button goes with them: call `speakable()` again. Calling it twice does no harm.
- A sheet needs about 20 pixels of clear paper at its top left corner. If the sheet cuts off what lies outside it, the button is moved inside.
- The band's button needs no call from a game.

## How some points of the plan were carried out

- **Pause.** A pause ends the voice, and going on begins the same sentence again. The browser's own pause is not used, because some computers' voices never come back from it.
- **The button on Florence.** Exactly on the corner of her picture it covered the discovery glass in fifteen games, or the words. It therefore rises just above a glass that is shown, and is drawn in by up to 10 pixels until 4 pixels are free before the words. Nothing else in the band moves.
- **Instruction pages.** They put their words in Florence's band, so the band's button is the one at their left. `instruct/` has no button of its own.
- **The question sheet.** Each press reads everything that is on the sheet, in order. After an answer that is the lead-in, the question, the answer that is left and what Florence says.
- **The three words of the button** show as the browser's own small label under the pointer.
- **The board's note.** The optional sentence under a column's cards is not read, because the plan names only the headings and the cards.

## Checking

From `docs/redesign/concepts/explorer/`, with `NODE_PATH=$(npm root -g)` for the two that open a browser:

```
node speak/speak-check.mjs                                   # which voice is chosen, and how words are cut into sentences
node speak/browser-check.mjs [folder for pictures]           # the button, the reading, the music, the question and the board, with a pretend voice
node speak/bands.mjs <folder> [--size=1366x768] [--only=…]   # the band of every game with the button and without it; --all opens every level and only measures
```

The waiting edits are laid over the files as they are served, so the checks work before and after the edits are made.

## What only a person can judge

This needs a classroom laptop with sound: whether the voice is pleasant, whether names such as "Florence" are said properly, whether 0.95 is the right speed, whether the pause and going on feel natural, and whether the music and the voice sit well together. It must also be seen there that the browser offers the Windows voices as voices of the device.
