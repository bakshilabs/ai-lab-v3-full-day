# Navigation Malfunction: the builder's notes (15 December 2026)

## What the level does

The child sits in the right-hand seat of the flight simulator. Two pages introduce Compass and its three sensors. The child flies an ordinary flight through twelve rings. Tomas then asks for trouble: the child flips one of three switches (a drifting gyro, yesterday's wind map, a closed route) and presses Fly. The simulator freezes, and the child clicks the instruments, the fuel gauge and the two cards to find out what is wrong; each sensor's dot goes up on the screen "Where are we?". The child puts tape on the thing Compass should stop trusting and flies again at twice the speed. If the flight reaches ring twelve, the trouble is solved and its sticker goes on Compass; if not, Florence says that was not the cause and the child takes the tape off and looks again. After two troubles, Tomas's test throws two troubles at once. One tape leaves Compass off its path; with the gyro and the star camera both taped, Compass says it cannot tell, and the child hands over to Zara, who flies the rest by hand. A strip prints what the child found, evidence first and the mark last, and is pinned by the hatch. The child can throw more trouble or finish; at the end Tomas paints the badge.

## The four questions

1. **Is it long enough?** Yes, I think so. One straight play with two troubles and Tomas's test took about six minutes in the play script with short waits, and a child who looks at more things and makes wrong guesses will take longer. "Throw more trouble" adds a round.
2. **Does it need more activities or scenes?** No new activity is needed: the three kinds of trouble play differently (a dot that stands apart, a crabbing flight with an old map, a storm and a closed route), and Tomas's test changes the ending. What it needs is polish of the scene, listed below.
3. **Am I proud of it?** Not yet. The whole level plays from start to finish with no page errors and the record and the three discoveries are written, but the cockpit's framing is not good enough: in the last pictures I saw, Zara was large and cut at the left edge, and Tomas was half inside the wall. I changed his place and the rings afterwards, and the safety check then refused my next picture, so I have not seen the result.
4. **Am I impressed by the experience?** Partly. The looking, taping and flying again works well and reads clearly on the panel; the freeze, the dots and the cards are clear. The flight itself is plain: the rings and the Earth move, but the cockpit does not shake or lean, and the storm is a simple grey cloud.

## The handover pass (15 December 2026, evening)

A later builder ran the handed-over commands of `../../HANDOVER.md` on the MacBook.

- The refused single picture (`look.mjs "at=double&record=none" probe3 1280x720 4`) ran: `pictures/look-20261215-203144/probe3.jpg`. Tomas now stands inside the cockpit at the right edge and his face can be seen; the rings no longer pass in front of the window's frame except the largest one near the top.
- The whole sample path with 30-second waits (`play.mjs`) ran to the end with no page errors: 54 pictures, all three discoveries found, record written. Counts: presses that only move on 2, decisions 8, "Next" presses 5, longest wait 41.3 seconds (it includes the deliberate 30-second wait), first action 33.8 seconds (after the deliberate 30-second wait). Contact sheet: `pictures/play-sample-1280x720-20261215-203208/sheet.jpg`.
- Two repairs were made in `level.js` after it, both marked "handover pass": Zara's opening bubble now waits until the level's title has faded, because the title lay across her words in the first pictures; and "Fly" is grey and cannot be pressed while the two opening pages are open, because it was yellow there although a press did nothing.
- The `--again` path then ran to the end with no page errors, with both repairs in: 45 pictures, "Skip the instructions", "Show me", "Pause" in a flight and the ground radar taped first in Tomas's test all worked, and all three discoveries were found. Counts: presses that only move on 2, decisions 8, "Next" presses 3, longest wait 10.6 seconds, first action 1.1 seconds. Contact sheet: `pictures/play-again-1280x720-20261215-204140/sheet.jpg`. This is the last contact sheet of the level.
- The safety check refused the key screens at 1366 by 768 (`play.mjs --ats --size 1366x768`) and then a second run of the sample path (`play.mjs`) after the repairs. Neither was reworded or repeated, so the level has not been seen at 1366 by 768 and the sample path has not been played again after the two repairs (the `--again` path has).

## What is still wrong

- The level has not been seen at 1366 by 768 (the command was refused; see above).
- Tomas's bubble lies over his own face when he speaks (for example at Tomas's test), and Zara's bubble lies over hers when she says "I have it." The bubbles are placed by `placeBubble()`; where they should go instead is a decision for the director or the design agent.
- Zara's head is cut by the top edge while she flies by hand, and she is seen mostly from behind in many steps.
- "Pause" stands at the right end of the band, not at the left end as the rules ask.
- While the notice is on the route plan's clip, it covers the card's own title, "Route plan".
- The label "usual" on the fuel gauge lies across the hatched band and near the needle.
- Zara is large and her head is cut by the left edge at 1280 by 720.
- The sign "On course." sits on the lower edge of the window and can cross a ring.
- Florence has sentences for only two places of a dot (`../../game/NEW-WORDS.md`).
- The level's code repeats the loop of "Fly again" in three places (`partTwo`, `partTwoFrom` and the round after "On to Tomas's test"); it works in the script's paths but is harder to change than it should be.
