// The arrival on the map of Mars in a game's opening (../../mars-chapter/AGREEMENT.md, section 4.5): the veil of dust clears, Lantern and its tick appear, the finished
// places rise one after another with a rising note each, the rover tracks run from place to place, the place of this game rises, and its sign pops last.
//   const a = arrive3({ s, mars, signs, state, note, done, popped, title, wait, instant, into });   the same calls as ../arrive.js:
//   a.begin(), a.tick(t, dt), a.finish(), a.hold(T), a.release(), a.T, a.over, a.END, a.at (the moment each place begins to rise)
// note(hertz, i) plays a note. done() is called when the arrival begins, as in chapter 2, so that Florence's sentence is in her band from the first second and the sign gets its class
// 'tap' there; the sign itself stays out of sight until it pops at END. popped() is called once, after done(), at the moment that sign pops, whether the end, finish() or instant brought it there.
// title is the restore() of titleView() (title3.js), given when the game opens with its cover: the cover stands clear until begin(), the veil closes over it in COVER seconds, title() is called
// under the full veil, and the arrival's own time T starts. into (#view) holds the veil, .mars-dust in mars.css. For 'mayor' the city takes three seconds to rise while the sun crosses the sky once.
import { NOTES, css } from '../arrive.js';
import { ORDER3 } from './state3.js';
export const TIMES3 = { haze: 1.2, place: 0.7, last: 0.7, here: 0.7, city: 3 }, COVER = 0.3, MOST3 = 7 + COVER;   // seconds; the whole arrival is never longer than MOST3
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export function arrive3({ s, mars, signs, state, note = () => {}, done = () => {}, popped = () => {}, title = null, wait = false, instant = false, into = document.getElementById('view') }) {
  css(); const T3 = TIMES3, here = state.here, fin = ORDER3.filter((id) => id !== 'station' && id !== here && state.done.includes(id)), stationDone = state.done.includes('station'), later = ORDER3.filter((id) => id !== here && !state.done.includes(id));
  const rise = here === 'mayor' ? T3.city : T3.here, STEP = Math.min(T3.place, (MOST3 - COVER - T3.haze - T3.last - rise) / Math.max(1, fin.length)), at = {}; fin.forEach((id, i) => { at[id] = T3.haze + i * STEP; }); const tLast = T3.haze + fin.length * STEP; at[here] = tLast + T3.last; const END = at[here] + rise;
  // the veil: one soft sheet of dust over the picture, which clears as the arrival begins. Its opacity is set here and nowhere else
  const veil = document.createElement('div'); veil.className = 'mars-dust'; veil.setAttribute('aria-hidden', 'true'); into.append(veil); const plain = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pre = title ? 0 : COVER; const lift = () => { if (!title) return; const f = title; title = null; pre = COVER; f(); };
  const fired = new Set(); let T = 0, going = !wait, held = false, over = false, told = false, sprung = false; const show = (id, v) => { if (signs[id]) signs[id].hide = !v; };
  const pop = (id) => { const p = signs[id]; if (!p) return; p.hide = false; p.el.classList.remove('world-pop'); void p.el.offsetWidth; p.el.classList.add('world-pop'); };
  const once = (key, when, fn, quiet, still) => { if (!when) return; if (fired.has(key)) return; fired.add(key); if (quiet) still(); else fn(); };
  function apply(quiet = false) { if (title) { for (const id of ORDER3) show(id, false); veil.style.opacity = going && !plain ? pre / COVER : 0; return; } veil.style.opacity = going && plain ? 0 : 1 - smooth(T / T3.haze);
    if (!going) { for (const id of ORDER3) { show(id, false); if (id !== 'station') { mars.stand(id, 0); mars.plots[id].visible = later.includes(id) || id === here; } } mars.earth.show(false); return; }
    mars.earth.show(stationDone && T >= T3.haze * 0.6);
    if (stationDone) { if (T < T3.haze) show('station', false); once('station', T >= T3.haze, () => { pop('station'); note(NOTES[0], 0); }, quiet, () => show('station', true)); }
    fin.forEach((id, i) => { const u = clamp((T - at[id]) / STEP); mars.stand(id, u); mars.plots[id].visible = false; if (T < at[id] + STEP * 0.6) show(id, false);
      if (mars.way[id]) mars.way[id].grow(i === 0 && !stationDone ? 0 : u); once('n' + id, T >= at[id], () => note(NOTES[Math.min(i + 1, NOTES.length - 1)], i + 1), quiet, () => {}); once(id, T >= at[id] + STEP * 0.6, () => pop(id), quiet, () => show(id, true)); });
    for (const id of later) { if (id !== 'station') { mars.stand(id, 0); mars.plots[id].visible = true; } if (T < T3.haze) show(id, false); once(id, T >= T3.haze, () => show(id, true), quiet, () => show(id, true)); }
    if (mars.way[here]) mars.way[here].grow(clamp((T - tLast) / T3.last));
    if (here && here !== 'station') { const u = clamp((T - at[here]) / rise); mars.stand(here, u); mars.plots[here].visible = u <= 0.02; if (here === 'mayor') mars.day(u < 1 ? smooth(u) : 0); }
    if (T < END) show(here, false); once(here, T >= END, () => pop(here), quiet, () => show(here, true)); if (T >= END) over = true; }
  const early = () => { if (going && !told) { told = true; done(); } };
  const late = () => { if (going && !sprung && T >= END) { sprung = true; popped(); } };   // always after done()
  const api = { get T() { return T; }, get over() { return over; }, END, at,
    begin() { if (going) return; going = true; T = 0; apply(); early(); },
    tick(t, dt = 0) { if (!going) return; if (title) { pre += Math.min(0.25, dt || 0); if (pre >= COVER || plain) lift(); apply(); early(); return; } if (!held) { T += Math.min(0.25, dt || 0); apply(); } else apply(true); early(); late(); },
    finish() { lift(); const was = T; going = true; held = false; T = Math.max(T, END); apply(true); if (was < END) pop(here); early(); late(); },
    hold(t) { lift(); going = true; held = true; T = t; fired.clear(); apply(true); }, release() { held = false; } };
  if (instant) { going = true; T = END; apply(true); } else apply(); return api; }
