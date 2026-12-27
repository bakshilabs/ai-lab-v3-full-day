// node make-words.mjs: copies the writer's words for the ids that begin R- (and W-concept-eco) from ../PART-2-WORDS-WRITTEN.md into words-part2.js, word for word.
// node make-words.mjs --check: changes nothing, and fails when a word is missing or differs from the writer's file
import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const at = (f) => fileURLToPath(new URL(f, import.meta.url)), md = fs.readFileSync(at('../PART-2-WORDS-WRITTEN.md'), 'utf8');
export const IDS = ['R-badge-title', 'R-career', 'W-concept-eco', 'R-title', 'R-line', 'R-fact-title', 'R-fact', 'R-invite', 'R-challenge', 'R-create-how',
  ...['tree', 'pine', 'blossom', 'flowers', 'lantern', 'lights', 'bench', 'lily'].map((k) => `R-thing-${k}`), 'R-take-back', 'R-take-how', 'R-evening', 'R-day', 'R-walk', 'R-above',
  ...['bird', 'butterfly', 'rabbit', 'frog', 'ducks', 'owl', 'neighbour', 'firefly'].map((k) => `R-visit-${k}`)];
const out = {}; for (const m of md.matchAll(/^\*\*([RW]-[\w-]+)\.\*\*[^\n]*\n((?:>[^\n]*\n?)+)/gm)) out[m[1]] = m[2].split('\n').filter(Boolean).map((l) => l.replace(/^>\s?/, '').trim()).join(' ').trim();
const missing = IDS.filter((id) => !out[id]); if (missing.length) console.log('MISSING:', missing.join(', '));
const text = `// words-part2.js: the writer's words for Eco Town's part of the rewards and the creative play, copied word for word from ../PART-2-WORDS-WRITTEN.md by make-words.mjs. Do not edit here.\n// text(id) gives '' and an error in the console for a word that is missing: a child never sees an id or a stand-in\nexport const WORDS2 = {\n${IDS.filter((id) => out[id]).map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(out[id])},`).join('\n')}\n};\nexport const text = (id) => { const t = WORDS2[id]; if (!t) console.error(\`words-part2.js: the word \${id} is not written yet\`); return t || ''; };\n`;
let bad = missing.length; if (process.argv.includes('--check')) { if (fs.readFileSync(at('words-part2.js'), 'utf8') !== text) { console.log('words-part2.js differs from the writer’s file'); bad++; } } else fs.writeFileSync(at('words-part2.js'), text);
console.log(bad ? 'words: not ready' : `words: all ${IDS.length} are there`); process.exit(bad ? 1 : 0);
