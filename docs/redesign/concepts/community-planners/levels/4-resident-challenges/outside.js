// Level 4 on the map: the hand-over, where what was kept at the three doors stands in the neighbourhood and Greta speaks, and the three doors as a child finds them who comes back. Everything drawn is the yard's.
import { setScene, SPEED } from '../../../level-kit/stage.js';
import { btn } from '../../../level-kit/shell.js';
import { group } from '../../yard/mats.js';
import { lightScene, clouds } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildSite, buildDeck, asThings, SPOTS, GATE } from '../../yard/site.js';
import { ring } from '../../yard/sets.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx } from '../../yard/sounds.js';
import { ASKS } from '../../yard/doors-model.js';
import { portrait } from './pics.js';
import * as W from './words.js';
const PLACE = { d1: [SPOTS.verge[0], 0.15, 12.2], d2: [0, 0.15, -9.6], d3: [GATE[0], 0.15, GATE[2] + 0.6] };
function map(rec) { const V = pic(CAMERAS.map), s = V.use(lightScene('spring', { half: 46, focus: [0, 0, 0] })), S = buildSite(s, { stage: 4, rec, year: 3 }), D = buildDeck(s, V), sky = clouds(s, [[-22, 17.5, -110, 0.6], [22, 20, -112, 0.75], [60, 17, -110, 0.5]]); s.tick = (t, dt) => { S.tick(t, dt); sky.tick(t); D.greta?.tick(t, dt); }; return { s, V, S, D, things: [...S.things, ...asThings([D.greta].filter(Boolean))] }; }
export async function handover({ rec, setStep, say, bubble, held, words }) { const M = map(rec); setScene(M.s); const toys = makeAlive(M.s, M.things, {}); setStep('handover'); say([words]); await held(); M.D.greta?.wave(1.5); sfx('hello'); bubble(W.GRETA.square); setStep('handover-greta'); await held(); toys.stop(); }
// three yellow rings, one for each door; gives the door that was pressed
export function doors({ rec, setStep, say, lay, still }) { const M = map(rec), R = Object.entries(PLACE).map(([d, p]) => [d, p, ring(group(M.s.g), p, 1.1)]), list = []; setScene(M.s); const toys = makeAlive(M.s, M.things, {}); setStep('three-doors'); say([W.N.doors]); return new Promise((res) => { for (const [d, p] of R) { const e = document.createElement('button'), stem = document.createElement('i'), [x, y] = M.V.px(p), top = { d1: 300, d2: 150, d3: 300 }[d]; e.type = 'button'; e.className = 'door3 hot'; e.dataset.id = `door-${d}`; e.dataset.sound = 'own'; still(e); e.innerHTML = `${portrait(ASKS[d], 34)}<span></span>`; e.lastChild.textContent = W.LABEL.asked[d]; e.style.left = stem.style.left = `${x}px`; e.style.top = `${top}px`; stem.className = 'stem'; stem.style.top = `${top}px`; stem.style.height = `${Math.max(0, y - 6 - top)}px`; e.onclick = () => { sfx('paper'); list.forEach((q) => q.remove()); toys.stop(); res(d); }; list.push(stem); lay.append(stem); list.push(e); lay.append(e); } }); }
void btn; void SPEED;
