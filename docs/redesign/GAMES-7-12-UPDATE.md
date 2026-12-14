# What changed in games 1 to 6 after the plans for games 7 to 12 were written

The plans for Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew and Rocket Base were written on 7 December 2026. Since then the owner has changed several things in games 1 to 6, and those changes are the standard for every later game. This document lists them. **Where this document and a game's `DIRECTION.md`, `BUILDER-RULES.md` or a level brief disagree, this document wins.** A director or builder who finds such a disagreement follows this document and notes the place in the game's `QUESTIONS.md`.

It was written on 14 December 2026. The plans for games 7 to 12 are still plans only: nothing is built until the owner has seen them.

## 1. Rules that replace something the plans say

1. **Nothing says "trial" or "placeholder".** The owner removed the note "This is a trial level. Its words are placeholders." from every game (8 December). No corner label, start screen or closing screen carries it.
2. **Words for children and leaders are written by a Sonnet 5.5 writer** (8 December), not by OpenAI, not by a director's hand in the build, and never by a builder. A builder who needs a sentence that the brief does not give lists it in `NEW-WORDS.md` in the game's `game` folder, leaves the place empty or keeps the old words, and carries on. The writer's house rules are `tools/text/prompt.md`.
3. **The child never sees "points" or a number for discoveries** (12 December). The plans speak of 100 Discovery Points shown as a quiet meter. What the child sees is "discoveries", kept in "Florence's discovery glass" and a "My discoveries" book, built with the shared module `docs/redesign/concepts/discovery/`. The game's own counting may stay in code. A fact card is face down until enough is discovered, and Florence may say once that a card is still face down. Read section 1 of `BACKLOG-4-6-SHARED-PLAN.md`.
4. **No menu and no drop-down list** (8 and 12 December). A level's corner holds one round map button, the same in every game, made with `cornerButton` in `docs/redesign/concepts/pressable/pressable.js`. The game's own map leads to the world map and to every finished game, and "AI Lab start page" sits on the world map. Read section 3 of the shared plan.
5. **No yellow glow and no sparkles round waiting buttons** (8 December). Only the most likely next press has a thin band of colour that travels round its edge; every other pressable thing stays still. Words on the picture are white with a thin dark edge. The rules are the last section of `CLICKABLE-AND-CLUTTER.md`, and the shared files are in `docs/redesign/concepts/pressable/`.
6. **There is no "Try again" on a question** (10 and 12 December). See section 4 below.

## 2. How every game now begins and connects to the world

Read section 2 of the shared plan; the shared code is `docs/redesign/concepts/world/`.

- A game begins with a title screen: the game's name and one "Start" button.
- Then the world map shows, with every earlier game marked as finished, and the child presses this game's sign to travel there. The journey can be skipped.
- All towns can be opened from the world map.
- When the game ends, the child returns to the world map.
- A level file must not start the level's scene behind the title screen. This fault happened in Robot Farm: a new game ran its opening twice.

## 3. Instructions the child moves through

Read section 4 of the shared plan; the shared code is `docs/redesign/concepts/instruct/` (`pages()`, `hold()`, `point()`, `ghost()`).

- A level's instructions are short pages the child moves through with "Next" and "Back". They never vanish on a timer.
- A page that asks the child to try something offers "Show me", and it is complete once the child has done the thing or watched it.
- A sentence that must be read is held until the child presses "Next".
- When the child comes back to a level, the first page offers "Skip the instructions".
- A pointing ring must ring its target and stay on the screen at 1280 by 720 and 1366 by 768.
- Give every level an address for each step (`?at=`), so that one step can be pictured alone.

## 4. Florence's three questions and the Mission Debrief

Read `DEBRIEF-AND-QUIZ.md`, `QUIZ-RETHINK-BRIEF.md` and section 5 of the shared plan; the shared code is `docs/redesign/concepts/debrief/`.

- A question must be answerable from the evidence on its own screen, and its answers must be a real decision, never one sensible answer and two silly ones. It asks about what the child learned, not what the child remembers. It is built from the child's own record where it can be, and a question that does not fit the record is left out, so a game may ask two questions and not three.
- One sheet in every game: the question at the top, the evidence on the left at its natural size, the answers on the right, and Florence's reply beside them. Picture answers stand as rows, with the picture on the left and the words on the right.
- In Florence's band, "Skip the questions" and "Give me a hint" sit on the left, and the yellow way on ("Next question" or "Go on") sits on the right, the same in every game.
- After two other answers Florence shows the answer she meant, and the evidence moves to show why. There is no score and the questions never block progress. The child's first answers may be kept on the device; no name is ever asked.
- Check every state with the game's `quiz-check.mjs --one-sheet`.
- The Mission Debrief's longer notes go on a page of their own, reached with "Turn the page", and that page must also offer the way on.

## 5. Short rules learned from the builds

- **Clear actions.** Every screen has one obvious next press. A label that only tells has no pill, box, outline or shadow.
- **A notice must never cover something pressable.** In Robot Farm the discovery notice covered "Let tomorrow come". Use the discovery module's `slip` option (`'top'` puts the notice beside the map button) and picture it at the moment it appears.
- **Review and recovery.** The child can look again at earlier tries, and can go back and change a choice, in every level.
- **Pause.** A level that runs against a moving clock offers "Pause".
- **Mouse only, laptop screens only.** Check at 1280 by 720 and 1366 by 768. Do not build or check for phones or for touch.
- **Florence is never wrong**, whatever a brief or source document says. A mistake belongs to another machine.

## 6. How the work is checked

- **A play script is part of the level.** When a level gains a step, its own `play.mjs` and the game's `game/play.mjs` are changed in the same piece of work. In games 4 to 6 the play scripts fell behind the build, and every whole play stopped until they were repaired.
- **Check modules with `node --input-type=module --check < file`.** A plain `--check` misses a name declared twice in a module, and that hid two faults in Wildlife Detective.
- **Whole plays run on the owner's MacBook**, by the main session, in a separate folder at the working branch. Rendering in the cloud is one or two pictures a second, so builders there take single pictures of single page loads, one browser at a time. Builders do not stop a run and delete its pictures; a new run goes to a new pictures folder.
- **Contact sheets before full-size pictures.** The main session looks at the pictures before anything is accepted or released.
- **The release check** is section 7 of the shared plan (routes A to J). A game is released only after it passes.
- **A Fable design agent that did not build the game judges the proud test** from its pictures and writes the plan (`PROUD-PLAN.md`); a builder's own yes is only a first filter.

## 7. What the directors still need to decide from this

Each game's director should read sections 1 to 4 against the game's direction and briefs and say, in `QUESTIONS-FOR-OWNER.md`, what changes in that game: how its Discovery Point events become discoveries and what its "My discoveries" book lists, what its title screen and journey are, which instructions become pages, and whether its three questions meet the standard in `QUIZ-RETHINK-BRIEF.md`. No director has done this yet.
