// Builds one GLB per menu photo: a ceramic plate with the dish photo mapped onto a
// domed "food" surface. Run with `npm run models`. No dependencies needed.
//
// Replace any of the output files in public/models with a real photogrammetry or
// artist-made .glb of the same name and the AR viewer will use it automatically.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'public', 'menu');
const outDir = join(root, 'public', 'models');
mkdirSync(outDir, { recursive: true });

const R = 0.12; // plate radius in metres (~24 cm plate)
const H0 = 0.02; // rim height
const DOME = 0.035; // how much the food mound rises above the rim
const RINGS = 14;
const SEG = 72;

function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('Could not read JPEG size');
}

function buildFood(sw, sh) {
  const pos = [], nrm = [], uv = [], idx = [];
  for (let r = 0; r <= RINGS; r++) {
    const d = R * (r / RINGS);
    for (let s = 0; s <= SEG; s++) {
      const a = (s / SEG) * Math.PI * 2;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      const y = H0 + DOME * (1 - (d / R) ** 2);
      const nx = (2 * DOME * x) / (R * R), nz = (2 * DOME * z) / (R * R);
      const l = Math.hypot(nx, 1, nz);
      pos.push(x, y, z);
      nrm.push(nx / l, 1 / l, nz / l);
      // Map the centre square of the photo onto the plate.
      uv.push(0.5 + (x / (2 * R)) * sw, 0.5 - (z / (2 * R)) * sh);
    }
  }
  for (let r = 0; r < RINGS; r++) {
    for (let s = 0; s < SEG; s++) {
      const a = r * (SEG + 1) + s, b = a + SEG + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  return { pos, nrm, uv, idx };
}

function buildPlate() {
  const pos = [], nrm = [], idx = [];
  const base = 0;
  for (let s = 0; s <= SEG; s++) {
    const a = (s / SEG) * Math.PI * 2;
    const c = Math.cos(a), sn = Math.sin(a);
    pos.push(R * c, 0, R * sn, R * c, H0, R * sn);
    nrm.push(c, 0, sn, c, 0, sn);
  }
  for (let s = 0; s < SEG; s++) {
    const a = base + s * 2;
    idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
  // bottom disc
  const centre = pos.length / 3;
  pos.push(0, 0, 0);
  nrm.push(0, -1, 0);
  for (let s = 0; s <= SEG; s++) {
    const a = (s / SEG) * Math.PI * 2;
    pos.push(R * Math.cos(a), 0, R * Math.sin(a));
    nrm.push(0, -1, 0);
  }
  for (let s = 0; s < SEG; s++) idx.push(centre, centre + 1 + s, centre + 2 + s);
  return { pos, nrm, idx };
}

function minmax(arr) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < arr.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      min[k] = Math.min(min[k], arr[i + k]);
      max[k] = Math.max(max[k], arr[i + k]);
    }
  }
  return { min, max };
}

function buildGLB(jpeg, sw, sh) {
  const food = buildFood(sw, sh);
  const plate = buildPlate();
  const chunks = [];
  const views = [];
  const accessors = [];
  let offset = 0;

  const addView = (buf, target) => {
    const pad = (4 - (offset % 4)) % 4;
    if (pad) { chunks.push(Buffer.alloc(pad)); offset += pad; }
    views.push({ buffer: 0, byteOffset: offset, byteLength: buf.length, ...(target ? { target } : {}) });
    chunks.push(buf);
    offset += buf.length;
    return views.length - 1;
  };
  const addAcc = (view, componentType, count, type, mm) => {
    const a = { bufferView: view, componentType, count, type };
    if (mm) { a.min = mm.min; a.max = mm.max; }
    accessors.push(a);
    return accessors.length - 1;
  };

  const f32 = (arr) => Buffer.from(new Float32Array(arr).buffer);
  const u16 = (arr) => Buffer.from(new Uint16Array(arr).buffer);

  const fPos = addAcc(addView(f32(food.pos), 34962), 5126, food.pos.length / 3, 'VEC3', minmax(food.pos));
  const fNrm = addAcc(addView(f32(food.nrm), 34962), 5126, food.nrm.length / 3, 'VEC3');
  const fUv = addAcc(addView(f32(food.uv), 34962), 5126, food.uv.length / 2, 'VEC2');
  const fIdx = addAcc(addView(u16(food.idx), 34963), 5123, food.idx.length, 'SCALAR');

  const pPos = addAcc(addView(f32(plate.pos), 34962), 5126, plate.pos.length / 3, 'VEC3', minmax(plate.pos));
  const pNrm = addAcc(addView(f32(plate.nrm), 34962), 5126, plate.nrm.length / 3, 'VEC3');
  const pIdx = addAcc(addView(u16(plate.idx), 34963), 5123, plate.idx.length, 'SCALAR');

  const imgView = addView(jpeg, null);

  const json = {
    asset: { version: '2.0', generator: 'china-bbq-model-builder' },
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0, name: 'dish' }],
    meshes: [{
      primitives: [
        { attributes: { POSITION: fPos, NORMAL: fNrm, TEXCOORD_0: fUv }, indices: fIdx, material: 0 },
        { attributes: { POSITION: pPos, NORMAL: pNrm }, indices: pIdx, material: 1 },
      ],
    }],
    materials: [
      { name: 'food', doubleSided: true, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: 0.6 } },
      { name: 'ceramic', doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [0.96, 0.95, 0.93, 1], metallicFactor: 0, roughnessFactor: 0.2 } },
    ],
    textures: [{ source: 0 }],
    images: [{ bufferView: imgView, mimeType: 'image/jpeg' }],
    accessors,
    bufferViews: views,
    buffers: [{ byteLength: offset }],
  };

  let jsonBuf = Buffer.from(JSON.stringify(json));
  const jPad = (4 - (jsonBuf.length % 4)) % 4;
  jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(jPad, 0x20)]);

  const bin = Buffer.concat(chunks);
  const bPad = (4 - (bin.length % 4)) % 4;
  const binBuf = Buffer.concat([bin, Buffer.alloc(bPad)]);

  const header = Buffer.alloc(12);
  header.write('glTF', 0);
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(12 + 8 + jsonBuf.length + 8 + binBuf.length, 8);
  const jh = Buffer.alloc(8);
  jh.writeUInt32LE(jsonBuf.length, 0);
  jh.write('JSON', 4);
  const bh = Buffer.alloc(8);
  bh.writeUInt32LE(binBuf.length, 0);
  bh.write('BIN\0', 4);
  return Buffer.concat([header, jh, jsonBuf, bh, binBuf]);
}

const files = readdirSync(srcDir).filter((f) => f.endsWith('.jpg'));
for (const f of files) {
  const jpeg = readFileSync(join(srcDir, f));
  const { w, h } = jpegSize(jpeg);
  const s = Math.min(w, h);
  const glb = buildGLB(jpeg, s / w, s / h);
  const out = join(outDir, basename(f, '.jpg') + '.glb');
  writeFileSync(out, glb);
  console.log(`built ${basename(out)} (${(glb.length / 1024).toFixed(0)} KB)`);
}
console.log(`Done: ${files.length} models in public/models`);
