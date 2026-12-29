// The Crash Dome of the Invention Workshop (../../game/PART-2-PLAN.md, section 7.5): Tin Pickle tries whatever the child has built, as often as the child likes. The place and
// the four films are those of ../4-crash-test/scene.js, unchanged; result(), playFilm(), cues(), animateControl() and the four controls are copied from that level's level.js,
// without its plates, marks, bubbles, sentences, replay, records and discoveries. Nothing here says how a test went.
//   const D = makeDome({ paint, stamp, layer, told, life })   made once in a visit
//   D.show(inv)   puts the invention on the practice tower and rests; D.place() lays the controls over the desk; D.stop() ends a film (when the child goes back)
import { view } from '../../../level-kit/stage.js';
import { PARTS, facts, egg, loudParts } from '../../yard/judge.js';
import { sound, partSound } from '../../yard/yard-sound.js';
import { alive } from '../../yard/alive.js';
import { makeWorld, DUR, AUTH } from '../4-crash-test/scene.js';

export const TESTS = ['weigh', 'ride', 'wriggle', 'rain'], NAMES = { weigh: 'Weigh-in', ride: 'Ride', wriggle: 'Wriggle', rain: 'Rain' };
const SVG = {
  weigh: `<svg viewBox="0 0 100 100"><rect x="22" y="70" width="56" height="18" rx="5" fill="#3a3f4a"/><rect x="30" y="64" width="40" height="10" rx="3" fill="#5a616e"/><g class="arm"><rect x="46" y="20" width="8" height="50" rx="3" fill="#9aa4b0"/><circle cx="50" cy="20" r="14" fill="#ffd23f" stroke="#26355e" stroke-width="4"/></g></svg>`,
  ride: `<svg viewBox="0 0 100 100"><circle class="fill" cx="50" cy="50" r="44" fill="none" stroke="#1f8f8a" stroke-width="6" stroke-dasharray="276" stroke-dashoffset="276" transform="rotate(-90 50 50)"/><g class="key"><rect x="46" y="52" width="8" height="34" rx="3" fill="#9aa2ad"/><circle cx="34" cy="36" r="16" fill="none" stroke="#c0703f" stroke-width="8"/><circle cx="66" cy="36" r="16" fill="none" stroke="#c0703f" stroke-width="8"/></g></svg>`,
  wriggle: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#3a3f4a"/><g class="knob"><circle cx="50" cy="50" r="30" fill="#5a616e"/><rect x="46" y="22" width="8" height="22" rx="3" fill="#f2e6cc"/></g></svg>`,
  rain: `<svg viewBox="0 0 100 100"><g class="wheel"><circle cx="50" cy="50" r="38" fill="none" stroke="#c8343a" stroke-width="9"/>${[0, 60, 120].map((a) => `<rect x="46" y="14" width="8" height="72" rx="3" fill="#a3282e" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="9" fill="#3a3f4a"/></g></svg>`,
};
const REST = 1500;   // the film's last moment stays this long, in milliseconds

function result(kind, inv) { const f = facts(inv); return { kind, inv: JSON.parse(JSON.stringify(inv)), weight: f.weight, carry: f.carry, lifts: f.lifts, holds: f.holds, dry: f.dry, egg: egg(inv), loud: loudParts(inv).length > 0, stairs: !PARTS[inv.wayUp].onStairs }; }

export function makeDome({ paint, stamp, layer, onFilm = () => {} }) {
  const Wd = makeWorld({ paint, stamp }); let shown = false, playing = null, inv = null, turn = 0;
  const life = alive(Wd.yard, { busy: () => !shown || !!playing });
  const ctl = {}, lab = {};
  for (const k of TESTS) { const b = document.createElement('button'); b.className = `ct-ctl ct-${k}`; b.innerHTML = SVG[k]; b.dataset.test = k; b.setAttribute('aria-label', NAMES[k]); b.onclick = () => run(k); layer.append(b); ctl[k] = b;
    const l = document.createElement('div'); l.className = 'ii-told ct-clab'; l.textContent = NAMES[k]; layer.append(l); lab[k] = l; }
  function playFilm(kind, out, id) { return new Promise((resolve) => { const d = DUR[kind], t0 = performance.now(), fired = new Set();
    const step = () => { if (id !== turn) { resolve(false); return; } const t = Math.min(d, (performance.now() - t0) / 1000); Wd.pose(kind, out, t); cues(kind, out, t, fired); if (t >= d) { resolve(true); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
  function cues(kind, out, t0, fired) { const t = t0 * AUTH[kind] / DUR[kind], way = out.inv.wayUp, seat = out.inv.seat; const at = (name, s, fn) => { if (t >= s && !fired.has(name)) { fired.add(name); fn(); } };
    at('start', 0, () => sound('whirr', { gain: 0.5 }));
    if (kind === 'weigh') { at('crane', 0.1, () => sound('hoist', { gain: 0.3 })); at('dial', 1.3, () => sound('tick', { gain: 1 }));
      if (out.lifts) { at('lift', 1.7, () => sound(partSound(way), { gain: 0.7 })); at('trot', 3.6, () => sound('woof', { gain: 0.6 })); at('gate', 4.3, () => sound('clank', { gain: 0.3 })); }
      else { at('strain', 1.7, () => sound(partSound(way), { gain: 0.6 })); if (way === 'balloons') at('loose', 2.5, () => sound('whistle', { gain: 0.6 })); at('sink', 2.8, () => sound('whimper', { gain: 0.35 })); } }
    if (kind === 'ride') { at('key', 0, () => sound('tick', { gain: 1.2 })); at('key2', 0.4, () => sound('tick', { gain: 1.2 })); at('key3', 0.8, () => sound('tick', { gain: 1.2 }));
      at('go', 1.0, () => sound(partSound(way), { gain: 0.8 })); for (const p of loudParts(out.inv)) at(`loud${p}`, 1.1, () => sound(partSound(p), { gain: 0.7 }));
      if (out.egg === 'smashed') { at('smash', way === 'rockets' ? 2.4 : 1.8, () => sound('whistle', { gain: 0.7 })); at('splat', way === 'rockets' ? 3.4 : 2.8, () => sound('splat', { gain: 0.6 })); }
      if (out.egg === 'cracked') at('crack', 2.6, () => sound('pock', { gain: 0.6 }));
      if (!out.stairs) at('gus', 2.5, () => sound('bonk', { gain: 0.3, toy: true }));
      at('woof', 5.8, () => sound('woof', { gain: 0.6 })); }
    if (kind === 'wriggle') { at('wr', 0.5, () => sound('rattle', { gain: 0.5 })); at('go', 0.6, () => sound(partSound(way), { gain: 0.7 })); if (!out.holds) { at('out', 2.4, () => sound('whistle', { gain: 0.6 })); at('land', 3.5, () => sound('woof', { gain: 0.7 })); } else at('woof', 4.5, () => sound('woof', { gain: 0.6 })); }
    if (kind === 'rain') { at('valve', 0.1, () => sound('rattle', { gain: 0.4 })); at('rain', 0.3, () => sound('splash', { gain: 0.4 })); at('go', 0.8, () => sound(partSound(way), { gain: 0.6 }));
      if (!out.dry) { at('wet', 2.4, () => sound('splash', { gain: 0.6 })); if (seat === 'hammock') at('drop', 3.1, () => sound('splat', { gain: 0.6 })); at('whim', 3.6, () => sound('whimper', { gain: 0.3 })); } else at('woof', 4.8, () => sound('woof', { gain: 0.6 })); } }
  function animateControl(k) { const b = ctl[k];
    if (k === 'weigh') b.querySelector('.arm').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(50deg)' }, { transform: 'rotate(50deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1600 });
    if (k === 'ride') { b.querySelector('.key').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(720deg)' }], { duration: 1000, easing: 'ease-in-out' }); b.querySelector('.fill').animate([{ strokeDashoffset: 276 }, { strokeDashoffset: 0 }], { duration: 1000 }); }
    if (k === 'wriggle') b.querySelector('.knob').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(140deg)' }, { transform: 'rotate(0)' }], { duration: 900 });
    if (k === 'rain') b.querySelector('.wheel').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 900 }); }
  const plain = (on) => { for (const b of Object.values(ctl)) b.classList.toggle('off', on); };
  async function run(k) { if (playing || !shown || !inv) return; const id = ++turn; playing = k; D.played++; const kind = onFilm(k, inv) || k; plain(true); animateControl(k);
    const whole = await playFilm(kind, result(kind, inv), id); if (whole) await new Promise((r) => setTimeout(r, REST)); if (id !== turn) return; Wd.restPose(); playing = null; plain(false); }
  function place() { const Wv = view.clientWidth, Hv = view.clientHeight, sc = Hv / 520, cs = Math.round(96 * sc), cy = Hv - cs / 2 - 30 * sc, x0 = Wv * 0.37, x1 = Wv * 0.74;
    TESTS.forEach((k, i) => { const x = x0 + (x1 - x0) * i / 3, b = ctl[k], l = lab[k]; b.style.width = b.style.height = `${cs}px`; b.style.left = `${x - cs / 2}px`; b.style.top = `${cy - cs / 2}px`; l.style.left = `${x}px`; l.style.top = `${cy + cs / 2 + 2 * sc}px`; }); }
  const D = { world: Wd, ctl, played: 0, get playing() { return playing; }, place,
    show(parts) { shown = true; inv = JSON.parse(JSON.stringify(parts)); Wd.setInvention(inv); for (const p of Object.values(Wd.inv.parts)) life.part(p); Object.assign(Wd.s, Wd.rigCam()); Wd.restPose(); plain(false); place(); },
    stop() { shown = false; turn++; playing = null; plain(false); Wd.restPose(); } };
  return D; }
