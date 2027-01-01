// pack.mjs: packs the plain numbers that export.py wrote into small files for the browser. export.py starts it by itself.
//
//   node <this file> <blender/out folder> <web folder>
//
// It writes place.glb (a correct glTF file, so that any glTF viewer that knows meshopt opens it) and one <state>.bin for each light
// state, which holds the light at the corners of small things and the light through the air.
import fs from 'node:fs';
import path from 'node:path';
import { MeshoptEncoder } from './meshopt/encoder.mjs';

const [out, web] = process.argv.slice(2);
await MeshoptEncoder.ready;

const raw = JSON.parse(fs.readFileSync(path.join(out, 'raw.json'), 'utf8'));
const data = fs.readFileSync(path.join(out, 'raw.bin'));

/** One list of numbers out of the long file: [where it begins, how many rows, how many bytes in a row]. */
const take = ([at, count, size]) => ({ count, size, bytes: new Uint8Array(data.buffer, data.byteOffset + at, count * size).slice() });

/** Puts the rows of a list in a new order. */
function reorder(list, order, count) {
  const bytes = new Uint8Array(count * list.size);
  for (let i = 0; i < order.length; i++) {
    if (order[i] !== 0xffffffff) {
      bytes.set(list.bytes.subarray(i * list.size, (i + 1) * list.size), order[i] * list.size);
    }
  }
  return { count, size: list.size, bytes };
}

/** A growing file in which every part begins at a multiple of four. */
function file() {
  const parts = [];
  let length = 0;
  return {
    add(bytes) {
      const at = length;
      const pad = (4 - (bytes.length % 4)) % 4;
      parts.push(Buffer.from(bytes), Buffer.alloc(pad));
      length += bytes.length + pad;
      return at;
    },
    all: () => Buffer.concat(parts),
    get length() {
      return length;
    },
  };
}

const KINDS = {
  position: { name: 'POSITION', componentType: 5123, type: 'VEC3', normalized: true },
  normal: { name: 'NORMAL', componentType: 5120, type: 'VEC3', normalized: true },
  uv: { name: 'TEXCOORD_0', componentType: 5123, type: 'VEC2', normalized: true },
  luv: { name: 'TEXCOORD_1', componentType: 5123, type: 'VEC2', normalized: true },
  colour: { name: 'COLOR_0', componentType: 5121, type: 'VEC4', normalized: true },
  surface: { name: '_SURFACE', componentType: 5121, type: 'VEC4', normalized: true },
};

const packed = file();
let loose = 0;
const gltf = {
  asset: { version: '2.0', generator: 'careers-chapter/place/pack.mjs' },
  extensionsUsed: ['KHR_mesh_quantization', 'EXT_meshopt_compression'],
  extensionsRequired: ['KHR_mesh_quantization', 'EXT_meshopt_compression'],
  scene: 0,
  scenes: [{ nodes: [] }],
  nodes: [],
  meshes: [],
  materials: [{ name: 'see place.json' }],
  accessors: [],
  bufferViews: [],
  buffers: [],
};

function view(list, mode) {
  const bytes = MeshoptEncoder.encodeGltfBuffer(list.bytes, list.count, list.size, mode);
  const at = packed.add(bytes);
  const made = {
    buffer: 1,
    byteOffset: loose,
    byteLength: list.bytes.length,
    target: mode === 'TRIANGLES' ? 34963 : 34962,
    extensions: {
      EXT_meshopt_compression: { buffer: 0, byteOffset: at, byteLength: bytes.length, byteStride: list.size, count: list.count, mode },
    },
  };
  if (mode !== 'TRIANGLES') {
    made.byteStride = list.size;
  }
  loose += list.bytes.length + ((4 - (list.bytes.length % 4)) % 4);
  gltf.bufferViews.push(made);
  return gltf.bufferViews.length - 1;
}

const states = Object.fromEntries(raw.states.map((state) => [state, { file: file(), corners: {} }]));
let triangles = 0;

for (const piece of raw.pieces) {
  const index = new Uint32Array(take(piece.index).bytes.buffer);
  const [order, count] = MeshoptEncoder.reorderMesh(index, true, true);
  const attributes = {};
  for (const [kind, where] of Object.entries(piece.at)) {
    const { name, ...rest } = KINDS[kind];
    const list = reorder(take(where), order, count);
    const accessor = { bufferView: view(list, 'ATTRIBUTES'), count, ...rest };
    if (kind === 'position') {
      const values = new Uint16Array(list.bytes.buffer);
      accessor.min = [65535, 65535, 65535];
      accessor.max = [0, 0, 0];
      for (let i = 0; i < count; i++) {
        for (let k = 0; k < 3; k++) {
          accessor.min[k] = Math.min(accessor.min[k], values[i * 4 + k]);
          accessor.max[k] = Math.max(accessor.max[k], values[i * 4 + k]);
        }
      }
    }
    gltf.accessors.push(accessor);
    attributes[name] = gltf.accessors.length - 1;
  }
  const short = count < 65536;
  const numbers = short ? Uint16Array.from(index) : index;
  const list = { bytes: new Uint8Array(numbers.buffer), count: numbers.length, size: short ? 2 : 4 };
  gltf.accessors.push({ bufferView: view(list, 'TRIANGLES'), count: numbers.length, componentType: short ? 5123 : 5125, type: 'SCALAR' });
  triangles += numbers.length / 3;

  const { at, index: _, lights, low, size, count: __, name, ...extras } = piece;
  gltf.meshes.push({ name, primitives: [{ attributes, indices: gltf.accessors.length - 1, material: 0 }] });
  gltf.nodes.push({ name, mesh: gltf.meshes.length - 1, translation: low, scale: [size, size, size], extras });
  gltf.scenes[0].nodes.push(gltf.nodes.length - 1);

  for (const [state, where] of Object.entries(lights || {})) {
    const light = reorder(take(where), order, count);
    const bytes = MeshoptEncoder.encodeGltfBuffer(light.bytes, light.count, light.size, 'ATTRIBUTES');
    states[state].corners[name] = [states[state].file.add(bytes), bytes.length, light.count];
  }
}

// ---- place.glb ----
gltf.buffers = [
  { byteLength: packed.length },
  { byteLength: loose, extensions: { EXT_meshopt_compression: { fallback: true } } },
];
const text = Buffer.from(JSON.stringify(gltf));
const head = Buffer.concat([text, Buffer.alloc((4 - (text.length % 4)) % 4, 0x20)]);
const body = packed.all();
const start = Buffer.alloc(20);
start.write('glTF', 0);
start.writeUInt32LE(2, 4);
start.writeUInt32LE(28 + head.length + body.length, 8);
start.writeUInt32LE(head.length, 12);
start.write('JSON', 16);
const middle = Buffer.alloc(8);
middle.writeUInt32LE(body.length, 0);
middle.write('BIN\0', 4);
fs.writeFileSync(path.join(web, 'place.glb'), Buffer.concat([start, head, middle, body]));
console.log(`place.glb: ${triangles} triangles in ${raw.pieces.length} pieces, ${((28 + head.length + body.length) / 1e6).toFixed(2)} MB`);

// ---- one file for the light of each state ----
for (const [state, { file: lights, corners }] of Object.entries(states)) {
  const grid = fs.readFileSync(path.join(out, `grid-${state}.bin`));
  const at = lights.add(grid);
  const list = Buffer.from(JSON.stringify({ corners, grid: [at, grid.length] }));
  const first = Buffer.alloc(4);
  const padded = Buffer.concat([list, Buffer.alloc((4 - (list.length % 4)) % 4, 0x20)]);
  first.writeUInt32LE(padded.length, 0);
  fs.writeFileSync(path.join(web, `${state}.bin`), Buffer.concat([first, padded, lights.all()]));
}
