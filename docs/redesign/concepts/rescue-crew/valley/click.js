// What can be pressed in Rescue Crew (DIRECTION.md section 12; docs/redesign/CLICKABLE-AND-CLUTTER.md, whose last section wins; the shared
// ../../pressable/ used unchanged). Each level's page loads ./click.css and calls clickLevel() once, after its own page is built.
//
//   clickLevel({ press, pick, next, off, notNext, title })
//     press    a CSS selector for the level's own things that can be pressed, added to the kit's buttons and the game's openable paper
//     pick     things that may be the next press when no yellow button in the band waits; one of them is "next" only when it is the only one
//              that can be pressed, because where the child chooses between equal things (the five flags, the six telephones, the three
//              answers to a slip) none is marked and Florence's sentence says what to click
//     next     more things that are the next press when exactly one of them can be pressed and no yellow button in the band waits
//     off      optional: (el) => true for a thing that matches but cannot be pressed now
//     notNext  optional: yellow buttons of the band that are never the next press (the three answers "Go ahead", "Look first", "Change it")
//     title    optional: [town, level] shown as plain white words beside the round map button for three seconds, or false
//
// It marks them (watchPressable), keeps at most ONE thing on the screen "next" (the class pc-next, set four times a second), and carries the
// instruct module's rule: while instruction pages show, nothing in the picture can be pressed except the round map button, and on a tryIt page
// only the practice thing ([data-instruct-try]) and anything marked [data-instruct-free].
import { watchPressable, showTitle } from '../../pressable/pressable.js';

// the kit's pressable things, the Mission Debrief's cards and answers, and this game's paper that can be opened
const KIT = 'button.btn, .word, button.tok, .gap, .sw, .plate.tap, .dq-card:not(.is-empty), .dq-ans, .rc-openable, [data-rc-press]';
// the yellow buttons of the band: the first of them that waits is the next press
const BAND_NEXT = '.tray .btn.sun, .tray .btn.big, #act .btn.sun, .col .btn.sun, .col .btn.big';
// the three answers a commander can give are equal choices and never the next press
const ANSWERS = '[data-answer]';
const OFF_CLASS = '.off, .used, .drag, .held, .gone, .is-other, .is-off, .is-meant, :disabled';
const OFF_ROUND = '.off, .fin, .away, [hidden], .gone';
const RING_NO = '.plate.tap, .btn.gsw, .rc-openable';

export const instructOff = (el) => { const m = document.body.dataset.instruct; if (!m || el.closest('.band, .press-corner, [data-instruct-free]')) return false;
  return m === 'on' || (m === 'try' && !el.closest('[data-instruct-try]')); };
// for the 3D picture: a level wraps each hitBox's can() with this, so that nothing in the picture can be pressed while pages show
export const canNow = (can) => () => !document.body.dataset.instruct && can();

// after a great moment nothing on the page is marked as the next press for a while; the level hides its yellow rings for the same time (body[data-rc-quiet])
let quietTimer = 0;
export const quietFor = (sec) => { clearTimeout(quietTimer); document.body.dataset.rcQuiet = ''; document.querySelectorAll('.pc-next').forEach((el) => el.classList.remove('pc-next')); if (sec < Infinity) quietTimer = setTimeout(() => { delete document.body.dataset.rcQuiet; }, sec * 1000); };
export function clickLevel({ press = '', pick = '', next = '', off = () => false, notNext = '', title = false } = {}) {
  const all = [KIT, press].filter(Boolean).join(', ');
  const isOff = (el) => el.matches(OFF_CLASS) || (el.parentElement && el.parentElement.closest(OFF_ROUND)) || getComputedStyle(el).pointerEvents === 'none' || off(el) || instructOff(el);
  const waiting = (sel) => (sel ? [...document.querySelectorAll(sel)].filter((el) => { const r = el.getBoundingClientRect(); const st = getComputedStyle(el);
    return r.width > 2 && !el.disabled && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !isOff(el); }) : []);
  const never = [ANSWERS, notNext].filter(Boolean).join(', ');
  const tick = () => {
    document.querySelectorAll(RING_NO).forEach((el) => { if (el.dataset.pressRing !== 'no') el.dataset.pressRing = 'no'; });
    const band = waiting(BAND_NEXT).filter((el) => !el.matches(never)), more = waiting(next), picks = waiting(pick);
    const one = 'rcQuiet' in document.body.dataset ? null : band[0] || (more.length === 1 ? more[0] : null) || (!more.length && picks.length === 1 ? picks[0] : null);
    document.querySelectorAll('.pc-next').forEach((el) => { if (el !== one) el.classList.remove('pc-next'); }); if (one) one.classList.add('pc-next'); };
  tick(); const timer = setInterval(tick, 250);
  const w = watchPressable({ press: all, next: '.pc-next', off: isOff });
  if (title) { const v = document.getElementById('view'); if (v) showTitle(v, title[0] || '', title[1] || ''); }
  return { ...w, stop() { clearInterval(timer); if (w && w.stop) w.stop(); } };
}
