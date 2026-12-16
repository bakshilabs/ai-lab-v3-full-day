// The why card (DIRECTION.md section 2, "The why card"). When the child clicks any pick of Tip's, a card opens with two parts side by side,
// "What Tip counted" (the jars, with the marbles that mattered ringed) and "What Tip picked" (the attraction), joined by a line. Florence's
// sentence beside it, which says the link in words, belongs to the level and is not drawn here. The card is paper: a pale ground and dark words,
// no yellow, no thick edge and no button shadow. It is closed by the level (card.close()).
//   const card = whyCard({ jars, mattered: 'games', pick: 'pixelTent', parent: document.body })
//   jars: the five counts; mattered: the kind whose marbles are ringed (or a list of kinds); pick: the attraction's id
import { KINDS, KIND, A } from './layout.js';
import { kindSvg } from './signs.js';

const CSS = `.ff-why{position:absolute;z-index:30;display:grid;grid-template-columns:auto 64px auto;align-items:center;gap:0;padding:18px 22px;background:#fbf6ec;border-radius:14px;color:#1d2433;font:600 17px/1.3 system-ui,sans-serif;box-shadow:0 10px 30px rgba(20,24,40,.18)}
.ff-why h3{margin:0 0 10px;font:700 16px system-ui,sans-serif;color:#4a4f5c}
.ff-why .jars{display:flex;gap:10px;align-items:flex-end}
.ff-why .jar{display:flex;flex-direction:column;align-items:center;gap:6px}
.ff-why .glass{width:30px;height:130px;border:3px solid #9fc8cc;border-top:none;border-radius:0 0 10px 10px;background:#eef8f8;display:flex;flex-direction:column-reverse;align-items:center;padding:3px 0;gap:2px}
.ff-why .m{width:18px;height:11px;border-radius:50%}
.ff-why .jar.on .m{box-shadow:0 0 0 3px #fbf6ec,0 0 0 5px #3fa8a0}
.ff-why .link{height:3px;background:#4a4f5c;margin:0 8px;position:relative;top:14px}
.ff-why .pick{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:150px}
.ff-why .pick .tile{width:120px;height:90px;border-radius:10px;display:grid;place-items:center}`;
let styled = false;
export function whyCard({ jars = {}, mattered = [], pick, parent = document.body, at = [40, 40] } = {}) {
  if (!styled) { const st = document.createElement('style'); st.textContent = CSS; document.head.append(st); styled = true; }
  const on = new Set([].concat(mattered)), el = document.createElement('div'); el.className = 'ff-why'; el.style.left = `${at[0]}px`; el.style.top = `${at[1]}px`;
  const counted = document.createElement('div'); counted.innerHTML = '<h3>What Tip counted</h3>';
  const row = document.createElement('div'); row.className = 'jars';
  for (const k of KINDS) { const j = document.createElement('div'); j.className = `jar${on.has(k) ? ' on' : ''}`; const g = document.createElement('div'); g.className = 'glass';
    for (let i = 0; i < Math.min(10, jars[k] || 0); i++) { const m = document.createElement('i'); m.className = 'm'; m.style.background = KIND[k].colour; g.append(m); }
    j.append(g); j.insertAdjacentHTML('beforeend', kindSvg(k, 26)); row.append(j); }
  counted.append(row);
  const link = document.createElement('div'); link.className = 'link';
  const picked = document.createElement('div'); picked.className = 'pick'; const a = A[pick];
  picked.innerHTML = '<h3>What Tip picked</h3>';
  if (a) { const tile = document.createElement('div'); tile.className = 'tile'; tile.style.background = `${KIND[a.kind].colour}22`; tile.innerHTML = kindSvg(a.kind, 56); const name = document.createElement('div'); name.textContent = a.name.replace(/^the /, 'The '); picked.append(tile, name); }
  el.append(counted, link, picked); parent.append(el);
  return { el, close() { el.remove(); } };
}
