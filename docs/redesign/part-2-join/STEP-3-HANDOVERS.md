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
