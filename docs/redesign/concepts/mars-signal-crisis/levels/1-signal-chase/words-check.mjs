// Proves that every sentence of words.js stands word for word in ../../WORDS-WRITTEN.md:  node words-check.mjs
import fs from 'fs'; import { W } from './words.js';
const f = fs.readFileSync(new URL('../../WORDS-WRITTEN.md', import.meta.url), 'utf8'); let bad = 0;
for (const [k, v] of Object.entries(W)) if (!f.includes(v)) { bad++; console.log('not in the writer’s file:', k, v); }
console.log(bad ? `${bad} missing` : `All ${Object.keys(W).length} sentences are the writer's.`); process.exit(bad ? 1 : 0);
