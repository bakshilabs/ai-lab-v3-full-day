# Navigation Malfunction: the builder's notes (15 December 2026)

## What the level does

The child sits in the right-hand seat of the flight simulator. Two pages introduce Compass and its three sensors. The child flies an ordinary flight through twelve rings. Tomas then asks for trouble: the child flips one of three switches (a drifting gyro, yesterday's wind map, a closed route) and presses Fly. The simulator freezes, and the child clicks the instruments, the fuel gauge and the two cards to find out what is wrong; each sensor's dot goes up on the screen "Where are we?". The child puts tape on the thing Compass should stop trusting and flies again at twice the speed. If the flight reaches ring twelve, the trouble is solved and its sticker goes on Compass; if not, Florence says that was not the cause and the child takes the tape off and looks again. After two troubles, Tomas's test throws two troubles at once. One tape leaves Compass off its path; with the gyro and the star camera both taped, Compass says it cannot tell, and the child hands over to Zara, who flies the rest by hand. A strip prints what the child found, evidence first and the mark last, and is pinned by the hatch. The child can throw more trouble or finish; at the end Tomas paints the badge.

## The four questions

1. **Is it long enough?** Yes, I think so. One straight play with two troubles and Tomas's test took about six minutes in the play script with short waits, and a child who looks at more things and makes wrong guesses will take longer. "Throw more trouble" adds a round.
2. **Does it need more activities or scenes?** No new activity is needed: the three kinds of trouble play differently (a dot that stands apart, a crabbing flight with an old map, a storm and a closed route), and Tomas's test changes the ending. What it needs is polish of the scene, listed below.
3. **Am I proud of it?** Not yet. The whole level plays from start to finish with no page errors and the record and the three discoveries are written, but the cockpit's framing is not good enough: in the last pictures I saw, Zara was large and cut at the left edge, and Tomas was half inside the wall. I changed his place and the rings afterwards, and the safety check then refused my next picture, so I have not seen the result.
4. **Am I impressed by the experience?** Partly. The looking, taping and flying again works well and reads clearly on the panel; the freeze, the dots and the cards are clear. The flight itself is plain: the rings and the Earth move, but the cockpit does not shake or lean, and the storm is a simple grey cloud.

## What is still wrong

- The changes after the last picture (Tomas inside the cockpit, rings and storm hidden before they reach the window, Fly hidden in the ready-made freezes) have not been seen in a picture. The commands to run are in `../../HANDOVER.md`.
- The full sample path with 30-second waits, the `--again` path and the `?at=` pictures at 1366 by 768 have not been run.
- Zara is large and her head is cut by the left edge at 1280 by 720.
- The sign "On course." sits on the lower edge of the window and can cross a ring.
- Florence has sentences for only two places of a dot (`../../game/NEW-WORDS.md`).
- The level's code repeats the loop of "Fly again" in three places (`partTwo`, `partTwoFrom` and the round after "On to Tomas's test"); it works in the script's paths but is harder to change than it should be.
