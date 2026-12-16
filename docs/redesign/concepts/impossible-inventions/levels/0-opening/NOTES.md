# A hat for a fish: notes of the builder (15 December 2026)

## What the level does

The level opens on the game's title with one "Start" button. The world map then arrives, Florence says where the fair is, and the sign of Impossible Inventions waits to be pressed. Pressing it makes the camera dive from the map to the Bubble Trike at the gate of Festival Frenzy, and the trike rides along the map's roads for about eleven seconds while the yard appears ahead and the light changes to the yard's morning. A child who has seen the ride before can skip it. On Fair Lane a bubble pops on the camera, the title shows for three seconds, and Ms Fizz's page introduces Popper. The child pulls Popper's lever: a capsule drops into the tray and opens into one of five ideas for nobody (a hat for a fish, skates for a snail, an umbrella for the moon, a leash for a cloud, socks for soup), each with its ticket. After the third idea Juno laughs, Ms Fizz claps, and three pages explain that nobody asked for these ideas. "Find my workshop" turns the camera to Juno's shed, where the child chooses one of five paints (Juno rolls it onto the door) and one of six stamps (it flies to the door, and the flag with the mark runs up the pole). "My shed is ready" keeps the mark, a whimper sounds from the tower, Juno looks up, and the last button leads to the yard map.

## The pictures

The first picture run (`pictures/r0-at/sheet.jpg`) showed the map step working. Every step in the yard stopped with a page error, so those pictures showed only sky. The cause was found by reading the code: on a step opened in the yard, the scene was shown before it had a camera, and the kit read the missing camera. The level now sets the opening camera for those steps at once. The Mac's safety check then refused the next picture run, so this repair and the rest of the level have not been seen in pictures. The commands still to run are in the game's HANDOVER.md under "A hat for a fish".

## The four questions

1. **Is the level long enough?** By its plan, yes: the ride, the arrival, three to five ideas, the three pages and the shed come to the four or five minutes the brief asks for. This has not been measured in a play.
2. **Does it need more activities or scenes?** Not by the brief. Whether the shed's two choices are enough can only be judged once it has been seen.
3. **Am I proud of it?** No, not yet. I cannot be proud of a level I have not seen played through: the yard steps have never been rendered without the fault.
4. **Am I impressed by the experience?** I cannot say. The ride, the framing of Popper and the shed camera all need to be judged from pictures.

## What is still wrong or unknown

- The repair above has not been checked in a picture.
- The whole sample path (`play.mjs --run=r1`), the second play with `--again`, the returning play with `--return`, and the key screens at 1366 by 768 have not run.
- The sizes the brief gives (Popper at least 420 pixels tall, the door and the flag in the shed picture) have not been measured.
- The framing points in QUESTIONS.md items 83 and 84 are guesses until pictures exist.
- No new sentences were needed; every sentence comes from WORDS-WRITTEN.md items 1, 2 and 41 or from the brief.
