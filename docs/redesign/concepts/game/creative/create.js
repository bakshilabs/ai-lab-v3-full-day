// create.js: Eco Town's creative play, "the town comes alive" (PART-2-PLAN.md, section 7). The child plants, lights and recolours their own finished town, and animals and neighbours come in answer.
// Nothing here is counted, timed, marked or judged. Saving, undo, starting again and leaving are the shared frame of ../../explorer/creative.js.
//   const c = openCreative({ look, fresh, invite, picture, onLeave, key })
//     look      the six looks of the finished town (ecogame.postcard.v1): the untouched world that "Start again" comes back to
//     fresh     true: the saved world is replaced by the untouched one (after askReplaceWorld() gave true)
//     invite    false opens the town at once, for checking;  picture  the invitation's picture: an address or a canvas
//     onLeave   called once, when the child presses the leave button or the round map button. The page then puts its own scene on the stage
//   worlds({ look, key })   the two canvases for askReplaceWorld(): { oldPicture, newPicture }
import { $, ui, says, setTray } from '../../level-kit/shell.js';
import { setScene, glide, run } from '../../level-kit/stage.js';
import { beep, chime } from '../../level-kit/sound.js';
import { creativeFrame, invite as invitation } from '../../explorer/creative.js';
import { small } from '../../explorer/sheet.js';
import { get } from '../../explorer/keep.js';
import { cornerButton } from '../../pressable/pressable.js';
import { makeWorld, ABOVE, DOWN, KINDS } from './world.js';
import { KEY, nextPaint } from './look.js';
import { SPOT, SAMPLE } from './spots.js';
import { townPicture } from './photo.js';
import { ICON } from './icons.js';
import { text } from './words-part2.js';
export const CREATIVE_KEY = 'ecogame.creative.v1';
const BACK = 'Back to Eco Town';                                        // the words of the game's round map button today (W.back in ../game.js), unchanged
if (!document.querySelector('link[data-create-css]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./create.css', import.meta.url).href; l.dataset.createCss = ''; document.head.append(l); }
const copy = (v) => JSON.parse(JSON.stringify(v)), six = (look) => Array.from({ length: 6 }, (_, i) => ({ ...((look || [])[i] || {}) }));
export const blank = (look) => ({ look: six(look), things: [], light: 0 }), sample = (look, light = 0) => ({ look: six(look), things: copy(SAMPLE), light });
// what the device gives back is used only as far as it can be understood
const sound = (d, look) => { if (!d || typeof d !== 'object') return blank(look); const seen = new Set(); return { look: six(Array.isArray(d.look) ? d.look : look), things: (Array.isArray(d.things) ? d.things : []).filter((t) => Array.isArray(t) && SPOT[t[0]] && KINDS.includes(t[1]) && !seen.has(t[0]) && seen.add(t[0])), light: d.light === 1 ? 1 : 0 }; };
export function worlds({ look, key = CREATIVE_KEY }) { const old = sound(get(key), look), o = { view: 'above', w: 560, h: 315 }; return { oldPicture: townPicture({ ...o, ...old }), newPicture: townPicture({ ...o, look: six(look) }) }; }

export function openCreative(o) {
  const key = o.key || CREATIVE_KEY; let w = blank(o.look), W = null, tool = null, above = true, live = false, gone = false, said = null, base = 'R-create-how', litOnce = false, wentOnce = false; const met = new Set();
  const speak = () => { if (live) says([text(tool === 'back' && above ? 'R-take-how' : base)]); };        // while "Take back" is chosen Florence says how; afterwards the band holds what it held before
  const tools = document.createElement('div'), corner = cornerButton({ into: $('view'), buttonClass: 'btn', icon: 'map', label: BACK, says: BACK, map: () => leave() }); tools.className = 'create-tools'; $('view').append(tools); tools.hidden = true; corner.el.hidden = true;
  const hooks = { live: () => live, kind: () => tool, above: () => above,
    put(name) { w.things.push([name, tool]); beep(520, 0.08); after(W.sync(w)); },
    take(name) { w.things = w.things.filter((t) => t[0] !== name); beep(300, 0.1); after(W.sync(w)); },
    paint(i) { w.look[i] = { ...w.look[i], [KEY[i]]: nextPaint(i, w.look[i]) }; beep(700, 0.06); after(W.sync(w)); } };
  // the whole scene is made again only when the light changes; everything else is a small change in the scene that stands there
  function stage() { const old = W; W = makeWorld(w, hooks); W.view(above ? ABOVE : DOWN); setScene(W.s); if (old) old.discard(); W.marks(above && live ? tool : null); for (const k of W.there) if (!light) met.add(k); }
  let light = false;                                                    // true while the child's own change of the light builds the scene, so that the owl can be greeted
  // a visitor that comes for the first time in this visit is greeted: the kit's chime, its own small sound, and Florence's one sentence
  // when two kinds come at once (the evening may bring the owl and the fireflies), each gets its own sentence, the second six seconds after the first, if it is still there
  function greet(kinds) { const first = [...new Set(kinds)].filter((k) => !met.has(k)).reverse(); first.forEach((k) => met.add(k)); first.forEach((k, n) => (n ? setTimeout(() => hello(k), n * 6000) : hello(k))); }
  function hello(k) { if (gone || !W.visitor(k)) return; chime(); setTimeout(() => { if (!gone) hop(k); }, 420); said = k; base = `R-visit-${{ butterflies: 'butterfly', fireflies: 'firefly' }[k] || k}`; speak(); }
  const hop = (k) => { const p = W.s.picks.find((q) => q.visitor === k); if (p) p.on(); };
  // when the animal of the last sentence has gone (its thing was taken back, or it is day again), the sentence is no longer true, and the first one stands there again
  const still = () => { if (!live || !said || W.visitor(said)) return; said = null; base = 'R-create-how'; speak(); };
  const after = (r) => { greet(r.fresh); still(); f.changed(); draw(); };
  const f = creativeFrame({ key, fresh: !!o.fresh, read: () => copy(w), onLeave: () => leave(),
    write(d) { const lit = w.light; w = sound(d, o.look); if (!W || lit !== w.light) { if (W) { stage(); draw(); } } else for (const k of W.sync(w, { quiet: true }).there) met.add(k); still(); draw(); } });
  // starting again also puts down the chosen thing, and Florence says her first sentence
  const again = f.reset.bind(f); f.reset = async () => { const did = await again(); if (did && !gone) { tool = null; said = null; base = 'R-create-how'; W.marks(null); draw(); speak(); } return did; };
  stage();
  const lamp = small('', () => { w.light = w.light ? 0 : 1; light = true; litOnce = true; stage(); light = false; draw(); beep(w.light ? 440 : 660, 0.1); after({ fresh: [...W.there] }); }), look = small('', () => { wentOnce = true; go(!above); });
  function go(up) { if (up === above) return; above = up; if (!up) tool = null; W.marks(null); draw(); speak(); const me = run; glide(up ? ABOVE : DOWN, 1.4).then(() => { if (me === run && !gone) W.marks(tool); }); if (up && tool) W.marks(tool); }
  const choose = (k) => { tool = k; go(true); W.marks(k); beep(620, 0.05); draw(); speak(); };
  const tray = [...KINDS, 'back'].map((k) => { const b = document.createElement('button'); b.className = 'tok mini create'; b.dataset.thing = k; b.dataset.sound = 'own'; b.innerHTML = `${ICON[k]}<span></span>`; b.lastChild.textContent = text(k === 'back' ? 'R-take-back' : `R-thing-${k}`); b.onclick = () => choose(k); return b; });
  // the turning outline (PROUD-PLAN.md, change 1): to the evening once six things stand in the town, then down into the town, and never to the way out.
  // The shared small buttons are left alone by the kit's watcher; while one of them is the next press it is handed to the watcher
  const outline = (b, on) => { if (on === b.classList.contains('next')) return; b.classList.toggle('next', on); if (on) { delete b.dataset.pressOwn; b.dataset.press = 'next'; } else { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; } };
  function draw() { if (!live) return; outline(lamp, w.things.length >= 6 && !litOnce); outline(look, litOnce && !wentOnce); for (const b of tray) b.classList.toggle('on', b.dataset.thing === tool); lamp.textContent = text(w.light ? 'R-day' : 'R-evening'); look.textContent = text(above ? 'R-walk' : 'R-above'); }
  f.resetButton.addEventListener('click', () => beep(560, 0.06)); f.leaveButton.classList.add('create-leave'); f.leaveButton.classList.remove('next'); Object.assign(f.leaveButton.dataset, { pressOwn: '', press: 'quiet' });
  function begin() { if (gone) return; live = true; tools.replaceChildren(f.undoButton, f.resetButton, look, lamp); tools.hidden = false; corner.el.hidden = false; ui({ stepHtml: '', say: [text(base)], over: '' }); setTray([...tray, f.leaveButton], true); $('tray').classList.add('create-tray'); draw(); }
  function leave() { if (gone) return; gone = true; live = false; W.marks(null); f.close(); tools.remove(); corner.el.remove(); setTray([]); if (o.onLeave) o.onLeave(); W.discard(); }
  if (o.invite === false) begin(); else { ui({ stepHtml: '', say: [], tray: [], over: '' }); invitation({ picture: o.picture, line: text('R-invite'), challenge: text('R-challenge'), onStart: begin }); }
  return { frame: f, leave, choose, go, get world() { return copy(w); }, get W() { return W; }, get above() { return above; }, get tool() { return tool; }, met };
}
