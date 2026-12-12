# Words the discovery module needs from the Sonnet writer

Section 1.8 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` lists the words that the shared discovery module needs. None of them is final. The builder used the plan's working names where the plan gives one, and a bracketed placeholder where it does not. All of them live in one place, `WORDS` at the top of `discovery.js`, so the written words replace them there. A game may also give its own words for any of them in its ledger (`words: { … }`).

The owner's rules apply to every one of them: the child never sees the word "points", a number, a fraction or a total; nothing may sound like a score or a budget; Florence is never wrong; plain British English in full sentences; "Click" for a click.

| Key in `WORDS` | Where it appears | What it must say | What stands there now |
|---|---|---|---|
| `glassSays` | Plain dark words above Florence's discovery glass, in her band, for as long as the pointer is on the glass (section 1.2). | A short name for the glass and what it holds. It must not suggest a score. | "Your discoveries" (the plan's working name) |
| `myDiscoveries` | A small yellow button on the game's map, first in the row at the top right; it opens the discovery book (section 1.5). | A short button name for opening the book. | "My discoveries" (the plan's working name) |
| `bookTitle` | The plain title at the top of the discovery book (section 1.5). | A short title for the book of everything found and still to find in this game. | "[placeholder: the title of the discovery book]" |
| `closeBook` | The one yellow button at the top right of the book, which closes it (section 1.5). | A short button name for closing the book and going back to the map. | "[placeholder: close the book]" |
| `cardNotFinished` | One sentence beside the face-down fact card in the book, when enough has been found but the game's last part has not been played (section 1.6). | That the card turns over once the last part of the game has been played. | "[placeholder: …]" |
| `cardNeedsMore` | The same place, when the game's last part has been played but less than three quarters has been found (section 1.6). | That looking closely and playing parts again from the map can turn the card over. It must not say that the child missed, lost or failed anything. | "[placeholder: …]" |
| `cardNeedsBoth` | The same place, when the last part has not been played and less than three quarters has been found (section 1.6). | That finishing the game and finding more discoveries turns the card over. | "[placeholder: …]" |
| `keepCard` | The one yellow button under the fact card when it is shown large; it sends the card back to the glass (section 1.6). | A short button name for keeping the card. | "Keep the card" (the plan's working name) |
| `closedCard` | Florence's one sentence on the farewell, said once, when the game ends with less than three quarters found (section 1.6). The closing level shows it when `factCard()` gives back `'closed'`. | That a card is still face down in "My discoveries" (or whatever `myDiscoveries` becomes), and that playing parts again from the map and looking closely can turn it over. It must not say that the child missed, lost or failed anything. | "[placeholder: …]" |

## Limits that the pictures showed

- **The `why` and `clue` sentences of each game's ledger** appear on the slip (17-pixel words, at most 440 pixels wide) and in the discovery book (15-pixel words, in two columns). A sentence of about 60 characters takes two lines in the book; with fifteen such lines the book is about 560 pixels high, more than the 500 the plan set, so the book grows to fit. Sentences of about 50 characters or fewer keep it on one line and the book under 500 pixels. This is information for the writer, not a rule from the plan; clear words come first.
- **The fact card's text** (40 to 60 words) fits at 1280 by 720 with a title of one line. A title of two lines also fits.

The fifteen `why` sentences, the fifteen `clue` sentences and the fact card's title and text of each game are listed in that game's own plan, not here.
