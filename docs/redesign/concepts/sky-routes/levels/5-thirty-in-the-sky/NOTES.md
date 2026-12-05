# Thirty in the Sky: notes

This is level 5 of Sky Routes, built from `BRIEF.md` in this folder, `../../DIRECTION.md`, `../../BUILDER-RULES.md`, `../../BUILDER-RULES-FEEL.md` (Part B of `../../LOOK-AND-FEEL-UPGRADE.md`) and `../../PROUD-TEST.md`. Every choice I had to make where the brief is silent is written down in `QUESTIONS.md` (items 1 to 36). The words on the page are the brief's words, and the label in the top right corner says that they are placeholders.

## How to run it

Open `index.html` from a server that serves `docs/redesign`. The scripts in this folder serve it themselves on port 8826 and use the pre-installed Playwright Chromium with software drawing.

- `node play.mjs` plays the brief's sample path with the ready-made record and saves the pictures and a contact sheet in `pictures/play/`.
- `node play.mjs --bad` plays with a record in which a pad stands on the school roof (pads 2, 3 and 6), so that "Move the pad" is pressed; its pictures are in `pictures/play-bad/`.
- `node play.mjs --again` plays the sample path and, before keeping the day, shows the first afternoon again and runs the whole day again; its pictures are in `pictures/play-again/`.
- `node check.mjs` runs the model and the page without pictures and prints "yes" or "no" for each check, including the second scripted run that shows that running a part again with a rule added gives a different result.
- `node feel.mjs` takes one picture for each line of Part B's checklist and saves them with a contact sheet in `pictures/feel/`.
- `node play.mjs --size 1280x680 --at "name::query::milliseconds"` takes single pictures of later steps at another size, in `pictures/check/`.

## The brief's list of what finished means

RESULTS-BRIEF

## The four counts

RESULTS-COUNTS

## Part B: the feel

RESULTS-B

## What I did and did not check

RESULTS-CHECKED

## What is still weak

RESULTS-WEAK

PROUD
