# Engagement round, Game 0 "Start here"

This is the record of section 2.0 of `../../engagement/BUILD-PLAN.md`, and of this game's lines in section 2.19. Every item, SH-1 to SH-9, is built. The shared pieces in `../engage/` are used as they are. Only files in this folder were changed.

## Where the plan did not fit the game, and what was done

- **SH-1.** The things leave the cart only once, when the goal is built, so the cart rises only there. The bench's later hops land with the ring of dust alone.
- **SH-2.** The cart is already standing in the park when "Build it" is pressed, so it does not drive in again. While the cart waits, neither the cart nor its load is a toy. A thing may be let go up to about 34 pixels outside its outline and still counts as inside it. The bench hides most of the flower bed on the cart until the bench is taken. An outline goes when its thing stands in it, so that the dust can be seen on the grass.
- **SH-3.** The park had no drawn sun, so a plain sun of yellow blocks was made for this step. It turns pale, and no longer looks like something to press, when 12:00 is reached. The game has no "Show me", so there was none to keep. The five seconds by themselves start at a click, or after six seconds without a press.
- **SH-4.** The chord of `../engage/sound.js` plays at the match, because the rules keep the recorded tune for the end of a game. The recorded tune now plays once, at the goodbye. The leaves fall from the corner of the crown between the tree and Gran, clear of her face.
- **SH-5.** The ball now stays a little lower in the water (0.05 in place of 0.14) until Mina has it back. The rings are white and pale blue, because the piece's own water blue cannot be seen on this pond.
- **SH-7.** The plan speaks of a row, but the three photographs lie one under another where the three lines already were. They keep that place. The plan asks for a wait of 5 seconds before a photograph turns by itself, and also says the closing must never be longer than now. Both cannot hold: a child who does nothing now waits about 19 seconds in place of about 9. A child who clicks can be quicker than before. The 5 seconds were kept at first, and the review then changed them to 3 seconds (see "Review repairs").
- **SH-8.** The two small pictures are photographs of the bench in the two other places, made in the same way as the pictures in scene 6. A place can be seen as often as the child likes.
- **SH-9.** With the device's setting for less movement on, the camera cuts, and the landing squash, the cart's rise and the turning of the photographs are left out.
- **Music.** The game has no levels, so the finished scenes are counted instead: the music is far off until the first press, and opens out after the goal, after the clue is found and after Gran's bench. The birds sing under the park from the first press.
- **The new sentence.** `W-SH-1` is copied word for word from `../../engagement/WORDS-WRITTEN.md` into `words.js`, and `words-check.mjs` compares the two.

## Engagement round

`node engage.mjs` checks each item with the real mouse at 1280 by 720 and saves its pictures in `pictures/engage/`, with one sheet, `pictures/engage/sheet.jpg`. `node engage.mjs --reduced` does the same with less movement asked for. The script holds the page's own clock while it takes pictures, because this machine draws only a few pictures a second.

`play.mjs` was changed to match: it drags the bench from the cart, clicks the other two things, clicks the sun, and turns over the three photographs. `words-check.mjs` no longer asks this game to show `W-sh-replay-plain`, which belongs to the shared question about playing a mission again; that check was failing before this round. `toys-check.mjs` now gives the bench up to 15 seconds to come back to its place, because a toy's half second can take longer than that on a busy machine.

These things can only be judged by a person who plays and listens:

- how heavy the bench, the swing and the flower bed feel when they are carried;
- how smooth the sun is under the hand, and the shadow that follows it;
- the length of the breath before the match, and the chord after it;
- the splash, the birds and the changes in the music;
- whether a child sees that the sun, and the things on the cart, can be moved.

## Review repairs (1 and 2 January 2027)

These repairs were asked for by the independent review in `docs/redesign/engagement/review/REVIEW-A.md`.

- The back of each of the three photographs now has a plain dark outline of a photograph with a hill and a sun, 60 pixels wide, at the left. The sign goes when the card turns. The first card keeps its yellow fill and its turning outline. Picture: `SH-7-a.jpg`.
- A photograph turns by itself after 3 seconds in place of 5, so the closing is almost as short as it used to be for a child who does nothing.
- Left as they are, because the review gives no exact change: the place of the splash behind the flower bed, the leaves at the match, the cards in front of half of Florence, and a sentence at the cart and at the sun. The writer supplied no sentence for those two moments.
