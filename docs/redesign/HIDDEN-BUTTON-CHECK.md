# Check for buttons pushed out of place by the shared button style (21 Dec 2026)

This is a check only. No game code was changed and nothing was committed. The scripts and pictures are in the helper's scratch folder, `/tmp/claude-0/s/592108243613/scratchpad/btncheck/`.

## What the clash is

The level kit's sheet `docs/redesign/concepts/level-kit/press.css` has this rule on line 14:

`.btn, .word, button.tok, .sw, .gap.pick, .press-corner-btn { position: relative; }`

It gives every kit button a box of its own for the shine. Each part of that selector is weak (one class, or one class and one element name, or two classes for `.gap.pick`), but on a page whose `<html>` element has the attribute `data-press-kit`, the kit's `shell.js` adds `press.css` to the page with JavaScript (line 13 of `level-kit/shell.js`). That puts it after every stylesheet that the page names in its own HTML, including the level's `level.css`. When a level places a button with a rule of the same weight, such as `.sc-on { position: absolute; ... }` on a button whose classes are `btn sun sc-on`, the two rules are equal in weight and the later one wins, so the button becomes `position: relative`. Its `left`, `right` and `top` then move it from where it would sit in the normal flow of the page instead of from the edge of its layer, which is how the Juno button in Surprise Countdown ended up mostly off the left edge of the screen.

On the pages of Impossible Inventions, Smart Port and Rescue Crew that name `press.css` in their HTML instead, `press.css` comes before `level.css`, so a level rule of equal weight wins there. Only a level rule that is weaker than the shared one loses on those pages (for example one class against `button.tok`).

I looked for every other shared rule that sets `position` on buttons or other pressable things. There is no other one. `pressable/pressable.css` does not set it on the pressable thing itself. `pressable/pressable.js` sets `position: relative` on the element itself only when the element's computed position is `static` at the moment it is marked (line 13, `ensurePosition`), so it never overrides a level rule that is already in force. The sheets of the debrief, discovery, instruct and world modules, `docs/redesign/ui/tokens.css`, `level-kit/kit.css`, and each game's own shared sheets (Sky Routes `press/press.css`, Robot Farm `farm/click.css`, Power City `city/click.css`, City Streets `game/click.css` and the others) set no position on buttons.

## How I looked

First I read the code. A script listed every rule in every stylesheet of the twelve games and the shared modules that sets `position: absolute` or `position: fixed`, and kept those whose last part names a class that the same folder's JavaScript puts on a kit button (through `btn(label, 'classes')`, a `className` or a `class="..."` that includes `btn`, `word`, `tok` or `sw`). I compared the weight of each with the shared rule and the order in which the page loads the sheets.

Then I checked in the browser. A small test that runs inside the page looks at every button and every pressable thing, finds every stylesheet rule that matches it and says `absolute` or `fixed`, and reports any such element whose computed position is something else. For each one it also measures where the element would sit if the level's rule had won. I opened all 98 pages of the twelve games (every level page and every joined game, Eco Town's `game/`, `trial/` and the five pages in `levels/`) one after another at 1280 by 720 and ran the test on each once it had loaded. All 98 loaded without page errors. This catches every button that a level makes when it loads, including the ones it keeps hidden until a later step, because most levels make their buttons at the start and only show them later. It does not catch a button that a level makes only at a later step, so for those I rely on the reading of the code above, and I opened two later steps by their `?at=` addresses.

## Results, game by game

**Eco Town** (`game/`, `trial/`, `levels/`): none found.

**City Streets:** none found. The one button that once had this fault, "homeNext", was already repaired with an id selector (`city-streets/game/game.css` line 51), which is heavier than the shared rule.

**Sky Routes:** none found. Its pages do not load the kit's `press.css`.

**Robot Farm:** none found. Its pages do not load the kit's `press.css`.

**Wildlife Detective:** none found. Its pages do not load the kit's `press.css`.

**Power City:** none found. Its pages do not load the kit's `press.css`.

**Festival Frenzy:** none found. The rule `.ruleboard .plates .btn.on { position: relative }` in `festival-frenzy/levels/5-fake-out/level.css` line 135 sets relative on purpose and moves nothing out of place.

**Impossible Inventions:** none found. The absolutely placed buttons in Idea Storm (`.ii-tab`) and Crash Test (`.ct-handle`) are not kit buttons, so the shared rule does not reach them.

**Operation Surprise:** the known fault in Surprise Countdown, and it is repaired. The rule `.sc-on` (`operation-surprise/levels/5-surprise-countdown/level.css` line 75) still loses to the shared rule, but `level.js` line 451 now sets the position on the element itself. Opened at `?at=hide`, the button "Lights down. Everyone hide!" has the computed position `absolute` and sits at left 941, top 150, width 323, height 56, which ends 16 pixels from the right edge as intended. Picture: `/tmp/claude-0/s/592108243613/scratchpad/btncheck/shots/os5-hide.jpg`. Nothing else was found in this game.

**Smart Port:** none found.

**Rescue Crew:** none found. The buttons "Send" (`.rc-send`, Triage Desk `level.css` line 70), "Go lower" (`.sd-lower`) and the photo button (`.sd-photo`) in Search Drone, and the start buttons (`.rb-start`) in Resource Board are placed by one class each, the same weight as the shared rule, but these level pages name `press.css` in their HTML before `level.css`, so the level wins. The browser test confirmed that all of them are `absolute`.

**Rocket Base:** one fault, in T-Minus 60, proved in the browser.

- The element is the "Fix it now" button, one for each of the five stations. It is made in `rocket-base/levels/5-t-minus-60/level.js` line 229 with the classes `btn tm-y tm-fix tm-d`, and `placeDesign` (line 107, called on line 269) gives it `left`, `top` and a scale beside the station's name.
- The level places it with `.tm-d { position: absolute; left: 0; top: 0; }` (`level.css` line 11) and `.tm-fix { position: absolute; ... }` (`level.css` line 124). Both are one class, the same weight as the shared `.btn` rule, and all Rocket Base level pages have `data-press-kit`, so `press.css` comes last and wins. The browser test reads the computed position of all five as `relative`.
- When only one "Fix it now" is showing, it happens to sit in the right place, because it is then the only button in the layer's normal flow, at the layer's top left corner, so its offsets give the same place as absolute placement would. Opened at `?at=not-ready`, Priya's button sits at left 466, top 348, exactly where it should. Picture: `/tmp/claude-0/s/592108243613/scratchpad/btncheck/shots/rocket-base_levels_5-t-minus-60_index_html_at_not-ready.jpg`.
- When two stations say No-Go in the same poll, both buttons are in the flow, side by side, and the second is pushed to the right by the width of the first. This happens in real play when a child's earlier levels left both an engine that was not clean (Gus) and a loose part (Priya), because `readyNow` (line 122) makes each of those stations No-Go and nothing stops the child from asking the second station while the first "Fix it now" is still showing. I opened `?at=not-ready` and showed Gus's button as well. Gus's button sits where it should (left 358, top 344), but Priya's button should sit at left 466 and actually sits at left 592, 126 pixels to the right, on top of the crew screen and away from Priya. Picture: `/tmp/claude-0/s/592108243613/scratchpad/btncheck/shots/tm60-two-fix.jpg`. A third No-Go would push the third button further still.
- The other absolutely placed buttons in T-Minus 60 are safe: `.btn.tm-takeback` (line 108) has two classes, and `.tm-desk .tm-main` and `.tm-desk .tm-balloon` (lines 122 and 123) have two classes each, so they outweigh the shared rule. The browser test agrees.

## The smallest repairs

For T-Minus 60, the smallest repair is to make the level's rule heavier than the shared one, in the same way as line 108 of the same file: change the selector `.tm-fix` on line 124 of `rocket-base/levels/5-t-minus-60/level.css` to `.btn.tm-fix`. It then has two classes and wins over `.btn` whatever the order. Another repair of the same size is to add `position: 'absolute'` to the style that `placeDesign` sets, as was done in Surprise Countdown, but that function also places things that are not buttons, so the change to the selector is the narrower one. After either repair, opening `?at=not-ready` and showing a second "Fix it now" should give both buttons the computed position `absolute`, with Priya's button at left 466.

For Surprise Countdown nothing more is needed. If the inline style on `level.js` line 451 is ever removed, the rule on `level.css` line 75 would need the same kind of change (`.btn.sc-on`).

A repair that would remove the whole kind of fault in every game is to wrap the shared selector in `:where(...)` on line 14 of `level-kit/press.css`, which gives it no weight, so that any level rule that sets a position wins. That is a change to the shared kit, which I may not make, and it could move other buttons that today rely on the shared rule, so it would need its own check of all twelve games before anyone decides on it.

## Limits of this check

The browser test saw every button that exists when each page has loaded, and the two later steps named above. A kit button that a level creates only at a later step, with a class that is put on it by a variable rather than written out in the code, would not have been seen by either the reading of the code or the browser test. The reading of the code found no such case, but it cannot rule it out completely. Sizes other than 1280 by 720 were not opened; the fault in T-Minus 60 does not depend on the screen size, because it comes from the order of the stylesheets.

## Repaired on 22 December 2026

The rule on line 124 of `rocket-base/levels/5-t-minus-60/level.css` is now `.btn.tm-fix`. With two "Fix it now" buttons showing, each sits under its own person. The pictures before and after are in `docs/redesign/hidden-button-check/`.
