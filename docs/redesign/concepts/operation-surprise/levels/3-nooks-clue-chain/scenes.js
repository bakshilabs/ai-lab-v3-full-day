// The five small scenes of Nook's Clue Chain, each drawn in its porthole (BRIEF.md, "The five devices"). One person and one thing, close up, in the
// house's block style: big plain blocks, few colours, warm side light. scene(id, k, ok) gives the inside of a 120 by 120 picture at the moment k
// (0 to 1) of the scene; ok says whether the job gets done (false when the tube is corked). k < 0 is the device at rest. No words are drawn.
const INK = '#1d2238';
const r = (x, y, w, h, f, o = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}" ${o}/>`;
const c = (x, y, rr, f, o = '') => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${f}" ${o}/>`;
const clamp = (v) => Math.max(0, Math.min(1, v));
const seg = (k, a, b) => clamp((k - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; };

// a person in the house's block style. x is the middle, y the feet, h the height. arms: [left, right] angles in degrees from hanging down.
function person(o) {
  const { x, y, h, skin, hair, top, legs, face = 'smile', arms = [8, -8], tilt = 0, glasses = false, hairStyle = 'short', shoes = INK } = o;
  const hd = h * 0.34, bw = h * 0.34, bh = h * 0.34, lg = h * 0.3, hx = x - hd / 2, hy = y - lg - bh - hd;
  const arm = (side, ang) => { const ax = side < 0 ? x - bw / 2 - h * 0.05 : x + bw / 2 + h * 0.05, ay = y - lg - bh + h * 0.03;
    return `<g transform="rotate(${ang} ${ax.toFixed(1)} ${ay.toFixed(1)})">${r(ax - h * 0.05, ay, h * 0.1, bh * 0.95, top)}${r(ax - h * 0.05, ay + bh * 0.85, h * 0.1, h * 0.08, skin)}</g>`; };
  const eyeY = hy + hd * 0.48, ex = hd * 0.22;
  const mouth = face === 'sad' ? `<path d="M${x - hd * 0.14} ${hy + hd * 0.8} q${hd * 0.14} ${-hd * 0.1} ${hd * 0.28} 0" stroke="${INK}" stroke-width="${(h * 0.018).toFixed(1)}" fill="none" stroke-linecap="round"/>`
    : face === 'o' ? c(x, hy + hd * 0.76, hd * 0.07, INK)
    : face === 'grin' ? `<path d="M${x - hd * 0.18} ${hy + hd * 0.68} h${hd * 0.36} q0 ${hd * 0.16} ${-hd * 0.18} ${hd * 0.16} q${-hd * 0.18} 0 ${-hd * 0.18} ${-hd * 0.16}z" fill="${INK}"/>`
    : `<path d="M${x - hd * 0.15} ${hy + hd * 0.7} q${hd * 0.15} ${hd * 0.12} ${hd * 0.3} 0" stroke="${INK}" stroke-width="${(h * 0.018).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  const hairBits = hairStyle === 'curly' ? [c(hx + hd * 0.15, hy + hd * 0.05, hd * 0.2, hair), c(x, hy - hd * 0.05, hd * 0.24, hair), c(hx + hd * 0.85, hy + hd * 0.05, hd * 0.2, hair), c(hx + hd * 0.02, hy + hd * 0.32, hd * 0.14, hair), c(hx + hd * 0.98, hy + hd * 0.32, hd * 0.14, hair)].join('')
    : hairStyle === 'bun' ? c(x, hy - hd * 0.12, hd * 0.18, hair) + r(hx - hd * 0.04, hy - hd * 0.04, hd * 1.08, hd * 0.24, hair)
    : hairStyle === 'pony' ? r(hx - hd * 0.04, hy - hd * 0.06, hd * 1.08, hd * 0.26, hair) + r(hx + hd * 0.92, hy + hd * 0.05, hd * 0.2, hd * 0.55, hair)
    : r(hx - hd * 0.05, hy - hd * 0.08, hd * 1.1, hd * 0.3, hair) + r(hx - hd * 0.05, hy, hd * 0.14, hd * 0.4, hair);
  const specs = glasses ? `<g fill="none" stroke="${INK}" stroke-width="${(h * 0.012).toFixed(1)}">${c(x - ex, eyeY, hd * 0.13, 'none')}${c(x + ex, eyeY, hd * 0.13, 'none')}</g>` : '';
  return `<g transform="rotate(${tilt} ${x} ${y})">
    ${r(x - bw * 0.42, y - lg, bw * 0.36, lg, legs)}${r(x + bw * 0.06, y - lg, bw * 0.36, lg, legs)}${r(x - bw * 0.46, y - h * 0.04, bw * 0.42, h * 0.04, shoes)}${r(x + bw * 0.04, y - h * 0.04, bw * 0.42, h * 0.04, shoes)}
    ${arm(-1, arms[0])}${arm(1, arms[1])}${r(x - bw / 2, y - lg - bh, bw, bh, top, 'rx="2"')}
    ${r(hx, hy, hd, hd, skin, 'rx="3"')}${hairBits}${r(x - ex - hd * 0.06, eyeY - hd * 0.07, hd * 0.12, hd * 0.14, INK)}${r(x + ex - hd * 0.06, eyeY - hd * 0.07, hd * 0.12, hd * 0.14, INK)}${specs}${mouth}
  </g>`;
}
const MABEL = { skin: '#f2cba4', hair: '#f0eef2', top: '#9a82c8', legs: '#4a4060', glasses: true, hairStyle: 'curly' };
const GRANNY = { skin: '#f6d9bc', hair: '#e6e6ea', top: '#4f8a52', legs: '#6a5a8a', glasses: true, hairStyle: 'bun' };
const TEDDY = { skin: '#d39a6a', hair: '#3a2416', top: '#d8362e', legs: '#2f4f8a', hairStyle: 'short' };
const JUNO = { skin: '#d39a6a', hair: '#3a2416', top: '#f5f1e8', legs: '#11857f', hairStyle: 'pony' };
const ques = (x, y, op = 1) => `<g opacity="${op.toFixed(2)}" transform="translate(${x} ${y})"><circle r="9" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M-3.2 -3 q0 -4.2 3.4 -4.2 q3.6 0 3.6 3.4 q0 2.4 -3.2 3.4 v2.2" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cy="5.6" r="1.5" fill="${INK}"/></g>`;
const note = (x, y, s = 1, f = INK) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="4" ry="3" fill="${f}" transform="rotate(-20)"/><rect x="3" y="-13" width="1.8" height="13" fill="${f}"/><path d="M4.8 -13 q5 2 4 7" stroke="${f}" stroke-width="1.8" fill="none"/></g>`;

// 1. Peep, the doorbell camera: Aunt Mabel rings the bell, and somebody comes to the door
function peep(k, ok) {
  const press = k >= 0 ? ease(seg(k, 0.05, 0.25)) * (1 - seg(k, 0.35, 0.45)) : 0, open = ok && k >= 0 ? ease(seg(k, 0.45, 0.75)) : 0, waited = !ok && k >= 0 ? seg(k, 0.5, 0.9) : 0;
  const doorW = 40 * (1 - open * 0.78), lit = press > 0.5;
  return `${r(0, 0, 120, 120, '#d9c4a0')}${Array.from({ length: 8 }, (_, i) => r(0, i * 15 + 4, 120, 1.4, '#c9b08a')).join('')}${r(0, 104, 120, 16, '#b6a184')}
    ${r(64, 26, 44, 80, '#5a3a24')}${r(66, 28, 40, 78, '#2a2030')}${open > 0.05 ? person({ x: 86, y: 106, h: 70, ...JUNO, face: 'smile', arms: [10, -10] }) : ''}
    ${r(66, 28, doorW, 78, '#11857f', 'rx="1"')}${doorW > 12 ? r(66 + doorW - 7, 66, 3.5, 3.5, '#e8c060') : ''}
    ${r(48, 46, 12, 9, '#f2eadc', 'rx="2"')}${c(54, 50.5, 2.6, '#2f6f7a')}${c(54, 50.5, 1.2, INK)}${r(50, 60, 8, 8, lit ? '#ffe9a0' : '#e8e0d0', 'rx="4" stroke="#8a7a60" stroke-width="1"')}
    ${person({ x: 30, y: 108, h: 78, ...MABEL, face: waited > 0.4 ? 'sad' : 'smile', arms: [6, -98 * press - (k < 0 ? 0 : 6)], tilt: waited * -6 })}
    ${r(14, 60, 3, 48, '#7a5230')}${waited > 0.3 ? ques(34, 14, seg(waited, 0.3, 0.6)) : ''}`;
}
// 2. The family calendar: at four o'clock it rings, and Granny Wren's biscuits come out of the oven
function calendar(k, ok) {
  const ring = ok && k >= 0 ? seg(k, 0.1, 0.3) * (1 - seg(k, 0.6, 0.7)) : 0, lift = k >= 0 ? ease(seg(k, 0.45, 0.75)) : 0, shake = ring > 0 ? Math.sin(k * 90) * 8 * ring : 0;
  const biscuit = ok ? '#e2a85a' : mix('#e2a85a', '#4a2a16', k >= 0 ? seg(k, 0.25, 0.7) : 0), late = !ok && k >= 0 ? seg(k, 0.55, 0.8) : 0;
  return `${r(0, 0, 120, 120, '#e6efe2')}${r(0, 98, 120, 22, '#c8b49a')}
    ${r(8, 10, 46, 38, '#f6f2ea', 'rx="3" stroke="#8a93a6" stroke-width="1.5"')}${r(8, 10, 46, 9, '#3fae6a', 'rx="3"')}${Array.from({ length: 3 }, (_, j) => Array.from({ length: 5 }, (_, i) => r(12 + i * 8.4, 23 + j * 8, 5.4, 5, '#d8e0ea')).join('')).join('')}${r(29, 31, 5.4, 5, '#3fae6a')}
    <g transform="rotate(${shake.toFixed(1)} 64 18)"><path d="M58 24 q0 -10 6 -10 q6 0 6 10 z" fill="${ring > 0 ? '#ffd27a' : '#c8ccd4'}" stroke="${INK}" stroke-width="1.4"/>${c(64, 25, 1.8, INK)}</g>
    ${ring > 0 ? `<path d="M73 12 l5 -3 M74 19 h6 M73 26 l5 3" stroke="#e08a2a" stroke-width="2" stroke-linecap="round"/>` : ''}
    ${r(70, 54, 46, 46, '#f2f2ee', 'rx="3" stroke="#8a93a6" stroke-width="1.5"')}${r(74, 60, 38, 6, '#5a6070')}${r(76, 70, 34, 24, '#2a2a30', 'rx="2"')}${r(78, 72, 30, 20, mix('#ff9a3a', '#ffcf6a', 0.4), 'opacity=".35"')}
    <g transform="translate(${(-lift * 26).toFixed(1)} ${(-lift * 16).toFixed(1)})">${r(78, 84, 30, 3, '#9aa0aa')}${[82, 89, 96, 103].map((x) => `<ellipse cx="${x}" cy="82.5" rx="3.2" ry="2" fill="${biscuit}"/>`).join('')}</g>
    ${person({ x: 34, y: 112, h: 74, ...GRANNY, face: late > 0.5 ? 'sad' : 'smile', arms: [10, -40 - lift * 30] })}`;
}
// 3. The shopping list: it sees that the milk is running out and orders more, which arrives by parcel tube; Granny Wren's tea gets its milk
function list(k, ok) {
  const arrive = ok && k >= 0 ? ease(seg(k, 0.25, 0.55)) : 0, pour = ok && k >= 0 ? seg(k, 0.6, 0.9) : 0, look = !ok && k >= 0 ? seg(k, 0.5, 0.85) : 0;
  const tea = mix('#3a1e10', '#c8925a', pour), blink = ok && k >= 0 && k < 0.3 && Math.sin(k * 60) > 0;
  return `${r(0, 0, 120, 120, '#f1e6d6')}${r(0, 96, 120, 24, '#c8b49a')}
    ${r(78, 8, 36, 40, '#f6f2ea', 'rx="3" stroke="#8a93a6" stroke-width="1.5"')}${[16, 24, 32, 40].map((y, i) => r(83, y, i === 1 && blink ? 26 : 22, 3, i === 1 ? '#3fae6a' : '#b8c0cc', 'rx="1.5"')).join('')}
    ${c(96, 72, 14, '#cfe8ef', 'stroke="#8a93a6" stroke-width="2.5"')}${c(96, 72, 9, '#9fc7d6')}
    ${arrive > 0 ? `<g transform="translate(${(96 - arrive * 22).toFixed(1)} ${(72 + arrive * 14).toFixed(1)})">${r(-5, -12, 10, 20, '#fbfbf8', 'rx="3" stroke="#8a93a6" stroke-width="1"')}${r(-3.5, -15, 7, 4, '#3a6ad0', 'rx="1"')}</g>` : ''}
    ${r(56, 88, 16, 8, '#f6f2ea', 'rx="2"')}${r(58, 80, 12, 9, '#fbfaf4', 'rx="2"')}<ellipse cx="64" cy="80.5" rx="5.6" ry="1.8" fill="${tea}"/>
    ${pour > 0 && pour < 0.7 ? `<path d="M70 66 q-3 6 -5 14" stroke="#fbfbf8" stroke-width="2.6" fill="none"/>` : ''}
    ${person({ x: 32, y: 110, h: 76, ...GRANNY, face: look > 0.4 ? 'sad' : 'smile', arms: [8, -62], tilt: look * 5 })}`;
}
// 4. The hall speaker: Teddy asks "Nook, how long until six o'clock?" and Nook answers
function speaker(k, ok) {
  const ask = k >= 0 ? seg(k, 0.05, 0.35) : 0, answer = ok && k >= 0 ? seg(k, 0.45, 0.95) : 0, shrug = !ok && k >= 0 ? seg(k, 0.55, 0.85) : 0;
  const glow = answer > 0 ? 0.6 + Math.sin(k * 40) * 0.4 : 0;
  return `${r(0, 0, 120, 120, '#c9dcea')}${r(0, 100, 120, 20, '#dcc095')}
    ${r(72, 14, 38, 38, '#f2eadc', 'rx="8"')}${c(91, 33, 13, glow > 0 ? mix('#2f6f7a', '#7fe6ff', glow) : '#4a5060')}${Array.from({ length: 9 }, (_, i) => c(85 + (i % 3) * 6, 27 + Math.floor(i / 3) * 6, 1.3, '#1d2238', 'opacity=".5"')).join('')}
    ${answer > 0 ? [0, 1, 2].map((i) => `<path d="M${68 - i * 7} ${22 + i * 0} q-6 11 0 22" stroke="#2f8a9a" stroke-width="2.4" fill="none" opacity="${(0.9 - i * 0.25) * (0.5 + 0.5 * Math.sin(k * 30 - i))}"/>`).join('') : ''}
    ${ask > 0 && ask < 1 ? `${note(46, 30 - ask * 8, 1, '#2f4f8a')}${note(56, 22 - ask * 8, 0.85, '#2f4f8a')}${note(64, 32 - ask * 8, 0.75, '#2f4f8a')}` : ''}
    ${person({ x: 32, y: 112, h: 72, ...TEDDY, face: answer > 0.3 ? 'grin' : shrug > 0.3 ? 'sad' : 'o', arms: shrug > 0 ? [8 + shrug * 70, -8 - shrug * 70] : [10, -10], tilt: -4 })}
    ${shrug > 0.4 ? ques(54, 34, seg(shrug, 0.4, 0.8)) : ''}`;
}
// 5. The light switches: the stair lights come on ahead of Juno's feet and go off behind her; with no lights she feels her way up dark stairs
function lights(k, ok) {
  const climb = k >= 0 ? ease(seg(k, 0.05, 0.95)) * (ok ? 1 : 0.45) : 0, x = 22 + climb * 60, y = 108 - climb * 44;
  const steps = Array.from({ length: 7 }, (_, i) => r(i * 16, 104 - i * 11, 120 - i * 16, 120, '#b58250', 'stroke="#8a5a34" stroke-width="1"')).join('');
  const lamps = Array.from({ length: 6 }, (_, i) => { const lx = 12 + i * 18, ly = 70 - i * 11, d = (lx - x) / 18, on = ok && k >= 0 && d > -0.6 && d < 1.4; return `${r(lx - 3, ly - 2, 6, 4, on ? '#fff3c0' : '#8a8f9a', 'rx="1.5"')}${on ? c(lx, ly + 6, 9, '#fff1b0', 'opacity=".45"') : ''}`; }).join('');
  const dark = !ok && k >= 0 ? 0.55 * seg(k, 0, 0.2) : 0;
  return `${r(0, 0, 120, 120, '#c9dcea')}${steps}${lamps}${person({ x, y, h: 64, ...JUNO, face: !ok && k > 0.3 ? 'o' : 'smile', arms: ok ? [20, -20] : [-70, 70] })}
    ${dark ? r(0, 0, 120, 120, '#0d1530', `opacity="${dark.toFixed(2)}"`) : ''}`;
}
export const SCENES = { peep, calendar, list, speaker, lights };
export function scene(id, k = -1, ok = true) { return SCENES[id](k, ok); }
