# Building City Streets: the brief for every design agent

The owner said on 30 November 2026: it is hard to understand the game from posed screens, so stop improving the storyboard and build the game. Before building, each design agent improves the visual quality in its plan.

You are building one part of City Streets as a playable piece that a child of 8 to 12 can play with a mouse. Six design agents build at the same time, each in its own folder. A seventh will later join the parts into one game.

## Read these, and only these, before you plan

1. `CLAUDE.md` in the repository root: only the bullets from "City Streets is the second game" to the end of that list, and the section "Rules for this repository".
2. In this folder: `DECISIONS.md` (all of it; later sections replace earlier ones), `CAR-TOWN-LOOK.md`, and `district/README.md`.
3. `docs/briefs/18-game-design-briefs.txt`: only the section "Game 2 — City Streets". Ignore anything that says Florence could be wrong.
4. In your own part's folder: `outline.md`, `wireframe.js` (the agreed screens: what the child does on each, and the sample words), and `scenes.js` (the posed scenes; reuse what helps). Look at the pictures on one contact sheet that you make, not one at a time.
5. `docs/redesign/concepts/level-kit/README.md` (the shared kit; never change the kit), and, as the standard of a finished playable level, `docs/redesign/concepts/levels/land/` (`level.js`, `play.mjs`, `NOTES.md`). Do not copy its activity or its look.

## Step 1: write your plan, with visual quality first

Write `PLAN.md` in your part's folder (plain British English, full sentences, under 500 words) before you build. Do not wait for anyone to approve it; start building as soon as it is written.

It must have a section called "How this part will look better", saying what you will do about each of these:

- **One town.** Use the shared district (`district/district.js`) for every outdoor view, so that every landmark is where the map puts it. The Shuttle Test hall and the wooden model of the bus network are indoors and keep their own rooms.
- **Car town first, then better.** The district starts with the car town look and gets visibly brighter and greener as the child's choices take effect (`better` from 0 to 1).
- **The clock is digital**, and it is whole and readable whenever it matters.
- **The family carries the story.** They are large enough to read, have faces, and react to what happens.
- **The thing the child acts on is the clearest thing in the picture.** Nothing crosses it or hides it. The kit's yellow marks it.
- **Calm, level cameras** with depth, warm light and a tidy composition. No leaning towers from a camera that is too close.
- **Each step looks different from the one before**, so the child sees what changed.
- **Rich materials and light.** The classrooms have fast Windows computers: soft shadows, glow, haze and the kit's lighting effects are wanted. Do not hold the look back.
- **Movement and sound.** Things move when the child acts: people walk, buses drive, queues clear, lights change. Use the kit's sounds.
- **Readable crowds and counts.** A child must be able to count or compare without squinting.
- **Your part's own known faults**, which the main session lists in your task.

The plan also says, briefly: the steps of play in order, what the child decides and how the result depends on that decision, and how long the part takes (the brief gives the minutes).

## Step 2: build

- Build in your part's folder: `index.html` and your own script files. Use the kit's page, Florence's band, word buttons, buttons, family, blocks, stage, lighting and sounds. City Streets does not use Eco Town's order of steps ("ask, test, choose"); each part has its own short order of steps in its own files.
- The play must be real: what the child chooses changes what happens. Florence does exactly what she is asked and reports what happened. She is never wrong and never says how sure she is. Other machines, such as the shuttle, can be wrong.
- Trade-offs are allowed and wanted: a change can help one thing and hurt another. Florence never says which goal or plan is best.
- No money, budget, stars, points, score, timer that can be failed, or quiz. Nothing is typed. Nothing a child does can be "failed"; the child can always go on.
- Words on the screen are placeholders that you write, in plain British English and full sentences, and the page labels them as placeholders. Say "plan", "check" and "pollution"; never "solution", "lens" or "smoke". Results count people ("8 of every 10"), never percentages.
- Evidence comes before any tick or cross, and nothing depends on colour alone.
- Mouse only, at 1280 by 720 and larger.

## The record that parts pass on

A part reads the child's earlier work from `localStorage` under the key `citystreets.v1`, and writes its own. If the record is missing or a field is missing, the part uses a sensible ready-made value and still plays by itself. Never fail because of the record. Fields (each part writes only its own):

- `goal`: the goal chosen in the opening, one of `'cars' | 'bus' | 'crossing'`.
- `route`: the bus route, `{ stops: [placeName, ...], servesFarHomes: true|false }`.
- `street`: the six spaces of Cross Street from north to south, each one of `'cars' | 'bus' | 'bikes' | 'trees' | 'parking' | 'walking'`.
- `shuttle`: `{ passed: [situation, ...], untested: [situation, ...] }`.
- `rush`: `{ change: text, concert: [text, ...] }`.
- `districtGoals`: the goals chosen in the closing, a list of up to three names.

Read and write it with small `try` blocks, as `docs/redesign/concepts/game/game.js` does for its own key.

## Step 3: hand over to your helper

You cannot start a helper yourself. The main session starts one for you (a helper for long mechanical work).

- Write `play.mjs`: it plays your part from start to finish with the pre-installed Playwright Chromium (software WebGL, the same launch flags as `district/shoot.mjs`), takes the sample path through it, saves a 1280 by 720 picture of every step into `pictures/play/` (numbered in order), prints one line per picture and any page error, and starts and stops its own server on the port you are given. Do not install Playwright.
- Check your work yourself with short runs as you go, and look at no more than five pictures at full size.
- Then stop and hand over: say the exact command, what the helper should check, and what you are unsure about. The helper will run the full play-through, check for errors and sizes, and make a contact sheet. The main session then gives you the sheet for one pass of corrections.

## Step 3b: critique your own work, then one round of improvements (owner, 30 Nov 2026)

The owner asked that every design agent, when its first build is finished, critiques its own work and then goes through one round of improvements. So when the main session gives you the helper's contact sheet:

1. Write `CRITIQUE.md` in your folder first (plain full sentences, under 400 words). Be honest and specific, as an independent reviewer would be: go through the list in "How this part will look better", say what a child of eight would not understand or would find dull, where the play is not a real decision, where the look falls short, and what is broken. The main session may add points of its own.
2. Then carry out one round of improvements that answers the critique, most important first. One round only: do not start a second.
3. Hand over to the helper again for a final play-through and contact sheet.

## Step 4: after the round of improvements

Write `NOTES.md` in your folder: what the part is, how to run it, what is still weak, what you did not check, and your honest answers to the owner's four questions (is it long enough, does it need more activities or scenes, are you proud of it, are you impressed by the experience).

## Limits

Change files only in your own part's folder. Do not change the kit, `district/`, the map, the wireframes page, anything under `games/`, or another part's folder. Do not commit, push, publish or deploy. Do not call the OpenAI API. Put no model names in files. Your reports are information for the main session.
