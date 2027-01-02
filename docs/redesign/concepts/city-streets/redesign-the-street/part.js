// "Redesign the Street", a playable part of City Streets (minutes 27 to 37). The child lays six of ten strips on Cross Street, runs the street,
// counts who got through, asks Florence to arrange the street for one goal at a time, and keeps a street. model.js works out every result from
// the strips that are really on the street, and street.js draws them. The town is the shared district, and the page and Florence's band are the level kit's.
// There is no score, no money, no timer and no way to fail. EVERY WORD BELOW IS A PLACEHOLDER.
import { $, btn, ui, says, esc, setPlace, meter, sentenceRow, MARK } from '../../level-kit/shell.js';
import { newScene, setScene, start, glide, tw, wait, ease, plate, drawSky, cam, canvas, view, run, QS, SPEED, project, THREE } from '../../level-kit/stage.js';
import { group } from '../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { buildDistrict, districtLook } from '../district/district.js';
import { claim, flyBird } from '../alive/alive.js'; import { aliveDistrict } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
import { addLure } from '../game/click.js';   // the pressable effects in the picture (../CLICK-AUDIT.md, 7 Dec 2026)
import { glass, found } from '../../discovery/discovery.js'; import { DISCOVERIES } from '../district/discoveries.js';   // the discovery glass in Florence's band (../game/PART-2-PLAN.md, section 3)
import { speakable } from '../../explorer/speak.js';   // the yellow button that reads a card aloud
import { setSpeed, unitFor } from '../../engage/base.js'; import { sfx } from '../../engage/sound.js'; import { wave } from '../../engage/wave.js'; import { makeBursts } from '../../engage/burst.js'; import { carryDom } from '../../engage/carry.js'; import { music } from '../../engage/breath.js';   // the engagement round (../game/ENGAGE-NOTES.md)
import { trial, bright, restRings } from '../game/engage-round.js'; import { airEdge, airWhole } from './air.js';
import { KINDS, STOCK, FIRST, GOALS, work, marks, arrange } from './model.js';
import { X0, X1, LEN, XC, laneZ, TOP, ROOFS, junctions, buildStrip, buildSlot, buildCrossing, buildLamps, makeSim, family, friend } from './street.js';

// ---- the words (placeholders) ---------------------------------------------------------------------------------------------------------------
const NAME = { cars: 'Car lane', bus: 'Bus lane', bikes: 'Cycle lane', walking: 'Pavement', trees: 'Trees', parking: 'Parking' }, SHORT = { cars: 'CAR', bus: 'BUS', bikes: 'BIKE', walking: 'WALK', trees: 'TREE', parking: 'PARK' };
const GOALWORD = ['cars go fastest', 'the most people get through', 'the air stays cleanest'], MODE = [['car', 'By car'], ['bus', 'By bus'], ['bike', 'By bicycle'], ['foot', 'On foot']];
const W = {
  label: 'This is a trial part. Its words are placeholders.',
  introT: 'Cross Street', intro: ['A while ago the town asked me for a street where cars go fast. I suggested four car lanes, and this is that street.', 'Your family wants to cross it to meet a friend who is coming on the number 7 bus.'],
  run: 'Start the street', runT: 'One busy lunchtime', runSay: 'It is lunchtime on Cross Street. Each little person is one person who got through.',
  waiting: 'Your family is waiting to cross. The five lights on the post show how long they wait: another light comes on each time they have to wait longer.', atOnce: 'The street is calm, so your family can cross at once.', crossing: 'The traffic has stopped, and your family is crossing.',
  noPave: 'There is no pavement on this street, so your family has nowhere to walk.',
  resultT: 'What happened', change: 'Change the street', ask: 'Ask Florence', again: 'Ask again', keep: 'Keep a street', what: 'What changed?',
  buildT: 'Build your street', build: ['The street is six spaces wide and there are ten strips, so four strips must stay behind.', 'Click a strip and then a glowing space, or drag it there. Click a strip on the street to take it back.'],
  strip: { cars: 'A car lane carries people in cars. More car lanes mean more pollution and a longer wait to cross.', bus: 'A bus lane gives the bus its own space on the road. Beside a pavement, it gets a bus stop.', bikes: 'A cycle lane carries people on bicycles, and it makes no pollution.',
    walking: 'A pavement is where people walk and reach the shop doors.', trees: 'Trees take a little pollution out of the air. Beside a pavement, they give shade and benches.', parking: 'Parking gives the delivery van somewhere to stop, so that it does not block a lane.' },   // L-strip-...: what a strip does, said while it is selected (PART-2-PLAN.md, 5.1)
  clear: 'Clear the street', left: (n) => (n === 1 ? '1 left' : `${n} left`), full: 'All six spaces are full. Start the street to see what happens.',
  hintStop: 'The bus lane is next to a pavement, so it gets a bus stop.', hintNoStop: 'The bus lane is not next to a pavement, so the bus has nowhere to stop.', hintShade: 'Trees next to a pavement give shade and benches.', hintPark: 'Parking gives the delivery van somewhere to stop.',
  askT: 'Ask Florence', askSay: ['Choose one goal, and I will arrange the street for exactly that goal.', 'I always keep a pavement along each row of shops, so that people can reach the doors.'],
  sentence: ['Florence, please arrange the street so that', GOALWORD, '.'], laying: (g) => `I am arranging the street so that ${GOALWORD[g]}.`, space: (i, name) => `Space ${i + 1}: ${name}.`, laid: (g) => [`I arranged the street so that ${GOALWORD[g]}.`, 'Start it to see what happens.'], before: 'The street before',
  keepT: 'Keep a street', keepSay: ['These are the streets you have run. Each one gives something up.', 'Which one do you want to keep for Cross Street?'], keepThis: 'Keep this street',
  shelterSay: ['The bus needs a shelter. Click one of the three glowing places to put it there.'], shelterHere: 'Shelter here?', friendNear: 'Your friend got off the number 7 at the shelter, right beside the crossing.', friendFar: 'Your friend got off the number 7 at the shelter and walked along the pavement to the crossing.',
  crossT: 'Your Cross Street', crossSay: ['You kept this street. Where should people cross it?', 'Click one of the three glowing places.'], here: 'Cross here?',
  colourSay: (stop) => [`Choose a colour for the crossing lights${stop ? ' and the bus shelter' : ''}.`, 'Then finish the street.'], finish: 'Finish the street',
  endT: 'Cross Street is yours', replay: 'Play again', family: 'Your family', bus7: 'Number 7 bus', vanP: 'Delivery van', friendP: 'The friend',
  title: { first: 'The first street', mine: 'Your street', cars: 'Florence: cars go fastest', people: 'Florence: most people', air: 'Florence: cleanest air' },
  kept: { first: 'the first street', mine: 'your own street', cars: 'the street that Florence arranged so that cars go fastest', people: 'the street that Florence arranged so that the most people get through', air: 'the street that Florence arranged so that the air stays cleanest' },
  check: { people: 'People who got through', crossing: 'Crossing the street', pollution: 'Pollution', speed: 'Coming by car' },
};
const lampWords = (r) => (r.lamps === null ? 'No pavement to walk on.' : r.lamps === 0 ? 'Your family crossed at once.' : `Your family waited. ${r.lamps} of the 5 waiting lights came on.`);
const speedWords = (r) => (r.cars ? `${r.speed >= 4 ? 'Cars went fast' : r.speed >= 2 ? 'Cars went slowly' : 'Cars crawled'}: ${r.speed} of 5.` : 'Nobody could come by car.');
// what a street gives up, in one plain sentence about people. It is made from the same marks as the checks
function givesUp(r) { const k = marks(r), hard = [], soft = [];
  if (k.speed === 'p') hard.push(r.cars ? 'cars crawl' : 'nobody can come by car'); else if (k.speed === 'f') soft.push('cars are slow');
  if (k.crossing === 'p') hard.push(r.lamps === null ? 'nobody can walk' : 'a long wait to cross'); else if (k.crossing === 'f') soft.push('a wait to cross');
  if (k.pollution === 'p') hard.push('a lot of pollution'); else if (k.pollution === 'f') soft.push('some pollution');
  if (k.people === 'p') hard.push('few people get through'); else if (k.people === 'f') soft.push('fewer people get through');
  const list = (hard.length ? hard : soft).slice(0, 3); return `It gives up: ${list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}` : list[0]}.`; }
// what Florence says after a run: what happened, and what this street gave up. She never says which street is best
function tell(key, r, prev) { const most = MODE.map(([m, t]) => [r.people[m], t.toLowerCase()]).sort((a, b) => b[0] - a[0])[0], out = [`${r.total} people got through${r.total ? `, ${most[0]} of them ${most[1]}` : ''}.`];
  if (key === 'cars' || key === 'first') out.unshift('The cars went fastest on this street.');
  const notes = [];
  if (r.busStuck) notes.push('The number 7 bus crept along among the cars.');
  if (!r.walking) notes.push('With no pavement, nobody could walk.');
  if (r.lamps >= 4) notes.push('Your family waited a long time to cross.');
  if (r.van === 'cars') notes.push(r.blocked ? 'With no parking, the delivery van stopped in a car lane and slowed the cars.' : 'With no parking, the delivery van stopped in a car lane.');
  if (r.van === 'bus') notes.push('With no parking, the delivery van stopped in the bus lane and slowed the bus.');
  if (r.bus >= 0 && !r.busStop) notes.push('The bus lane had no pavement beside it, so the bus could not stop.');
  if (!r.cars && !r.busStuck) notes.push('Nobody could come by car, so people who must drive stayed away.');
  out.push(...notes.slice(0, prev ? 1 : 2)); if (prev) out.push(W.what); return [out.join(' ')]; }

// ---- the record that the parts of City Streets pass on --------------------------------------------------------------------------------------
const KEY = 'citystreets.v1';
const record = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = (street) => { try { localStorage.setItem(KEY, JSON.stringify({ ...record(), street, streetMore: S.more })); } catch (e) { /* the part still plays */ } };

// ---- small pictures for the band ------------------------------------------------------------------------------------------------------------
const ICO = { car: '<svg class="ico" viewBox="0 0 34 26"><path d="M3 17v-5l5-1 3-6h12l3 6 5 1v5z" fill="#8b93a6" stroke="#1f2a44" stroke-width="2"/><circle cx="10" cy="19" r="3.5" fill="#1f2a44"/><circle cx="24" cy="19" r="3.5" fill="#1f2a44"/></svg>',
  bus: '<svg class="ico" viewBox="0 0 34 26"><rect x="3" y="3" width="28" height="17" rx="3" fill="#2fa866" stroke="#1f2a44" stroke-width="2"/><rect x="6" y="6" width="22" height="6" fill="#fff"/><circle cx="10" cy="21" r="3" fill="#1f2a44"/><circle cx="24" cy="21" r="3" fill="#1f2a44"/></svg>',
  bike: '<svg class="ico" viewBox="0 0 34 26"><circle cx="8" cy="18" r="6" fill="none" stroke="#1f2a44" stroke-width="2.5"/><circle cx="26" cy="18" r="6" fill="none" stroke="#1f2a44" stroke-width="2.5"/><path d="M8 18l6-10h8l4 10M14 8l6 10M11 6h6" fill="none" stroke="#e0503a" stroke-width="2.5"/></svg>',
  foot: '<svg class="ico" viewBox="0 0 34 26"><circle cx="17" cy="5" r="4" fill="#1f2a44"/><path d="M17 9v8l-5 8M17 17l5 8M10 14l7-3 6 4" fill="none" stroke="#1f2a44" stroke-width="3" stroke-linecap="round"/></svg>' };
const mini = (street) => `<span class="mini">${street.map((k) => `<i class="k-${k}">${SHORT[k]}</i>`).join('')}</span>`;
const markHtml = (m, hidden) => `<i class="mark ${m}"${hidden ? ' hidden' : ''}>${MARK[m]}</i>`;
const dots = (n, label) => `<span class="dots" role="img" aria-label="${esc(label)}">${[0, 1, 2, 3, 4].map((k) => `<i${k < n ? ' class="on"' : ''}></i>`).join('')}</span>`;
// the count of people, which fills while the street runs. set(counts, done) draws it; with done the mark of the check is shown
function countsBox() { const el = document.createElement('div'); el.className = 'counts'; el.setAttribute('aria-live', 'polite'); el.innerHTML = MODE.map(([m, t]) => `<div class="cnt" data-m="${m}">${ICO[m]}<b>0</b><span>${t}</span><div class="ppl"></div></div>`).join('') + '<div class="tot"><b>0</b><span>people got through</span></div>';
  return { el, set(c, mark) { let total = 0; for (const [m] of MODE) { const box = el.querySelector(`[data-m="${m}"]`), ppl = box.querySelector('.ppl'); box.querySelector('b').textContent = c[m]; while (ppl.children.length < c[m]) ppl.append(document.createElement('i')); while (ppl.children.length > c[m]) ppl.lastChild.remove(); total += c[m]; }
    el.querySelector('.tot').innerHTML = `<b>${total}</b><span>${total === 1 ? 'person' : 'people'} got through</span>${mark ? markHtml(mark) : ''}`; } }; }
// the other three checks. While the street runs only the evidence is shown; the words and the marks come at the end
function checksBox() { const el = document.createElement('div'); el.className = 'checks';
  return { el, set(v, r) { const k = r ? marks(r) : null; el.innerHTML = `<div class="chk"><b>${W.check.crossing}</b><em>${dots(v.lamps, `${v.lamps} of 5 waiting lights`)}${r ? `<span>${esc(lampWords(r))}</span>` : ''}</em>${k ? markHtml(k.crossing) : ''}</div>`
    + `<div class="chk"><b>${W.check.pollution}</b><em>${meter(v.pollution, `${v.pollution} of 10`)}${r ? `<span>${v.pollution} of 10</span>` : ''}</em>${k ? markHtml(k.pollution) : ''}</div>`
    + `<div class="chk"><b>${W.check.speed}</b><em>${r ? `${r.cars ? meter(r.speed, speedWords(r), 5) : ''}<span>${esc(speedWords(r))}</span>` : '…'}</em>${k ? markHtml(k.speed) : ''}</div>`; } }; }
const col = (...els) => { const d = document.createElement('div'); d.className = 'col'; d.append(...els); return d; };
const own = (els) => { $('tray').className = 'tray own'; $('tray').replaceChildren(...els); };
// the buttons of a step go under Florence's words, so that the right side of the band is free for the count or the strips
const acts = (...els) => { let a = $('acts'); if (!a) { a = document.createElement('div'); a.id = 'acts'; $('say').after(a); } a.replaceChildren(...els); };

// ---- the cameras: a high one over the foot of the bridge for the six spaces, and a low one beside the family ---------------------------------
const BOARD = { eye: [-74, 19, 0], at: [-34, -2.5, 0], fov: 29 }, FAM_N = { eye: [-62.5, 4.2, -8.2], at: [-30, 3.6, -4], fov: 44 }, FAM_S = { eye: [-62.5, 4.2, 8.2], at: [-30, 3.6, 4], fov: 44 };
const FAM_MID = { eye: [-64, 5.6, 0], at: [-30, 3.4, 0], fov: 44 };   // between the two, the camera rises over the vehicles that wait on the bridge
const CORNER_N = [-52.4, -11.4], CORNER_S = [-52.4, 11.4], CROSSINGS = [XC, -31.5, -19.5];   // the three places a crossing can go: clear of the bus stop, the parking bays and the trees
const SHELTERS = [X0 + 6, X0 + 13, X0 + 25], NOSHELTER = X0 - 4000;   // the three places for the bus shelter (PART-2-PLAN.md, 5.2). The first is one unit west of the plan's X0 + 7, as in the Street Studio, because the pavement's own lamp at X0 + 9 would go through its roof

setSpeed(SPEED);
let S = null;   // everything about the game in play; made again by boot()
function boot() {
  setPlace({ number: 2, town: 'City Streets', level: 'Redesign the Street', label: W.label }); $('over').className = 'over'; $('over').innerHTML = ''; $('first').hidden = true;
  let snaps = $('snaps'); if (!snaps) { snaps = document.createElement('div'); snaps.id = 'snaps'; snaps.className = 'snaps'; view.append(snaps); } snaps.innerHTML = '';
  const better0 = 0.12, lk = districtLook({ better: better0 }), s = newScene(46, lk); Object.assign(s, { ...BOARD, eye: [...FAM_N.eye], at: [...FAM_N.at], fov: FAM_N.fov, still: true, minAspect: 1.7, bloom: lk.bloom });
  s.sun.shadow.camera.far = 260; s.sun.position.set(-33 - 52, 72, 22); s.sun.target.position.set(-33, 0, 0);
  S = { s, better: better0, townBetter: -1, town: null, design: [...FIRST], stock: null, runs: [], sel: null, drag: null, press: null, phase: 'intro', sim: null, lampsLit: 0, colour: ROOFS[0], xc: XC, crossing: false, stopX: undefined, more: { crossing: 0, shelter: null, colour: 0 }, kinds: new Set(), from: null, friendHere: false, goal: undefined, asked: 0, plates: {} };
  S.bursts = makeBursts(THREE, s.scene); S.fixed = group(s.g, 0, 0, 0); junctions(S.fixed); S.streetG = group(s.g, 0, 0, 0); S.slotG = group(s.g, 0, 0, 0); S.slots = [0, 1, 2, 3, 4, 5].map((i) => buildSlot(S.slotG, i)); S.slotG.visible = false;
  S.lamps = buildLamps(S.fixed, -51.25, -9.9); S.famG = group(s.g, CORNER_N[0], 0.25, CORNER_N[1]); pose('wait', -0.6);
  S.plates.family = plate(s, W.family, [CORNER_N[0], 3.6, CORNER_N[1]], 'num'); S.plates.bus = plate(s, W.bus7, [0, 0, 0], 'num'); S.plates.van = plate(s, W.vanP, [0, 0, 0], 'num'); S.plates.friend = plate(s, W.friendP, [0, 0, 0], 'num'); for (const k of ['family', 'bus', 'van', 'friend']) S.plates[k].hide = true;
  S.cross3 = group(s.g, 0, 0, 0); S.crossPlates = CROSSINGS.map((x) => { const y = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.08, 17.6), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.3), transparent: true, opacity: 0.88 })); y.position.set(x, 0.42, 0); S.cross3.add(y); const p = plate(s, W.here, [x, 1.2, 0], 'on'); p.hide = true; return p; }); S.cross3.visible = false;
  // the three places for the bus shelter, on the pavement beside the bus lane (shelterStep() puts them at that pavement)
  S.shel3 = group(s.g, 0, 0, 0); S.shelPlates = SHELTERS.map((x) => { const y = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.08, 2.3), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.3), transparent: true, opacity: 0.88 })); y.position.set(x, 0.42, 0); S.shel3.add(y); const p = plate(s, W.shelterHere, [x, 1.2, 0], 'on'); p.hide = true; return p; }); S.shel3.visible = false;
  // 7 Dec 2026 (../CLICK-AUDIT.md): a pulsing yellow ring, a soft beam and sparkles on each space that a strip can be laid on now, a quieter one on a laid strip that can be
  // moved or taken back, and one on each of the three places for the crossing while the child chooses one. They are shown only while the thing can be pressed
  const T = S; S.slots.forEach((q, i) => { addLure(S.slotG, { at: () => [X0 + LEN / 2, 0.2, laneZ(i)], r: 1.3, can: () => T === S && S.phase === 'build' && S.slotG.visible && q.userData.yellow.visible });
    addLure(S.slotG, { at: () => [X0 + LEN / 2, 0.3, laneZ(i)], r: 1.0, small: true, beam: 0.8, can: () => T === S && S.phase === 'build' && !!S.design[i] && !S.sel && !(S.drag && S.drag.moved) }); });
  SHELTERS.forEach((x) => addLure(S.shel3, { at: () => [x, 0.45, 0], r: 1.1, can: () => T === S && S.shel3.visible }));
  CROSSINGS.forEach((x) => addLure(S.cross3, { at: () => [x, 0.45, 5.2], r: 1.7, can: () => T === S && S.cross3.visible }));
  applyAir(better0); town(better0); lay(false); s.tick = tick; setScene(s); start(); S.sim = idleSim(); intro();
  window.part = { get state() { return S; }, spot, spotOf: spot, toAsk: () => toAsk(), toBuild: (d) => toBuild(d), toKeep: () => toKeep(), runStreet: (k) => runStreet(k), project: (x, y, z) => project(x, y, z, canvas.getBoundingClientRect()), work, arrange };
}

// ---- the town, the air and the street ----------------------------------------------------------------------------------------------------------
// The town is the shared district. It is built again when the air has changed enough for its walls and awnings to look different.
function town(b) { if (S.town) S.town.dispose(); S.town = buildDistrict(S.s.g, { better: b, hour: 12, minute: 30, stops: false, crossStreet: false }); S.townBetter = b; aliveDistrict(S.town);
  // two things of the district are put out of sight, because this part lays Cross Street itself: the lamps that stand where the lanes go, and street trees along Cross Street that the child did not lay
  for (const c of S.town.group.children) { const p = c.position, z = Math.abs(p.z); if (c.isGroup && ((Math.abs(z - 3.5) < 0.01 && p.x < -9 && p.x > X0 - 7) || (Math.abs(z - 4.6) < 0.01 && p.x < 60))) c.visible = false;
    if (c.isMesh && Math.abs(p.x + 54.8) < 0.1 && Math.abs(z - 12.5) < 0.1) c.visible = false; } }   // and the two flower tubs that the improved district puts on the square, which the child did not lay either
function applyAir(b) { airWhole(); const look = districtLook({ better: b }), air = drawSky(0, 0, look.skies), s = S.s; s.scene.fog.color.copy(air); s.scene.fog.density = look.haze * (1 + 0.5 * (1 - b)); /* the haze of a polluted street is a little thicker here than the district's own, so that it also shows from the high camera, which sees no sky */ s.sun.color.set(look.sunColour); s.sun.intensity = look.sunPower; s.hemi.intensity = look.lightPower; S.better = b; }
const airTo = (b, sec = 1.2) => { const a = S.better; return tw(sec, (k) => applyAir(a + (b - a) * ease(k))); };
// CS-1 (engagement round): the cleaner air of a street that has just been tested comes in from left to right, as a curtain is drawn. Behind the edge the haze is already the new one (air.js), and the
// light grows with the edge. The things that answer in order are the six strips of the street, and over each of them one of the district's birds comes back
async function airAcross(b, sec = 1.6) { const a = S.better, s = S.s, old = districtLook({ better: a }), look = districtLook({ better: b }), air = new THREE.Color().copy(drawSky(0, 0, look.skies)), haze = look.haze * (1 + 0.5 * (1 - b)), sun = [new THREE.Color(old.sunColour), new THREE.Color(look.sunColour)], mix = (p, q, k) => p + (q - p) * k;
  const r = canvas.getBoundingClientRect(), y = r.top + r.height / 2, x = (z) => project(X0 + 12, 2, z, r)[0];
  const strips = [0, 1, 2, 3, 4, 5].map((i) => ({ at: { x: x(laneZ(i)), y }, on: () => { flyBird(new THREE.Vector3(X0 + 10 + (i % 3) * 5, 4.5 + (i % 2) * 1.6, laneZ(i)), new THREE.Vector3(1, 0, i % 2 ? 0.7 : -0.5), 2.6); } }));
  sfx('rustle'); await Promise.all([tw(sec, (k) => { S.airAt = k; airEdge(k, air, haze); s.sun.color.copy(sun[0]).lerp(sun[1], k); s.sun.intensity = mix(old.sunPower, look.sunPower, k); s.hemi.intensity = mix(old.lightPower, look.lightPower, k); }), wave({ from: { x: r.left, y }, things: [...strips, { at: { x: r.right, y } }], sec, size: 'm' })]); }
const freshTown = (b) => { if (Math.abs(b - S.townBetter) > 0.08) town(b); };
// lays the strips of S.design. unroll is the space whose strip unrolls towards the clock tower, or true for all of them, one after another
// hand is true when the child has just put this strip down: it ends with a slap and a little dust at the far end (CS-4)
function lay(unroll, hand = false) { const g = S.streetG; g.clear(); S.strips = S.design.map((k, i) => (k ? buildStrip(g, i, S.design, { roof: S.colour, stopX: S.stopX }) : null));
  if (S.crossing) buildCrossing(g, S.design, S.xc, S.colour === ROOFS[0] ? '#ff9a2d' : S.colour);
  S.strips.forEach((p, i) => { if (!p || !(unroll === true || unroll === i)) return; const delay = unroll === true ? i * 0.28 : 0; p.scale.x = 0.001; p.visible = false; tw(delay + 0.001, () => {}).then(() => { p.visible = true; beep(150 + i * 12, 0.14, 'triangle', 0.1); return tw(0.5, (k) => { p.scale.x = Math.max(0.001, ease(k)); }); }).then(() => { if (hand && p.parent) thump(i); }); });
  S.slots.forEach((q, i) => { q.visible = !S.design[i]; }); }
function thump(i) { const at = { x: X1 - 0.4, y: TOP[S.design[i]] + 0.2, z: laneZ(i) }, unit = unitFor(cam, at, view, { person: 2 }), free = unitFor(cam, at, view, { person: 99 }); sfx('slap'); S.bursts.burst('dust', at, { size: free > unit + 0.01 ? 'm' : 's', unit }); }   // far away the blocks may not grow any more, so there are more of them (GATE.md, rule 2)
function pose(mood, turn) { const g = S.famG; g.clear(); family(g, mood); if (turn !== undefined) g.rotation.y = turn; S.mood = mood; }
// between runs a quiet street: no traffic, only the things the strips brought
const idleSim = () => null;
function stopSim() { if (S.sim) S.sim.dispose(); S.sim = null; for (const k of ['bus', 'van', 'friend']) S.plates[k].hide = true; S.friendHere = false; }

// ---- every picture: the traffic moves, the count fills, the air follows --------------------------------------------------------------------
function tick(now) { const R = S.running, dt = Math.min(0.1, Math.max(0, now - (S.last ?? now))); S.bursts.tick(dt); if (carry) carry.tick(dt); let real = Math.min(1, now - (S.last ?? now)) * SPEED; S.last = now;   // the traffic keeps real time even when the machine draws slowly, in small steps
  if (S.sim) { for (; real > 0; real -= 0.05) S.sim.tick(Math.min(0.05, real)); follow(); }
  if (R) { const t = S.sim.t, k = Math.min(1, t / R.D); for (const [m] of MODE) { const want = R.done ? R.r.people[m] : Math.min(R.r.people[m], Math.floor(R.r.people[m] * Math.min(1, Math.max(0, (t - 1.5) / (R.D - 3.5))) + 0.0001)); if (want > R.c[m]) { R.c[m] = want; R.dirty = true; if (now - R.beepT > 0.12) { R.beepT = now; beep(620 + MODE.findIndex((q) => q[0] === m) * 90, 0.06, 'triangle', 0.035); } } }
    const pol = Math.round(R.pol0 + (R.r.pollution - R.pol0) * k); if (pol !== R.pol) { R.pol = pol; R.dirty = true; }
    if (R.dirty) { R.dirty = false; R.counts.set(R.c); R.checks.set({ lamps: S.lampsLit, pollution: R.pol }); }
    if (!R.done) { if (!R.curtain) applyAir(R.b0 + (R.r.better - R.b0) * ease(k)); /* cleaner air waits for the end of the test, and then comes as a curtain */ const min = 30 + Math.floor(25 * k); if (min !== R.min) { R.min = min; S.town.setClock(12, min); } if (k > 0.5 && !R.fresh) { R.fresh = true; freshTown(R.r.better); S.town.setClock(12, R.min); } } }
  S.plates.family.hide = S.view !== 'board' || S.phase === 'keep'; S.plates.family.pos.set(S.famG.position.x, 3.6, S.famG.position.z); }
// the small signs over the number 7 bus that is held up and over the delivery van follow them
function follow() { const sim = S.sim, hold = (p, obj, y) => { p.hide = !obj || S.view !== 'board'; if (obj) p.pos.set(obj.position.x, y, obj.position.z); };
  hold(S.plates.bus, sim.heldBus, 4.2); hold(S.plates.van, sim.stoppedVan, 3.6); clearTop(S.plates.bus); clearTop(S.plates.van);
  S.plates.friend.hide = !S.friendFig; if (S.friendFig) S.plates.friend.pos.set(S.friendFig.position.x, S.friendFig.position.y + 2.9, S.friendFig.position.z); }
// repair 2 Dec 2026: on a small screen a sign over a vehicle far up the street can reach the pills at the top (the place chip, the step title and the
// trial label). Then it is moved down just far enough to sit below them, so that its words are never under a pill. Elsewhere it stays where it was.
function clearTop(p) { const el = p.el; if (p.hide || !el.offsetWidth) { el.style.marginTop = ''; return; }
  const r = view.getBoundingClientRect(), [ax, ay] = project(p.pos.x, p.pos.y, p.pos.z, r), w = el.offsetWidth, h = el.offsetHeight; let down = 0;
  for (const q of document.querySelectorAll('.top .chip, .top .step, .top .trial')) { const b = q.getBoundingClientRect(); if (!b.width) continue;
    if (ax + w / 2 > b.left - 6 && ax - w / 2 < b.right + 6 && ay - h < b.bottom + 6 && ay > b.top - 6) down = Math.max(down, b.bottom + 8 - (ay - h)); }
  el.style.marginTop = down ? `${Math.ceil(down)}px` : ''; }
const look = (to, name, sec = 1.6) => { S.view = name; return glide(to, sec); };

// ---- the steps ---------------------------------------------------------------------------------------------------------------------------------
function intro() { S.phase = 'intro'; S.view = 'family'; S.crossing = true; lay(false); S.sim = startSim(S.design, { calm: true });
  ui({ step: W.introT, say: W.intro, tray: [] }); acts(); own([btn(W.run, 'sun big', () => runStreet('first'))]); }
function startSim(street, o = {}) { stopSim(); const r = work(street), sim = makeSim(S.s.g, street, r, { xc: S.xc, stopX: S.stopX, noWalkers: o.noWalkers, gap: o.gap, onBus: (n) => { if (n === 1 && !o.noFriend) busCalls(sim); else sim.clearStop(); beep(880, 0.1); setTimeout(() => beep(660, 0.14), 160); } }); sim.r = r; S.friendFig = null; return sim; }
// the first number 7 that calls at the stop: the people who waited get on, and the friend gets off and waves
function busCalls(sim) { sim.clearStop(); S.friendFig = friend(sim.g, sim.stop.x + 3.2, TOP.walking, sim.stop.z, -Math.PI / 2); S.friendHere = true; }

// One run of the street: about twenty-five seconds. The camera starts high, goes down beside the family while they wait and cross, and comes back up for the count.
async function runStreet(key) { const me = run, street = [...S.design], r = work(street), prev = S.runs[S.runs.length - 1], crossT = r.lamps === null ? 4 : Math.max(1, 2.2 * r.lamps) + 10.1;
  S.phase = 'run'; S.sel = null; S.slotG.visible = false; S.cross3.visible = false; S.shel3.visible = false; S.stopX = undefined; S.xc = XC; S.crossing = true; lay(false); S.lampsLit = 0; S.lamps.set(0); S.famG.position.set(CORNER_N[0], 0.25, CORNER_N[1]); pose('wait', -0.6); S.town.setClock(12, 30);
  const counts = countsBox(), checks = checksBox(), pol0 = Math.round((1 - (S.better - 0.04) / 0.92) * 10); S.sim = startSim(street);
  S.running = { key, r, D: 7.5 + crossT + 4.6, c: { car: 0, bus: 0, bike: 0, foot: 0 }, counts, checks, pol0, pol: pol0, b0: S.better, curtain: r.better > S.better + 0.01, beepT: 0, min: 30, dirty: true };
  ui({ step: W.runT, say: [W.runSay], tray: [], over: '' }); acts(); own([counts.el, checks.el]); showSnaps(); beep(392, 0.12); trial(); await look(BOARD, 'board', 1.4); if (me !== run) return;
  await wait(4.5); if (me !== run) return; await look(FAM_N, 'family'); if (me !== run) return;
  if (r.lamps === null) { says(W.noPave); pose('worry'); await wait(4); if (me !== run) return; }
  else { says(r.lamps ? W.waiting : W.atOnce); if (!r.lamps) await wait(1);
    for (let k = 1; k <= r.lamps; k++) { await wait(2.2); if (me !== run) return; S.lampsLit = k; S.lamps.set(k); S.running.dirty = true; beep(330 + k * 40, 0.16, 'triangle', 0.09); if (k === 3) pose('worry'); }
    S.sim.walk = true; says(W.crossing); await wait(1.1); if (me !== run) return; pose('wait'); chime();
    await walk([-51.7, -9.1], 0.7); if (me !== run) return; await walk([XC, -8.8], 0.7); if (me !== run) return; look(FAM_MID, 'family', 2.2).then(() => { if (me === run) look(FAM_S, 'family', 2.2); }); await walk([XC, 8.8], 4.4); if (me !== run) return;   // round the corner of the first shop, and then straight across
    await walk([-51.7, 9.1], 0.6); if (me !== run) return; await walk(CORNER_S, 0.6); if (me !== run) return;
    S.famG.rotation.y = Math.PI + 0.6; pose(S.friendHere ? 'cheer' : r.friend === 'arrives' ? 'wait' : 'worry'); await wait(2); if (me !== run) return; S.sim.walk = false; }
  await look(BOARD, 'board'); if (me !== run) return; const clears = S.running.curtain; if (!clears) await wait(3); else { await wait(0.6); if (me !== run) return; await airAcross(r.better); if (me !== run) return; applyAir(r.better); restRings(); await wait(0.8); } if (me !== run) return;
  S.sim.walk = true;   /* when the lunchtime is over the traffic waits at the crossing, so that no vehicle is left standing on its stripes */ const R = S.running; R.done = true; R.c = { ...r.people }; R.pol = r.pollution; applyAir(r.better); freshTown(r.better); S.town.setClock(12, 55); counts.set(R.c, marks(r).people); checks.set({ lamps: r.lamps || 0, pollution: r.pollution }, r); if (!clears) chime();   /* the curtain has just ended with its own chord */
  S.runs = S.runs.filter((q) => q.key !== key); S.runs.push({ key, street, r }); S.phase = 'result'; S.running = null;
  const haveMine = S.runs.some((q) => q.key === 'mine'), haveF = S.runs.some((q) => GOALS.includes(q.key));
  const bChange = btn(W.change, key === 'first' ? 'sun' : '', () => toBuild(key === 'first' ? null : street)), bAsk = btn(haveF ? W.again : W.ask, key === 'mine' && !haveF ? 'sun' : '', toAsk), bKeep = btn(W.keep, 'sun', toKeep);
  ui({ step: W.resultT, say: tell(key, r, prev), tray: [], over: null }); own([counts.el, checks.el]); acts(...(key === 'first' ? [bChange] : haveMine && haveF ? [bKeep, bAsk, bChange] : haveMine ? [bAsk, bChange] : [bChange, bAsk]));
  // the discoveries (PART-2-PLAN.md, section 3): Florence's street beside one the child laid, and a street the child changed after seeing what it gave up
  if (GOALS.includes(key) && prev && prev.key === 'mine') found(DISCOVERIES, 'street.florence', { at: $('snaps').querySelector('.snap') });
  const was = S.from; S.from = null; if (key === 'mine' && was && street.some((q, i) => q !== was.street[i])) { const a = marks(was.r), b = marks(r), RANK = { p: 0, f: 1, g: 2 }, up = ['people', 'crossing', 'pollution', 'speed'].find((c) => RANK[b[c]] > RANK[a[c]]);
    if (up) found(DISCOVERIES, 'street.revise', { at: up === 'people' ? counts.el.querySelector('.tot') : checks.el.children[['crossing', 'pollution', 'speed'].indexOf(up)] }); } }
function walk(to, sec) { const g = S.famG, a = [g.position.x, g.position.z]; g.rotation.y = Math.atan2(to[0] - a[0], to[1] - a[1]); return tw(sec, (k) => { g.position.set(a[0] + (to[0] - a[0]) * k, 0.25 + Math.abs(Math.sin(k * sec * 9)) * 0.08, a[1] + (to[1] - a[1]) * k); }); }
function showSnaps() { const q = S.runs[S.runs.length - 1]; $('snaps').innerHTML = q ? `<div class="snap"><b>${esc(W.before)}: ${esc(W.title[q.key])}</b>${mini(q.street)}<span>${q.r.total} people got through</span></div>` : ''; }

// ---- the child builds a street -----------------------------------------------------------------------------------------------------------------
function toBuild(from) { stopSim(); S.phase = 'build'; S.crossing = false; S.stopX = undefined; S.from = from ? { street: [...from], r: work(from) } : null; S.design = from ? [...from] : [null, null, null, null, null, null]; S.sel = null; S.famG.position.set(CORNER_N[0], 0.25, CORNER_N[1]); pose('wait', -0.6); S.lamps.set(0); S.lampsLit = 0;
  lay(false); S.slotG.visible = true; look(BOARD, 'board'); const calm = Math.min(0.55, S.better); /* the haze of a polluted street stays until a cleaner street has been tested, so that the curtain has something to clear (CS-1) */ airTo(calm).then(() => { if (S.phase === 'build') freshTown(calm); }); showSnaps(); ui({ step: W.buildT, say: W.build, tray: [], over: '' }); drawBuild(); beep(300, 0.1); }
const stockNow = () => { const left = { ...STOCK }; for (const k of S.design) if (k) left[k]--; return left; };
function drawBuild(hint) { const left = stockNow(), full = S.design.every(Boolean), box = document.createElement('div'); box.className = 'strips'; if (S.sel && !left[S.sel]) S.sel = null;
  for (const k of KINDS) { const b = document.createElement('button'); b.className = `tok strip${S.sel === k ? ' on' : ''}${left[k] ? '' : ' used'}`; b.dataset.kind = k; b.innerHTML = `<span class="sw6 k-${k}">${SHORT[k]}</span><span>${NAME[k]}<small>${W.left(left[k])}</small></span>`;
    b.onpointerdown = (e) => { if (!stockNow()[k]) return; e.preventDefault(); S.drag = { kind: k, from: 'tray', x: e.clientX, y: e.clientY, moved: false }; }; box.append(b); }
  const go = btn(W.run, 'sun big', () => runStreet('mine')), clear = btn(W.clear, '', () => { S.design = [null, null, null, null, null, null]; S.sel = null; lay(false); drawBuild(); beep(220, 0.1); }); go.disabled = !full;
  own([box]); acts(go, clear); says(S.sel ? [full ? W.full : W.build[0], W.strip[S.sel]] : full ? [W.full, hint].filter(Boolean) : hint ? [hint, W.build[1]] : W.build);
  S.slots.forEach((q, i) => { q.userData.yellow.visible = !S.design[i] && !!(S.sel || (S.drag && S.drag.moved)); }); }
// the hint about how strips work together, for the strip that was just laid
function hintFor(i) { const d = S.design, k = d[i], by = (a, b) => d.some((x, j) => x === a && (d[j - 1] === b || d[j + 1] === b));
  if (k === 'bus' || (k === 'walking' && d.includes('bus'))) return by('bus', 'walking') ? W.hintStop : k === 'bus' ? W.hintNoStop : null; if ((k === 'trees' || k === 'walking') && by('trees', 'walking')) return W.hintShade; if (k === 'parking') return W.hintPark; return null; }
function placeAt(i, kind) { S.design[i] = kind; S.sel = null; lay(i, true); drawBuild(hintFor(i)); }
function takeBack(i) { S.design[i] = null; lay(false); drawBuild(); beep(240, 0.08); }
function moveStrip(from, to) { const a = S.design[from]; S.design[from] = S.design[to]; S.design[to] = a; lay(to, true); drawBuild(hintFor(to)); }
// which of the six spaces the mouse is over, or -1
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
function ground(e) { const r = canvas.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return null; v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const o = ray.ray.origin, d = ray.ray.direction; if (d.y >= 0) return null; const t = (0.2 - o.y) / d.y; return [o.x + d.x * t, o.z + d.z * t]; }
// while the child builds, the six spaces belong to the task, and while the child places the crossing, its three places do (alive/: no toy answers there)
claim((x, y) => { if (!S) return false; const e = { clientX: x, clientY: y }; if (S.phase === 'build') return !!S.drag || spaceAt(e) >= 0; if (S.phase === 'crossing') { const p = ground(e); return !!p && Math.abs(p[1]) < 9.5 && CROSSINGS.some((c) => Math.abs(p[0] - c) < 3.4); } if (S.phase === 'shelter') return shelterAt(e) >= 0; return false; });
// which of the three places for the shelter the mouse is over, or -1
function shelterAt(e) { const p = ground(e); return p && Math.abs(p[1] - S.shel3.position.z) < 2 ? SHELTERS.findIndex((x) => Math.abs(p[0] - x) < 3.2) : -1; }
function spaceAt(e) { const p = ground(e); return p && p[0] > X0 - 4 && p[0] < X1 + 2 && Math.abs(p[1]) < 9 ? Math.floor((p[1] + 9) / 3) : -1; }
// the label that the child carries has weight (CS-4): it follows a little behind the mouse and leans as it goes. Where the strip lands is decided from the mouse and never from the label
let ghost = null, carry = null, held = [0, 0]; const spacesNow = () => { const r = canvas.getBoundingClientRect(); return [0, 1, 2, 3, 4, 5].map((i) => { const p = project(X0 + LEN / 2, 0.2, laneZ(i), r); return [p[0] + held[0], p[1] + held[1]]; }); };
const showGhost = (kind, e) => { if (!ghost) { ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.innerHTML = `<span class="sw6 k-${kind}">${SHORT[kind]}</span>${NAME[kind]}`; ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`; (document.querySelector('.ui') || document.body).append(ghost) /* .ui holds the kit's colours and letters, which the card needs */; const b = ghost.getBoundingClientRect(); held = [b.left + b.width / 2 - e.clientX, b.top + b.height / 2 - e.clientY]; carry = carryDom(ghost, { weight: 'normal', places: spacesNow() }); }
  carry.to([e.clientX + held[0], e.clientY + held[1]]); };
// back = true: the strip came from the band and was let go off the street, so its label goes back to where it was picked up
const dropGhost = (back) => { if (!ghost) return; const g = ghost, c = carry; ghost = null; carry = null; if (back) c.miss().then(() => { c.stop(); g.remove(); }); else { c.stop(); g.remove(); } };
canvas.addEventListener('pointerdown', (e) => { if (!S) return; if (S.phase === 'shelter') { const i = shelterAt(e); if (i >= 0) chooseShelter(i); return; } if (S.phase === 'crossing') { const p = ground(e); if (p && Math.abs(p[1]) < 9.5) { const i = CROSSINGS.findIndex((x) => Math.abs(p[0] - x) < 3.4); if (i >= 0) chooseCrossing(i); } return; }
  if (S.phase !== 'build') return; const i = spaceAt(e); S.press = i; if (i >= 0 && S.design[i] && !S.sel) S.drag = { kind: S.design[i], from: i, x: e.clientX, y: e.clientY, moved: false }; });
addEventListener('pointermove', (e) => { if (!S) return; if (S.phase === 'shelter') { view.classList.toggle('can', shelterAt(e) >= 0); return; } if (S.phase === 'crossing') { const p = ground(e); view.classList.toggle('can', !!p && Math.abs(p[1]) < 9.5 && CROSSINGS.some((x) => Math.abs(p[0] - x) < 3.4)); return; }
  if (S.phase !== 'build') return; const d = S.drag; if (d) { if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) { d.moved = true; drawBuild(); } if (d.moved) showGhost(d.kind, e); }
  const i = spaceAt(e); view.classList.toggle('can', i >= 0 && (!!S.sel || !!S.design[i] || !!(d && d.moved))); S.slots.forEach((q, j) => { q.userData.yellow.scale.y = j === i ? 2.2 : 1; }); });
addEventListener('pointerup', (e) => { if (!S || S.phase !== 'build') return; const d = S.drag, i = spaceAt(e); S.drag = null; dropGhost(!!d && d.moved && d.from === 'tray' && i < 0);
  if (d && d.moved) { if (d.from === 'tray') { if (i >= 0) placeAt(i, d.kind); else drawBuild(); } else if (i >= 0 && i !== d.from) moveStrip(d.from, i); else if (i < 0) takeBack(d.from); else drawBuild(); return; }
  if (d && d.from === 'tray') { S.sel = S.sel === d.kind ? null : d.kind; beep(520, 0.06); drawBuild();
    if (S.sel) { S.kinds.add(S.sel); if (S.kinds.size > 1 && !S.design.every(Boolean)) found(DISCOVERIES, 'street.strip', { at: document.querySelector(`[data-kind="${S.sel}"]`) }); } return; }
  if (i >= 0 && i === S.press && e.target === canvas) { if (S.sel) placeAt(i, S.sel); else if (S.design[i]) takeBack(i); } });

// ---- the child asks Florence to arrange the street for one goal ---------------------------------------------------------------------------------
function toAsk() { stopSim(); S.phase = 'ask'; S.goal = undefined; S.slotG.visible = false; S.crossing = false; lay(false); look(BOARD, 'board'); showSnaps(); ui({ step: W.askT, say: W.askSay, tray: [], over: '' }); acts(); drawAsk(); }
function drawAsk() { const [sen, row] = sentenceRow(W.sentence, [S.goal], 0, () => {}, (gap, k) => { S.goal = k; beep(560 + k * 60, 0.08); drawAsk(); }), go = btn(W.ask, 'sun', florence); go.disabled = S.goal === undefined; $('tray').className = 'tray wide'; $('tray').replaceChildren(sen, row, go); }
async function florence() { const me = run, g = S.goal, key = GOALS[g], plan = arrange(key); S.phase = 'laying'; S.laidN = 0; S.design = [null, null, null, null, null, null]; lay(false); S.slotG.visible = true; ui({ step: W.askT, say: [W.laying(g)], tray: [], over: null }); own([]); acts(); await wait(0.9); if (me !== run) return;
  for (let i = 0; i < 6; i++) { S.design[i] = plan[i]; lay(i); S.laidN = i + 1; says([W.laying(g), W.space(i, NAME[plan[i]].toLowerCase())]); await wait(0.85); if (me !== run) return; while (S.hold && i === 2) { await wait(0.2); if (me !== run) return; } }   // the child watches each strip unroll and hears its name
  S.slotG.visible = false; S.phase = 'laid'; says(W.laid(g)); acts(btn(W.run, 'sun', () => runStreet(key)), btn(W.again, '', toAsk)); }

// ---- the child keeps a street, places the crossing and chooses a colour -----------------------------------------------------------------------
function toKeep() { stopSim(); S.phase = 'keep'; look(BOARD, 'board'); $('snaps').innerHTML = ''; const list = S.runs.slice(-4), o = $('over'); o.className = 'over keep'; o.style.setProperty('--n', list.length);
  const res = (ev, text, m) => `<div class="res"><span>${ev} ${esc(text)}</span>${markHtml(m)}</div>`;
  o.innerHTML = list.map((q, n) => { const r = q.r, k = marks(r); return `<div class="card"><h3>${esc(W.title[q.key])}</h3>${mini(q.street)}<div class="res big"><span><b>${r.total}</b> people got through</span>${markHtml(k.people)}</div>`
    + res(dots(r.lamps || 0, ''), r.lamps === null ? 'No pavement.' : r.lamps === 0 ? 'Crossed at once.' : `Waited: ${r.lamps} of the 5 waiting lights.`, k.crossing) + res(meter(r.pollution, ''), `Pollution: ${r.pollution} of 10.`, k.pollution) + res(r.cars ? meter(r.speed, '', 5) : '', speedWords(r), k.speed) + `<p class="gives">${esc(givesUp(r))}</p><button class="btn sun" data-keep="${n}">${W.keepThis}</button></div>`; }).join('');
  o.onclick = (e) => { const b = e.target.closest('[data-keep]'); if (b) kept(list[+b.dataset.keep]); }; ui({ step: W.keepT, say: W.keepSay, tray: [], over: null }); own([]); acts(); o.querySelectorAll('.card').forEach((c) => speakable(c)); }
function kept(q) { S.kept = q; S.design = [...q.street]; S.more = { crossing: 0, shelter: null, colour: ROOFS.indexOf(S.colour) }; save(q.street); music({ mood: 'full' }); $('over').className = 'over'; $('over').innerHTML = ''; S.phase = q.r.busStop ? 'shelter' : 'crossing'; S.crossing = false; S.stopX = q.r.busStop ? NOSHELTER : undefined; lay(false); airTo(q.r.better).then(() => freshTown(q.r.better)); chime(); if (q.r.busStop) shelterStep(); else crossingStep(); }
// a street with a bus stop: the child first puts the shelter at one of three places on the pavement beside the bus lane (PART-2-PLAN.md, 5.2)
function shelterStep() { const r = S.kept.r, z = laneZ(r.bus) + (S.design[r.bus - 1] === 'walking' ? -1 : 1) * 3; S.shel3.position.z = z; S.shel3.visible = true; S.shelPlates.forEach((p) => { p.pos.set(p.pos.x, 1.2, z); p.hide = false; }); ui({ step: W.crossT, say: W.shelterSay, tray: [], over: null }); own([]); }
function chooseShelter(i) { S.stopX = SHELTERS[i]; S.more.shelter = i; save(S.kept.street); S.shel3.visible = false; S.shelPlates.forEach((p) => { p.hide = true; }); view.classList.remove('can'); lay(false); beep(300, 0.12); S.phase = 'crossing'; crossingStep(); }
function crossingStep() { S.cross3.visible = true; S.crossPlates.forEach((p) => { p.hide = false; }); ui({ step: W.crossT, say: W.crossSay, tray: [], over: null }); own([]); }
function chooseCrossing(i) { S.xc = CROSSINGS[i]; S.more.crossing = i; save(S.kept.street); S.cross3.visible = false; S.crossPlates.forEach((p) => { p.hide = true; }); view.classList.remove('can'); S.phase = 'colour'; S.crossing = true; lay(false); beep(180, 0.14); drawColour(); }
function drawColour() { const row = document.createElement('div'); row.className = 'row'; ROOFS.forEach((c, k) => { const b = document.createElement('button'); b.className = `sw${S.colour === c ? ' on' : ''}`; b.style.background = c; b.dataset.c = k; b.setAttribute('aria-label', ['Blue', 'Yellow', 'Red'][k]); b.onclick = () => { S.colour = c; S.more.colour = k; save(S.kept.street); lay(false); beep(500 + k * 80, 0.08); drawColour(); }; row.append(b); });
  says(W.colourSay(S.kept.r.busStop)); own([row]); acts(btn(W.finish, 'sun', finale)); }
// what Florence says about the friend's way from the shelter to the crossing
const near = (xc) => (Math.abs(S.stopX - xc) < 8 ? W.friendNear : W.friendFar);
// the friend, just off the number 7, walks along the pavement from the child's shelter to the child's crossing. The camera goes along beside the friend, over the bus lane, which the bus has just left
async function friendWalks(me, xc, sd) { const st = S.sim.stop, from = st.x, to = xc + 0.6, f = S.friendFig = friend(S.sim.g, from, TOP.walking, st.z, Math.sign(to - from) * Math.PI / 2, false), sec = Math.max(1.6, Math.abs(to - from) / 3.2);
  ui({ step: W.crossT, say: [near(xc)], tray: [], over: null }); own([]); const beside = (x) => ({ eye: [x - 6.5, 4.3, st.z - sd * 5.6], at: [x + 1.2, 1.5, st.z - sd * 0.2] }); await look({ ...beside(from), fov: 46 }, 'end', 1.8); if (me !== run) return; await wait(0.6); if (me !== run) return; S.sim.walk = true;
  const step = (a, b, n) => { f.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); return tw(n, (k) => { f.position.set(a[0] + (b[0] - a[0]) * k, TOP.walking + Math.abs(Math.sin(k * n * 8)) * 0.08, a[1] + (b[1] - a[1]) * k); Object.assign(S.s, beside(f.position.x)); }); };
  await step([from, st.z], [to, st.z], sec); if (me !== run) return; if (Math.abs(st.z - 8.3 * sd) > 2) await step([to, st.z], [to, 8.3 * sd], 1.6); if (me !== run) return;
  while (S.holdFriend) { await wait(0.2); if (me !== run) return; }   // the script that plays the part may hold the friend here for its picture
  const busy = () => S.sim.g.children.some((o) => o.userData.len && Math.abs(o.position.x - xc) < o.userData.len / 2 + 1.1); for (let k = 0; k < 24 && busy(); k++) { await wait(0.25); if (me !== run) return; } }   // no vehicle is left standing on the crossing
// the family crosses on the child's crossing and meets the friend. If the number 7 has no stop on this street, the friend has walked from the clock tower
async function finale() { const me = run, r = S.kept.r, xc = S.xc, d = S.design; S.phase = 'finale'; own([]); acts();
  // The low camera stands in the street a little way before the crossing, in a lane on the southern side. The traffic of that side waits beyond the crossing, so the lane is empty there.
  const lane = [3, 4].find((i) => d[i] === 'cars' || d[i] === 'bus') ?? [3, 4].find((i) => d[i] !== 'trees' && d[i] !== 'parking') ?? 3, zc = laneZ(lane), endZ = zc + (zc < 3 ? 3.1 : 1.5), LOW = { eye: [xc - 5.5, 2.2, zc], at: [xc + 1, 1.9, zc - 3], fov: 54 };
  // With a bus stop, the friend gets off the number 7 at the child's shelter and walks along that pavement to the crossing first (PART-2-PLAN.md, 5.2). When that is the pavement on the
  // northern side, the family comes over from the southern side, so that they still meet across the street
  const off = r.friend === 'arrives', sd = off && laneZ(r.bus) + (d[r.bus - 1] === 'walking' ? -1 : 1) * 2.5 < 0 ? -1 : 1;
  S.famG.position.set(xc - 0.3, 0.25, -8.4 * sd); pose('wait', sd > 0 ? 0 : Math.PI); S.sim = startSim(d, { noFriend: true, noWalkers: true, gap: 5.5 });
  if (off) { for (let k = 0; k < 400 && !S.sim.busStopped; k++) S.sim.tick(0.05); for (let k = 0; k < 56; k++) S.sim.tick(0.05); await friendWalks(me, xc, sd); if (me !== run) return; }
  S.sim.walk = true; if (S.friendFig) S.friendFig.removeFromParent(); S.friendFig = friend(S.sim.g, xc + 0.6, 0.3, 8.3 * sd, Math.atan2(-0.8, -0.6 * sd));   // the friend waits on the far side, where the camera sees them beside the family and not behind them S.friendHere = true;
  const how = off ? near(xc) : r.friend === 'no stop' ? 'The number 7 had no stop on this street, so your friend walked from the clock tower.' : r.friend === 'stuck' ? 'The number 7 was stuck among the cars, so your friend got off early and walked.' : 'No bus can use this street, so your friend walked from the clock tower.';
  ui({ step: W.crossT, say: [how, 'The traffic stops at your crossing, and your family crosses.'], tray: [], over: null }); own([]); await look(sd > 0 ? LOW : { eye: LOW.eye, at: [xc + 0.5, 2, 6.2], fov: 46 }, 'end', 1.8); if (me !== run) return; await wait(1.4); if (me !== run) return; chime();
  await walk([xc - 0.4, sd > 0 ? -2 : zc + 3.6], sd > 0 ? 2.6 : 1.8); if (me !== run) return; while (S.hold) { await wait(0.2); if (me !== run) return; }   // the script that plays the part may hold the family here for its picture
  const end = sd > 0 ? endZ : zc - 6; look(sd > 0 ? { eye: LOW.eye, at: [xc + 0.5, 2, 6.2], fov: 46 } : { eye: LOW.eye, at: [xc + 0.6, 1.9, -7], fov: 42 }, 'end', 2.6); await walk([xc - 0.5, end], sd > 0 ? 2.6 : 3.4); if (me !== run) return; pose('cheer', Math.atan2(-5, zc - end)); jingle(); bright(); await wait(1.4); if (me !== run) return;   // the traffic goes on waiting, because the family and the friend are still at the crossing
  S.phase = 'end'; const framed = window.parent !== window && QS.get('next'), tell2 = (what) => { try { window.parent.postMessage({ cityStreetsPart: what, part: 'redesign-the-street', street: S.kept.street }, '*'); } catch (e) { /* alone */ } }; if (window.parent !== window) tell2('end');
  ui({ step: W.endT, say: ['Your family crossed the street and met the friend.', `You kept ${W.kept[S.kept.key]}. It is saved for the rest of City Streets.`], tray: [], over: null });
  own([]); acts(...(framed ? [btn(QS.get('next'), 'sun', () => tell2('next'))] : []), btn(W.replay, framed ? '' : 'sun', boot)); }

// where things are in the world, for the script that plays the part through
function spot(name, i) { if (name === 'space') return [X0 + 5, 0.2, laneZ(i)]; if (name === 'crossing') return [CROSSINGS[i], 0.3, 2]; if (name === 'shelter') return [SHELTERS[i], 0.4, S.shel3.position.z]; return [0, 0, 0]; }
boot(); glass(DISCOVERIES, { slip: 'top' });
