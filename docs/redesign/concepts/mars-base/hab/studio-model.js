// Mars Base: what reaches which room in Mars Base Studio (levels/7-mars-base-studio/BRIEF.md). Plain code, no drawing.
//   flows(world)   world: { pieces: [{ kind, col, row, colour } ...], levers: { lights, water, heat, night }, off: [indexes of sources switched off] }
//                  gives back rooms: { [index]: { power, water, heat } } (true when the system reaches that room and its lever is on), joined: the same without the levers, groups
//   says(world, index)   which of the four kinds of sentence Florence uses for a room, and for which system;   backup(world, was)   a source is off and its rooms stay served
export const GRID = [8, 5], MOST = 30;
export const ROOM_KINDS = ['dome', 'bunk', 'garden', 'water', 'workshop', 'tower', 'tube', 'airlock'], SOURCE_KINDS = ['solar', 'battery', 'melter', 'heater'];
export const canStand = (w, col, row, skip = -1) => col >= 0 && row >= 0 && col < GRID[0] && row < GRID[1] && w.pieces.length - (skip >= 0 ? 1 : 0) < MOST && !w.pieces.some((q, i) => i !== skip && q.col === col && q.row === row);
export function groups(w) { const seen = new Map(), out = []; w.pieces.forEach((_, i) => { if (seen.has(i)) return; const g = [], todo = [i]; seen.set(i, out.length); while (todo.length) { const a = todo.pop(); g.push(a); w.pieces.forEach((q, j) => { if (!seen.has(j) && Math.abs(q.col - w.pieces[a].col) + Math.abs(q.row - w.pieces[a].row) === 1) { seen.set(j, out.length); todo.push(j); } }); } out.push(g.sort((a, b) => a - b)); }); return out; }
const SOURCE = { water: 'melter', heat: 'heater' };
export function flows(w) { const off = new Set(w.off || []), L = w.levers || {}, joined = {}, rooms = {}, gs = groups(w);
  for (const g of gs) { const on = (kind) => g.filter((i) => w.pieces[i].kind === kind && !off.has(i)), sun = on('solar').length > 0, power = L.night ? sun && on('battery').length > 0 : sun;   // the panels work by day; at night the battery does, if it is joined to panels that fill it
    for (const i of g) if (ROOM_KINDS.includes(w.pieces[i].kind)) { joined[i] = { power, water: on('melter').length > 0, heat: on('heater').length > 0 }; rooms[i] = { power: power && !!L.lights, water: joined[i].water && !!L.water, heat: joined[i].heat && !!L.heat }; } }
  return { groups: gs, joined, rooms, frost: (i) => !!L.night && !rooms[i].heat }; }
export function says(w, i) { const f = flows(w), L = w.levers || {}, lever = { power: L.lights, water: L.water, heat: L.heat };
  for (const s of ['power', 'water', 'heat']) if (lever[s] && !f.rooms[i][s]) { const kind = s === 'power' ? (L.night ? 'battery' : 'solar') : SOURCE[s]; return w.pieces.some((q) => q.kind === kind) ? { form: 'not-joined', system: s } : { form: 'not-built', system: s, kind }; }
  const offS = ['power', 'water', 'heat'].find((s) => !lever[s]); return !lever.power && !lever.water && !lever.heat ? { form: 'lever-off', system: offS } : { form: 'all' }; }
// a backup works when two sources of one kind reach the same rooms, one of them is off, and nothing that was served is lost
export function backup(w) { for (const i of w.off || []) { const k = w.pieces[i].kind, g = groups(w).find((q) => q.includes(i)); if (!g.some((j) => ROOM_KINDS.includes(w.pieces[j].kind))) continue;
    const others = g.filter((j) => j !== i && w.pieces[j].kind === k && !(w.off || []).includes(j)); if (others.length) { const sys = k === 'melter' ? 'water' : k === 'heater' ? 'heat' : 'power', f = flows(w); if (g.filter((j) => ROOM_KINDS.includes(w.pieces[j].kind)).every((j) => f.joined[j][sys])) return { kind: k, system: sys }; } } return null; }
const P = (kind, col, row, colour) => ({ kind, col, row, ...(colour ? { colour } : {}) });
export const FIRST = { v: 1, pieces: [P('dome', 3, 2)], lamps: [], levers: { lights: false, water: false, heat: false, night: false }, off: [], card: true };
// ?studio=sample: fourteen pieces in an L, with two solar arrays, a battery, an ice melter, a heater, a garden dome and a lookout tower
export const SAMPLE = { v: 1, pieces: [P('solar', 1, 0), P('battery', 1, 1), P('dome', 1, 2), P('bunk', 1, 3), P('airlock', 1, 4), P('tube', 2, 4), P('garden', 3, 4), P('water', 4, 4), P('melter', 4, 3), P('workshop', 5, 4), P('tower', 6, 4), P('heater', 6, 3), P('solar', 2, 0), P('dome', 7, 4)], lamps: [3, 6], levers: { lights: true, water: true, heat: true, night: false }, off: [], card: true };
