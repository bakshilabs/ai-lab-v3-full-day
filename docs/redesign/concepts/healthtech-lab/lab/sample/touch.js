// The child's hand on the Signal Bench: one pad slides along eight places, and one strap is pulled tight by three clicks (levels/1-signal-studio/BRIEF.md).
// What can be pressed is marked by the shared treatment (../../../pressable/) and by nothing of this page's own. The pad has the travelling band until it has been moved once; after that the strap's tab has it. The other one is
// raised, yellow and still. While something is in the hand neither is marked, so that the free places can answer.
import { begin } from './scene.js';
import { markPressable } from '../../../pressable/pressable.js';
import { padDrag, strapPull } from '../bench-drag.js';
import { padAt, tabAt } from '../layout.js';
const { S, L, E, pads, stage } = begin({ touch: true, words: 'Try it now. Slide a sensor pad along the band and watch how its ribbon changes.' }), view = document.getElementById('view'), PAD = 2, STRAP = 1;
const make = (cls) => { const e = document.createElement('i'); e.className = `take ${cls}`; e.setAttribute('aria-hidden', 'true'); e.dataset.pressOwn = ''; view.append(e); return e; }, onPad = make('pad'), onTab = make('tab'); let over = '', moved = false, from = 0;
// a pad may slide over another, but may not be put down on one: it goes to the nearest free place
const drag = padDrag(stage, { at: padAt, get: () => S.places[PAD], set: (v) => { S.places[PAD] = v; }, busy: (p) => S.places.some((q, i) => i !== PAD && Math.abs(q - p) < 0.5), onHover: (h) => { over = h ? 'pad' : over === 'pad' ? '' : over; }, onHold: (h) => { S.held = h ? 'pad' : null; if (h) from = Math.round(S.places[PAD]); }, onSeat: (v) => { S.seated++; if (v !== from) moved = true; } });
const tabNow = () => { const v = pads[STRAP].tabTop(); return [v.x, v.y, v.z]; };
const strap = strapPull(stage, { at: tabNow, step: () => S.steps[STRAP], click: (k) => { S.steps[STRAP] = k; if (k === 3) E.nod(); }, pull: (k) => { S.pull = k; }, onHover: (h) => { over = h ? 'strap' : over === 'strap' ? '' : over; }, onHold: (h) => { S.held = h ? 'strap' : null; } });
const put = (el, p, w0, h0, kind, hot) => { const w = view.clientWidth, h = view.clientHeight, [x, y] = stage.project(...p, { left: 0, top: 0, width: w, height: h }), k = Math.max(1, w / 1280); el.style.width = `${w0 * k}px`; el.style.height = `${h0 * k}px`; el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) translate(-50%, -50%) scale(${hot ? 1.06 : 1})`; if (el.dataset.press !== kind) markPressable(el, kind); };
L.after = () => { S.aim = drag.aim; const at = pads[PAD].at(), tight = S.steps[STRAP] >= 3; put(onPad, [at.x, at.y, at.z], 50, 50, S.held ? 'off' : moved ? 'wait' : 'next', over === 'pad'); put(onTab, tabNow(), 48, 28, S.held || tight ? 'off' : moved ? 'next' : 'wait', over === 'strap'); };
// for the scripts: where the pad, each place and the strap's tab are on the page now, and which of the two carries the travelling band
const page = (p) => { const r = stage.canvas.getBoundingClientRect(), [x, y] = stage.project(...p, r); return { x, y }; };
Object.assign(L, { padPoint: () => page(padAt(S.places[PAD])), placePoint: (p) => page(padAt(p)), tabPoint: () => page(tabNow()), setPad: (p) => { S.places[PAD] = p; }, setStrap: (k) => { S.steps[STRAP] = k; }, setMoved: (v) => { moved = v; }, marks: () => ({ pad: onPad.dataset.press, tab: onTab.dataset.press }), aim: () => drag.aim }); document.body.dataset.ready = '';
