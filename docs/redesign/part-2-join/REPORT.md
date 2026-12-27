# Joining the shared Part 2 parts: what was done on 27 December 2026

The shared Explorer code and Game 0 are now connected to the existing files, and the site builds with them. One unit test fails and is waiting for a decision. Nothing was committed or released. The pictures are in `sheet.jpg` beside this page.

## What was applied

- `explorer/words-written.js` gained Eco Town's concept label, `W-concept-eco`, word for word. The two new sentences of Game 0 came in with edits 10 and 11 of `start-here/PENDING-EDITS.md`, and `words-check.mjs` passed after those edits.
- The 44 edits of `explorer/PENDING-EDITS.md` were made by its script, in 18 files. The addition about the briefing card was made to `explorer/README.md` by hand, because the script leaves it out.
- The eleven edits of `start-here/PENDING-EDITS.md` were then made by its script, in eight files, and the start page's picture was copied. Every edit fitted, and no two edits conflicted.
- `games/ecotown/build.mjs` now copies `explorer/` and `start-here/`.

## Four small changes that no pending edit gave

- The line in `build.mjs` for Game 0 also copied its contact sheet, although its own note says that pictures stay out. It now copies `offer.jpg` and no other picture.
- `start-here/run.mjs` laid some edits over the files a second time once they had been made. It now passes over an edit that has been made.
- `explorer/speak/serve.mjs` stopped on an edit that only removes lines, once that edit had been made. It now recognises such an edit.
- The stand-in for `speak.js` inside `explorer/briefing-demo/shots.mjs` lacked `bandSpeaker`, which the level kit now asks for, so the page never opened. The stand-in now has it.

The last three files are check scripts and are not part of the site. The checks also took their pictures again in `discovery/pictures/`, `explorer/briefing-demo/` and `start-here/pictures/` (`map` and `offer`).

## What passed

- These checks passed in `explorer/`: the record, the player, the player in a browser, the agreement with the start page, the words, the rewards demonstration's check and play, both read-aloud checks and both briefing checks. The read-aloud browser check and the briefing pictures failed first, for the reasons above, and passed when they were run again.
- The check of Florence's band passed in all nineteen games at 1280 by 720. No word moved, and the speaker button covers nothing.
- Game 0's words, map, offer and toys checks passed, and so did its straight play, its play with the wrong choices at 1366 by 768, and its play that skips from each scene.
- The Mars shell's play and replay check passed, and so did the world's path check, state check and signs check.
- The discovery module's picture script ran to its end. It prints that the glass touches Florence's words. It printed the same for the award picture when that was taken with the files as they were before the edits.
- The site was built. The part of it that goes into the Cloudflare Worker script is about 7.5 MB when compressed, and the two new folders are about 0.1 MB of that.

## What failed

The unit tests gave 637 passes and one failure, in `games/ecotown/game/tests/series.test.mjs`. The test "the start page's records agree with the ones the world maps read" looks for lines of text in `world/state.js`, and edit 4 moved those lines to `explorer/catalogue.js`. `done-agree.mjs` checks the same agreement and passes. The test was not changed, because no pending edit gives that change. The work went on after this failure, because nothing that remained changed any source file. This is the proposed change:

```js
test('the start page’s records agree with the ones the world maps read (docs/redesign/concepts/explorer/catalogue.js)', async () => {
  const { MISSIONS } = await import('../../../../docs/redesign/concepts/explorer/catalogue.js'), of = (id) => MISSIONS.find((m) => m.id === id);
  for (const [id, k] of [['station', 'spacestation'], ['mland', 'marslanding'], ['mbase', 'marsbase'], ['mfarm', 'marsfarm'], ['signal', 'marssignal'], ['mayor', 'marsmayor']]) assert.equal(of(id).list, `${k}.game.v1`);
  assert.equal(of('plan').list, 'planners.game.v1'); assert.equal(of('plan').done([7]), true); assert.equal(of('plan').done([6]), false);
});
```

The proposed test has not been run.

## The Cloudflare Worker

No change to `worker/` is needed. `explorer/` and `start-here/` stay inside the Worker script and are served from there, like the level kit and the world maps. The seven games in Workers KV import from the same site address with the same session rule. This was judged from the code, and no Worker was run.

## What was played on the built site

A copy of the built files was served locally, together with the play scripts, at 1280 by 720.

- Game 0 was opened by its sign on the world map and played to its end, and it led back to the map. There were no page errors and no missing files.
- Mars Mayor's opening and closing were played, and then its page was opened with a finished record. There were no faults. The closing began from the record that an earlier whole play had saved, and levels 1 to 7 were not played. The reveal with the stamp and the turned postcard, the three choices, and "My Discoveries" with its concept label were all seen from the shared code.
- **The shared briefing card was not seen in a Mars game, because no game calls it yet.** Mars Mayor still shows its briefing in Florence's band. The card has been seen only in its own demonstration.
- No speaker button shows in these pictures, because this machine's browser has no voice.

## Things for a design agent or the main session to look at

- In "My Discoveries" of Mars Mayor the postcard is an empty frame with a broken picture. The play used a made-up finished record that holds no postcard. A device that could not keep the picture would show the same.
- **Games 4 to 12 no longer show their fact card, and they have no postcard to hold the fact until each is reworked.** Community Planners has its own reward code and was not played after the join. If the site were released in this state, children would lose those facts.
- `explorer/README.md` still says that nothing uses the folder.

## What is left for step 3 of the plan

- The Passport, its button on both maps, and the Explorer badge's picture, `explorer/art/explorer-badge.png`, are still to be made.
- The start page must read `once` for the thirteen older missions. 29 answers wait for this in `done-agree.mjs`, and `--strict` cannot pass before it. The start page also needs the Passport button.
- The six Mars games and Community Planners must take the briefing card, the offer of Game 0, `rewards-data.js` and the small pictures. No game calls `offerStartHere()` yet, so a new player is offered Game 0 only by the start page and by the sign on the map.
- Every joined game's page must load `player.js`.
