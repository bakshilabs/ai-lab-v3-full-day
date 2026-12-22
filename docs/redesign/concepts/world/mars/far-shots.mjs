// One picture of the ten far models side by side (AGREEMENT.md, section 5.6), and one with the child's mark in violet. NODE_PATH=$(npm root -g) node far-shots.mjs [part of a name]
import { serve, shot } from './pics.mjs';
const S = await serve(9520), errors = [], want = process.argv.slice(2);
for (const [file, q] of [['far-ten-models', ''], ['far-ten-models-violet', '?colour=%238a5fc2']]) if (!want.length || want.includes(file)) await shot({ url: S.U('world/mars/far-sheet.html' + q), file, errors });
for (const n of want.filter((x) => x.startsWith('only='))) await shot({ url: S.U('world/mars/far-sheet.html?' + n), file: 'try/' + n.slice(5), errors });
S.close(); console.log(errors.length ? 'ERRORS\n' + [...new Set(errors)].join('\n') : 'no page errors');
