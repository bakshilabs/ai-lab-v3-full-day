// Everything a child sees responds (owner, 7 Dec 2026; DIRECTION.md section 10). Things that are only alive behave like toys: under the pointer
// they move a little and make a small sound, and a click makes them do one small thing. They never look like buttons: no yellow, no ring, no
// outline, no turning edge, and the pointer does not become a hand over them.
//   const alive = makeAlive(house, folk, { sound });  then in the level's picture loop: alive.hover(objectUnderPointer); on click: alive.poke(object)
// A level finds the object under the pointer with its own ray (the kit's hitBox is for pressable things only). alive.toys lists every toy.
import { THREE } from './mats.js';

// what each toy does: wiggle (a small turn), hop (a small jump), spin, blink (a lamp), sway (a plant or a coat), and its sound's name in house-sound.js
const KIND = { cushion: ['hop', 'pat'], plant: ['sway', 'rustle'], coat: ['sway', 'rustle'], globe: ['spin', 'whirr'], pan: ['wiggle', 'clink'], jar: ['hop', 'clink'],
  lamp: ['blink', 'tick'], piano: ['hop', 'note'], balloon: ['hop', 'squeak'], apple: ['hop', 'pat'], book: ['wiggle', 'page'], person: ['look', 'hum'], nook: ['blink', 'nook'] };

export function makeAlive(house, folk, o = {}) {
  const toys = [], t0 = new Map();
  const add = (obj, kind) => { if (!obj) return; obj.userData.toy = kind; toys.push(obj); };
  const th = house.things || {};
  (th.cushions || []).forEach((c) => add(c, 'cushion')); for (const p of th.pans || []) add(p, 'pan');
  add(th.globe, 'globe'); add(th.piano, 'piano'); add(th.sofaLamp, 'lamp'); add(th.bedsideLight, 'lamp');
  for (const c of th.coats || []) add(c, 'coat');
  for (const L of house.nookLamps || []) add(L.root, 'nook');
  if (folk) for (const p of folk.all) add(p.root, 'person');
  const play = (obj, strong) => { const kind = obj.userData.toy, [move, snd] = KIND[kind] || ['wiggle', 'tick']; t0.set(obj, { t: performance.now(), move, k: strong ? 1 : 0.5, base: obj.userData.base || (obj.userData.base = { y: obj.position.y, ry: obj.rotation.y, rz: obj.rotation.z }) });
    if (o.sound && o.sound[snd]) o.sound[snd](); };
  let last = null;
  const alive = {
    toys,
    // the object under the pointer (or null). A toy under the pointer moves a little once each time the pointer comes to it.
    hover(obj) { const toy = find(obj); if (toy && toy !== last) play(toy, false); last = toy; },
    // a click on a toy makes it do its one small thing
    poke(obj) { const toy = find(obj); if (toy) play(toy, true); return !!toy; },
    tick() { const now = performance.now(); for (const [obj, a] of t0) { const k = Math.min(1, (now - a.t) / 600), e = Math.sin(k * Math.PI) * a.k, b = a.base;
      if (a.move === 'hop') obj.position.y = b.y + e * 0.18; else if (a.move === 'wiggle') obj.rotation.y = b.ry + Math.sin(k * Math.PI * 4) * 0.12 * a.k * (1 - k);
      else if (a.move === 'sway') obj.rotation.z = b.rz + Math.sin(k * Math.PI * 3) * 0.1 * a.k * (1 - k); else if (a.move === 'spin') obj.rotation.y = b.ry + e * Math.PI * 0.5 + k * Math.PI * 2 * a.k;
      else if (a.move === 'blink' && obj.children[0]) obj.scale.setScalar(1 + e * 0.08);
      else if (a.move === 'look') obj.rotation.y = b.ry + Math.sin(k * Math.PI * 2) * 0.15 * a.k;
      if (k >= 1) { obj.position.y = b.y; obj.rotation.y = a.move === 'spin' ? b.ry : b.ry; obj.rotation.z = b.rz; obj.scale.setScalar(1); t0.delete(obj); } } },
  };
  const find = (obj) => { let p = obj; while (p) { if (p.userData && p.userData.toy) return p; p = p.parent; } return null; };
  house.tickers.push(() => alive.tick());
  return alive;
}
export const toyKinds = () => Object.keys(KIND);
export { THREE };
