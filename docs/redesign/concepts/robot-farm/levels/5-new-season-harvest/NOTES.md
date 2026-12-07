# New Season Harvest: notes from the builder

This is level 5 of Robot Farm, built from `BRIEF.md`. All the words on the screen are the brief's placeholders, and the corner label says so.

## How to play it and check it

- Open `index.html` through any local server from the `robot-farm` folder. It plays the whole level by itself.
- `?at=` takes `start`, `wrong`, `ideas`, `crate`, `rule`, `camera`, `dusk`, `result` or `truck`. `?speed=` speeds everything up. `?next=` puts its words on the last button, which then sends `{robotFarm:'next', part}` to the page that holds the level. Sending the truck the first time sends `{robotFarm:'end', part}`.
- `play.mjs` plays the brief's sample path with the real mouse and makes `pictures/sheet.jpg`.
- `mouse.mjs` plays carefully, then carelessly, then carefully again at 1024 by 768 and at 1280 by 680, and hovers over 33 things that are only alive. It makes `pictures/mouse/sheet.jpg`.
- `check-model.mjs` checks the counts of every try against the brief without a browser.
- All scripts use port 8816, which the main session gave me (the brief says 8846).

## What the last runs showed (7 December 2026)

- `mouse.mjs`: every check passes at all three sizes, with no page errors. Careful play by the script takes about 90 seconds at each size. The counts on the careful path are 9 decisions, a longest wait of 10.3 seconds and a first action after under 1 second.
- `play.mjs`: the sample path gives 6, 6, 6 with 2 rotten apples sent, 8 and then 12 of 12 with ten crates. It counts 14 decisions, a longest wait of 10.3 seconds and a first action after 0.7 seconds, and takes about 2 minutes. A child who reads the cards and Florence's words will take far longer; I estimate 8 to 11 minutes, but I have not measured a child.
- Every apple a child must click in the photo view is at least 51 pixels wide at 1024 by 768 and at least 54 pixels at the two wide sizes.

## Repairs made in the last round, each proved with real mouse moves

- The match card's two pictures lay on top of each other, because the kit places every canvas absolutely. Both pictures now sit side by side.
- At 1024 by 768 the rings at the compost heap covered each other, the book covered one photo apple, the label buttons ran into Florence's box and two boards overlapped. Each place's rings now sit in one box, the photo view keeps the apples between the book and the eye on a 4 by 3 screen, the label buttons sit under the photo counter, and a board that would cover another moves above it.
- The idea speakers no longer talk while a card is open and their plates are hidden, and their bubbles now sit above the rings without blocking clicks.
- The step only reads "result" once Florence has said the result, so a careless child (or script) cannot act on stale words.
- The tries with the crate and the rule, and later camera runs, now take 6 seconds as the brief says (they took 5.2).

## Left out

- The frosty morning replay is left out. I spent the time on making the main path work at all three sizes.

## The four questions

1. **Is it long enough?** Yes. With three cards, three ideas, two rounds of photographs and the truck, a child has plenty to do, and the result of each try stays until the child acts.
2. **Does it need more activities or scenes?** Not for the main path. The one thing I would add is the frosty morning replay from the brief, which I left out.
3. **Am I proud of it?** Mostly yes. The first run, where Clover catches the thrown russet and Kit shouts, reads clearly, the dusk run with the lanterns is warm, and the photo view makes the apples large and easy to tell apart. I am less proud of two things: the leaving truck is never in the play pictures at its best moment, and the orchard view at the result is busy when the boards, rings, idea plates and tries are all on screen together.
4. **Am I impressed by the experience?** Yes, with the reservation above about the busy result screen. I cannot hear sound in this container, so I have not judged the sounds at all.

## What is still weak

- The result view holds a lot at once: three or four boards, up to eight rings, three idea plates, the mark and up to five tries.
- In the careful play pictures, Kit and Mina are at the edge of the picture during the dusk run rather than carrying crates (see `QUESTIONS.md`).
- After the rule, Rosa only winces; she does not lift a rotten apple out of a crate and hold her nose, as the brief asks.
- The sounds in `sounds.js` are made in the browser from simple tones and have never been heard by me.
