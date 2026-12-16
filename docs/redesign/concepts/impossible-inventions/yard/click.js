// The one file that marks what can be pressed in every level of Impossible Inventions and chooses the next press (DIRECTION.md section 12;
// docs/redesign/CLICKABLE-AND-CLUTTER.md, whose last section wins; the shared effects of ../../pressable/ are used unchanged).
// Each level's page has <html data-press-kit>, loads ../../pressable/pressable.css, and calls clickLevel() once after its own script.
//
//   clickLevel({ press, pick, next, off, notNext, title })
//     press    a CSS selector for the level's own things that can be pressed (plates, tickets, tins, parts), added to the kit's buttons
//     pick     things in the picture that may be the next press when no yellow button in the band waits; one of them is the next press only when it
//              is the only one that can be pressed, because where the child chooses between equal things none is marked (only one thing on a
//              screen has the turning outline, and it must not lean the child towards a choice)
//     next     more things that are the next press when exactly one of them can be pressed and no yellow button in the band waits
//     off      optional: true for a thing that matches but cannot be pressed now
//     notNext  optional: yellow buttons of the band that are never the next press
//     title    optional: false when the level shows its title itself at a later moment
// While shared instruction pages show (../../instruct/), nothing in the picture can be pressed; on a "try it" page only the practice thing.
import { watchPressable, showTitle } from '../../pressable/pressable.js';

const KIT = 'button.btn, .word, button.tok, .gap, .sw, .plate.tap, .dq-card:not(.is-empty), .dq-ans';
const BAND_NEXT = '.tray .btn.sun, .tray .btn.big, #act .btn.sun, .col .btn.sun, .col .btn.big';
const OFF_CLASS = '.off, .used, .drag, .held, .gone, .is-other, .is-off, .is-meant, :disabled';
const OFF_ROUND = '.off, .fin, .away, [hidden], .gone';
const RING_NO = '.plate.tap, .btn.gsw';
// the rule of instruct/README.md, "What each game must add", word for word
const instructOff = (el) => { const m = document.body.dataset.instruct; if (!m || el.closest('.band, .press-corner')) return false; return m === 'on' || (m === 'try' && !el.closest('[data-instruct-try]')); };
export { instructOff };

export function clickLevel({ press = '', pick = '', next = '', off = () => false, notNext = '', title: wantTitle = true } = {}) {
  const all = [KIT, press].filter(Boolean).join(', ');
  const isOff = (el) => el.matches(OFF_CLASS) || (el.parentElement && el.parentElement.closest(OFF_ROUND)) || getComputedStyle(el).pointerEvents === 'none' || off(el) || instructOff(el);
  const waiting = (sel) => (sel ? [...document.querySelectorAll(sel)].filter((el) => { const r = el.getBoundingClientRect(), st = getComputedStyle(el);
    return r.width > 2 && !el.disabled && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0.05 && !isOff(el); }) : []);
  const tick = () => {
    document.querySelectorAll(RING_NO).forEach((el) => { if (el.dataset.pressRing !== 'no') el.dataset.pressRing = 'no'; });
    const band = waiting(BAND_NEXT).filter((el) => !(notNext && el.matches(notNext))), more = waiting(next), picks = waiting(pick);
    const one = band[0] || (more.length === 1 ? more[0] : null) || (!more.length && picks.length === 1 ? picks[0] : null);
    document.querySelectorAll('.pc-next').forEach((el) => { if (el !== one) el.classList.remove('pc-next'); }); if (one) one.classList.add('pc-next'); };
  tick(); const timer = setInterval(tick, 250);
  const w = watchPressable({ press: all, next: '.pc-next', off: isOff });
  // the level's title as plain white words for three seconds: the game above, the level below (the words the level gave its corner chip)
  const title = () => { const t = document.getElementById('chipT'), l = document.getElementById('chipL'), v = document.getElementById('view'); if (!v || !l || !l.textContent.trim()) return false; showTitle(v, t ? t.textContent : '', l.textContent); return true; };
  let n = 0; const tryTitle = () => { if (!title() && ++n < 40) setTimeout(tryTitle, 100); }; if (wantTitle) tryTitle();
  return { ...w, stop() { clearInterval(timer); w.stop && w.stop(); } }; }
