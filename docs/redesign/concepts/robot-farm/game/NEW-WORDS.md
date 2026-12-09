# Words needed (proud plan, round 1)

Builders do not write sentences a child reads. These are the places in round 1 that need words from the writer. Until the words arrive, the game shows nothing there.

## Weed Hunt, three place labels (item H2)

- **Where they appear.** While the pointer rests on one of the plants in the two nearest rows, one short label stands 10 pixels above that plant's ring, and it leaves when the pointer leaves. It is shown only in the tagging step.
- **What they must say.** Each label tells the child where that plant stands. There is one label for each kind of place: one for a plant in the oak's deep shade (columns 0 to 2), one for a plant in the mud (columns 3 to 5) and one for a plant in the sun (columns 6 to 8).
- **The room they have.** Two to four words each, in white words with the thin dark edge at 16 pixels, no wider than 170 pixels (they may wrap onto a second line inside that width).
- **Where to put them.** In `levels/2-weed-hunt/level.js`, in the `W` table, the entry `place: { shade: '', mud: '', sun: '' }`. An empty entry shows nothing.

No other round 1 item needs new words. Items M3, N3, U1 and D1 reuse the words that are on screen now.
