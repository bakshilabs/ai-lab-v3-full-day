// water.js: the rain on the bank, worked out in small cells. Nothing here draws and nothing here knows the page.
//
// Each cell of half a metre has a depth of water. Water runs to a neighbour whose surface is lower, sinks in where the child planted, is held in a
// wetland, stands in the hollows of the old stone setts and runs over the edge into the river. What became of the water is counted for Florence's words.
import { BACK, EAST, WEST, height } from './layout.js';

export const CELL = 0.5, NX = (EAST - WEST) / CELL, NZ = -BACK / CELL;
// how fast water sinks in, in metres a second of the game's fast rain, and how deep a hollow the ground has
const SOAK = { bare: 0.0002, meadow: 0.03, wetland: 0.003 };
const HOLLOW = { bare: 0, meadow: 0, wetland: 0.1 };
// what a wetland holds when it has not rained: its own shine of water
export const REST = 0.035;
const RAIN = 0.005;

/** A soft unevenness of the old setts: their hollows are where puddles stand. */
export function uneven(x, z) {
  return 0.026 * (Math.sin(x * 1.31 + z * 0.7) * Math.sin(z * 1.7 - x * 0.43 + 1.2) + 0.55 * Math.sin(x * 2.9 + 1.7) * Math.sin(z * 2.3 + x * 0.9));
}

export class Water {
  constructor() {
    const n = NX * NZ;
    this.depth = new Float32Array(n);
    this.floor = new Float32Array(n);
    this.kind = new Uint8Array(n);          // 0 bare, 1 meadow or grass, 2 wetland
    this.flow = new Float32Array(n);
    this.sum = { rain: 0, soaked: 0, held: 0, ran: 0 };
    for (let j = 0; j < NZ; j++) {
      for (let i = 0; i < NX; i++) {
        const x = WEST + (i + 0.5) * CELL, z = -(j + 0.5) * CELL;
        this.floor[j * NX + i] = height(z) + uneven(x, z);
      }
    }
    this.base = this.floor.slice();
  }

  /** What grows on each square of the bank. ground holds the number of its kind for 80 squares; a wetland is a shallow basin. */
  plant(ground, { meadow, wetland }) {
    for (let j = 0; j < NZ; j++) {
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i, g = ground[Math.floor(j / 4) * (NX / 4) + Math.floor(i / 4)];
        const kind = g === wetland ? 2 : g === meadow ? 1 : 0;
        if (kind !== this.kind[k] && this.kind[k] === 2) this.depth[k] = 0;
        this.kind[k] = kind;
        this.floor[k] = this.base[k] - (kind === 2 ? HOLLOW.wetland : 0);
      }
    }
  }

  begin() {
    this.sum = { rain: 0, soaked: 0, held: 0, ran: 0 };
  }

  /** One step of dt seconds. rain is from 0 to 1, river is how high the river stands, dry is how fast a puddle goes in the sun. */
  step(dt, { rain = 0, river = 0, dry = 0 }) {
    const { depth, floor, kind, flow, sum } = this;
    flow.fill(0);
    for (let j = 0; j < NZ; j++) {
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i, here = floor[k] + depth[k];
        if (rain) {
          depth[k] += rain * RAIN * dt;
          sum.rain += rain * RAIN * dt;
        }
        if (depth[k] < 1e-5) continue;
        // to the four neighbours, and over the edge into the river. A wetland keeps its own water
        const rest = kind[k] === 2 ? REST : 0, loose = Math.max(0, depth[k] - rest);
        const go = (to) => {
          const fall = here - (floor[to] + depth[to]);
          if (fall > 0) {
            const q = Math.min(loose * 0.22, fall * 0.22) * Math.min(1, dt * 30);
            flow[k] -= q;
            flow[to] += q;
          }
        };
        if (i > 0) go(k - 1);
        if (i < NX - 1) go(k + 1);
        if (j < NZ - 1) go(k + NX);
        if (j > 0) go(k - NX);
        else {
          const q = Math.min(loose, Math.max(0, here - Math.max(river, floor[k]))) * Math.min(1, dt * 7);
          flow[k] -= q;
          sum.ran += q;
        }
        const most = kind[k] === 2 ? SOAK.wetland : kind[k] === 1 ? SOAK.meadow : SOAK.bare;
        const gone = Math.min(Math.max(0, depth[k] - rest), (most + dry) * dt);
        depth[k] -= gone;
        if (rain || most > SOAK.bare) sum.soaked += gone * most / (most + dry);
      }
    }
    for (let k = 0; k < depth.length; k++) {
      depth[k] = Math.max(0, depth[k] + flow[k]);
      if (kind[k] === 2 && depth[k] < REST) depth[k] = Math.min(REST, depth[k] + dt * 0.03);
    }
  }

  /** What became of the rain, as shares of it. */
  story() {
    let held = 0;
    for (let k = 0; k < this.depth.length; k++) {
      if (this.kind[k] === 2) held += Math.max(0, this.depth[k] - REST);
    }
    const all = Math.max(1e-6, this.sum.rain);
    return { soaked: this.sum.soaked / all, held: held / all, ran: this.sum.ran / all };
  }
}
