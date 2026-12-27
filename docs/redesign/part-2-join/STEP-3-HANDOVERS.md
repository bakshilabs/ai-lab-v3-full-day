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
