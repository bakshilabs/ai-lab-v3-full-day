// Mars Signal Crisis: what every later level needs around its own scene and its own activity. It holds no activity, no look of a place and no sentence.
//   const B = base({ part: 'relay' })     the layer of 1280 by 530 pixels over the picture, the counts, Florence's band and the guards
//     B.layer, B.page(x, y), B.inPic(e)   a pixel of the brief's picture on the page and back;  B.el(tag, cls, into);  B.cv(w, h, draw, k) a sharp small canvas
//     B.tell(...sentences)                what Florence says now (B.standing)
//     B.told(text, x, y, o)               white words with a thin dark edge on the picture, which only tell
//     B.bubble(text, side, x, y, w)       a speech bubble; B.bubble(null) takes it away
//     B.pbtn(text, x, y, name, fn, o)     a yellow button on the picture;  B.hot(x, y, w, h, name, fn, o) an unseen button over a thing that stands on its own yellow plate
//     B.strip(text, mark, o)              the pale paper with one sentence and, last, its mark ('tick' | 'dash' | 'cross')
//     B.tray(...), B.move(words, fn)      the band's buttons
//     B.end(words, sayAll)                tells the joined game that the part is over and gives the last button
//     B.C, B.act(what)                    the counts and the first action;  B.targets() where everything pressable is, for the scripts that press with the mouse
//     B.child                             { colour, hex, shapes } of the child's own signal
import { says, setTray, btn } from '../../level-kit/shell.js';
import { QS, view, canvas, SPEED } from '../../level-kit/stage.js';
import { showTitle, cornerButton } from '../../pressable/pressable.js';
import { glass, found } from '../../discovery/discovery.js';
import { DISCOVERIES } from '../ridge/discoveries.js';
import { COLOURS, PLACES } from '../ridge/layout.js';
import * as REC from '../ridge/record.js';
import { shapeOn } from '../ridge/pics.js';
export { QS, view, canvas, SPEED, REC, says, setTray, btn, showTitle };
export const KEEP = QS.get('record') !== 'none';
export const nm = (id) => PLACES[id].name, label = (id) => nm(id).replace(/^the /, '');
// a place inside a sentence, with "the" where the name takes it (the writer's note at W1.5)
const NO_THE = ['north', 'crater', 'canyon', 'far']; export const the = (id) => (NO_THE.includes(id) || /^the /.test(nm(id)) ? nm(id) : `the ${nm(id)}`);
export const listOf = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
export const fill = (t, o = {}) => t.replace(/\{([^}]+)\}/g, (m, k) => (o[k] === undefined ? `[${m}]` : o[k]));
export const cv = (w, h, draw, k = 3) => { const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; c.style.width = `${w}px`; c.style.height = `${h}px`; const x = c.getContext('2d'); x.scale(k, k); draw(x, w, h); return c; };
export const el = (tag, cls, into) => { const e = document.createElement(tag); if (cls) e.className = cls; if (into) into.append(e); return e; };
export const MARKS = { tick: '✓', dash: '–', cross: '✕' };
// a shape of the child's call sign on the picture: its colour with a white and a dark edge, so that it reads on any ground
export const drawShape = (x, name, cx, cy, s, hex) => { shapeOn(x, name, cx, cy, s + 6, '#1d2433'); shapeOn(x, name, cx, cy, s + 3, '#ffffff'); shapeOn(x, name, cx, cy, s - 2, hex); };
export function base({ part, again = [] } = {}) {
  const sign = KEEP ? REC.field('sign') : REC.READY.sign, child = { colour: sign.colour, hex: COLOURS[QS.get('colour')] || COLOURS[sign.colour] || COLOURS.sky, shapes: Array.isArray(sign.shapes) && sign.shapes.length === 3 ? sign.shapes : REC.READY.sign.shapes };
  const layer = el('div', 'b-layer', view), C = { moveOn: 0, next: 0, decisions: 0, longestWait: 0, repeats: 0, runs: 0, first: null, t0: performance.now() }, B = { layer, C, child, part, standing: [] };
  const fit = () => { const k = view.clientWidth / 1280; layer.style.top = `${view.clientHeight / 2 - 265 * k}px`; layer.style.transform = `scale(${k})`; }; new ResizeObserver(fit).observe(view); fit();
  const post = (what) => { try { parent.postMessage({ marsSignal: what, part }, '*'); } catch (e) { /* played alone */ } }; B.post = post;
  B.page = (x, y) => { const r = layer.getBoundingClientRect(), k = r.width / 1280; return { x: r.left + x * k, y: r.top + y * k }; }; B.k = () => layer.getBoundingClientRect().width / 1280;
  B.inPic = (e) => { const r = layer.getBoundingClientRect(), k = r.width / 1280; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; };
  B.inside = (e) => { const r = view.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  B.act = (what) => { if (!C.first) C.first = { what, ms: Math.round(performance.now() - C.t0) }; };
  B.tell = (...t) => { B.standing = t.flat().filter(Boolean); says(B.standing); };
  B.io = { say: (p) => B.tell(p), tray: setTray, button: btn };
  B.told = (text, x, y, { cls = '', left = false } = {}) => { const e = el('div', `b-tell ${cls}${left ? ' left' : ''}`, layer); e.dataset.told = 'picture'; e.textContent = text; e.style.left = `${x}px`; e.style.top = `${y}px`; return e; };
  let bub = null; B.bubble = (text, side = 'left', x = 0, y = 0, w = 330) => { if (bub) bub.remove(); bub = null; if (!text) return null; bub = el('div', `b-bubble b-card ${side}`, layer); bub.textContent = text; bub.style.maxWidth = `${w}px`; bub.style.top = `${y}px`; if (side === 'right') bub.style.right = `${1280 - x}px`; else bub.style.left = `${x}px`; return bub; };
  B.pbtn = (text, x, y, name, fn, { w = 0, cls = '' } = {}) => { const b = el('button', `b-btn ${cls}`, layer); b.type = 'button'; b.textContent = text; b.style.left = `${x}px`; b.style.top = `${y}px`; if (w) b.style.width = `${w}px`; b.dataset.sc = name; b.addEventListener('click', () => { if (!b.classList.contains('off')) fn(); }); b.off = (on) => { b.classList.toggle('off', on); b.disabled = on; if (on) { b.classList.remove('next'); b.dataset.pressShine = 'no'; } else delete b.dataset.pressShine; }; return b; };
  B.hot = (x, y, w, h, name, fn, { cls = '', words = '' } = {}) => { const b = el('button', `b-hot ${cls}`, layer); b.type = 'button'; if (words) b.setAttribute('aria-label', words); Object.assign(b.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }); b.dataset.sc = name; b.dataset.pressShine = 'no'; b.dataset.sound = '1'; if (fn) b.addEventListener('click', fn); b.at = (a, c) => { b.style.left = `${a}px`; b.style.top = `${c}px`; }; return b; };
  let paper = null; B.strip = (text, mark = null, { x = 280, y = 100, w = 620, h = 38 } = {}) => { if (paper) paper.remove(); paper = null; if (!text) return null; paper = el('div', 'b-strip b-card', layer); Object.assign(paper.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, minHeight: `${h}px` }); el('span', '', paper).textContent = text; if (mark) { const i = el('i', mark, paper); i.textContent = MARKS[mark]; } paper.dataset.sc = 'strip'; return paper; };
  B.show = (b, on) => { b.style.display = on ? '' : 'none'; }; B.next = (b, on) => b.classList.toggle('next', !!on);
  // the button that leaves a result or ends the part: small and still until its press is the next one
  B.move = (words, fn, { name = 'finish', next = true } = {}) => { const f = btn(words, next ? 'sun next b-finish' : 'b-finish small', () => { C.moveOn++; fn(); }); f.dataset.sc = name; if (!next) { f.dataset.pressOwn = ''; f.dataset.press = 'quiet'; f.dataset.pressShine = 'no'; } return f; };
  B.end = (...sentences) => { B.tell(...sentences); post('end'); const n = QS.get('next'), b = btn(n || 'Play again', 'sun next', () => { C.moveOn++; post('next'); if (!n) { const u = new URL(location.href); u.searchParams.delete('at'); u.searchParams.delete('play'); location.href = u.href; } }); b.dataset.sc = 'end'; setTray([b]); };
  // earlier tries, as small pictures the child can press to see them again
  B.tries = (list, draw, onPress, on, max = 4) => { const box = el('div', 'b-tries'); [...list].slice(-max).reverse().forEach((t) => { const b = el('button', `b-try${t === on ? ' on' : ''}`, box); b.type = 'button'; b.disabled = t === on; b.dataset.sc = `try-${list.indexOf(t) + 1}`; b.dataset.pressShine = 'no'; b.append(cv(56, 48, (x) => draw(x, t))); b.addEventListener('click', () => onPress(t)); }); return box; };
  B.hit = (e, name) => e.closest(`[data-sc="${name}"]`);
  B.found = (id, at) => found(DISCOVERIES, id, { at, slip: 'top' });
  B.keep = (value) => { if (!KEEP) return; const old = REC.read()[part] || {}; REC.put(part, { ...old, ...value }); };
  B.targets = () => { const out = {}; for (const e of document.querySelectorAll('[data-sc], [data-instruct]')) { if (e.disabled || !e.offsetWidth || e === document.body || e.classList.contains('still')) continue; const r = e.getBoundingClientRect(); out[e.dataset.sc || `instruct-${e.dataset.instruct}`] = [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; } return out; };
  B.open = (Z, { title, corner = true } = {}) => { glass(DISCOVERIES, { slip: 'top' }); if (corner) cornerButton({ into: view, icon: 'map', map: () => post('map') }); if (title) showTitle(view, 'Mars Signal Crisis', title, 3000); return new Promise((r) => { let n = 0; const f = () => (++n < 4 ? requestAnimationFrame(f) : r()); f(); }).then(() => { C.t0 = performance.now(); }); };
  B.ready = () => setTimeout(() => { window.ready = true; }, 250);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-instruct]'); if (!b || b === document.body) return; const k = b.dataset.instruct; B.act(k); if (['next', 'last', 'hold'].includes(k) && e.isTrusted) C.next++; }, true);
  // a double click counts as one press: its second half never presses the thing that has just taken the first one's place
  addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button, .b-catch'); if (b && e.detail > 1 && !again.includes(b.dataset.sc)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  return B; }
// for the mouse script only: a pixel of the page where each living thing can be reached by the pointer
export function reach(THREE, toys, cam) { const ray = new THREE.Raycaster(), r = canvas.getBoundingClientRect(), out = {}; ray.layers.enableAll(); for (let y = 8; y < r.height - 6; y += 11) for (let x = 8; x < r.width; x += 13) { const e = document.elementFromPoint(r.left + x, r.top + y); if (!e || e.id !== 'c') continue; ray.setFromCamera(new THREE.Vector2(x / r.width * 2 - 1, 1 - y / r.height * 2), cam); let best = -1, bd = 1e9; toys.forEach((t, i) => { if (t.obj.visible === false) return; const h = ray.intersectObject(t.obj, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = i; } }); if (best >= 0) (out[best] = out[best] || []).push([r.left + x, r.top + y]); }
  return Object.entries(out).map(([i, p]) => { const mx = p.reduce((q, c) => q + c[0], 0) / p.length, my = p.reduce((q, c) => q + c[1], 0) / p.length; return [+i, p.slice().sort((c, d) => Math.hypot(c[0] - mx, c[1] - my) - Math.hypot(d[0] - mx, d[1] - my))[0]]; }); }
