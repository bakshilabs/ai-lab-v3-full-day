// marks.js: the child's marks on the map of Mars (../AGREEMENT.md, section 4.6). Each game writes its own part at the moment the child chooses.
//   mark('mfarm', { colour: '#2f7fc4' })     joins the data to the game's part of mars.marks.v1; a new choice replaces the old one
//   marks()                                  every part, or {} when there is none
// Nothing here ever clears it. No name that a child types is kept: `name` is the city's name from Mars Mayor's two word wheels.
import { get, put } from './keep.js';
const KEY = 'mars.marks.v1', PARTS = { station: ['colour', 'emblem'], mland: ['colour', 'place'], mbase: ['colour'], mfarm: ['colour'], signal: ['colour'], mayor: ['colour', 'name'] };
export function marks() { const v = get(KEY); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
export function mark(id, data = {}) { const parts = PARTS[id]; if (!parts) { console.warn(`marks: there is no game "${id}" on Mars`); return marks(); }
  const own = {}; for (const k of parts) if (data[k] != null) own[k] = data[k]; const all = marks(); return put(KEY, { ...all, [id]: { ...(all[id] || {}), ...own } }); }
