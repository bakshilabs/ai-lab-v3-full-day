# Pressable effects and plain words: the shared helper for every game

This folder carries out the standard in `docs/redesign/CLICKABLE-AND-CLUTTER.md` (owner, 7 December 2026) in a form that any game can use. It was made for the click sample of the Eco Town level Land (`../click-sample/`), which uses it, and the owner then asked for the same revisions in all games.

It has two files that a game loads, a demo page, and pictures that show the effects.

- `pressable.css` gives the waiting effects of things that can be pressed, and the plain look of things that only tell.
- `pressable.js` marks things, keeps the marks up to date, draws the sparkles, and makes the opening title, the corner button and the effects on pressable things in a three.js picture.
- `demo.html` is a tiny page that uses every piece. Its words are placeholders for the demo only.
- `strip-demo-buttons.jpg` and `strip-demo-3d.jpg` are twelve frames, a third of a second apart, of the buttons and of two pressable places in a 3D picture. `strip-demo.jpg` is the whole demo page. `strip.mjs` makes such strips.

Neither file depends on anything else. There is no library, no game kit and no build step. `pressable.js` is an ES module. The three.js helper is handed the game's own `THREE`, so it uses whatever copy of three.js the game already loads. Paths are relative only. Nothing in the folder is made or checked for phones.

## What the effects are

While a pressable thing waits, before the pointer is anywhere near it, it has all of these at once: a glow that breathes about every two seconds, a band of light that sweeps across its face every few seconds, a small hop and wobble every few seconds, and small stars that appear and fade round its edge. Neighbours are never in step, because each thing is given its own place in each movement when it is first marked.

The one thing the child most probably wants next has all of these stronger, and a ring that grows outward from it and fades, again and again.

Under the pointer a thing lifts and grows a little, and on a press it sinks. These are extra. The game keeps its own sound on a press.

The effects stop the moment a thing can no longer be pressed. Nothing that cannot be pressed has any of them.

## How a builder uses it

### 1. Load the two files

Add the stylesheet after the game's own styles, and import what you need from the module.

```html
<link rel="stylesheet" href="pressable/pressable.css">
<script type="module">
  import { watchPressable, markPressable, sparkle, showTitle, cornerButton, makeLures } from './pressable/pressable.js';
</script>
```

If a game must be published as one self-contained folder, copy the two files into it, as `../click-sample/pressable/` does.

### 2. Keep the game's own look of a button

`pressable.css` changes no layout, size, fill, border or box shadow. The game keeps its own yellow fill, dark edge and hard shadow for everything that can be pressed, and no yellow fill for anything else. The effects use only `filter`, `outline`, the separate `translate`, `rotate` and `scale` properties, and `::after`.

Three things to know:

- The shine is drawn with `::after`. A pressable thing is given `position: relative` if it has no position of its own. If an element already uses `::after` for something else, add `data-press-shine="no"` to it, or put the mark on a wrapper.
- The ring of the next press is an animated `outline`, so a game's own outline on that element is covered while the effect runs.
- If the game gives its own buttons an `animation`, `filter` or hover `transform` with a more specific selector, remove it, or the game's rule wins over the effects.

### 3. Mark the pressable things

The simplest way is to let `watchPressable` find them. Give it a CSS selector for everything that can be pressed, a selector for the most likely next press, and, if needed, a test for things that match but cannot be pressed now.

```js
watchPressable({
  press: '.btn, .word, .tile',                    // everything that can be pressed
  next: '.btn.primary',                           // the most likely next press (one or a few)
  off: (el) => el.classList.contains('chosen'),   // matches, but cannot be pressed now
});
```

It marks each thing with `data-press="wait"`, `data-press="next"` or `data-press="off"`, looks again whenever the page changes and four times a second, and draws the sparkles. A thing that is disabled, hidden, or has `aria-disabled="true"` is off without being named. It gives back `{ update, stop }`.

To mark one thing by hand, call `markPressable(el, 'wait')`, `markPressable(el, 'next')` or `markPressable(el, 'off')`, or write the attribute in the HTML. Hand-marked things outside the `press` selector are not looked at again, so mark them off yourself when they can no longer be pressed.

Choosing the next press is the game's decision, made from its own flow. A good rule is the button that moves the story on. When the child must choose between equal answers (three plans, say), all of the answers are the next press, so the game never leans the child towards one of them.

A thing that cannot be pressed yet should not be shown as a faded button. Hide it until it can be pressed, for example with `.btn:disabled { visibility: hidden; }`.

### 4. Make the told-only things plain

Add `data-told` to anything that only tells (a title, a label, a counter, a heading, a result line, Florence's sentence). It loses its outline, pill, box, shadow and fill. Add `data-told="picture"` instead when the words sit straight on the 3D picture: they then get a soft pale halo behind the letters, so that they can be read. A card that the child reads may keep a pale paper ground, but no yellow, no dark edge and no button shadow; that is the game's own style.

### 5. The opening title

`showTitle(into, small, big, ms = 3000)` shows the level's title as plain words at the top of `into` (the element that holds the picture, which needs a position) and fades it after `ms` milliseconds. The time is counted from when the page has loaded and drawn twice, so that a slow first load does not use it up. Call it when a level starts. The title of every step that used to sit in a bar at the top is no longer needed, because Florence says what is happening.

### 6. The corner button

`cornerButton({ into, where, items, buttonClass, label, closeAfter })` folds the small controls (sound, music, map, start page) into one round button in the top left corner of `into`. A click opens it; it closes by itself after `closeAfter` milliseconds (five seconds by default) without the pointer on it, and at once on a click anywhere else.

```js
cornerButton({
  into: document.getElementById('view'),
  where: ['Land', 'Eco Town'],                         // optional plain words: the level and the town
  buttonClass: 'btn',                                  // the game's own class for a yellow button
  label: 'Eco Town: Land',                             // what a screen reader says for the round button
  items: [{ text: () => (musicOn() ? 'Music on' : 'Music off'), press: () => setMusic(!musicOn()) }],
});
```

Each item's `text` is a function, so that its words can change after a press. The words are the game's own; this helper writes none.

### 7. Pressable things in a three.js picture

A place, a crate or an animal that can be pressed in the 3D picture gets a lure: a yellow ring on the ground that pulses outward and fades, a steady ring that breathes, a soft beam of light above it that breathes, and sparkles. The ring is the only yellow in the picture, so take any other plain yellow out of the scene where you can.

```js
const lures = makeLures(THREE, camera, canvas);
const l = lures.add(scene, { x, y, z, r: 1.9, beam: 2.6, can: () => placeIsFree });   // r: radius of the ring; beam: height, 0 for none
// once per frame, with the time in seconds and the lure under the pointer (or null), which then grows a little:
lures.tick(seconds, hoveredLure);
```

A lure is shown only while `can()` is true, so it stops the moment the thing can no longer be pressed. `small: true` gives a quieter lure, for a thing that can be pressed but is not the main target (in Land, a home that can be taken back). A lure handles no clicks: the game keeps its own way of tapping things, and only tells `tick` which lure is under the pointer if it wants the lure to grow. `lures.remove(l)` takes one away.

Toys (things that only wobble or make a sound when touched) never get a lure, a ring or any other effect.

### 8. Check it

Run the game's own play script after adding the effects. Because every pressable thing now moves while it waits, a Playwright `click()` waits for it to stop moving and never presses it. Press with `{ force: true }` after waiting until the button is enabled and shown, as `../click-sample/record.mjs` does.

To make a strip of twelve frames a third of a second apart from any page under `docs/redesign`:

```
node docs/redesign/concepts/pressable/strip.mjs <page path under docs/redesign> <out.jpg> [width height] [wait ms] [crop x,y,w,h]
```

## What this folder does not decide

The words, the choice of the next press, which controls go into the corner button, and the game's own colours and sounds all belong to each game. The folder respects the owner's rules: yellow only for what can be pressed, mouse only, laptop and computer screens only. Under `prefers-reduced-motion` the movements slow down but do not stop; the owner has not been asked about this.

## Changes since the first strips (7 December 2026)

Every exported name and every data attribute still works as described above. These are the changes, in order.

- The sparkles are larger (20 pixels, and 28 for the next press) and a stronger gold, because the first ones were hard to see.
- The beam of a 3D lure is softer and no longer adds light, because fourteen strong beams in the Land play break hid the ground the child has to judge. The ring and the sparkles are unchanged.
- The opening title counts its three seconds from when the page has loaded and drawn twice.
- A thing with the attribute `data-press-own` is left alone by `watchPressable`. The corner button uses it, so that a game's press selector (for example `.btn`) does not turn the corner button's effects back on while its menu is open.
- `watchPressable` now treats a disabled button as one that cannot be pressed, so its effects stop without each game having to say so in `off` (added when Eco Town's questions were revised, because an answer that has been tried is disabled but still shown).
- `makeLures` reads a lure's `small` every frame, so a game may change it after `add` (Eco Town's map makes the lure of the place that comes next the strongest and the others quieter as the next place changes). This was already true of the code; it is now promised.
- The shine is softer (half white at its brightest, and a narrower band), because at its peak the stronger shine washed out the words on a button for a moment (seen on Getting around's "Bridge" tool).

## Changed on 8 December 2026 (owner)

The glow, the hop and the sparkles round waiting buttons are gone. `data-press="next"` now draws a turning outline with `::before` (add `data-press-ring="no"` where `::before` is taken or the element clips its outside; it then gets a plain white outline that steps outward). `data-press="wait"` stays still with a quiet shine. `data-told="picture"` and the opening title are white words with a thin dark edge. `cornerButton({ map })` makes one round map button with no list. The sentences above that describe glow, hop and sparkles describe the look before this change. See the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`.

## Changed on 12 December 2026 (owner: no menu, one round button that always means "up one map")

`cornerButton({ map })` takes two more options, from section 3.5 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md`. A call without them behaves as before.

- `icon`: `'map'` (the default, a folded map: in a level, back to the game's map), `'world'` (a globe: on a game's map, to the world map) or `'home'` (a house: on the world map, to the AI Lab start page).
- `says`: the words that appear to the button's right while the pointer is on it (or while it has keyboard focus), white with a thin dark edge and no box (`.press-says`, which carries `data-told="picture"`). They stand outside the button's box, so they never catch a click.

`.press-corner[hidden]` now hides the button, so a game can hide its globe while a level plays by setting `hidden`. The button is the same in all six games and on the world map: 48 pixels across, 14 pixels from the top and the left, the game's own yellow raised class, still (never the turning outline). The new words are listed in `NEW-WORDS.md`. `round-button.mjs` is the check of section 3.6: it presses the button with the mouse in every game and takes the pictures in `pictures/round-button/`.
