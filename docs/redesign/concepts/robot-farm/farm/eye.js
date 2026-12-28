// The robot's eye window and the match card (DIRECTION.md section 3). Both are plain page elements laid over the picture; neither is yellow,
// because neither is a button. A level places them where its brief says.
//
//   const e = robotEye(view, { robot: 'pip', corner: 'top-left' })   a window 190 pixels square with the robot's trim round it
//     e.show(thing, cond)     draws the thing as an 8 by 8 mosaic, square by square, with a soft click for each row (sound is optional: e.onRow)
//     e.unsure(on)            a pale blue edge and a question mark in the corner, for "not sure"
//     e.clear(), e.el
//   const card = matchCard(view, { robot: 'pip' })                    "What Pip saw" beside "Its closest example"
//     card.show({ seen, closest, cond, closestCond, words }) and card.hide()
// thing is any object with the traits produce.js draws (colour, size, skin, and so on); cond is the light it was seen in ({ mud, shade, dark }).
import { paintMosaic, paintThing } from './produce.js';
import { TRIM } from './robots.js';
import { speakable } from '../../explorer/speak.js';

const NAMES = { pip: 'Pip', digby: 'Digby', fern: 'Fern', drip: 'Drip' };
let css = false; function style() { if (css) return; css = true; const s = document.createElement('style'); s.textContent = `
.rf-eye{position:absolute;z-index:6;width:190px;pointer-events:none;font:700 15px/1.25 var(--font-body,'Bricolage Grotesque',system-ui,sans-serif);color:#22304a;filter:drop-shadow(0 6px 14px rgba(20,24,40,.35))}
.rf-eye .rf-win{position:relative;width:190px;height:190px;border-radius:22px;background:#0f1724;border:6px solid var(--trim);box-sizing:border-box;overflow:hidden}
.rf-eye canvas{position:absolute;inset:6px;width:166px;height:166px;border-radius:10px;image-rendering:pixelated}
.rf-eye .rf-scan{position:absolute;left:6px;right:6px;height:3px;background:rgba(160,230,255,.85);box-shadow:0 0 10px #8fdcff;top:6px;opacity:0;transition:opacity .2s}
.rf-eye.busy .rf-scan{opacity:1}
.rf-eye .rf-q{position:absolute;right:10px;top:8px;width:34px;height:34px;border-radius:50%;background:#a8d8ff;color:#123;font:900 24px/34px Georgia,serif;text-align:center;display:none}
.rf-eye.unsure .rf-win{border-color:#a8d8ff;animation:rfblink 1s infinite}.rf-eye.unsure .rf-q{display:block}
@keyframes rfblink{50%{border-color:#5f8fbf}}
.rf-eye .rf-name{margin-top:6px;background:#f6f1e6;border-radius:12px;padding:5px 10px;text-align:center;border:2px solid rgba(34,48,74,.18)}
.rf-card{--rf-pic:clamp(96px,22vh,168px);position:absolute;z-index:7;left:50%;bottom:18px;transform:translateX(-50%);display:none;gap:10px;align-items:center;background:#f6f1e6;border-radius:22px;padding:12px 16px;border:3px solid rgba(34,48,74,.2);box-shadow:0 12px 30px rgba(20,24,40,.35);font:600 16px/1.35 var(--font-body,'Bricolage Grotesque',system-ui,sans-serif);color:#22304a;max-width:min(760px,calc(100% - 32px));max-height:calc(100% - 32px);box-sizing:border-box}
.rf-card.on{display:flex}.rf-card figure{margin:0;text-align:center;width:calc(var(--rf-pic) + 12px);flex:none}.rf-card figure b{display:block;margin-bottom:6px;font-weight:800;font-size:15px;line-height:1.15;min-height:2.3em;display:flex;align-items:flex-end;justify-content:center}
.view .rf-card canvas{position:static;inset:auto;display:block;margin:0 auto}
.rf-card canvas{width:var(--rf-pic);height:var(--rf-pic);border-radius:12px;background:#0f1724;image-rendering:pixelated}
.rf-card .rf-join{flex:none;align-self:flex-end;width:22px;height:4px;margin-bottom:calc(var(--rf-pic) / 2);border-radius:2px;background:#22304a;opacity:.55}
.rf-card p{margin:0 0 0 6px;max-width:300px;align-self:center;flex:1 1 220px;min-width:180px}`; document.head.append(s); }

export function robotEye(view, o = {}) { style(); const robot = o.robot || 'pip', el = document.createElement('div'); el.className = 'rf-eye'; el.style.setProperty('--trim', TRIM[robot]);
  const pos = { 'top-left': { left: '16px', top: '64px' }, 'top-right': { right: '16px', top: '64px' }, 'bottom-left': { left: '16px', bottom: '16px' }, 'bottom-right': { right: '16px', bottom: '16px' } }[o.corner || 'top-left']; Object.assign(el.style, pos);
  el.innerHTML = `<div class="rf-win"><canvas width="166" height="166"></canvas><i class="rf-scan"></i><span class="rf-q">?</span></div><div class="rf-name">${o.title || `${NAMES[robot]}'s eye`}</div>`; view.append(el);
  const c = el.querySelector('canvas'), x = c.getContext('2d'), scan = el.querySelector('.rf-scan'); let job = 0;
  const e = { el, onRow: null,
    clear() { job++; x.fillStyle = '#0f1724'; x.fillRect(0, 0, 166, 166); el.classList.remove('busy'); },
    // draws the mosaic one row at a time (a row each 70 milliseconds), or at once with { now: true }
    async show(thing, cond = {}, { now = false } = {}) { const me = ++job; const full = document.createElement('canvas'); full.width = full.height = 166; paintMosaic(full.getContext('2d'), thing, cond, 0, 0, 166);
      if (now) { x.drawImage(full, 0, 0); return; } e.clear(); job = me; el.classList.add('busy');
      for (let r = 0; r < 8; r++) { if (me !== job) return; const h = 166 / 8; x.drawImage(full, 0, r * h, 166, h + 1, 0, r * h, 166, h + 1); scan.style.top = `${6 + (r + 1) * h}px`; if (e.onRow) e.onRow(r); await new Promise((res) => setTimeout(res, 70)); }
      el.classList.remove('busy'); },
    unsure(on = true) { el.classList.toggle('unsure', !!on); } };
  e.clear(); return e; }

export function matchCard(view, o = {}) { style(); const robot = o.robot || 'pip', el = document.createElement('div'); el.className = 'rf-card';
  el.innerHTML = `<figure><b>What ${NAMES[robot]} saw</b><canvas width="168" height="168"></canvas></figure><i class="rf-join" aria-hidden="true"></i><figure><b>Its closest example</b><canvas width="168" height="168"></canvas></figure><p></p>`; view.append(el); speakable(el);   // read aloud (PART-2-PLAN.md section 10)
  const [a, b] = el.querySelectorAll('canvas'), p = el.querySelector('p');
  return { el, show({ seen, closest, cond = {}, closestCond = {}, words = '', picture = false }) { const xa = a.getContext('2d'), xb = b.getContext('2d'); xa.clearRect(0, 0, 168, 168); xb.clearRect(0, 0, 168, 168);
      paintMosaic(xa, seen, cond, 0, 0, 168); if (closest && picture) paintThing(xb, closest, 0, 0, 168, closestCond); else if (closest) paintMosaic(xb, closest, closestCond, 0, 0, 168); else { xb.fillStyle = '#0f1724'; xb.fillRect(0, 0, 168, 168); xb.fillStyle = '#a8d8ff'; xb.font = '700 17px system-ui'; xb.textAlign = 'center'; xb.fillText('No example', 84, 90); }
      p.textContent = words; el.classList.add('on'); }, hide() { el.classList.remove('on'); } }; }
