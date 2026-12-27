# The edits to existing files that Game 0 waits for

Game 0 is complete in this folder, and nothing outside it has been changed. The edits below connect it. They need step 1 of the shared Explorer code on the built site, so make the edits of `../explorer/PENDING-EDITS.md` first or together with these.

`node docs/redesign/concepts/start-here/apply-pending.mjs --check` says whether every old text still fits, and changes nothing. Without `--check` it makes all the edits or none. `node docs/redesign/concepts/start-here/map-check.mjs` and `offer-check.mjs` in this folder prove these edits in a browser without making them.

An empty "Old" means that the file is new.

## Edit 1: `docs/redesign/concepts/explorer/start-here.js`

The plan gives the offer to every game under this name. The code stays with Game 0.

Old:

~~~js
~~~

New:

~~~js
// start-here.js: the offer of Game 0 to a new player (docs/redesign/PART-2-SHARED-PLAN.md, section 7.3). The code is kept with Game 0 itself, in ../start-here/offer.js.
//   import { offerStartHere } from '../../explorer/start-here.js';
//   await offerStartHere({ name: 'Robot Farm', then: location.href });   // before the title beat; it gives back at once when there is nothing to offer
export { offerStartHere, startHereUrl } from '../start-here/offer.js';
~~~

## Edit 2: `docs/redesign/concepts/world/world-map.js`

The small sign to Game 0 on the map of Earth (builder F's file).

Old:

~~~js
import { WORDS as W } from './words.js';

const clamp
~~~

New:

~~~js
import { WORDS as W } from './words.js';
import { word } from '../explorer/words.js';

const clamp
~~~

## Edit 3: `docs/redesign/concepts/world/world-map.js`

Its place was proved with `../start-here/map-check.mjs` in the three chapter states at both laptop sizes.

Old:

~~~js
// ---- the ribbon, the movers and the clouds, drawn at once (no cloud sequence here) -----------------------------------------------------------------
~~~

New:

~~~js
// ---- the way to Game 0, "Start here": a small yellow board on a post with a flag, on the grass at the lower left. It can always be pressed and never has the travelling outline ------
const INTRO_AT = [CH3 ? -455 : CH2 ? -440 : -392, 0, 180];
const intro = plate(s, '', INTRO_AT, 'town wsign nonum intro'); intro.el.innerHTML = `<i class="in-flag" aria-hidden="true"></i><span>${word('W-starthere-name')}</span><i class="in-post" aria-hidden="true"></i>`;
intro.el.dataset.pressable = ''; intro.el.setAttribute('role', 'button'); intro.el.onclick = () => { if (going) return; going = true; const url = new URL('../start-here/index.html', location.href).href; window.world.went = url; if (!QS.has('nogo')) location.href = url; };

// ---- the ribbon, the movers and the clouds, drawn at once (no cloud sequence here) -----------------------------------------------------------------
~~~

## Edit 4: `docs/redesign/concepts/world/world-map.js`

The sign goes out of sight with the others when the camera dives.

Old:

~~~js
for (const p of [...Object.values(signs), ...(k3
~~~

New:

~~~js
for (const p of [...Object.values(signs), intro, ...(k3
~~~

## Edit 5: `docs/redesign/concepts/world/world-map.css`

Old:

~~~css
/* the round house button and the words beside it under the pointer come from ../pressable/ (cornerButton with icon 'home' and says) */
~~~

New:

~~~css
/* the sign to Game 0: a small board on a post with a flag. It is a yellow button like the other signs, and always still */
.plates .plate.wsign.intro { pointer-events: auto; cursor: pointer; margin-top: -22px; padding: 6px 13px 7px; font-size: 16px; background-color: var(--ui-sun); border: 3px solid var(--ui-ink); border-radius: 8px; box-shadow: 0 4px 0 var(--ui-ink); color: var(--ui-ink); text-shadow: none; }
.plates .plate.wsign.intro:hover { background-color: #ffdc78; }
.wsign.intro .in-post { position: absolute; left: 50%; top: calc(100% + 3px); width: 7px; height: 22px; margin-left: -3px; background: var(--ui-ink); }
.wsign.intro .in-flag { position: absolute; right: 12px; bottom: calc(100% + 2px); width: 3px; height: 20px; background: var(--ui-ink); } .wsign.intro .in-flag::after { content: ''; position: absolute; left: 3px; top: 0; border: 6px solid transparent; border-left: 14px solid #c8372e; border-right: 0; }

/* the round house button and the words beside it under the pointer come from ../pressable/ (cornerButton with icon 'home' and says) */
~~~

## Edit 6: `games/ecotown/build.mjs`

The built site gains Game 0 (builder G's file). Its music, `concepts/game/music.js` and `concepts/game/music/summer-park.mp3`, is already copied by the lines for `concepts/game/`, so nothing more is needed for it. `concepts/explorer/` is copied by the last edit of `../explorer/PENDING-EDITS.md`.

Old:

~~~js
  for (const d of ['instruct', 'discovery']) want.push(
~~~

New:

~~~js
  want.push(...dirFiles('concepts/start-here', (f) => (/\.(js|css|jpg)$/.test(f) || f === 'index.html')));   // Game 0, "Start here": the check scripts, the demonstration page and the pictures stay out
  for (const d of ['instruct', 'discovery']) want.push(
~~~

## Edit 7: `games/ecotown/game/js/hub.js`

The start page (builder G's file): an address with `?start-here` opens Game 0 at once, and the page reads the player's flag. The card is the "Next" card while Game 0 is neither done nor skipped and nothing has been started.

Old:

~~~js
const chapHead = (p) =>
~~~

New:

~~~js
// Game 0, "Start here" (docs/redesign/PART-2-SHARED-PLAN.md, section 7.3). Its words are W-starthere-name and W-sh-card of docs/redesign/concepts/explorer/WORDS-WRITTEN.md
const INTRO = 'eco-town/concepts/start-here/index.html'; if (new URLSearchParams(location.search).has('start-here')) location.replace(INTRO);
let intro = null; try { intro = (JSON.parse(localStorage.getItem('explorer.v1') || 'null') || {}).startHere || null; } catch { /* storage off: not done */ }
const introNext = !intro && PARTS.every((p) => P[p.id] === 'new' || P[p.id] === 'soon'); if (introNext) P.next = null;
const introCard = `<section class="chapter" data-shot="town"><a class="card part nonum${introNext ? ' next' : ''}${intro === 'done' ? ' done' : ''}" data-part="start" href="${INTRO}">
  <span class="nexttag">Next</span><img class="intro" src="img/home/start-here.webp" alt="" width="800" height="450"><h3>Start here</h3><div class="more"><div><p>Meet Florence and find out how to work with an AI, in five minutes.</p></div></div>
  <div class="row2"><span class="state ${intro === 'done' ? 'done' : 'new'}" data-state="start">${LABEL[intro === 'done' ? 'done' : 'new']}</span><span class="arrow" aria-hidden="true">→</span></div></a></section>`;

const chapHead = (p) =>
~~~

## Edit 8: `games/ecotown/game/js/hub.js`

Old:

~~~js
document.querySelector('[data-parts]').innerHTML = PARTS.map(
~~~

New:

~~~js
document.querySelector('[data-parts]').innerHTML = introCard + PARTS.map(
~~~

## Edit 9: `games/ecotown/game/start.html`

Old:

~~~css
  .part.nonum h3, .part.nonum .time { grid-column: 1 / -1; }
~~~

New:

~~~css
  .part.nonum h3, .part.nonum .time { grid-column: 1 / -1; }
  .part .intro { grid-column: 1 / -1; display: block; width: 100%; height: auto; border-radius: 16px; margin-bottom: 18px; }   /* the picture of Game 0's card */
~~~

## Edit 10: `docs/redesign/concepts/explorer/words.js`

The two sentences of the proud plan (Builder A's files). Until this is made, `words.js` in this folder holds them and `../explorer/words-check.mjs` says that it does not know the two ids.

Old:

~~~js
'W-sh-clue', 'W-sh-ask-2',
~~~

New:

~~~js
'W-sh-clue', 'W-sh-clue-f', 'W-sh-chosen', 'W-sh-ask-2',
~~~

## Edit 11: `docs/redesign/concepts/explorer/words-written.js`

Old:

~~~js
  'W-sh-decide': 
~~~

New:

~~~js
  'W-sh-clue-f': 'That is a clue. Gran has just told us something that nobody had told me before, and now we can use it.',
  'W-sh-chosen': 'You, a person, chose where the swing should go, and now the family is enjoying the park.',
  'W-sh-decide': 
~~~

## One new picture for the start page

The start page is open to everyone, while the games' folder needs a join code, so the card's picture must be in the start page's own folder: copy `docs/redesign/concepts/start-here/offer.webp` to `games/ecotown/game/img/home/start-here.webp`. `apply-pending.mjs` does this too.

## Calls that other builders make

- Every joined game's page, before its title beat (builder H and the older games' builders): `await offerStartHere({ name: '<the mission>', then: location.href });` from `../../explorer/start-here.js`.
- The Passport's cover strip (builder F): its small button opens `../start-here/index.html`, with `?then=` holding the address of the map it was pressed on.
