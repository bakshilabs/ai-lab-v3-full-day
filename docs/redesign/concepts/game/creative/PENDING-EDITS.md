# Edits that wait, in files outside this folder

Nothing here is made yet. The rewiring of the game's opening and ending is a later step for another builder; edits 1 and 2 give that builder the calls.

## 1. `../game.js`: the import

Old:
```js
import { cornerButton, showTitle } from '../pressable/pressable.js';
```
New:
```js
import { cornerButton, showTitle } from '../pressable/pressable.js';
import { hasWorld, askReplaceWorld } from '../explorer/creative.js';
import { openCreative, worlds, sample, CREATIVE_KEY } from './creative/create.js';
import { townPicture, postcard } from './creative/photo.js';
```

## 2. `../game.js`: the calls, for the builder of the ending (plan, sections 3.4, 6 and 7.6)

`looks` is the list of six looks in `ecogame.postcard.v1`, each `{ pick, …marks()[level] }`.
```js
const invitePicture = () => townPicture({ ...sample([]), view: 'above', w: 800, h: 450 });       // or 'rewards/invite.jpg'
const creative = async (replayed) => { document.body.classList.remove('home'); const fresh = replayed && hasWorld(CREATIVE_KEY) ? await askReplaceWorld(worlds({ look: looks })) : false;
  return new Promise((onLeave) => openCreative({ look: looks, fresh, picture: invitePicture(), onLeave })); };   // then put the page's own scene on the stage, with dusk() or home()
const nowRewards = () => ({ ...REWARDS, picture: postcard(looks) });
```
`openCreative()` brings its own round map button and its own small buttons, and takes them away when it is left.

## 3. `../town.js`: no edit is needed

`makeTown({ … })` followed by `const d = dresser(town, dusk); looks.forEach((l, i) => d.dress(i, l));` from `./creative/look.js` shows the child's plans and colours. It needs all six places built, so it fits the finished town and not the map with empty plots. The map of an unfinished town still needs section 2 of the plan in `town.js`.

## 4. `games/ecotown/build.mjs`: the files on the site

Old:
```js
  want.push('concepts/game/music.js', ...dirFiles('concepts/game/music', (f) => f.endsWith('.mp3'))); // each level's background music (served from KV, see worker/deploy.mjs)
```
New:
```js
  want.push('concepts/game/music.js', ...dirFiles('concepts/game/music', (f) => f.endsWith('.mp3'))); // each level's background music (served from KV, see worker/deploy.mjs)
  want.push(...dirFiles('concepts/game/creative', (f) => /\.(js|css)$/.test(f) && f !== 'check-page.js')); // Eco Town's creative play
```
The folder `concepts/explorer` must be on the site too; that edit belongs to `explorer/PENDING-EDITS.md`.

## 5. `explorer/explorer.css`: a canvas given as a picture

`.view canvas` in `level-kit/kit.css` lays every canvas over the whole picture, also one that stands in a shared sheet, so the invitation, the two worlds and the postcard lost their frames. `create.css` holds the repair for now. The shared place for it is below; then the last rule of `create.css` can go.

Old:
```css
/* the discovery glass is out of sight during the creative play, the debrief, the questions and the reveal */
```
New:
```css
.view .ms-invite-pic > canvas, .view .ms-world-pic > canvas, .view .ms-front .paper > canvas, .view .ms-back .fact-pic > canvas { position: static; inset: auto; }   /* over .view canvas of the kit */
/* the discovery glass is out of sight during the creative play, the debrief, the questions and the reveal */
```
