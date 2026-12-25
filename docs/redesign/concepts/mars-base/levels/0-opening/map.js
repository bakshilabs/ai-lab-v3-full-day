// The title over the map of Mars and the arrival, all of the map builder's making (../../../world/mars/, ../../../mars-chapter/AGREEMENT.md, section 4.5). It resolves when the child has pressed the sign.
import { $, says } from '../../../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, renderer, hover } from '../../../level-kit/stage.js';
import { beep } from '../../../level-kit/sound.js';
import { titleBeat } from '../../../world/title.js';
import { worldState3 } from '../../../world/mars/state3.js';
import { VIEW } from '../../../world/mars/layout.js';
import { buildMars, marsLook, readMarks } from '../../../world/mars/mars.js';
import { marsSigns } from '../../../world/mars/signs3.js';
import { arrive3 } from '../../../world/mars/arrive3.js';
import { titleView } from '../../../world/mars/title3.js';
export function openMap({ name, first, click, straight = false, onStart = () => {} }) { return new Promise((ok) => { const kept = renderer.shadowMap.type, far = cam.far, s = newScene(200); marsLook(s, renderer); Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.3, ao: 0.6, eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov }); cam.far = 2400; const state = worldState3('mbase'), mars = buildMars(s, { stands: [], marks: readMarks(), albatross: true }), S = marsSigns({ s, plate, mars, state, map: false, into: $('view') }), d = S.dest; let gone = false;
    const a = arrive3({ s, mars, signs: S.signs, state, wait: true, title: straight ? null : titleView({ s, mars, state }), note: (f) => beep(f, 0.12), done: () => { d.el.classList.add('tap', 'next'); says([first]); }, popped: () => says([first, click]) }); let last = 0, size = '';
    s.tick = (t) => { const dt = last ? Math.min(0.25, t - last) : 0; last = t; a.tick(t, dt); const w = $('view').clientWidth, h = $('view').clientHeight, now = `${w}x${h}x${d.el.offsetHeight}`; if (size !== now) { size = now; mars.sky(w, h); S.place(w, h); } mars.tick(t, dt, hover); S.tick(cam, w, h); };
    const press = () => { if (gone) return; gone = true; if (!a.over) a.finish(); beep(660, 0.1); setTimeout(() => { document.querySelectorAll('#view svg.mars-leaders').forEach((e) => e.remove()); renderer.shadowMap.type = kept; cam.far = far; ok(); }, 500); }; d.el.onclick = press;
    const t = titleBeat({ name, onStart: () => { onStart(); a.begin(); } }); window.openMap = { arrive: a, title: t, get sign() { if (!a.over || gone) return null; const r = d.el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, get start() { const b = document.querySelector('.world-start'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; } }; if (straight) t.press(); setScene(s); start(); }); }
