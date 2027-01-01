// Level 2, the hand-over, in two parts (ANSWERS.md, fault 1). For ten seconds the picture stays on the crew's tower, and the Top Yard is built from its poles, floor by floor; then it cuts to the deck for five seconds, where the neighbourhood stands and families carry their boxes in. Everything drawn is the yard's; this file only moves it.
import { group, bake } from '../../yard/mats.js';
import { setScene, SPEED } from '../../../level-kit/stage.js';
import { hold as handHold } from '../../../engage/hand.js';
import { wait } from '../../../engage/base.js';
import { lightScene, clouds } from '../../yard/light.js';
import { CAMERAS, pic } from '../../yard/cam.js';
import { buildSite, buildDeck, asThings, at, top, TOPS } from '../../yard/site.js';
import { building, block } from '../../yard/pieces.js';
import { person, family } from '../../yard/folk.js';
import { makeAlive } from '../../yard/alive.js';
import { sfx } from '../../yard/sounds.js';
import { IDS, get, where } from '../../yard/place-model.js';
import { W68, W69, W_CP1 } from './words.js';
const teal = '#1f9a96', CREW = [{ skin: '#b57d54', hair: '#1b1b22', style: 'short', shirt: '#f2ead8', dungarees: teal, legs: teal, cap: '#13706d' }, { skin: '#f3cda8', hair: '#8d5d32', style: 'bun', shirt: '#f2ead8', dungarees: teal, legs: teal }, { skin: '#80543a', hair: '#2a1d16', style: 'short', shirt: '#f2ead8', dungarees: teal, legs: teal, cap: '#13706d' }];
const S01 = (v) => Math.max(0, Math.min(1, v));
export async function handover({ Y, rec, from, setStep, say, pauseTray, setTray, bubble, held, btn, before, after = () => {} }) {
  const V = pic(CAMERAS.map), s = V.use(lightScene('springDay', { half: 46, focus: [0, 0, 0] })), floors = rec.poles.floors, S = buildSite(s, { stage: 2, rec, folk: false, bake: false }), root = group(s.g), plan = rec.place.plan;
  const tower = CREW.map((o) => person(Y.s.g, o).size(1.05)), top1 = Y.building(floors, tower);
  // everything that rises is kept apart from the ground, and joined into a few meshes of its own
  const homes = IDS.filter((id) => S.buildings[id]).map((id, i) => { const B = S.buildings[id], p = get(plan, id), [x, , z] = at(p), svc = ['shop', 'school', 'doctor'].includes(id), old = group(root); building(old, id, { x, z, form: svc ? 'timber' : 'outline', wall: where(p) === 'slope', season: 'spring', clock: '08:50' }); bake(old); bake(B); B.userData.live = true; return { B, old, i, x, z }; });
  const blocks = TOPS.map((t, i) => { const n = floors[i]; if (!n) return null; const [x, y, z] = top(t), full = S.blocks[i], steps = []; for (let k = 1; k < n; k++) { const g = group(root, x, y + 0.05, z); block(g, k, { i, form: 'full', season: 'spring', lit: 0 }); bake(g); steps.push(g); } bake(full); full.userData.live = true; steps.push(full); const poles = group(root, x, y + 0.05, z), P = block(poles, n, { i, form: 'poles' }); bake(poles); return { n, i, steps, poles, cloth: P.userData.parts.cloth || [] }; }).filter(Boolean);
  bake(S.g); const D = buildDeck(s, V), sky = clouds(s, [[-22, 17.5, -110, 0.6], [22, 20, -112, 0.75], [60, 17, -110, 0.5]]);
  const crew = CREW.map((o) => person(root, o).size(1.05)), spots = [...homes.map((q) => [q.x + 2.4, 0, q.z + 2.4]), ...blocks.map((q) => { const [x, y, z] = top(TOPS[q.i]); return [x + 1.2, y, z + 3]; })], fams = Array.from({ length: 8 }, (_, i) => { const f = family(root, i, { purse: false, cases: true }); f.size(1.1); f.root.visible = false; return f; });
  let film = null, rate = 1; const play = (sec, frame) => new Promise((res) => { film = { t: 0, sec, frame, res, last: performance.now(), paused: false }; });
  // the clock starts with the first picture that is drawn, and one slow picture never takes more than a second of the film
  const go = (t) => { const now = performance.now(); if (film && !film.paused) { const f = film; f.t = Math.min(f.sec, f.t + (f.on ? Math.min(1, (now - f.last) / 1000) : 0) * SPEED * rate); f.on = true; f.last = now; f.frame(f.t / f.sec, t); if (f.t >= f.sec) { film = null; f.res(); } } else if (film) film.last = now; };
  s.tick = (t, dt) => { S.tick(t, dt); sky.tick(t); D.greta?.tick(t, dt); crew.forEach((c) => c.tick(t, dt)); fams.forEach((f) => f.root.visible && f.tick(t, dt)); go(t); }; Y.out = (t, dt) => { tower.forEach((c) => c.tick(t, dt)); go(t); };
  // every other family stops on the pavement by the gate, where the child can see it; the others go through the gate and up the street
  const stay = [[292, 476], [372, 486], [452, 482], [548, 480]].map(([x, y]) => V.ground(x, y, 0.05)), path = (i, u) => { const lane = (i % 2 ? 1 : -1) * 0.7, end = stay[i >> 1], P = i % 2 ? [[24 - i * 0.6, 0, 16.6], [end[0] + 2, 0, 16.2], [end[0] + 1, 0, end[2] + 0.8], end] : [[24 - i * 0.6, 0, 16.2 + lane * 0.5], [0.2, 0, 16.2], [-0.6, 0, 8.8], [(i % 4 ? 1.6 : -1.6), 0, 2 - i * 0.35]], k = S01(u) * 3, j = Math.min(2, Math.floor(k)), f = k - j; return [P[j][0] + (P[j + 1][0] - P[j][0]) * f, P[j][1] + (P[j + 1][1] - P[j][1]) * f, P[j][2] + (P[j + 1][2] - P[j][2]) * f]; };
  const build = (k, t, kb = k) => { homes.forEach((q) => { const u = S01((k - 0.04 - q.i * 0.045) / 0.2); q.B.visible = u > 0; q.B.scale.y = Math.max(0.02, u); q.old.visible = u < 0.95; }); blocks.forEach((q, j) => { const u = S01((kb - 0.12 - j * 0.045) / 0.4), f = Math.floor(u * (q.n + 0.001)); q.steps.forEach((g, n) => { g.visible = n + 1 === f; }); q.poles.visible = f < q.n; q.cloth.forEach((c, n) => { c.visible = n >= f; }); });
    crew.forEach((c, i) => { const u = S01(k / 0.75) * (spots.length / 3), j = Math.floor(u), a = spots[Math.min(spots.length - 1, j * 3 + i)] || spots[0], b = spots[Math.min(spots.length - 1, j * 3 + 3 + i)] || a, w = S01((u - j - 0.6) / 0.4); c.at(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w + Math.abs(Math.sin(t * 9 + i)) * 0.05, a[2] + (b[2] - a[2]) * w).pose('carry'); });
    fams.forEach((f, i) => { const u = S01((k - 0.42 - i * 0.03) / 0.34); f.root.visible = u > 0; const p = path(i, u), n = path(i, Math.min(1, u + 0.01)); f.at(p[0], p[1] + (u < 1 ? Math.abs(Math.sin(t * 8 + i)) * 0.06 : 0), p[2]); f.face(u < 1 ? Math.atan2(n[0] - p[0], n[2] - p[2]) : (i % 2 ? -0.2 : 0.2)); const st = u >= 1 ? 2 : null; if (f.state !== st) { f.state = st; f.mood(st); } }); };
  build(0.6, 0, 1); makeAlive(s, [...S.things, ...asThings([D.greta, ...crew].filter(Boolean))], { busy: () => !!film }); if (from === 'moved-in') setScene(s); else { top1.pose(0, 0); setStep('building'); say([W68]);
    // the button that the child may hold: while it is held the builders work half as fast again, and a plain click gives one second of it
    const fast = btn(W_CP1, 'sun', () => {}); fast.type = 'button'; fast.dataset.id = 'faster'; let press = 0; await before?.();
    const go15 = () => { if (!press) { press = performance.now(); rate = 1.5; } }, slowDown = () => { const p = press; press = 0; if (performance.now() - p < 250) wait(1).then(() => { if (!press) rate = 1; }); else rate = 1; };
    const grip = handHold({ view: fast, hit: () => { go15(); return true; }, sec: 1e6, click: false, sound: false, onRelease: slowDown });
    pauseTray((v) => { if (film) film.paused = v; }, [fast]); let n = -1, cut = false; window.yardFilm = () => film && { t: film.t, sec: film.sec, paused: film.paused, deck: cut }; await play(15, (k, t) => { const T = k * 15; if (T < 10) top1.pose(T / 10, t); else { if (!cut) { cut = true; setScene(s); } build(0.6 + (T - 10) * 0.08, t, 1); } const m = Math.floor(k * 14); if (m !== n) { n = m; sfx(rate > 1 ? (m % 2 ? 'hammer' : 'saw') : k > 0.66 && m % 3 === 0 ? 'wheels' : m % 2 ? 'hammer' : 'wood'); } }); grip.stop(); rate = 1; after(); }
  build(1, 0); setTray([]); say([]);   // while Greta speaks, Florence's band holds no sentence
  setStep('moved-in'); D.greta?.wave(1.5); sfx('hello'); bubble(W69); await new Promise((r) => setTimeout(r, 1000)); await held();   // "Next" comes a second after "Pause" has gone, so that a late press on "Pause" does not turn the words away
  }
