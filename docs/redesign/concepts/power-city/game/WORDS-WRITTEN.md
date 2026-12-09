# Power City: words written

Written on 9 December 2026 for the pieces in NEW-WORDS.md (1, 2 and 4). Piece 3 (the sentence over the world map) is not written, because it is needed only if the owner chooses option b or c, and nobody has chosen. Every text below is to be used exactly as it stands inside the quotation marks.

## 1. How many jars are left, under each small picture of the night (Blackout Challenge)

Where it goes: `levels/5-blackout-challenge/level.js`, in `rowOf` and `rowHtml`, next to the figure in `<b class="nj">`. There are no words there now, only the figure.

The code puts the figure in the `<b class="nj">` and the word after it. The whole line for each case is:

- Several jars (2 or more): "5 jars left" (the figure is the number of jars, for example "2 jars left" or "10 jars left")
- Exactly one jar: "1 jar left"
- No jars: "No jars left" (the figure is not shown for this case; the words replace it)

If the code keeps the figure in its own tag, the words after the figure are " jars left" for several, " jar left" for one, and for none the code writes "No jars left" with no figure at all.

Reasoning: "left" is the word that tells the child these are the jars still holding light at the end of that part, which a bare "jars" would not.

Room: "10 jars left" is about 96 pixels at 16 pixels high and about 84 pixels at 14 pixels high, so it needs a little more than the 80 pixels described. The clear wording is kept, and the row needs to be about 100 pixels wide in the result strip and about 88 pixels wide in the older strips. More room is needed.

## 2. The close view of the jars (Blackout Challenge)

Where it goes: `levels/5-blackout-challenge/level.js`, in the words object `W`, the keys `jarsAsk` and `wrongJar`. They are said in `gaugeStep`'s next step (when the camera reaches the jars) and in `onJar` (after a wrong click, where the code says `say(W.wrongJar, W.jarsAsk)`, so the hint comes first and the question stays beneath it).

`W.jarsAsk`
- Present: "Click the highest jar that is still glowing."
- New: "Count the glowing jars from the left, then click the last one that is glowing."

`W.wrongJar`
- Present: "Look again. Count the jars that are glowing, from the left."
- New: "Not that one. Start at the left and count the glowing jars. The last one you count is the jar to click."

Reasoning: the code's right answer is the last glowing jar counting from the left (`k === J - 1`), so the sentence says exactly that and does not use "highest", which a child can read as "tallest". The hint repeats the same counting words so the two agree, and it does not say the child was wrong in a harsh way.

Room: the new question is about 78 characters, which is about 590 to 620 pixels at the band's size. It may wrap to a second line in Florence's band; if so the band should grow rather than the words be shortened. If it must stay on one line, this shorter wording says the same thing: "Count the glowing jars from the left, then click the last glowing one." (but the first is clearer).

The button "None are glowing" stays as it is (`W.noneB`).

## 4. The two sentences under "The important trade-off" on the Mission Debrief board

Where it goes: `levels/6-closing/debrief-pc.js`, in `columns(F, col, happened)`, the two cards in `b` (ids `waited` and `engine`). The joining word is the large word between the cards; the code already chooses "but" when the Old Engine ran (`F.engineParts` is above 0) and "and" when it did not. Keep that choice.

Decision on the capital letter: the second card begins with a capital letter, "The Old Engine ...". The joining word stands large between two separate cards, so a card that began in lower case would look like a mistake to a child of 8. The first card still ends with a comma, so the thought runs on across the joining word.

Card 1 (the `waited` card). Its words do not change except where noted.

- Something waited: "You kept the lights on by making {list of what waited} wait," (for example "You kept the lights on by making the tram charging and the glasshouse lamps wait,"). This is the present text and stays.
- Nothing waited: "You kept the lights on without making anything wait," This is the present text and stays.

Card 2 (the `engine` card), which replaces the present lower-case text:

- The Old Engine ran in several parts of the night (2 or 3): "The Old Engine ran in {n} parts of the night and made pollution."
- The Old Engine ran in exactly 1 part: "The Old Engine ran in 1 part of the night and made pollution."
- The Old Engine never ran (0): "The Old Engine never ran."

Present text of card 2: "the Old Engine ran in {n} part(s) of the night and made pollution." and "the Old Engine never ran."

How each case reads as one thought, with the joining word said once:

- Something waited and the Old Engine never ran: "You kept the lights on by making the glasshouse lamps wait," and "The Old Engine never ran."
- Something waited and the Old Engine ran: "You kept the lights on by making the glasshouse lamps wait," but "The Old Engine ran in 2 parts of the night and made pollution."
- Nothing waited and the Old Engine never ran: "You kept the lights on without making anything wait," and "The Old Engine never ran."
- Nothing waited and the Old Engine ran: "You kept the lights on without making anything wait," but "The Old Engine ran in 1 part of the night and made pollution."

Reasoning: "but" is the right word whenever the Old Engine ran, because the price of keeping the lights on was pollution; "and" is right when it did not, because both things are good news.

Room: each card is about 210 pixels wide and grows as tall as its words. "The Old Engine ran in 2 parts of the night and made pollution." fits in four short lines at that width, and the card grows only as tall as it needs.
