# Rules for every builder of Wildlife Detective

Wildlife Detective is game 5 of the AI Lab, for children aged 8 to 12. One director made every design decision. You build exactly what is written. These rules start from the two rule files of Sky Routes and add what its two independent reviews taught.

## 1. Read, in this order

`DIRECTION.md`; this file; `reserve/README.md` (or `reserve/BRIEF.md` if you are the reserve's builder); your own `levels/<your level>/BRIEF.md`; and `../level-kit/README.md`. For how such a level is put together, look at one level of `../sky-routes/levels/`. Read no other level's brief unless yours names it.

## 2. What you may and may not decide

- Build your level in your own folder, exactly as your brief says. Use every word on the screen exactly as the brief gives it. Do not invent, reword or shorten any words that a child reads.
- Where the brief is silent or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on.
- Do not edit `reserve/`, `../level-kit/`, `DIRECTION.md`, any brief or any other level's folder. If the shared reserve has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md`, and report it.
- Do not build land, water, an animal, a person or a machine of your own. They come from `reserve/`.

## 3. The owner's rules

- Florence is never wrong, never unsure, and never the machine that guessed. The guesses belong to Spotter, the Tracker and the buoys.
- There is no budget, score, star, point, timer or failing. A number on the screen is evidence about the river.
- The game is played with the mouse only. Every drag can also be done as two clicks.
- Clocks and dates are shown in figures.
- Words are plain English in full sentences. They are never cut, covered or shortened: make the sign, button or bubble larger, or let it wrap. The smallest text is 14 pixels.
- Yellow fill means "this can be clicked" and nothing else. Nothing in the picture that cannot be clicked is yellow: not light, not a flower, not a label, not a counter. Everything that can be clicked to choose, place or go on is filled yellow.
- Everything the child sees answers the mouse with a small movement and a sound, through the reserve's `alive` helper. Things that are only alive never look like buttons.
- The child can try again without limit, earlier tries stay on show, and a repeat of something that only plays runs at twice the speed.
- The look is not held back for slow computers.
- Every level shows the corner label "This is a trial level. Its words are placeholders."

## 4. Rules learned from the reviews of Sky Routes

- **Close cameras.** Use the camera that your brief gives, and meet every size in pixels that it gives for people and animals. If a face or an animal that matters is smaller than the brief says, the picture is wrong.
- **Dragging never fights the camera.** The camera does not move at all while the pointer is pressed. A thing to be clicked never moves faster than a slow walk, and a target on water is fixed on the screen while it waits.
- **Labels never cover targets.** A name stands beside its target, joined by a thin line if needed, never on top of the target, of the thing being dragged, or of another label. No words lie on other words on any screen.
- **Nothing appears under a pressed pointer.** A new button never appears where the pointer is, and never within half a second in the place of the button just pressed.
- **The whole of a thing is its target.** Clicking anywhere on a notebook, a card, a plate or its name chooses it. A target is at least 56 pixels across.
- **Florence and the screen always agree.** Every sentence of Florence's that holds a number or names a result is built by the same function, from the same data, as the counter, the wall, the rack, the ring or the board that shows it. Test this after the child changes something.
- **The record is honest.** Your level writes only its own part of `wildlife.v1` and writes it again whenever the child keeps something different. Never copy another level's part.
- **Nothing is hidden.** The thing that Florence asks the child to click is always in view, never behind a roof, a tree, a card or the band.
- **Speech boxes are never empty**, and a scrolling list always shows that it scrolls.
- **Closing pictures are checked.** Every picture that ends a level is opened at full size before you report; a camera must never end inside a tree, a wall or the ground.
- **Each level keeps what is its own.** Use the result display that your brief gives and no other level's: the wall of photographs, the two routes with postcards, the river rack, the ring with threads, the hanging theories, the pool after three weeks, the notebook page.

## 5. Rendering and the play script

- Use the pre-installed Playwright Chromium, launched with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Do not install anything. Drawing is in software and other builders are rendering too: take one test picture before any full run, never run two renders of your own at once, use generous timeouts, use the port your brief gives, and never kill a process that you did not start.
- Work out every timing from the clock, never from the number of pictures drawn.
- Write `play.mjs` to follow the brief's sample path. It presses buttons by their words, saves a numbered picture of every step into `pictures/play/` at 1280 by 720, prints every page error, and at the end prints the record and the four counts: presses that only move the story on (at most 6), real decisions (at least 5), the longest wait in seconds (at most 12) and the seconds until the first action is possible (at most 30). `--again` takes the try-again path, and `--size` changes the window to 1024x768 or 1280x680.

## 6. Proof with a real mouse

A play script that calls the page's own functions proves nothing about how the level feels to a hand. Write a second script, `mouse.mjs`, that plays the whole level with nothing but real pointer events: `page.mouse.move` in at least ten steps, `down`, `move`, `up` and `click` at screen positions that it finds from what is drawn, as a child would. It uses no test hook and no function of the page except to read `window.wild.step` afterwards.

- It performs every drag of the level at 1280 by 720 and again at 1024 by 768.
- It also plays carelessly once: it drops each dragged thing in a wrong place, clicks empty ground ten times, clicks every button twice quickly, and leaves a step half done and comes back. The level must stay whole, with no page error and nothing stuck.
- It saves a picture at the moment of every press and release, into `pictures/mouse/`, so that you can see what was under the pointer.
- If a real-mouse action fails more than once in five attempts, the level is not finished, however well `play.mjs` passes.

## 7. Before you report

1. Run `play.mjs` and `mouse.mjs` to the end with no page errors.
2. Make one contact sheet, `pictures/play/sheet.jpg`.
3. Open your pictures and judge them honestly against the brief: is every word whole and readable, is the camera as written, are the people and animals as large as written, is anything yellow that cannot be clicked, does the evidence show before any tick, cross or dash?
4. Check the three things that your brief says are most likely to go wrong, with a picture for each.
5. Check the screens with the most words at all three sizes.
6. Check that every animal, person, plant and stretch of water in your scenes answers the pointer.
7. Write `NOTES.md`: how to run the level, what was checked and what was not, the four counts as numbers, and a real list of what is still weak. Use no template words.

## 8. The proud test

When all of the above passes, answer these four questions honestly in `NOTES.md` under the heading "The proud test, round N", looking at your own contact sheet as a child of 8 to 12 would, against the owner's standard: "The visuals and game experience need to be immersive, stunning, the best of all games so far."

1. Is the level long enough?
2. Does it need more activities or scenes?
3. Are you proud of your work?
4. Are you impressed by the experience a child will have?

If any answer is not a plain yes, write down exactly what stands in the way, repair it, run both scripts again, renew the contact sheet, and answer again as the next round, up to five rounds. A round improves how the brief is carried out: how close and beautiful the pictures are, how clear the moments of wonder are, how the level feels to the hand, how well the words fit. If pride needs a change to the story, the steps, the words or the rules, write it in `QUESTIONS.md` and report it instead of doing it. Do not say yes to end the work: a yes must be backed by a picture for each thing you are proud of. Your yes is a first filter only. An independent reviewer who did not build the game will judge it from the pictures and then play it with a mouse.

## 9. Do not

Do not commit, push, publish or deploy. Do not put model names in any file. Do not call the OpenAI API.

## 10. Your report

Report in full sentences: what you built; the result of each check in section 7; the four counts; how many real-mouse actions were tried and how many failed; the four answers of your last proud-test round and how many rounds you did; what is in `QUESTIONS.md`; what you did not check; and the paths of the contact sheet and of the real-mouse pictures.
