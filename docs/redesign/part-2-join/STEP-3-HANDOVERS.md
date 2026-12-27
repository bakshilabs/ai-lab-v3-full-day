# Step 3 of the shared plan: changes handed from one builder to another

## From the builder of the start page and the build

### For the builder of the six Mars games and Community Planners

Every joined game's page must load `player.js` before its own code (plan, section 7.4). The same line is made in the twelve older games. It is needed in these seven files:

- `docs/redesign/concepts/community-planners/game/index.html`
- `docs/redesign/concepts/space-station/game/index.html`
- `docs/redesign/concepts/mars-landing/game/index.html`
- `docs/redesign/concepts/mars-base/game/index.html`
- `docs/redesign/concepts/mars-farm/game/index.html`
- `docs/redesign/concepts/mars-signal-crisis/game/index.html`
- `docs/redesign/concepts/mars-mayor/game/index.html`

The old line in each is:

```html
<script type="module" src="game.js"></script>
```

The new lines in each are:

```html
<script type="module" src="../../explorer/player.js"></script>
<script type="module" src="game.js"></script>
```

The build copies every `.jpg` and `.png` in `<game>/game/rewards/`, `game/rewards-data.js`, and every `.png` in `explorer/art/`. Nothing in `build.mjs` needs changing when these arrive.

### For the builder of the Passport and the maps

The start page's button opens `eco-town/concepts/world/index.html?passport=1`. The map must open the Passport when it finds that setting.

## From the builder of the Passport and the maps

The map of Earth and the map of Mars both open the Passport when their address has `?passport=1`. Both maps now load `explorer/player.js` first.

### For the builder of the six Mars games and Community Planners

The Passport reads each game's `game/rewards-data.js`, and shows the book of discoveries when that file exports `DISCOVERIES` and `NAMES`, as Mars Farm's does. The file must load nothing that draws. The Passport's two buttons open the game's page with `?open=create` and `?open=replay`, and the game must answer both.

When `rewards-data.js`, `rewards/postcard-s.jpg` and `rewards/cover-s.jpg` are in place for a game, run this, so that the Passport starts to show it:

```
node docs/redesign/concepts/explorer/passport/ready.mjs
```

The builders of the twelve older games must run the same command.

### For the builder of the start page and the build

`games/ecotown/build.mjs` should stop when the list of missions that the Passport can show is out of date. The old line is the beginning of this one, and the new line goes before it:

```js
  want.push(...dirFiles('concepts/explorer', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));
```

The new line to put before it is:

```js
  execFileSync(process.execPath, [path.join(RD, 'concepts/explorer/passport/ready.mjs'), '--check'], { stdio: 'inherit' });   // the Passport's list of missions with pictures is up to date (explorer/rewards-ready.js)
```

This line has not been run in the build.

## From the builder of the six Mars games and Community Planners

All seven games now load `explorer/player.js` first, and each has `game/rewards-data.js` and its pictures in `game/rewards/`. Each game answers `?open=create` and `?open=replay`.

### For the builder of the start page and the build

These new files are loaded by the games and must be in the built site. Please check that the build's own search finds them:

- `docs/redesign/concepts/mars-chapter/shell/ending.js` and `docs/redesign/concepts/mars-chapter/shell/opening.js`
- `docs/redesign/concepts/mars-base/hab/stripes.js`
- `docs/redesign/concepts/mars-mayor/city/emblem-pics.js`
- `docs/redesign/concepts/mars-signal-crisis/game/rewards-art.js`
- `game/rewards-data.js` and the pictures in `game/rewards/` of all seven games

Four files of Community Planners are no longer loaded by anything and may stay out of the built site: `game/reward.css`, `game/my-discoveries.css`, `game/my-discoveries.html` and `game/ledger.js`. They were left in place because nothing may be deleted in this step.

### For the builder of the Passport and the maps

The seven games are ready for the Passport, but its list, `docs/redesign/concepts/explorer/rewards-ready.js`, is outside my folders, so I have not changed it. `ready.mjs --check` says the list is out of date. Please run this:

```
node docs/redesign/concepts/explorer/passport/ready.mjs
```

## Handovers carried out

Carried out on 27 December 2026. The pictures are in `repairs-sheet.jpg` in this folder. `STAGE-1-HANDOVERS.md` did not exist on that day.

1. **The handovers above.**
   - All seven new games already load `explorer/player.js` before their own code, and both maps open the Passport on `?passport=1`.
   - `explorer/passport/ready.mjs` was run. Seventeen of the nineteen missions are in the Passport's list. Eco Town and City Streets are not, because their rewards are not made yet.
   - `games/ecotown/build.mjs` now runs `ready.mjs --check` and stops when that list is out of date. Every builder who adds rewards must run `ready.mjs` before the site is built.
   - The site was built, and all the new files, data and reward pictures named above are in it. The four files of Community Planners that nothing loads are still copied. They do no harm.
2. **The replay question.** `W-sh-replay-plain` is in `explorer/words-written.js`. A new field `creativeMade` in `explorer/catalogue.js` says whether a game's creative play is built. It is false for the ten games in the list `CREATIVE_WAITS`, and the replay question then uses the plain sentence. **The builder of a game's creative play must take its id out of `CREATIVE_WAITS`.**
3. **Impossible Inventions.** `lineFor()` in `impossible-inventions/game/rewards-data.js` chooses the line of the reveal and of "My discoveries". The full line needs a change to the invention and a finished Showdown with no request left unanswered. Every other record gets `R-line-plain`.
4. **Mars Landing, Dust Storm.** The discovery slip is narrower and rests beside the map button. It is clear of the large weather picture, the two plans' figures and the faces. Only the level's own `level.css` was changed.
5. **Festival Frenzy, Go Viral!** On a low screen the five slats of the board are 60 pixels high instead of 64. The words on the chalk now end 25 pixels above "Hold this plan and count". Nothing changes at 1366 by 768.
