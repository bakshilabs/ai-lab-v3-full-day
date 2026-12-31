// Sample B: the storm is dragged through its night on the Twin. ?light=day | dusk | storm, ?step=0 to 72, ?pattern=long | short | two, ?ground=dry | damp | soaked
import { makePlace, ready } from './place.js';
import { clockOf } from './rail.js';
import { PLACES } from './layout.js';
import { says, setTray, btn } from '../../level-kit/shell.js';
const Q = new URLSearchParams(location.search), one = (k, list) => (list.includes(Q.get(k)) ? Q.get(k) : list[0]);
// WORDS-WRITTEN.md, W-R12 and W-R26, exactly as written there
const NAME = { bakery: 'the bakery corner', quay: 'the Quay', heron: 'Heron House lane', school: 'the school gate', mill: 'the dip in Mill Lane' }, placeOf = (x, y) => { const k = Object.keys(PLACES).find((p) => PLACES[p].at[0] === x && PLACES[p].at[1] === y); return k ? NAME[k] : 'this square'; };
let P = null, was = ''; const say = () => { if (!P) return; const t = clockOf(Math.floor(P.state.step + 0.001)), f = P.staffs.focus, r = f && P.rangeOf(f.x, f.y), w = f ? `At ${t}, the Twin’s range at ${placeOf(f.x, f.y)} is ${r.low} to ${r.high} centimetres.` : `It is ${t} on the Twin. Click any square to see the Twin’s range there.`; if (w !== was) { was = w; says([w]); } };
P = makePlace({ light: one('light', ['day', 'dusk', 'storm']), view: 'drag', step: Q.has('step') ? +Q.get('step') : 0, rail: true, pattern: one('pattern', ['long', 'short', 'two']), wet: one('ground', ['damp', 'dry', 'soaked']), onStep: () => say(), onStaff: () => say() });
setTray([btn('Play', '', () => P.rail.play())]); say(); ready(P);
