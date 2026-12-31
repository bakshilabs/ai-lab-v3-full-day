// Proves the results that levels/2-print-it-layer-by-layer/BRIEF.md says must come out, for the parts that are built (the Hook). Run with plain Node: node <this file>
import { print, cases } from './print-model.js'; import { part } from './lamp.js';
let bad = 0; const ok = (name, yes, got = '') => { if (!yes) bad++; console.log(yes ? 'ok  ' : 'FAIL', name, yes ? '' : JSON.stringify(got)); };
const all = [...cases('hook')].map((c) => print(c));
let r = print({ pose: 'side', support: 'none' }); ok('Hook on its side, no support, recycled: passes, 18 grams, nothing thrown away', r.result === 'passed' && r.grams === 18 && r.thrown === 0, r);
r = print({}); ok('Hook as the desk was left (flat, no support): droops, and collapses, because it is two steps short', r.result === 'drooped' && r.collapse, r);
ok('its first layer over nothing is 21, the layer at which the cut shows the first dashed outline', r.from === 21 && part('hook', 'flat').layers[20].some((s) => !s.on) && part('hook', 'flat').layers.slice(0, 20).every((l) => l.every((s) => s.on)), r);
ok('full support and recycled plastic: never droops, and throws away 10 grams of support', all.filter((q) => q.support === 'full' && q.plastic === 'recycled').every((q) => q.result !== 'drooped' && (q.result === 'snapped' || q.thrown === 10)), all.filter((q) => q.support === 'full' && q.plastic === 'recycled'));
ok('at least one passing case throws away nothing', all.some((q) => q.result === 'passed' && q.thrown === 0)); ok('at least two passing cases throw away 4 grams or more', all.filter((q) => q.result === 'passed' && q.thrown >= 4).length >= 2);
ok('every layer of the side pose is held up', part('hook', 'side').layers.every((l) => l.every((s) => s.on)));
console.log(`\n${all.length} cases of the Hook (the other 108 of the brief's 162 are the Ring and the Peg, which are not built yet):`); for (const q of all) console.log([q.pose, q.support, q.plastic, q.thick ? 'thick' : 'thin'].join(', ').padEnd(34), q.result.padEnd(8), `${q.grams} g, ${q.thrown} g thrown, ${q.minutes} min${q.from ? `, from layer ${q.from}` : ''}`); process.exit(bad ? 1 : 0);
