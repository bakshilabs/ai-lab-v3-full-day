// texts.mjs: the approved briefing of every mission, for the check and the pictures only. They are read from the brief and from the writer's words, never typed here.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { MISSIONS } from '../catalogue.js'; import { WORDS } from '../words.js';
export const HERE = path.dirname(fileURLToPath(import.meta.url)), DOCS = path.resolve(HERE, '../../../..');
const page = fs.readFileSync(path.join(DOCS, 'briefs/mini-game-design-bible-part-2.txt'), 'utf8');
export const approved = [...page.matchAll(/Approved mission briefing: “([^”]+)”/g)].map((m) => m[1].replaceAll('EcoTown', 'Eco Town'));   // in the order of the games, 1 to 18
export const WRITERS = { eco: 'W-brief-eco', wild: 'W-brief-wild', resc: 'W-brief-rescue', mland: 'W-brief-mland' };   // the plan's exceptions
export const TEXTS = Object.fromEntries(MISSIONS.map((m) => [m.id, WRITERS[m.id] ? WORDS[WRITERS[m.id]] : approved[m.id === 'plan' ? 0 : m.n - 1]]));
export const byLength = Object.keys(TEXTS).sort((a, b) => TEXTS[a].length - TEXTS[b].length);
