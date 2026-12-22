# Rules for every builder of Mars Landing

Mars Landing is game 14 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written. These rules follow those of Rocket Base and `docs/redesign/GAMES-7-12-UPDATE.md`, and take in the faults that games 7 to 12 ended with (`docs/redesign/FUTURE-UPDATES.md`).

Look and feel are part of the first build, not a later upgrade. This is the game in which a child first stands on another world.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your part>/BRIEF.md`; `WORDS-WRITTEN.md` once the writer has made it; `basin/README.md` once the basin exists; `docs/redesign/GAMES-7-12-UPDATE.md`; the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`; `../level-kit/README.md`; and the README of each shared module your part uses: `../instruct/` and `../discovery/` for every part, `../world/` for the opening, the closing and the joined game, and `../debrief/` for the closing.

## 2. What you may and may not decide

1. Build your part in your own folder, exactly as your brief says.
2. **You write no words for a child.** Every sentence, label and name comes from the writer's file under the number your brief gives. A name in square brackets in a brief is a working name for a button, not its label. Where the writer's words have not arrived, leave the place empty, list the number in `NEW-WORDS.md` in the game's `game` folder, and carry on. Where you need a sentence that no number covers, list it there with its place and what it must say. Never fill a gap yourself, and never join pieces of sentences in code.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps or the rules, write that in `QUESTIONS.md` and report it; do not do it.
4. Do not edit `basin/`, the shared modules, `DIRECTION.md`, any brief or any other part's folder. If the basin has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. Build no ground, lander, person, machine, instrument screen, sound or model of your own. They come from `basin/`. Every outcome comes from the model files in `basin/`. Every discovery is one of the fifteen in `basin/discoveries.js` and is made with the shared module's `found()`.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** Nothing on any screen says how sure Florence is. A mistake belongs to Beady, to Ping, to the height gauge or to Petrel's landing guide. Florence reports what they show and what has and has not been checked.
- There is no budget, score, star, coin or way to lose. The child never sees "points" or a number, share or total of discoveries. The fuel tank of Final Descent is a picture of fuel with a kept-back part; it carries no figure and can never bring about a failure.
- **No clock can run out.** Every brief says what holds the craft in the air while the child decides. Whenever something is moving against time, "Pause" stands at the left of the band's buttons.
- Mouse only, on laptop and computer screens of 1280 by 720 and 1366 by 768. Nothing is built, tested or adjusted for phones or for touch. Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened to fit: make the button, sign or bubble larger, or let it wrap. The smallest text is 14 pixels.
- The child can try again without limit, in the way each brief says. Earlier tries stay on show. A repeat plays at twice the speed.
- **Yellow means clickable.** Yellow fill, a dark edge and a hard shadow are for things that can be pressed and nothing else. Only the most likely next press has the turning outline, and your brief names it for each step; where a brief says "nothing", nothing has it. No glow, halo or sparkle. A thing that only tells has no pill, box, outline or shadow. Words on the picture are white with a thin dark edge. A button that cannot be used yet is not shown.
- **One round map button** in the top left corner of a part, and nothing else along the top.
- **Instructions are pages** with "Next" and "Back"; a held sentence waits for "Next"; no sentence a child needs is replaced by a timer.
- **A notice never covers something that can be pressed.** Picture every slip, bubble and card at the moment it appears.
- **Everything responds** to the pointer through `basin/alive.js`; what is only alive never looks like a button.
- Nothing says "trial" or "placeholder". No model names in any file. No outside service is called for words.

## 4. Rules that belong to this game

1. **Mars is never yellow.** The ground, the sky, the dust, the sunset, every flame and every lamp keep to the colours of section 4 of the direction. No colour in the picture has a hue between 35 and 70 degrees with a saturation above 40 per cent unless it can be pressed. Check each of your pictures by eye beside a yellow button, and with a script that samples the picture area and reports any such colour outside the pressable things.
2. **Nobody is hurt and nothing is lost.** There is no crash, fire, explosion, siren, red wash or frightened face. A Bouncer bounces and rolls. Petrel rises again. The kept-back fuel brings Petrel down by itself.
3. **A warning is three things together:** the red-orange triangle beside the thing that disagrees, two soft notes, and the crew's faces turning. Never colour alone, never yellow.
4. **Beady's lamps are lamps.** Three small teal-white lamps, lit or dark, clicking on one at a time. They never carry a figure, a percentage or a bar with a scale.
5. **Dust is pale, flat and never blank.** In the thickest dust the horizon or the nearest ground, every face and every word can still be made out. Picture the dustiest moment of your part and check each.
6. **Evidence before marks.** A tick, dash or cross appears at least half a second after the evidence it belongs to, and never beside a sentence that states an aim.
7. **Practice looks like practice.** The practice landing of part 2 and the practice descents of parts 5 and 6 are drawn with thin teal edges, and the real Petrel never is.
8. **Machines move believably.** Petrel never passes through the ground or its own wing; a Bouncer's bounces get lower; the feelers touch before the feet; Trundle's wheels turn at the speed it drives; no ring, line or label slides without a cause.
9. **The quiet matters.** Where a brief gives a number of seconds of quiet or of slow movement, keep it; it cannot be skipped by clicking.

## 5. The rules of feel

1. **People are close.** Meet the head sizes your brief gives, at both screen sizes. If a face cannot be read, the picture is not finished.
2. **The picture has depth.** Near things are sharp and warm; far ground is paler and pinker; outdoors there is always a horizon.
3. **The camera never moves while the child holds or drags anything**, and is still whenever anything can be pressed, except where the creative exploration's brief says otherwise. A held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets**, another label, a bubble or a face. One bubble and one card are open at a time.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on is the last one at the right of the band. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines.
7. **Florence's band is never empty**, in any step, wait, ride, cut or repeat. Check the first second of every ride and every fade.
8. **Florence's words and the picture always agree.** Make each result one object, and make every sentence, row, ring and mark from that one object, using the writer's whole sentence for each case.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind sentence from Florence.
10. **The first result is recorded once**, when the part first ends, and is never replaced.
11. **Positions are shares of the picture.** Use the shares your brief gives and prove them at 1280 by 720 and at 1366 by 768. A `point()` ring stays wholly on the screen at both.

## 6. Rendering and checking

- The cloud machine has no graphics card and draws one or two pictures a second, without glow or soft shadows. That is the machine and not the game. Take single pictures of single page loads with `?at=`, one browser at a time. Run a part's whole play only where your message says so, and the whole game's play only when the main session asks.
- Never stop a run and delete its pictures. A new run goes to a new pictures folder.
- Check every module with `node --input-type=module --check < file`.
- A timing miss on a slow page is played once more unchanged and both are recorded. Never loosen a check to hide a real fault.

## 7. Two scripts, and what each proves

- `play.mjs` plays your part by its `?at=` names and its sample paths and saves a picture of every step. It proves that every step exists and that the record is written as the brief says. It is part of the part: when the part gains or loses a step, the script and the game's `game/play.mjs` change in the same piece of work.
- `mouse.mjs` plays the sample path with real mouse moves, presses, drags and clicks at the places where a child would click, at both screen sizes. It proves that nothing is covered, that every drag also works as two clicks, and that the turning outline is where the brief says.

## 8. Before you report

Make one contact sheet for each screen size. Look at every picture yourself, at full size where the sheet shows anything doubtful. Check your brief's "Finished when" list line by line and report each line as done, not done or not checked, with the picture that proves it. Say what you did not check. List every word number still empty.

## 9. The proud test

Answer the four questions honestly: is the part long enough; does it need more activities or scenes; are you proud of it; are you impressed by the experience. Your yes is a first filter only. A design agent who did not build the game judges the proud test from the contact sheets and writes `game/PROUD-PLAN.md`, and you carry that plan out without design decisions of your own.

## 10. The builder of the basin has six more duties

1. Build `basin/` exactly as sections 4, 11 and 14 of the direction say, with a `README.md` that tells a level builder how to use each file.
2. Write the six model files from the tables in the briefs and `model-check.mjs`, which reproduces every table under Node. `beady-model.js` must give the same answers as `reference/beady-model.mjs`.
3. Write `discoveries.js` with the fifteen events and the writer's thirty sentences, and `discoveries-check.mjs`.
4. Deliver the ten sample pictures of section 14 of the direction at both screen sizes, with the people where each brief puts them.
5. Deliver the colour check of rule 4.1 as a script that any level builder can run on a picture.
6. Deliver one picture of each of the four mission colours on Petrel, a Bouncer, Trundle, a flag and a shoulder patch, each beside a yellow button, to prove that none of the four can be taken for the button yellow or lost against Mars.

No level is started until someone other than you has judged the sample pictures.

## 11. The builder of the joined game has eight more duties

1. Build `game/` with the Landing Chart of section 7 of the direction and the nine parts in order.
2. Keep the list of finished parts under `marslanding.game.v1` in the shape the shared world module reads, and tell that module's builder the id `mland` and the key.
3. Show every mark of section 5 of the direction on the chart from the record, and picture the chart after each part for both landing places.
4. Write core completion at the end of Touchdown, and make the closing reachable from the chart whether or not the creative exploration was opened.
5. Keep `marslanding.creative.v1` untouched by "Start a new game".
6. Put no corner button on the chart; put the ordinary small buttons in the row at the top right.
7. Write `game/play.mjs` with a straight route, a careless route and a route that goes back into parts from the chart, and keep it up with every part.
8. Run the release check of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` when the main session asks.

## 12. What you never do

You never write or reword a sentence for a child. You never change the story, the steps, the rules, the numbers or the look. You never commit, push, release or deploy. You never stop a process you did not start or delete a picture folder. You never work on the owner's MacBook unless your message says so. You never use yellow for something that cannot be pressed.
