// Scratch page of the design agent: one test picture of the ridge map. Nothing here is the game's code. Words are placeholders (the level names are the writer's, as the stand-in shows them).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, view, cam } from '../../../level-kit/stage.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { THREE } from '../../ridge/mats.js';
import * as sets from '../../ridge/sets.js';
import { COLOURS, ground, PLACES } from '../../ridge/layout.js';
const num = (k, d) => (QS.get(k) || d).split(',').map(Number);
const eye = num('eye', '-34,30,74'), look3 = num('look', '6,3,6'), fov = +(QS.get('fov') || 34), done = +(QS.get('done') || 4);
const s = newScene(74, QS.has('haze') ? { haze: +QS.get('haze') } : {}), S = sets.plot(s, { colour: COLOURS.sky, shapes: ['circle', 'star', 'triangle'], eye, look3, fov });
if (QS.has('fog') && s.scene.fog) s.scene.fog.density = +QS.get('fog');
if (QS.has('aim')) S.parts.dish.aim(...num('aim', '0,0')); if (QS.has('dk')) S.O.places.dish.scale.setScalar(+QS.get('dk')); Object.assign(s, { bloom: 0.45, ao: 0.6 }); s.tick = (t, dt) => S.tick(t, Math.min(dt, 0.1)); setScene(s); start();
cornerButton({ into: view, map: () => {}, icon: 'world' });
const G = (c, r, y = 0) => { const [x, z] = ground(c, r); return new THREE.Vector3(x, y, z); };
// name, anchor in the world, where the sign's middle stands in the 1280 by 530 picture
const SIGNS = [
  ['Your Own Signal', [400, 352], [150, 352]], ['Signal Chase', [517, 356], [440, 482]], ['Rover Rescue', [835, 261], [1050, 290]], ['Relay Repair', [934, 212], [1130, 150]],
  ['False Orders', [566, 332], [650, 482]], ['Colony Blackout', [486, 296], [240, 285]], ['The Rule at Dawn', [668, 345], [930, 470]], ['Network Builder', [335, 372], [175, 425]], ['Morning in the Yard', [563, 270], [600, 92]]];
const lay = document.createElement('div'); lay.className = 'lay'; view.append(lay); const TICK = '<svg class="tk" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11.5" fill="#127f7b" stroke="#fff" stroke-width="2.4"/><path d="M7.4 13.6l3.8 3.9 7.4-8.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const row = document.createElement('div'); row.className = 'row'; row.innerHTML = '<span>My discoveries</span><span>Start a new game</span><span>Music on</span>'; view.append(row);
function draw() { const k = view.clientWidth / 1280, H = view.clientHeight, px = (x, y) => [x * k, (y - 265) * k + H / 2]; let svg = '', out = []; lay.replaceChildren();
  SIGNS.forEach(([name, a, at], i) => { const [ax, ay] = px(...a), [x, y] = px(...at); out.push([name, Math.round(ax / k), Math.round((ay - H / 2) / k + 265)]);
    svg += `<line x1="${ax}" y1="${ay}" x2="${x}" y2="${y}" stroke="#1a2238" stroke-width="5" stroke-linecap="round"/><line x1="${ax}" y1="${ay}" x2="${x}" y2="${y}" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="${ax}" cy="${ay}" r="6" fill="#fff" stroke="#1a2238" stroke-width="2.5"/>`;
    const open = i <= done || (i >= 7 && done >= 6), e = document.createElement('div'); e.className = `sg ${open ? 'open' : 'shut'}${i === done ? ' next' : ''}`; e.style.left = `${x}px`; e.style.top = `${y}px`; e.textContent = name; if (i < done) e.insertAdjacentHTML('beforeend', TICK); lay.append(e); });
  lay.insertAdjacentHTML('afterbegin', `<svg>${svg}</svg>`); for (const [id, q] of Object.entries(PLACES)) { const v = G(q.at[0], q.at[1], id === 'house' || id === 'dish' || id === 'yard' ? 5.6 : 0).project(cam); out.push([id, Math.round((v.x + 1) / 2 * 1280), Math.round(((1 - v.y) / 2 * H - H / 2) / k + 265)]); } window.anchors = out; }
const note = document.createElement('p'); note.className = 'note'; note.textContent = '[W9.x: Florence\u2019s sentence for this state of the map. Placeholder.]'; document.querySelector('.band')?.append(note);
let f = 0; const ready = () => { if (++f > 6) { draw(); window.ready = true; return; } requestAnimationFrame(ready); }; requestAnimationFrame(ready);
