// read.js: reads the files that export.py writes. Only place.js uses it.
import { THREE } from '../../level-kit/stage.js';
import { MeshoptDecoder } from './meshopt/decoder.js';

/** Gets a file, or stops with its address in the message. */
async function get(url) {
  const answer = await fetch(url);
  if (!answer.ok) {
    throw new Error(`place: ${url} did not load (${answer.status})`);
  }
  return answer;
}

export const getJson = async (url) => (await get(url)).json();
const getBytes = async (url) => new Uint8Array(await (await get(url)).arrayBuffer());

/** A picture on the graphics card. colour: true for a picture of a surface's colour. */
export async function getPicture(url, { colour = false, repeat = false, sharp = 1, small = true } = {}) {
  const blob = await (await get(url)).blob();
  const bitmap = await createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const t = new THREE.Texture(bitmap);
  t.flipY = false;
  t.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = sharp;
  t.generateMipmaps = small;
  t.minFilter = small ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

const SIZES = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const KINDS = { 5120: Int8Array, 5121: Uint8Array, 5123: Uint16Array, 5125: Uint32Array };

/** One list of numbers of the glTF file, unpacked. stride is how many numbers stand in a row, with the filling. */
function list(gltf, body, number) {
  const accessor = gltf.accessors[number];
  const packed = gltf.bufferViews[accessor.bufferView].extensions.EXT_meshopt_compression;
  const out = new Uint8Array(packed.count * packed.byteStride);
  const from = body.subarray(packed.byteOffset, packed.byteOffset + packed.byteLength);
  MeshoptDecoder.decodeGltfBuffer(out, packed.count, packed.byteStride, from, packed.mode);
  const Kind = KINDS[accessor.componentType];
  const values = new Kind(out.buffer);
  return { values, stride: packed.byteStride / Kind.BYTES_PER_ELEMENT, size: SIZES[accessor.type], count: accessor.count };
}

/** The shapes of a place: for each piece its geometry and what export.py noted about it. */
export async function getShapes(url) {
  const bytes = await getBytes(url);
  const view = new DataView(bytes.buffer);
  const long = view.getUint32(12, true);
  const gltf = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + long)));
  const body = bytes.subarray(28 + long);
  return gltf.nodes.map((node) => {
    const { attributes, indices } = gltf.meshes[node.mesh].primitives[0];
    const g = new THREE.BufferGeometry();
    const note = node.extras;

    // positions are small whole numbers in the file; here they become places in the room
    const p = list(gltf, body, attributes.POSITION);
    const at = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      for (let k = 0; k < 3; k++) {
        at[i * 3 + k] = node.translation[k] + p.values[i * p.stride + k] / 65535 * node.scale[k];
      }
    }
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(list(gltf, body, attributes.NORMAL).values, 4, true));
    if (attributes.TEXCOORD_0 !== undefined) {
      const u = list(gltf, body, attributes.TEXCOORD_0);
      const uv = new Float32Array(u.count * 2);
      for (let i = 0; i < uv.length; i++) {
        uv[i] = note.uvLow[i % 2] + u.values[i] / 65535 * note.uvSize[i % 2];
      }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    if (attributes.TEXCOORD_1 !== undefined) {
      g.setAttribute('luv', new THREE.BufferAttribute(list(gltf, body, attributes.TEXCOORD_1).values, 2, true));
    }
    if (attributes.COLOR_0 !== undefined) {
      g.setAttribute('paint', new THREE.BufferAttribute(list(gltf, body, attributes.COLOR_0).values, 4, true));
      g.setAttribute('surface', new THREE.BufferAttribute(list(gltf, body, attributes._SURFACE).values, 4, true));
    }
    g.setIndex(new THREE.BufferAttribute(list(gltf, body, indices).values, 1));
    return { name: node.name, geometry: g, ...note };
  });
}

/** The light of one state at the corners of small things, and the light through the air. */
export async function getLight(url) {
  const bytes = await getBytes(url);
  const long = new DataView(bytes.buffer).getUint32(0, true);
  const { corners, grid } = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + long)));
  const body = bytes.subarray(4 + long);
  const light = {};
  for (const [name, [at, size, count]] of Object.entries(corners)) {
    const out = new Uint8Array(count * 4);
    MeshoptDecoder.decodeGltfBuffer(out, count, 4, body.subarray(at, at + size), 'ATTRIBUTES');
    light[name] = new THREE.BufferAttribute(out, 4, true);
  }
  return { corners: light, grid: body.slice(grid[0], grid[0] + grid[1]) };
}

/** Half of the light through the air (from above, or from below) as a picture with depth. */
export function airPicture(bytes, [w, h, d]) {
  const t = new THREE.Data3DTexture(bytes, w, h, d);
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}
