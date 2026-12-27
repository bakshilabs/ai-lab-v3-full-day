// figures.js: the clocks, gauges, confidence figures, "Pause" and failed-try marks of the six Mars games, and their three sounds
// (../AGREEMENT.md, section 6). No game draws one of its own. README.md in this folder says how to call each. It loads figures.css by itself.
//
//   clock(o)        the time of day, "Sol 3 16:40", or the orbit clock 00:00 to 90:00        set(value, sol)
//   countdown(o)    time left, "0:45", with a sand-glass; warns in the last ten seconds       start() pause() resume() stop() add(s) set(s) left
//   gauge(o)        a glass with a level in it, its shape above and its figure below          set(value)
//   sure(o)         a machine's confidence, in per cent, with the machine's name beside it    set(value)
//   pauseButton(o)  "Pause" for the band; stops countdowns, dims the picture                  press() resume() paused
//   lost(o)         the cross in a plain ring beside one whole sentence
//   soundLost(), soundWon(), soundTimeUp()
//   onCanvas(ctx,o) the same figures painted on a canvas, for a texture on a board, a console or a screen in the 3D place
import { beep } from '../../level-kit/sound.js';
import { wordsWith } from './words.js';

if (!document.querySelector('link[data-mars-figures]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('./figures.css', import.meta.url).href; l.dataset.marsFigures = ''; document.head.append(l); }

export const DANGER = '#e8552d', INK = '#1f2a44';
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const two = (n) => String(n).padStart(2, '0');
const digits = (s) => [...String(s)].map((c) => (/\d/.test(c) ? `<span class="d">${c}</span>` : c === ':' ? '<span class="c">:</span>' : c)).join('');
const WARN = `<svg class="warn" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 1.6 23 20.6H1z" fill="${DANGER}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 8v6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="17.3" r="1.5" fill="#fff"/></svg>`;
const SAND = '<svg class="sand" viewBox="0 0 16 23" aria-hidden="true"><path d="M2 1.5h12M2 21.5h12" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M3.4 2v4.2c0 2.4 3.2 3.6 3.2 5.3s-3.2 2.9-3.2 5.3V21h9.2v-4.2c0-2.4-3.2-3.6-3.2-5.3s3.2-2.9 3.2-5.3V2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 6h6L8 10zM4.8 20c.4-2.4 1.6-3.6 3.2-4.6 1.6 1 2.8 2.2 3.2 4.6z" fill="currentColor"/></svg>';

// at: where the thing stands in its parent, any of { left, right, top, bottom } in pixels (or any CSS length). Without `into` the element is only given back
function put(e, o) { if (o.on === 'paper') e.classList.add('on-paper'); else if (o.on === 'dark') e.classList.add('on-dark');
  if (o.size && e.classList.contains('mf-time')) e.style.fontSize = `${Math.max(o.on && o.on !== 'picture' ? 12 : 38, o.size)}px`;
  if (o.at) { e.classList.add('placed'); for (const k of ['left', 'right', 'top', 'bottom']) if (o.at[k] != null) e.style[k] = typeof o.at[k] === 'number' ? `${o.at[k]}px` : o.at[k]; }
  if (o.into) o.into.append(e); return e; }

// ---- the three sounds, and the two small ones a clock and a gauge need. SOUNDS keeps the names of the last ones played, for the play scripts only ----
export const SOUNDS = [];
const heard = (name) => { SOUNDS.push(name); if (SOUNDS.length > 60) SOUNDS.shift(); };
export function soundLost() { heard('lost'); beep(392, 0.25, 'triangle', 0.07); setTimeout(() => beep(294, 0.25, 'triangle', 0.07), 250); }
export function soundWon() { heard('won'); [523, 659, 784].forEach((f, k) => setTimeout(() => beep(f, 0.2, 'triangle', 0.08), k * 150)); }
export function soundTimeUp() { heard('time-up'); beep(196, 0.5, 'sine', 0.09); }
const soundTick = () => { heard('tick'); beep(620, 0.05, 'sine', 0.03); };

// ---- the time of day, and the orbit clock ----
// o: { value, sol, form: 'day' | 'orbit', on: 'picture' | 'paper' | 'dark', into, at, size, words }
// 'day': value is minutes since midnight (1000 is 16:40; a longer time wraps round) or the words "16:40". 'orbit': value is seconds, shown from 00:00 to 90:00
export const dayText = (v) => { if (typeof v === 'string') return v; const m = ((Math.floor(v) % 1440) + 1440) % 1440; return `${two(Math.floor(m / 60))}:${two(m % 60)}`; };
export const orbitText = (s) => { const v = Math.max(0, Math.min(5400, Math.floor(s))); return `${two(Math.floor(v / 60))}:${two(v % 60)}`; };
export function clock(o = {}) { const W = wordsWith(o.words), e = put(el('div', 'mf mf-time mf-clock'), o); let shown = null;
  const api = { el: e, text: '', set(value, sol = o.sol) { o.sol = sol; const t = o.form === 'orbit' ? orbitText(value) : dayText(value), all = `${sol != null && o.form !== 'orbit' ? `${W.sol} ${sol} ` : ''}${t}`; if (all === shown) return api; shown = api.text = all;
    e.innerHTML = `${sol != null && o.form !== 'orbit' ? `<span class="sol">${W.sol} ${sol}</span>` : ''}<span class="fig">${digits(t)}</span>`; e.setAttribute('aria-label', all); return api; }, remove() { e.remove(); } };
  return api.set(o.value ?? 0); }

// ---- time left ----
// o: { seconds, form: 'clock' | 'seconds', on, into, at, size, onEnd, onTick(left), sound, words }
// start() runs it by the machine's own clock. A level whose model keeps the time never calls start(): it calls set(left) as often as it likes, and the figures,
// the warning, the ticks and the note at 0 come by themselves. onEnd is called once, at 0. add(20) gives more time
export function countdown(o = {}) { const W = wordsWith(o.words), e = put(el('div', 'mf mf-time mf-left'), o); e.innerHTML = `${SAND}${WARN}<span class="fig"></span><span class="unit"></span>`; e.setAttribute('role', 'timer');
  const fig = e.querySelector('.fig'), unit = e.querySelector('.unit'); let left = Math.max(0, o.seconds ?? 0), whole = null, iv = 0, end = 0, over = false;
  const draw = () => { const n = Math.ceil(left - 1e-6); if (n === whole) return; const was = whole; whole = n; const t = o.form === 'seconds' ? String(n) : `${Math.floor(n / 60)}:${two(n % 60)}`; api.text = t; fig.innerHTML = digits(t); unit.textContent = o.form === 'seconds' ? (n === 1 ? W.second : W.seconds) : ''; unit.hidden = o.form !== 'seconds';
    e.classList.toggle('danger', n <= 10); e.setAttribute('aria-label', `${t}${unit.textContent ? ` ${unit.textContent}` : ''}`);
    if (was !== null && n < was && o.sound !== false && n >= 1 && n <= 5) soundTick(); if (o.onTick) o.onTick(left); };
  const halt = () => { clearInterval(iv); iv = 0; };
  const update = (v) => { left = Math.max(0, v); if (left > 0) over = false; draw(); if (left <= 0 && !over) { over = true; halt(); if (o.sound !== false) soundTimeUp(); if (o.onEnd) o.onEnd(); } };
  const beat = () => update((end - performance.now()) / 1000);
  const api = { el: e, text: '', get left() { return iv ? Math.max(0, (end - performance.now()) / 1000) : left; }, get running() { return !!iv; }, get danger() { return e.classList.contains('danger'); },
    set(s) { if (iv) end = performance.now() + s * 1000; update(s); return api; },
    start(s = left) { halt(); left = Math.max(0, s); over = false; draw(); if (left > 0) { end = performance.now() + left * 1000; iv = setInterval(beat, 100); } return api; },
    pause() { if (iv) { beat(); halt(); } return api; }, resume() { if (!iv && left > 0) { end = performance.now() + left * 1000; iv = setInterval(beat, 100); } return api; },
    add(s) { return api.set(api.left + s); }, stop() { halt(); return api; }, remove() { halt(); e.remove(); } };
  draw(); return api; }

// ---- gauges ----
// the small shapes, each with the level's colour of its own: the four systems of Mars Base as its direction gives them, and the things other games measure
export const SHAPES = {
  air: { colour: '#3f9d63', svg: '<circle cx="12" cy="12" r="7.6" fill="none" stroke="C" stroke-width="5"/>' },
  heat: { colour: '#dd6b3a', svg: '<path d="M12 2.6 22 20.6H2z" fill="C" stroke="C" stroke-width="2" stroke-linejoin="round"/>' },
  water: { colour: '#2f7fc4', svg: '<path d="M12 1.6c4 5.4 7 8.6 7 12.6a7 7 0 0 1-14 0c0-4 3-7.2 7-12.6z" fill="C"/>' },
  power: { colour: '#7d5cc0', svg: '<path d="M12 1.4l3.1 6.9 7.5.8-5.6 5 1.6 7.4L12 17.7l-6.6 3.8L7 14.1l-5.6-5 7.5-.8z" fill="C"/>' },
  fuel: { colour: '#f4f1ea', svg: '<path d="M8.4 2h7.2v3.4c2.4 1.2 3.4 3 3.4 5.4V22H5V10.8c0-2.4 1-4.2 3.4-5.4z" fill="C"/><path d="M8 13.5h8" stroke="#1f2a44" stroke-width="2.2"/>' },
  tank: { colour: '#2f7fc4', svg: '<path d="M4 5.5C4 1.5 20 1.5 20 5.5v13c0 4-16 4-16 0z" fill="C"/><path d="M4.5 9.5c3 2 12 2 15 0" fill="none" stroke="#fff" stroke-width="1.8"/>' },
};
let GID = 0;
// o: { shape (a name in SHAPES, or SVG text with a viewBox of 24), colour, value, max (10), unit ('' or '%' or 'litres'), danger (a figure: at or under it the warning shows),
//      line (a figure: a white line across the glass), lineShape (SVG), below (the level's colour under the line), name (words under the figure), height, width, count (seconds to count a change), on, into, at }
export function gauge(o = {}) { const S = SHAPES[o.shape] || null, colour = o.colour || (S ? S.colour : '#5f8fa8'), max = o.max ?? 10, H = Math.max(70, o.height ?? 150), small = H < 110, W = o.width ?? (small ? 24 : 38), sh = small ? 15 : 26, id = `mfg${++GID}`;
  const nameH = o.name ? 21 : 0, G = H - sh - 28 - nameH - 6, r = Math.min(9, W / 3);   // the glass takes what the shape above and the figure below leave
  const pic = (src, c) => `<svg viewBox="0 0 24 24" aria-hidden="true">${String(src).replaceAll('"C"', `"${c}"`)}</svg>`;
  const e = put(el('div', 'mf mf-gauge'), o); e.style.height = `${H}px`;
  const y = (v) => 3 + (G - 6) * (1 - Math.max(0, Math.min(1, v / max)));
  const wall = o.on === 'paper' ? '#6d8391' : '#fff', body = `M3 3v${G - 3 - r}a${r} ${r} 0 0 0 ${r} ${r}h${W - 6 - 2 * r}a${r} ${r} 0 0 0 ${r}-${r}V3`;
  e.innerHTML = `<span class="shape" style="width:${sh}px;height:${sh}px">${o.shape ? pic(S ? S.svg : o.shape, colour) : ''}</span><span class="glass" style="width:${W}px"><svg viewBox="0 0 ${W} ${G}"><clipPath id="${id}"><path d="${body}z"/></clipPath><path d="${body}z" fill="#dcebf0" fill-opacity=".5"/>
    <g clip-path="url(#${id})"><rect class="liq" x="0" width="${W}" y="${G}" height="0" fill="${colour}"/>${o.line != null && o.below ? `<rect x="0" width="${W}" class="under" y="${y(o.line)}" height="${G}" fill="${o.below}"/>` : ''}<rect x="${W * 0.2}" y="0" width="${W * 0.13}" height="${G}" fill="#fff" opacity=".45"/></g>
    <path d="${body}" fill="none" stroke="${wall}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${o.line != null ? `<path d="M-4 ${y(o.line)}h${W + 8}" stroke="${o.on === 'paper' ? INK : '#fff'}" stroke-width="3.4"/>` : ''}</svg>${o.line != null && o.lineShape ? `<span class="line-shape" style="top:${y(o.line)}px">${pic(o.lineShape, o.on === 'paper' ? INK : '#fff')}</span>` : ''}</span>
    <span class="num">${WARN}<span class="fig"></span>${o.unit ? `<span class="unit">${o.unit}</span>` : ''}</span>${o.name ? `<span class="name"></span>` : ''}`;
  if (o.name) e.querySelector('.name').textContent = o.name;
  const liq = e.querySelector('.liq'), under = e.querySelector('.under'), fig = e.querySelector('.fig'); let shown = null, iv = 0;
  const figure = (n) => { shown = n; api.text = `${n}${o.unit || ''}`; fig.innerHTML = digits(n); e.classList.toggle('danger', o.danger != null && n <= o.danger); e.setAttribute('aria-label', `${o.name ? `${o.name} ` : ''}${api.text}`); };
  const api = { el: e, text: '', value: 0, get danger() { return e.classList.contains('danger'); },
    set(v) { const n = Math.round(Math.max(0, Math.min(max, v))); api.value = v; const top = y(v); liq.setAttribute('y', top); liq.style.y = `${top}px`; liq.setAttribute('height', Math.max(0, G - top)); liq.style.height = `${Math.max(0, G - top)}px`;
      if (under) { const u = Math.max(top, y(o.line)); under.setAttribute('y', u); under.setAttribute('height', Math.max(0, G - u)); }
      clearInterval(iv); if (shown === null || Math.abs(n - shown) < 2 || o.count === 0) { figure(n); return api; }
      const from = shown, t0 = performance.now(), ms = (o.count ?? 0.6) * 1000; iv = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); figure(Math.round(from + (n - from) * k)); if (k >= 1) clearInterval(iv); }, 40); return api; },
    remove() { clearInterval(iv); e.remove(); } };
  return api.set(o.value ?? max); }

// ---- a machine's confidence ----
// o: { name (the machine's name: always given), value (0 to 100), on, into, at }. Florence never has one, so her name is refused
export function sure(o = {}) { if (!o.name) throw new Error('sure(): a confidence always stands beside the name of its machine'); if (/florence/i.test(o.name)) throw new Error('sure(): Florence never has a figure for how sure she is');
  const e = put(el('div', 'mf mf-sure', '<span class="lens"><span class="fig"></span></span><span class="who"></span>'), o); e.querySelector('.who').textContent = o.name; const fig = e.querySelector('.fig'); let shown = null, iv = 0;
  const figure = (n) => { shown = n; api.text = `${n}%`; fig.innerHTML = `${digits(n)}<small>%</small>`; e.setAttribute('aria-label', `${o.name} ${n}%`); };
  const api = { el: e, text: '', set(v) { const n = Math.round(Math.max(0, Math.min(100, v))); clearInterval(iv); if (shown === null || o.count === 0) { figure(n); return api; }
      const from = shown, t0 = performance.now(), ms = (o.count ?? 1) * 1000; iv = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); figure(Math.round(from + (n - from) * k)); if (k >= 1) clearInterval(iv); }, 40); return api; },   // the change is seen: the figure counts to its new value in one second
    remove() { clearInterval(iv); e.remove(); } };
  return api.set(o.value ?? 0); }

// ---- "Pause" ----
// Put pauseButton(o).el in the band's tray while a clock is moving; it takes the left end by itself. o: { stops: [countdowns], onPause, onResume, view, words }
// While paused the picture is dimmed and takes no press, the other buttons of the band are not shown, and the same button carries on
export function pauseButton(o = {}) { const W = wordsWith(o.words), b = el('button', 'btn mf-pause'); b.type = 'button'; b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; let dim = null, held = [];
  const BARS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h3.6v14H3zM9.4 1H13v14H9.4z" fill="currentColor"/></svg>', GO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l11 7-11 7z" fill="currentColor"/></svg>';
  const draw = () => { b.innerHTML = `${dim ? GO : BARS}<span></span>`; b.querySelector('span').textContent = dim ? W.carryOn : W.pause; };
  const api = { el: b, get paused() { return !!dim; },
    pause() { if (dim) return; held = (o.stops || []).filter((c) => c.running); held.forEach((c) => c.pause()); dim = el('div', 'mf-dim'); for (const t of ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup']) dim.addEventListener(t, (ev) => ev.stopPropagation()); (o.view || document.getElementById('view') || document.body).append(dim); document.body.dataset.marsPaused = ''; draw(); if (o.onPause) o.onPause(); },
    resume() { if (!dim) return; dim.remove(); dim = null; delete document.body.dataset.marsPaused; held.forEach((c) => c.resume()); held = []; draw(); if (o.onResume) o.onResume(); },
    press() { if (dim) api.resume(); else api.pause(); }, remove() { api.resume(); b.remove(); } };
  b.onclick = api.press; draw(); return api; }

// ---- the mark of a failed try ----
// o: { text (one whole sentence that says what happened, never the aim), on: 'paper' | 'picture', sound (true), into }. The mark comes after the evidence, so call it then
export const CROSS = `<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="14.5" fill="#fffaf0" stroke="${INK}" stroke-width="3"/><path d="M11.5 11.5l11 11M22.5 11.5l-11 11" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/></svg>`;
export function lost(o = {}) { const e = el('div', `mf-lost${o.on === 'picture' ? ' on-picture' : ''}`, `${CROSS}<p></p>`); e.querySelector('p').textContent = o.text || ''; if (o.sound !== false) soundLost(); if (o.into) o.into.append(e); return e; }

// ---- the same figures on a canvas, for a thing of the place ----
// onCanvas(ctx, { text, x, y, size, ink, danger, sand, font }): paints text centred on x, y in figures of equal width; sand adds the sand-glass, danger the red-orange and the triangle.
// Give the text with dayText(), orbitText() or a countdown's or a gauge's .text. Set texture.needsUpdate afterwards
export function onCanvas(ctx, { text, x = ctx.canvas.width / 2, y = ctx.canvas.height / 2, size = 64, ink = '#fff', danger = false, sand = false, font = "'Bricolage', 'Inter', sans-serif" }) {
  ctx.save(); ctx.font = `800 ${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = ctx.lineCap = 'round';
  const w = (c) => (/\d/.test(c) ? size * 0.6 : c === ':' ? size * 0.3 : ctx.measureText(c).width), chars = [...String(text)], sw = sand ? size * 0.62 : 0, tw = danger ? size * 0.8 : 0, all = chars.reduce((s, c) => s + w(c), 0) + sw + tw; let p = x - all / 2; const col = danger ? DANGER : ink;
  if (sand) { const a = size * 0.36, h = size * 0.38; ctx.strokeStyle = ctx.fillStyle = ink; ctx.lineWidth = size * 0.07; ctx.beginPath(); ctx.moveTo(p, y - h); ctx.lineTo(p + a, y - h); ctx.lineTo(p, y + h); ctx.lineTo(p + a, y + h); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p + a * 0.2, y + h); ctx.lineTo(p + a / 2, y + h * 0.35); ctx.lineTo(p + a * 0.8, y + h); ctx.fill(); p += sw; }
  if (danger) { const a = size * 0.66, h = size * 0.3; ctx.fillStyle = DANGER; ctx.beginPath(); ctx.moveTo(p + a / 2, y - h); ctx.lineTo(p + a, y + h); ctx.lineTo(p, y + h); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = size * 0.07; ctx.beginPath(); ctx.moveTo(p + a / 2, y - h * 0.25); ctx.lineTo(p + a / 2, y + h * 0.3); ctx.moveTo(p + a / 2, y + h * 0.72); ctx.lineTo(p + a / 2, y + h * 0.73); ctx.stroke(); p += tw; }
  ctx.fillStyle = col; for (const c of chars) { const cw = w(c); ctx.fillText(c, p + cw / 2, y + size * 0.04); p += cw; } ctx.restore(); }
