// Prints every sentence the closing can make, for the two check records and for every value of every field, so that each can be read
// as a full sentence. Run with: node sentences.mjs   (it copies book.js to a .mjs name in a scratch folder, because book.js is a browser module)
import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'closing-'));
fs.mkdirSync(path.join(tmp, 'district'), { recursive: true }); fs.mkdirSync(path.join(tmp, 'levels', 'x'), { recursive: true });
fs.copyFileSync(path.join(here, '../../district/layout.js'), path.join(tmp, 'district', 'layout.js'));
fs.writeFileSync(path.join(tmp, 'district', 'package.json'), '{"type":"module"}'); fs.writeFileSync(path.join(tmp, 'levels', 'package.json'), '{"type":"module"}');
fs.copyFileSync(path.join(here, 'book.js'), path.join(tmp, 'levels', 'x', 'book.js'));
const B = await import(pathToFileURL(path.join(tmp, 'levels', 'x', 'book.js')));
for (const which of ['sample', 'poor', 'empty']) {
  const e = B.effective(B.readRecord(which === 'empty' ? 'sample' : which));
  if (which === 'empty') { const r = B.readRecord('none-in-node'); Object.assign(e, B.effective(r)); }
  console.log(`\n== ${which} record ==`);
  console.log('pads', e.pads.join(', '), '| painted', JSON.stringify(e.rules.painted), '| path', e.path, '| colour', e.colour, '| line points', e.licence.path.length);
  B.bookLines(e).forEach((l, i) => console.log(`${i + 1}. ${l}`));
  console.log('first day:', B.dayLines(e.fleet.first).join(' / ')); console.log('last day: ', B.dayLines(e.fleet.last).join(' / '));
  console.log('signs:', [B.signs.pad(e.pads[0]), B.signs.zone(e.rules.painted.length), B.signs.flight(e.licence.closeCalls), B.signs.depot(e.colour), B.signs.hospital(e.path), B.signs.tower()].join(' | '));
}
console.log('\n== every value ==');
for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) console.log(B.signs.pad(n));
for (const n of [0, 1, 2, 7]) console.log(B.signs.flight(n));
for (const c of B.COLOURS) console.log(B.signs.depot(c));
for (const p of ['none', 'narrow', 'wide', 'whole']) console.log(B.signs.hospital(p));
const base = B.effective(B.readRecord('sample'));
const zs = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
for (const [a, b, c] of zs) console.log(B.bookLines({ ...base, rules: { ...base.rules, zones: { school: !!a, lake: !!b, planes: !!c } } })[1]);
for (const g of [1, 5, 20]) console.log(B.bookLines({ ...base, rules: { ...base.rules, gap: g } })[2]);
for (const h of [1, 2]) console.log(B.bookLines({ ...base, rules: { ...base.rules, heights: h } })[3]);
for (const p of ['none', 'narrow', 'wide', 'whole']) console.log(B.bookLines({ ...base, path: p })[4]);
for (const [k, vals, line] of [['rush', ['none', 'all', 'one', 'groups'], 5], ['wind', ['none', 'fly', 'land', 'slow'], 6], ['pad', ['none', 'wait', 'next', 'depot'], 7], ['sensor', ['none', 'fly', 'land', 'hover'], 8]])
  for (const v of vals) console.log(B.bookLines({ ...base, fleet: { ...base.fleet, [k]: v } })[line]);
fs.rmSync(tmp, { recursive: true, force: true });
