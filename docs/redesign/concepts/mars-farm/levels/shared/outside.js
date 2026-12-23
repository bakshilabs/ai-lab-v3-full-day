// The Garden Dome seen from outside, for the dome map and the closing's postcard (../../game/PROUD-PLAN.md, faults 8 and 10). It changes only a plot that has been made; the levels' own dome stays as it is.
//   thinRibs(house, k, op)   the house's white ribs at the share k of their thickness, and its glass at the opacity op
//   bigRack(plot, i, k)      rack i drawn k times its true size
import { THREE } from '../../../level-kit/stage.js';
export function thinRibs(house, k = 0.6, op = null) { (house.root || house).traverse((m) => { if (!m.isMesh) return; const p = m.geometry.parameters || {}; if (m.material.transparent) { if (op !== null && m.material.color && m.material.color.getHexString() === 'e4f4f3') m.material.opacity = op; return; } if (m.geometry.type !== 'BoxGeometry') return; const v = [p.width, p.height, p.depth], big = v.indexOf(Math.max(...v)); m.scale.set(...[0, 1, 2].map((i) => (i === big ? 1 : k))); }); }
export function bigRack(M, i, k = 1.5) { M.racks[i].root.scale.setScalar(k); return M.racks[i].root; }
void THREE;
