# Demand Detective: notes

This is level 1 of Power City, built from `BRIEF.md` on the shared city in `../../city/`, which it does not change. Its words are placeholders and are labelled as such on the page.

## What the child does

1. **Drag the day.** The child drags a yellow bead along the hour rail under the picture. Yesterday on Lantern Street plays forwards and backwards with the bead: people get up and queue for the tram, children go to school, the bakery has its lunch queue, school comes out, the trams fill again, and in the evening ovens, lights and televisions are on in every home. As the bead passes each hour, that hour's lantern lights and rises higher the more power the street used.
2. **Three busy times.** The child pins a flag on the lantern at each of the three busy times. For each flag Florence asks which place was using the most power, and the child clicks one of four places in the street. A wrong place gets a sentence about what that place was doing at that hour, and the child tries again.
3. **Days for the Forecaster.** Tomorrow is a Friday, a school day. Amara wheels the Forecaster forward. The child gives it two days to learn from, by dragging two of four day cards onto its tray or by clicking a card and then the tray.
4. **The guess and the test.** The Forecaster prints a pale string of guess lanterns. The child presses "Test the guess on a real Friday", and last Friday plays through the street, lighting its real lanterns hour by hour beside the guess. Where they are two or more apart, a dark bracket joins them.
5. **Keep or change.** Three result rows say what happened in the morning, after school and in the evening. The child keeps these days or tries other days as often as they like; earlier tries stay listed at the top left.

The level writes `demand: { flags, days, fit, tries }` into the record `powercity.v1`, adds 1 to `done`, and sends `{ powerCity: 'end' }` and then `{ powerCity: 'next' }` to the joined game.

## How to run it

From this folder on the Mac, with the Mac's own graphics:

- `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node play.mjs` plays the sample path to the end, with a second try, and makes `pictures/play/sheet.jpg`.
- `--careless` plays carelessly (early clicks, wrong places, a dropped card, double presses) into `pictures/careless/`.
- `--sizes` checks the main steps at 1280 by 680 and 1024 by 768 into `pictures/sizes/`.
- `--drag` times every frame during slow and quick drags of the bead.
- `--toys` rests the pointer on twenty things that are not buttons and clicks each, counting the sounds made.
- `--test` takes two quick test pictures.

The script serves `docs/redesign` on port 8832 and stops its own server.

## What was checked, and the counts

- **The sample path** plays from the start to "Back to the city map" with real mouse moves, presses and drags, and no page errors. The record is written as expected.
- **The careless path** ends cleanly too: a lantern clicked before the drag only swings, a second morning flag moves the first, a card dropped away from the tray goes back, the tray asks for a card first, and a double press on a button does not press the button that replaces it.
- **Fit:** at 1280 by 720, 1280 by 680 and 1024 by 768, nothing in the band or over the picture is cut or outside the window, the band does not overflow, and no text is smaller than 14 pixels.
- **The child can always try again:** a wrong place, a dropped card and "Try other days" all lead back, and "Try other days" can be used as often as the child likes.
- **The four counts** for the sample path: 2 presses that only move the story on, 14 real decisions, a longest wait of 9.3 seconds (the eight-second test), and a first action after 1.9 seconds.
- **The twenty toys:** Amara, the Forecaster, Jonas, Ms Rivera, a child going to school, the tram, two lanterns, the school wall, the homes, the bakery window, a street lamp, the street clock, the road, an hour sign, the string of lights, the hedge, Florence, the clock box in the band and Florence's words. All twenty made a sound when clicked, and none changed the step. Resting the pointer makes a sound only on the lanterns and some of the city's things; on the people it is a look towards the camera, which the script cannot hear.
- **Smooth movement:** while the bead is dragged the median frame takes 16.7 milliseconds, with one slow frame of 117 milliseconds in about 1,300.
- **Not checked:** sound and smooth movement cannot be judged in pictures; the owner has to play the level to judge them. The level has not been played inside the joined game, because the joined game does not exist yet.

## The proud test

A careful play takes about seven minutes: about one minute dragging through the day, about two minutes on the three busy times, and about four minutes on the cards, the test, the result and one more try.

**Round 1 (first build).** The level played, but I was not proud of it. A parked tram hid the street at the start; the tray covered the Forecaster, the machine the child is teaching; during the test the guess lanterns hung beside unlit real lanterns of the same pale colour, which was a muddle; the result rows and the two buttons did not fit in the band, so the buttons fell off the window; the clock showed 23:60; and on a 1024 wide window the day cards fell off the bottom and the place names ran into the next ring.

**Round 2.** All of these were repaired: the first tram comes at 7:00, the tray hangs beside Amara, each real lantern appears only when the test reaches its hour, Florence's words take a narrower column during the result and on narrow windows, the clock stops at 23:59, the place names are smaller on narrow windows, the brackets are thicker and dark, and the band's Florence, clock box and words answer the pointer.

**Round 3.** The guess lanterns became a slate-blue ghost, because white ones disappeared against the cream walls in daylight.

**The four answers now.**

1. *Is it long enough?* Yes. About seven minutes of careful play, with a real reason to try again.
2. *Does it need more activities or scenes?* No. The drag, the three places, the cards and the test are four different kinds of play, and a fifth would make it too long for the first level.
3. *Am I proud of it?* Yes for the street and the drag through the day, which is the heart of the level and is full of small stories. Not yet fully for the result picture, where the comparison of guess and real lantern is clear in the morning and afternoon but faint in the evening glow.
4. *Am I impressed by the experience?* Mostly. Dragging the bead and watching the street wake, fill and go to bed is the best moment. The evening is too washed with light, which comes from the city's look and is a question for the director.

## Still weak

- In the evening the city's strong glow makes the lanterns and the guess ghosts hard to compare (questions 4 and 5).
- The lanterns hang over the top floor of the buildings rather than against the sky (question 1).
- Amara is about 150 pixels tall, not 200 (question 2).
- The brackets are visible but small; a child may need Florence's result rows more than the picture to see where the guess was wrong.
