# Rules for every builder of Power City

You are one of several builders of Power City, game 6 of the AI Lab for children aged 8 to 12. One director made every design decision (story, place, look, camera, words, rules and numbers), and builders build exactly what is written. These rules start from the two rule files of Sky Routes and add what its two independent reviews taught.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far."

## The order of building

1. One builder builds the shared city first, in `city/`, from `DIRECTION.md` sections 4, 9 and 10, in the way that `../sky-routes/district/` was built: the layout as plain data, the city with a look for any hour from 0 to 24 and for the storm, the people, the trams, the beads of light, the jars, the Forecaster's cart, the pale "guess" material, and the city's sounds. It makes no camera, activity or interface. It gives one demonstration page and one contact sheet of the city from each level's camera at that level's hour, and the level builders start only when the main session has looked at that sheet.
2. Seven builders then build the seven levels, each in its own folder under `levels/`, at the same time.
3. One builder then joins them in `game/`, from `DIRECTION.md` sections 5 to 8, in the way of `../sky-routes/game/`.

## What to read

Read, in this order: `DIRECTION.md`; your own `BRIEF.md`; `city/README.md` once it exists; `../level-kit/README.md`; and the checklist at the end of `../../LESSONS-dynamic-and-linear.md`. For how such a level is put together, look at one level of `../sky-routes/levels/`. Read nothing else of the direction, and do not read the other levels' briefs in order to borrow from them.

## What you may and may not decide

1. Build exactly what your brief says. Make no design decisions of your own. Use every word on the screen exactly as the brief gives it; do not invent, reword or shorten player text. Where the brief is silent or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on.
2. Do not edit `city/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared city has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
3. Do not commit, push, publish or deploy. Never stop a process that you did not start.

## The owner's rules

Florence is never wrong and never guesses the future; the Forecaster guesses. There is no budget, score, star, mark out of anything, timer or way to fail. The game is played with the mouse only. Every clock is digital. Words are plain English in full sentences, and they are never cut, covered or shortened: make the sign, button or bubble larger or let it wrap. The smallest text is 14 pixels. Say "plan" and "check"; say "pollution". The child can try again without limit, earlier tries stay on show, and repeats play at double speed, except in level 4, which is live. Nobody is ever shown in danger, and nothing is shown that would be unsafe for a child to copy. The corner label says "This is a trial level. Its words are placeholders."

## Yellow, and things that are alive

- Yellow fill (`--ui-sun`) means "you can click this" and nothing else. Every button, ring, plate, handle and hook that the child can click is filled yellow, has a dark edge, lifts and brightens under the pointer and sinks with a tick when pressed. When a thing cannot be clicked for the moment, it loses its yellow.
- Titles, chips, counters, labels, tags and cards that cannot be clicked are never yellow and never have a button's shape or shadow. Lamps, windows and the sun are orange-amber or pale gold, never the interface yellow.
- Everything else the child can see answers the pointer with a small movement and a sound, as `DIRECTION.md` section 10 lists. These answers must feel like toys and must not look like buttons. They never change the game or move the camera. Before you report, rest the pointer on and click twenty different things in your level that are not buttons, and list in your notes any that did nothing.

## Cameras, people and light

- Use the camera your brief gives. People in the front third of the picture are at least 120 pixels tall at 1280 by 720, with faces, and they are doing something.
- The camera never moves while the child is dragging or while a live run is going. A dragged thing stays under the pointer.
- No tree, post, person or sign may stand between the camera and anything the child must see or click. Check this for every state your level can reach, not only for the sample path.
- Daylight is a low warm sun with long soft shadows. Night is deep blue and never black. Use glow, soft shadows, haze and reflections fully; the classrooms have fast computers.
- The guess is always pale and a little see-through. The real thing is always bright and solid, in the child's colour. A guess that is not sure sways and has a soft band. Never show a percentage.

## Florence, counters and the furniture of the screen

- Florence's box is never empty, from the first picture to the last, including during rides, runs and camera moves.
- Florence's words, every counter and every mark in the picture always describe the same run. When a run starts again, clear the old counters, pins, tags and notes before Florence speaks. Keep each number in one place in the code and let everything read it.
- The picture never changes size when Florence's words grow. Give the band its full height from the start.
- No label covers a target, a face or another label. Each name stands beside its thing. Check this at all three sizes.
- Nothing appears under a pointer that is being pressed. A new button never appears where the last one was until half a second has passed. A result never opens over a thing the child is still working.
- Every drag can also be done as two clicks, and Florence says so. A drop that misses returns the thing gently and Florence says a sentence.
- A thing the child must click never moves faster than a slow walk.
- Everything fits at 1280 by 720, 1280 by 680 and 1024 by 768.

## Proof by a real mouse

A level is not proved by calling its functions. Write `play.mjs` so that it plays the level through the pre-installed Playwright Chromium with real mouse movements, presses and drags at the positions a child would use, finds buttons by their words, and saves a picture of every step into `pictures/play/`.

- Play the sample path of your brief to the end.
- Play a careless path: click things out of order, drop drags in the wrong place, press buttons twice, press and hold, click where a button has just been, and leave every optional thing undone.
- Play a second try, to prove that earlier tries stay on show and that Florence and the counters agree afterwards.
- For any level with dragging, drag slowly, quickly and right to the edges.
- At the end the script prints the four counts: presses that only move the story on (at most 6), real decisions (at least 5), the longest wait in seconds (at most 12), and the seconds to the child's first action (at most 30). It also reports page errors and the record `powercity.v1`.
- Rendering is in software and other builders are rendering too, so it is slow: take one test picture before any full run, never run two renders of your own at once, and use generous timeouts. Launch Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`, and use the port in your brief.

## Before you report

1. Run every path to the end with no page errors.
2. Make one contact sheet, `pictures/play/sheet.jpg`, and look at it. Open at full size every picture in which words, rings or people look small or crowded.
3. Judge your pictures honestly against the brief and the owner's standard. Is every word whole and readable? Is the camera as written? Are the people large and alive? Does the evidence show before any tick, dash or cross? Is the guess pale and the real thing bright? Is anything yellow that cannot be clicked?
4. Go through your brief's "three things most likely to go wrong" and show a picture that proves each one did not go wrong.
5. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. Do not use template words.

## The proud test

When all of that is done, answer these four questions honestly in `NOTES.md` under the heading "The proud test, round N", looking at your own contact sheet as a child of 8 to 12 would see it.

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run every script again, renew the contact sheet, and answer again as the next round, up to five rounds. A round improves how the brief is carried out: how close and beautiful the pictures are, how the level feels to the hand, how well the words fit. If pride needs a change to the story, the steps, the words or the numbers, write it in `QUESTIONS.md` and report it; do not make it. Do not say yes to end the work: each yes must be backed by a picture.

Your yes is a first filter only. An independent reviewer who did not build the game will judge it from the contact sheets, and will then play the joined game with the mouse: once straight through, once carelessly, and once going back into levels from the city map. Build for that reviewer and for the owner, who judges the game by playing it.

## Your report

Report in full sentences: what you built, the result of each item under "Before you report", the four counts, what is in `QUESTIONS.md`, what you did not check, the four answers of your last round and how many rounds you did, and the path of the contact sheet. You cannot judge sound or smooth movement in this container, so say so.
