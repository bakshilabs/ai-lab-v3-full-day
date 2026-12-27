// The record as it would be after the first n parts, for pictures of the chart (?chart=n) and for shot.mjs. Nothing of it is written to the device.
import { samples } from '../levels/8-closing/samples.js';
const FIELD = ['colour', 'trainer', 'scout', 'fusion', 'storm', 'descent', 'touchdown'];
export function SAMPLE(n, aim, failed) { const r = samples(aim, failed ? 'failed' : 'full'), out = {}; FIELD.slice(0, n).forEach((k) => { out[k] = r[k]; }); if (n > 7) out.album = true; return out; }
