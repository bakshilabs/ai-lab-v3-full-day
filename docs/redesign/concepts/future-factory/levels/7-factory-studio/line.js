// line.js: what the child's factory does, without any picture, so that line.test.mjs can play it in Node.
//
// The child sets pieces down on a floor of squares. Belts join by themselves: what a printer makes runs along the belts away from it, and at the
// end of the belts an arm takes it, lights its lamp, and sets it on the next belts or on its own mat. Nothing can be wrong: where a line ends
// without an arm, what was made collects in a neat pile.
//
//   const line = new Line();  line.place('printer', 2, 3);  line.start();  line.tick(0.016);  line.events()
// A printer, a belt and an arm each fill one square.

export const COLS = 10;
export const ROWS = 6;
export const LIMITS = { printer: 4, belt: 24, arm: 4 };
export const COLOURS = ['#17908a', '#f28aa5', '#f3f1ea', '#6fae3f', '#2b4aa0', '#d9482b'];

export const TIMES = { print: 3.6, rest: 0.7, eject: 0.7, cell: 1.5, reach: 0.75, lift: 0.75, carry: 0.9, put: 0.5, home: 0.45 };
const STOP = 0.82;       // where on the last belt a thing waits
const CLEAR = 0.5;       // a thing must be this far along a belt before the next may come on to it
const MOST = 5;          // how many stand in a pile or on a mat before the oldest goes

const AROUND = [[1, 0], [0, 1], [-1, 0], [0, -1]];

export class Line {
  constructor() {
    this.pieces = [];
    this.bugs = [];
    this.running = false;
    this.nextId = 1;
    this.made = 0;
    this.list = [];
  }

  /** What has happened since the last call, for the picture and the sounds. */
  events() {
    const out = this.list;
    this.list = [];
    return out;
  }

  tell(what, more) {
    this.list.push({ what, ...more });
  }

  // ---- the floor ----

  at(c, r) {
    return this.pieces.find((p) => p.c === c && p.r === r) || null;
  }

  free(c, r) {
    return c >= 0 && r >= 0 && c < COLS && r < ROWS && !this.at(c, r);
  }

  left(kind) {
    return LIMITS[kind] - this.pieces.filter((p) => p.kind === kind).length;
  }

  place(kind, c, r) {
    if (!this.free(c, r) || this.left(kind) < 1) {
      return null;
    }
    const piece = { id: this.nextId++, kind, c, r, turn: 0, colour: this.colourFor(kind) };
    this.pieces.push(piece);
    this.ready(piece);
    this.join();
    return piece;
  }

  /** Each printer begins with another colour. */
  colourFor(kind) {
    const used = this.pieces.filter((p) => p.kind === kind).map((p) => p.colour);
    return Math.max(0, COLOURS.findIndex((_, i) => !used.includes(i)));
  }

  ready(piece) {
    Object.assign(piece, { time: 0, state: piece.kind === 'printer' ? 'rest' : 'idle', holds: null, turnOut: 0, mat: [] });
  }

  move(piece, c, r) {
    if (piece.c === c && piece.r === r) {
      return true;
    }
    if (!this.free(c, r)) {
      return false;
    }
    this.clear(piece);
    piece.c = c;
    piece.r = r;
    this.ready(piece);
    this.join();
    return true;
  }

  /** Turns a belt that no printer feeds, or an arm or a printer, by a quarter. */
  turn(piece) {
    piece.turn = (piece.turn + 1) % 4;
    this.join();
  }

  remove(piece) {
    this.clear(piece);
    this.pieces = this.pieces.filter((p) => p !== piece);
    this.join();
  }

  /** Takes away what stands on a piece or is held by it. */
  clear(piece) {
    for (const bug of this.bugs.filter((b) => b.on === piece)) {
      this.drop(bug);
    }
  }

  drop(bug) {
    this.bugs = this.bugs.filter((b) => b !== bug);
    for (const p of this.pieces) {
      p.mat = p.mat.filter((b) => b !== bug);
      if (p.holds === bug) {
        p.holds = null;
        p.state = p.kind === 'printer' ? 'rest' : 'idle';
        p.time = 0;
      }
    }
    this.tell('gone', { bug });
  }

  // ---- how the belts join ----

  beside(piece, kind) {
    return AROUND.map(([x, y]) => this.at(piece.c + x, piece.r + y)).filter((p) => p && (!kind || p.kind === kind));
  }

  /**
   * Finds the way of every belt. It spreads from the printers, one square at a time, and where it ends beside an arm it goes on from that arm over
   * the belts that nothing has reached yet.
   */
  join() {
    for (const p of this.pieces) {
      p.out = [];
      p.from = [];
      p.far = null;
    }
    let from = this.pieces.filter((p) => p.kind === 'printer');
    const done = new Set(from);
    let order = 0;
    while (from.length) {
      let edge = from;
      const reached = [...from];
      let far = 0;
      while (edge.length) {
        far++;
        const next = [];
        for (const piece of edge) {
          for (const belt of this.beside(piece, 'belt')) {
            if (belt.far === null) {
              belt.far = order + far;
              next.push(belt);
              reached.push(belt);
            }
            if (belt.far === order + far) {
              piece.out.push(belt);
              belt.from.push(piece);
            }
          }
        }
        edge = next;
      }
      // the last belts of each way, and printers with no belt, give to the arms beside them
      const arms = [];
      for (const piece of reached.filter((p) => !p.out.length && p.kind !== 'arm')) {
        for (const arm of this.beside(piece, 'arm')) {
          if (!done.has(arm) || arms.includes(arm)) {
            piece.out.push(arm);
            arm.from.push(piece);
            if (!done.has(arm)) {
              done.add(arm);
              arms.push(arm);
            }
            break;
          }
        }
      }
      order += 1000;
      from = arms;
    }
    // things on a belt whose way has changed go on from where they are
    for (const p of this.pieces.filter((q) => q.kind === 'belt')) {
      const way = p.out[0] ? [p.out[0].c - p.c, p.out[0].r - p.r] : p.from[0] ? [p.c - p.from[0].c, p.r - p.from[0].r] : AROUND[p.turn];
      p.way = way;
      p.came = p.from[0] ? [p.c - p.from[0].c, p.r - p.from[0].r] : way;
      p.fed = p.from.length > 0;
    }
  }

  // ---- while it runs ----

  start() {
    this.running = true;
  }

  stop() {
    this.running = false;
  }

  tick(dt) {
    if (!this.running) {
      return;
    }
    for (const p of this.pieces) {
      if (p.kind === 'printer') {
        this.print(p, dt);
      } else if (p.kind === 'arm') {
        this.work(p, dt);
      }
    }
    this.run(dt);
  }

  open(belt) {
    return !this.bugs.some((b) => b.on === belt && b.where === 'belt' && b.k < CLEAR);
  }

  print(p, dt) {
    p.time += dt;
    if (p.state === 'rest' && p.time > TIMES.rest) {
      const bug = { id: this.nextId++, colour: p.colour, on: p, where: 'printer', lit: 0, k: 0 };
      this.bugs.push(bug);
      Object.assign(p, { state: 'print', time: 0, holds: bug });
      this.tell('print', { piece: p, bug });
    } else if (p.state === 'print' && p.time >= TIMES.print) {
      p.holds.k = 1;
      Object.assign(p, { state: 'wait', time: 0 });
      this.tell('printed', { piece: p, bug: p.holds });
    } else if (p.state === 'print') {
      p.holds.k = p.time / TIMES.print;
    } else if (p.state === 'wait') {
      const belts = p.out.filter((q) => q.kind === 'belt');
      if (belts.length) {
        const to = belts[p.turnOut % belts.length];
        if (this.open(to)) {
          p.turnOut++;
          Object.assign(p, { state: 'eject', time: 0, to });
          this.tell('eject', { piece: p, bug: p.holds });
        }
      } else if (!p.out.length) {
        this.pile(p.holds, p);
        Object.assign(p, { state: 'rest', time: 0, holds: null });
      }
      // with an arm beside it, the thing waits in the printer until the arm takes it
    } else if (p.state === 'eject') {
      if (p.time >= TIMES.eject || !this.pieces.includes(p.to)) {
        if (this.pieces.includes(p.to)) {
          Object.assign(p.holds, { on: p.to, where: 'belt', k: 0, came: [p.to.c - p.c, p.to.r - p.r] });
          Object.assign(p, { state: 'rest', time: 0, holds: null });
        } else {
          Object.assign(p, { state: 'wait', time: 0 });
        }
      }
    }
  }

  /** Everything on the belts goes on by the same step. */
  run(dt) {
    for (const bug of this.bugs.filter((b) => b.where === 'belt')) {
      const belt = bug.on;
      const belts = belt.out.filter((q) => q.kind === 'belt');
      let most = STOP;
      if (belts.length) {
        const to = belts[belt.turnOut % belts.length];
        most = this.open(to) ? 1 : STOP;
      }
      // never on top of the one in front
      for (const other of this.bugs) {
        if (other !== bug && other.on === belt && other.where === 'belt' && other.k > bug.k) {
          most = Math.min(most, other.k - CLEAR);
        }
      }
      bug.k = Math.max(bug.k, Math.min(most, bug.k + dt / TIMES.cell));
      bug.moving = bug.k < most;
      if (belts.length && bug.k >= 1) {
        const to = belts[belt.turnOut % belts.length];
        belt.turnOut++;
        Object.assign(bug, { on: to, k: 0, came: [to.c - belt.c, to.r - belt.r] });
      } else if (!belt.out.length && bug.k >= STOP) {
        bug.rest = (bug.rest || 0) + dt;
        if (bug.rest > 0.3) {
          this.pile(bug, belt);
        }
      }
    }
  }

  /** Nothing takes it, so it joins a neat pile beside the piece. */
  pile(bug, piece) {
    Object.assign(bug, { on: piece, where: 'pile' });
    piece.mat.push(bug);
    this.tell('pile', { piece, bug });
    if (piece.mat.length > MOST) {
      this.drop(piece.mat[0]);
    }
  }

  work(p, dt) {
    p.time += dt;
    const next = (state) => Object.assign(p, { state, time: 0 });
    if (p.state === 'idle') {
      // the belt or the printer that has waited longest gives first
      const ready = p.from.map((q) => this.bugs.find((b) => b.on === q && ((b.where === 'belt' && b.k >= STOP) || (b.where === 'printer' && q.state === 'wait'))))
        .filter(Boolean).sort((a, b) => a.id - b.id)[0];
      if (ready) {
        p.holds = ready;
        p.take = ready.on;
        next('reach');
        this.tell('reach', { piece: p, bug: ready });
      }
    } else if (p.state === 'reach' && p.time >= TIMES.reach) {
      const giver = p.holds.on;
      if (giver.kind === 'printer') {
        Object.assign(giver, { state: 'rest', time: 0, holds: null });
      }
      Object.assign(p.holds, { on: p, where: 'hand' });
      next('lift');
      this.tell('picked', { piece: p, bug: p.holds });
    } else if (p.state === 'lift') {
      const before = p.holds.lit;
      p.holds.lit = Math.min(1, Math.max(before, p.time / TIMES.lift));
      if (!before) {
        this.made++;
        this.tell('lit', { piece: p, bug: p.holds });
      }
      if (p.time >= TIMES.lift) {
        const belts = p.out.filter((q) => q.kind === 'belt');
        p.to = belts.length ? belts[p.turnOut % belts.length] : null;
        next('carry');
      }
    } else if (p.state === 'carry' && p.time >= TIMES.carry) {
      if (!p.to || !this.pieces.includes(p.to) || this.open(p.to)) {
        next('put');
      }
    } else if (p.state === 'put' && p.time >= TIMES.put) {
      const bug = p.holds;
      if (p.to && this.pieces.includes(p.to)) {
        p.turnOut++;
        Object.assign(bug, { on: p.to, where: 'belt', k: 0.18, came: [p.to.c - p.c, p.to.r - p.r] });
      } else {
        Object.assign(bug, { where: 'mat', spot: this.spot(p) });
        p.mat.push(bug);
        if (p.mat.length > MOST) {
          this.drop(p.mat[0]);
        }
      }
      p.holds = null;
      next('home');
      this.tell('set', { piece: p, bug });
    } else if (p.state === 'home' && p.time >= TIMES.home) {
      next('idle');
    }
  }

  /** The next place on an arm's mat: places round it, never the one that the arm takes things from. */
  spot(p) {
    const used = p.mat.map((b) => b.spot);
    for (let i = 0; i < MOST + 1; i++) {
      if (!used.includes(i)) {
        return i;
      }
    }
    return 0;
  }
}
