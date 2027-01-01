// node --test <this file>
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COLS, LIMITS, Line, ROWS, TIMES } from './line.js';

const run = (line, seconds) => {
  const seen = [];
  for (let t = 0; t < seconds; t += 1 / 60) {
    line.tick(1 / 60);
    for (const p of line.bugs) {
      assert.ok(p.k >= 0 && p.k <= 1.02, 'a thing never leaves its belt');
    }
    seen.push(...line.events());
  }
  return seen;
};
const first = (seen, what) => seen.findIndex((e) => e.what === what);

test('a printer, a belt and an arm make a lamp that lights', () => {
  const line = new Line();
  line.place('printer', 2, 2);
  line.place('belt', 3, 2);
  line.place('arm', 4, 2);
  line.start();
  const seen = run(line, 12);
  const order = ['print', 'printed', 'eject', 'picked', 'lit', 'set'].map((w) => first(seen, w));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(order.every((i) => i >= 0));
  assert.ok(line.made >= 1);
});

test('the belts run the same way whatever order they are set down in', () => {
  const line = new Line();
  for (const c of [5, 3, 4, 6]) {
    line.place('belt', c, 1);
  }
  line.place('arm', 7, 1);
  line.place('printer', 2, 1);
  for (const c of [3, 4, 5, 6]) {
    assert.deepEqual(line.at(c, 1).way, [1, 0]);
  }
});

test('the belts turn a corner', () => {
  const line = new Line();
  line.place('printer', 1, 1);
  line.place('belt', 2, 1);
  line.place('belt', 3, 1);
  line.place('belt', 3, 2);
  line.place('arm', 3, 3);
  assert.deepEqual(line.at(3, 1).came, [1, 0]);
  assert.deepEqual(line.at(3, 1).way, [0, 1]);
  line.start();
  run(line, 20);
  assert.ok(line.made >= 2);
});

test('an arm hands on to the next belts, and a second arm takes from them', () => {
  const line = new Line();
  ['printer', 'belt', 'arm', 'belt', 'belt', 'arm'].forEach((kind, c) => line.place(kind, c, 0));
  assert.deepEqual(line.at(3, 0).way, [1, 0]);
  line.start();
  run(line, 40);
  assert.ok(line.at(5, 0).mat.length >= 2);
  assert.equal(line.at(2, 0).mat.length, 0);
});

test('without an arm the things collect in a neat pile, and a printer alone works too', () => {
  const line = new Line();
  line.place('printer', 0, 0);
  line.place('belt', 1, 0);
  line.place('printer', 8, 4);
  line.start();
  run(line, 60);
  assert.equal(line.at(1, 0).mat.length, 5);
  assert.equal(line.at(8, 4).mat.length, 5);
});

test('an arm beside a printer takes straight from it', () => {
  const line = new Line();
  line.place('printer', 4, 4);
  line.place('arm', 5, 4);
  line.start();
  run(line, 15);
  assert.ok(line.at(5, 4).mat.length >= 1);
});

test('pieces can be moved and put back while it runs, and nothing is left hanging', () => {
  const line = new Line();
  ['printer', 'belt', 'belt', 'arm'].forEach((kind, c) => line.place(kind, c, 0));
  line.start();
  let n = 7;
  const next = (most) => { n = (n * 7919 + 13) % 10007; return n % most; };
  for (let i = 0; i < 400; i++) {
    run(line, 0.25);
    const p = line.pieces[next(line.pieces.length)];
    const what = next(5);
    if (what === 0) {
      line.move(p, next(COLS), next(ROWS));
    } else if (what === 1 && line.pieces.length > 3) {
      line.remove(p);
    } else if (what === 2) {
      line.place(['printer', 'belt', 'arm'][next(3)], next(COLS), next(ROWS));
    } else if (what === 3) {
      line.turn(p);
    }
    for (const b of line.bugs) {
      assert.ok(line.pieces.includes(b.on), 'every thing stands on a piece that is there');
    }
    for (const q of line.pieces) {
      assert.ok(!q.holds || line.bugs.includes(q.holds), 'no piece holds a thing that has gone');
    }
  }
});

test('the limits hold, and a full floor keeps making', () => {
  const line = new Line();
  let c = 0;
  let r = 0;
  for (const [kind, most] of Object.entries(LIMITS)) {
    for (let i = 0; i < most + 3; i++) {
      if (line.place(kind, c, r)) {
        c += 1;
        if (c === COLS) { c = 0; r += 1; }
      }
    }
    assert.equal(line.left(kind), 0);
  }
  line.start();
  run(line, 60);
  assert.ok(line.bugs.length < 120);
  assert.ok(TIMES.print < 5);
});
