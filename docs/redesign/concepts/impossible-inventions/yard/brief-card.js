// The brief card (DIRECTION.md section 12): the same in every level from Idea Storm onwards. A cream card on a clipboard with the lines
// "For: Pickle the dog" and "Needs to: get up to the loft", and the rules as paper tickets, each with a small drawing as well as its words. Its edge
// is in the child's colour. It is paper: a pale ground, no yellow, no thick dark edge and no button shadow. It can never be pressed.
//
//   briefCard(into, brief, o)   puts the card into the element `into` and gives back { el, update(brief), paint(hex) }
//     brief   the record's brief: { who, need, rules } (record.get('brief'))
//     o.paint the child's colour (a colour name of the record's mark, or a hex colour); o.width in pixels (220 by default)
// Each level says where the card hangs (its corner of the picture), and sets el.style.left/top/right itself. The card never lies over the round
// map button or its 14 pixels of space.
// Every sentence here is the briefs' own (the reels of Crazy Brief and its six rule tickets).
import { COL } from './mats.js';
export const WHO = { pickle: 'Pickle the dog' };
export const NEED = { loft: 'get up to the loft' };
export const RULE_WORDS = { quiet: 'It must be quiet.', gentle: 'It must be gentle. No bumps.', stairs: 'It must leave the stairs free.', sparkly: 'It must sparkle.', fast: 'It must be as fast as a rocket.', pocket: 'It must fit in a pocket.' };
// the small drawing of each rule ticket: an ear, a feather, feet on steps, three sparks, a rocket, a pocket (block style, ink on paper)
const INK = '#26355e';
const DRAW = {
  quiet: `<path d="M14 6c-5 0-8 4-8 8 0 3 2 4 3 6s0 5 3 5 4-2 4-4" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><path d="M13 12c-2 0-3 2-2 4" fill="none" stroke="${INK}" stroke-width="2"/>`,
  gentle: `<path d="M24 4C12 8 7 16 6 26c6-2 14-7 18-22z" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M6 26 18 12" stroke="${INK}" stroke-width="2"/>`,
  stairs: `<path d="M3 27h7v-6h7v-6h7V9h4" fill="none" stroke="${INK}" stroke-width="2.4"/><rect x="11" y="16" width="5" height="3" fill="${INK}"/><rect x="18" y="10" width="5" height="3" fill="${INK}"/>`,
  sparkly: `<path d="M8 6v8M4 10h8M20 4v10M15 9h10M14 18v8M10 22h8" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
  fast: `<path d="M16 3c5 4 6 10 4 17h-8c-2-7-1-13 4-17z" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M12 20l-4 5h5M20 20l4 5h-5M14 25l2 4 2-4" fill="none" stroke="${INK}" stroke-width="2"/>`,
  pocket: `<path d="M6 8h20v8c0 7-5 11-10 11S6 23 6 16z" fill="none" stroke="${INK}" stroke-width="2.4"/><path d="M6 12h20" stroke="${INK}" stroke-width="2"/>`,
};
const PAINT = COL.paints;
const css = `.ii-brief{position:absolute;z-index:6;pointer-events:none;font:700 15px/1.25 "Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#26355e}
.ii-brief .clip{position:absolute;left:50%;top:-12px;width:64px;height:22px;margin-left:-32px;background:linear-gradient(#d4d8de,#9aa2ad);border-radius:6px 6px 3px 3px;box-shadow:0 1px 0 rgba(0,0,0,.25)}
.ii-brief .board{background:#a6744a;border-radius:10px;padding:10px}
.ii-brief .paper{background:#fbf5e6;border-radius:4px;border-left:6px solid var(--ii-edge,#1f9e96);padding:12px 12px 10px 12px}
.ii-brief .line{margin:0 0 6px}.ii-brief .line b{font-weight:800;color:#5a4a3a;margin-right:4px}
.ii-brief .tickets{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.ii-brief .ticket{display:flex;align-items:center;gap:8px;background:#fffdf6;border:1px dashed #c9b89a;border-radius:3px;padding:4px 8px 4px 6px;font-weight:700;font-size:14px}
.ii-brief .ticket svg{flex:0 0 26px;width:26px;height:26px}`;
let styled = false;
export function briefCard(into, brief, o = {}) {
  if (!styled) { const st = document.createElement('style'); st.textContent = css; document.head.append(st); styled = true; }
  const el = document.createElement('div'); el.className = 'ii-brief'; el.style.width = (o.width || 220) + 'px'; el.setAttribute('aria-label', 'brief');
  el.innerHTML = '<div class="clip"></div><div class="board"><div class="paper"></div></div>'; into.append(el); const paper = el.querySelector('.paper');
  const update = (b) => { const who = WHO[b && b.who], need = NEED[b && b.need]; const rules = (b && Array.isArray(b.rules) ? b.rules : []).filter((r) => RULE_WORDS[r]);
    paper.innerHTML = (who ? `<p class="line"><b>For:</b>${who}</p>` : '') + (need ? `<p class="line"><b>Needs to:</b>${need}</p>` : '') +
      (rules.length ? `<div class="tickets">${rules.map((r) => `<div class="ticket" data-rule="${r}"><svg viewBox="0 0 30 30" aria-hidden="true">${DRAW[r]}</svg><span>${RULE_WORDS[r]}</span></div>`).join('')}</div>` : ''); };
  const paint = (c) => el.style.setProperty('--ii-edge', PAINT[c] || c || PAINT.teal);
  update(brief); paint(o.paint); return { el, update, paint };
}
