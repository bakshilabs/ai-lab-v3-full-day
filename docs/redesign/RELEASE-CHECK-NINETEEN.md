# Release check for the nineteen games (27 December 2026)

This is the record of the check made before Community Planners and the six Mars games are released. Nothing was committed, pushed or deployed during this check. The plays and pictures were made in the cloud copy, which has no graphics card, so nobody has judged smooth movement or sound.

## What was built

- `games/ecotown/build.mjs` now copies the seven new games with every shared file that they load. The built site holds 1,240 files under `eco-town/`. The files that the seven games name in their code were traced (855 files), and every one of them is in the built site.
- The start page has nineteen cards in three chapters, as `START-PAGE-NINETEEN-PLAN.md` describes. Its sentences are those of `START-PAGE-WORDS-PARTS-13-18-AND-PLANNERS.md`, and a script confirmed that all 163 of them are on the page or in its data without a change.
- The start page has seven new strip pictures in `games/ecotown/game/img/home/tiles/nineteen/`, and all forty still pictures of the island were rendered again.
- Community Planners' card uses the plan's second camera figure (`th: 0.2`), because the first figure left the island cut off by the right edge of the screen.
- One file was missing from the first build and is now copied. Mars Landing's opening reads one sentence from `concepts/world/mars/WORDS-WRITTEN.md` while it runs, and without that file it would have shown "[MM1]" to the child.

## Changes for Cloudflare

- **The size of the Worker script.** With the seven new games inside it, the script was 12.0 MB when compressed. `worker/deploy.mjs` now puts the files of the seven games and of `mars-chapter/` into Workers KV instead. The script is now 7.8 MB by the same measure, which is a compressed archive of the files that go into it. **The deploy will upload about 584 new KV values for the games (7.7 MB),** and the new and changed start page pictures as well.
- **The router serves those files from KV.** `worker/router.js` keeps the same session rule for them. A page asked for without a session shows the join page, and any other file is refused. With a session, the headers are the same as those of a file from the script, including the Content-Security-Policy.
- **The strip's pictures.** The router refused pictures in a folder below `img/home/tiles/`, so the whole strip would have been blank on Cloudflare. It now serves them to everyone, like the other pictures of the start page.
- **How this was tested.** `games/ecotown/game/tests/router.test.mjs` has new tests that run the router in Node with a pretend KV store. They compare the headers with those of a file from the script, and they check that the deploy and the router name the same folders. A separate script confirmed that the router accepts all 584 file names. **Nothing was tested with the real Workers KV,** so the seven games must be opened on the Cloudflare site with a join code after the deploy.

## Unit tests

There are 638 tests, and all of them passed when they were run after the last play. In an earlier run, made while a game was playing on the same machine, the timing test "predict is fast" failed.

## The start page

The page was checked at 1280 by 720 and at 1366 by 768.

- In each state there are nineteen cards in the right order and three chapter headings, and nothing says "Coming soon".
- With no records, "Next" is on Eco Town. With Eco Town finished it is on Community Planners. With games 1 to 12 finished it is on Space Station, and Community Planners says "Not started yet". With everything finished it is on no card, and all nineteen cards say "Done".
- A replayed Mars Base still says "Done".
- The three rows of the strip fit inside one screen.
- There was no page error and no failed request, also with reduced motion.
- `tools/done-ticks.mjs` ends with PASS for nineteen cards.

The contact sheets are `docs/redesign/start-page-nineteen/sheet-start-1280.jpg` and `sheet-start-1366.jpg` in the same folder.

## Opening the games and the maps

- Each of the nineteen cards was clicked at both sizes, and each opened its own game without a page error. After the missing file was added, no file is missing. The only failed request is Eco Town's `/api/heartbeat`, which a plain file server does not answer and which the Worker does. The sheets are `sheet-games-open-1280.jpg` and `sheet-games-open-1366.jpg`.
- The world map was opened with Eco Town's "World map" button and the map of Mars with Mars Base's map, at both sizes. Community Planners shows as "Next" after Eco Town, and all the Mars games show their ticks when they are finished. "Map of Earth" leads back from Mars. The sheet is `sheet-maps.jpg`.

## Whole plays on the built site at 1280 by 720

Each game's own play script was used without a change. A small loader outside the repository made its server answer from the built files and write down every missing file.

- **Community Planners passed.** It had no faults, no page errors and no missing files. The sheet is `docs/redesign/concepts/community-planners/game/pictures/play-careful-1280-r19/sheet-from-0.jpg`.
- **Space Station passed.** It had no page errors and no missing files. The sheet is `docs/redesign/concepts/space-station/game/pictures/play-straight-1280x720-20261227-024532/sheet.jpg`.
- **Mars Landing passed, in two pieces.** The cloud machine restarted while the last part was being played, so the play went on from the record saved after the part before it. Neither piece had a fault of the game, a page error or a missing file. The sheet of both pieces is `docs/redesign/concepts/mars-landing/game/pictures/play-straight-1280x720-20261227-041546/sheet-whole-play.jpg`.
- **Mars Farm passed.** It had no faults, no page errors and no missing files. The sheet is `docs/redesign/concepts/mars-farm/game/pictures/play-1280x720-20261227-042955/sheet.jpg`.
- **Mars Signal Crisis passed.** It had no faults, no page errors and no missing files. The sheet is `docs/redesign/concepts/mars-signal-crisis/game/pictures/r19-sample-1280x720-20261227-045825/sheet.jpg`.
- **Mars Mayor passed.** It had no faults, no page errors and no missing files. The sheet is `docs/redesign/concepts/mars-mayor/game/pictures/play-straight-1280x720-20261227T053715/sheet.jpg`.
- **Mars Base passed.** The game was played whole at 1280 by 720, with no faults, no missing files, and the three choices and the replay at the end. The first attempt never began, because the checking script did not answer one kind of address; that was a fault in the script and not in the game. The contact sheet is `docs/redesign/concepts/mars-base/game/pictures/whole-1280x720-20261227T063642/sheet.jpg`.

## What is still open

- On Community Planners' card the front corner of the island and the tips of two wind turbines run off the edge of the screen. The same is true of Eco Town's card.
- The island behind the six Mars cards is still Eco Town's island seen from far away, as the plan says.
- These checks cover the site as it was built on 27 December 2026 at 01:35 UTC. After the last play, all 1,240 published files were compared with the source, and none had changed. Later work by other builders is not in this build.
