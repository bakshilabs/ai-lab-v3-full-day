// Power City's own use of the shared pressable effects (docs/redesign/CLICKABLE-AND-CLUTTER.md; ../../pressable/, used unchanged). Each level's page
// loads ./click.css and calls clickLevel() once, after its own level.js. CLICK-AUDIT.md lists what is marked in each level and why.
//
//   clickLevel({ press, pick, next, off })
//     press  a CSS selector for the level's own things that can be pressed (rings, plates, cards), added to the kit's buttons
//     pick   the things in the picture that may be the next press when no yellow button in the band is waiting; one of them is "next" only when it
//            is the only one that can be pressed, because where the child chooses between equal things none is marked (owner, 8 Dec 2026: only
//            one thing on a screen has the turning outline, and it must not lean the child towards a choice)
//     next   more things that are the next press when exactly one of them can be pressed and no yellow button in the band waits
//     off    optional: true for a thing that matches but cannot be pressed now
//
// It marks them (watchPressable), shows the level's title as plain words for three seconds (showTitle), and leaves everything else to the level.
// At most ONE thing on a screen is "next" (the class pc-next, set four times a second).
import { watchPressable, showTitle } from '../../pressable/pressable.js';

// the kit's own pressable things: the buttons, the word buttons, the parts, the gaps of the sentence, the colour swatches, a plate that can be tapped,
// and the Mission Debrief's cards and answers
const KIT = 'button.btn, .word, button.tok, .gap, .sw, .plate.tap, .dq-card:not(.is-empty), .dq-ans';
// the yellow buttons of the band: the first of them that waits is the next press
const BAND_NEXT = '.tray .btn.sun, .tray .btn.big, #act .btn.sun, .col .btn.sun, .col .btn.big';
// a thing is off while it says so by a class, while something round it is off or put away, or while it does not take the pointer
const OFF_CLASS = '.off, .used, .drag, .held, .gone, .is-other, .is-off, .is-meant, :disabled';
const OFF_ROUND = '.off, .fin, .away, [hidden], .gone';
// things whose own ::before is taken: the shared turning outline would clash with it, so they get the shared plain outline instead
const RING_NO = '.plate.tap, .btn.gsw';

//     notNext  optional: yellow buttons of the band that are never the next press (Blackout Challenge's "Look out of the ... window", a way to look
//              round, while Florence asks the child to click the places)
//     title    optional: false when the level shows its title itself at a later moment (the opening, proud plan item 3: not over the world map)
// shared instruction pages (concepts/instruct/): nothing in the picture can be pressed while pages show; on a tryIt page only the practice thing
const instructOff = (el) => { const m = document.body.dataset.instruct; if (!m || el.closest('.band, .press-corner')) return false;
  return m === 'on' || (m === 'try' && !el.closest('[data-instruct-try]')); };

export function clickLevel({ press = '', pick = '', next = '', off = () => false, notNext = '', title: wantTitle = true } = {}) {
  const all = [KIT, press].filter(Boolean).join(', ');
  const isOff = (el) => el.matches(OFF_CLASS) || (el.parentElement && el.parentElement.closest(OFF_ROUND)) || getComputedStyle(el).pointerEvents === 'none' || off(el) || instructOff(el);
  const waiting = (sel) => (sel ? [...document.querySelectorAll(sel)].filter((el) => { const r = el.getBoundingClientRect(); const st = getComputedStyle(el);
    return r.width > 2 && !el.disabled && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !isOff(el); }) : []);
  const tick = () => {
    document.querySelectorAll(RING_NO).forEach((el) => { if (el.dataset.pressRing !== 'no') el.dataset.pressRing = 'no'; });
    const band = waiting(BAND_NEXT).filter((el) => !(notNext && el.matches(notNext))), more = waiting(next), picks = waiting(pick);
    // the first yellow button of the band; otherwise the one extra thing; otherwise the one thing to pick; otherwise nothing
    const one = band[0] || (more.length === 1 ? more[0] : null) || (!more.length && picks.length === 1 ? picks[0] : null);
    document.querySelectorAll('.pc-next').forEach((el) => { if (el !== one) el.classList.remove('pc-next'); }); if (one) one.classList.add('pc-next'); };
  tick(); setInterval(tick, 250);
  const w = watchPressable({ press: all, next: '.pc-next', off: isOff });
  // the title of the level, as plain words for three seconds: the town above, the level below (the words the level gave its corner chip)
  const title = () => { const t = document.getElementById('chipT'), l = document.getElementById('chipL'), v = document.getElementById('view'); if (!v || !l || !l.textContent.trim()) return false; showTitle(v, t ? t.textContent : '', l.textContent); return true; };
  let n = 0; const tryTitle = () => { if (!title() && ++n < 40) setTimeout(tryTitle, 100); }; if (wantTitle) tryTitle();
  return w; }
