/**
 * Deterministic 3D geological & mineral .glb asset generator for Quantum Terra Minerals (Step 01).
 * Outputs spec-compliant glTF 2.0 binary (.glb) files into public/models/ with zero external runtime deps.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(ROOT_DIR, "public", "models");

/* -------------------------------------------------------------------------- */
/* Seeded Deterministic PRNG & 3D Value/Simplex Noise                           */
/* -------------------------------------------------------------------------- */

function createRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(ix, iy, iz, seed = 1337) {
  let h =
    Math.imul(ix, 374761393) +
    Math.imul(iy, 668265263) +
    Math.imul(iz, 2147483647) +
    Math.imul(seed, 1597334677);
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function noise3(x, y, z, seed = 1337) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const fx = fade(x - ix);
  const fy = fade(y - iy);
  const fz = fade(z - iz);

  const n000 = hash3(ix, iy, iz, seed);
  const n100 = hash3(ix + 1, iy, iz, seed);
  const n010 = hash3(ix, iy + 1, iz, seed);
  const n110 = hash3(ix + 1, iy + 1, iz, seed);
  const n001 = hash3(ix, iy, iz + 1, seed);
  const n101 = hash3(ix + 1, iy, iz + 1, seed);
  const n011 = hash3(ix, iy + 1, iz + 1, seed);
  const n111 = hash3(ix + 1, iy + 1, iz + 1, seed);

  const nx00 = lerp(n000, n100, fx);
  const nx10 = lerp(n010, n110, fx);
  const nx01 = lerp(n001, n101, fx);
  const nx11 = lerp(n011, n111, fx);

  const nxy0 = lerp(nx00, nx10, fy);
  const nxy1 = lerp(nx01, nx11, fy);

  return lerp(nxy0, nxy1, fz) * 2 - 1;
}

function fbm3(x, y, z, octaves = 5, seed = 1337) {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * noise3(x * frequency, y * frequency, z * frequency, seed + i * 97);
    norm += amplitude;
    frequency *= 2.03;
    amplitude *= 0.5;
  }
  return value / norm;
}

function ridged3(x, y, z, octaves = 4, seed = 4242) {
  let value = 0;
  let amplitude = 0.55;
  let frequency = 1;
  let weight = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    let n = 1 - Math.abs(noise3(x * frequency, y * frequency, z * frequency, seed + i * 131));
    n = n * n * weight;
    weight = clamp(n * 1.8, 0.25, 1.0);
    value += n * amplitude;
    norm += amplitude;
    frequency *= 2.1;
    amplitude *= 0.5;
  }
  return value / norm;
}

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function hexToLinearRgb(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [srgbToLinear(r), srgbToLinear(g), srgbToLinear(b)];
}

function mixRgb(a, b, t) {
  const k = clamp(t, 0, 1);
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
}

/* -------------------------------------------------------------------------- */
/* Geometry Helpers                                                           */
/* -------------------------------------------------------------------------- */

function computeNormals(positions, indices) {
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < indices.length; i += 3) {
    const i0 = indices[i] * 3;
    const i1 = indices[i + 1] * 3;
    const i2 = indices[i + 2] * 3;

    const ax = positions[i0];
    const ay = positions[i0 + 1];
    const az = positions[i0 + 2];

    const bx = positions[i1] - ax;
    const by = positions[i1 + 1] - ay;
    const bz = positions[i1 + 2] - az;

    const cx = positions[i2] - ax;
    const cy = positions[i2 + 1] - ay;
    const cz = positions[i2 + 2] - az;

    const nx = by * cz - bz * cy;
    const ny = bz * cx - bx * cz;
    const nz = bx * cy - by * cx;

    normals[i0] += nx;
    normals[i0 + 1] += ny;
    normals[i0 + 2] += nz;

    normals[i1] += nx;
    normals[i1 + 1] += ny;
    normals[i1 + 2] += nz;

    normals[i2] += nx;
    normals[i2 + 1] += ny;
    normals[i2 + 2] += nz;
  }

  for (let i = 0; i < normals.length; i += 3) {
    const x = normals[i];
    const y = normals[i + 1];
    const z = normals[i + 2];
    const len = Math.hypot(x, y, z) || 1;
    normals[i] = x / len;
    normals[i + 1] = y / len;
    normals[i + 2] = z / len;
  }
  return normals;
}

function computeMinMaxVec3(arr) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < arr.length; i += 3) {
    const x = arr[i];
    const y = arr[i + 1];
    const z = arr[i + 2];
    if (x < min[0]) min[0] = x;
    if (y < min[1]) min[1] = y;
    if (z < min[2]) min[2] = z;
    if (x > max[0]) max[0] = x;
    if (y > max[1]) max[1] = y;
    if (z > max[2]) max[2] = z;
  }
  return { min, max };
}

function mergePrimitives(list) {
  let totalVerts = 0;
  let totalIndices = 0;
  for (const item of list) {
    totalVerts += item.positions.length / 3;
    totalIndices += item.indices.length;
  }

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = new Float32Array(totalVerts * 3);
  const indices = new Uint32Array(totalIndices);

  let vOffset = 0;
  let iOffset = 0;

  for (const item of list) {
    const vCount = item.positions.length / 3;
    positions.set(item.positions, vOffset * 3);
    normals.set(item.normals, vOffset * 3);
    uvs.set(item.uvs, vOffset * 2);
    colors.set(item.colors, vOffset * 3);

    for (let k = 0; k < item.indices.length; k++) {
      indices[iOffset + k] = item.indices[k] + vOffset;
    }

    vOffset += vCount;
    iOffset += item.indices.length;
  }

  return { positions, normals, uvs, colors, indices };
}

/* -------------------------------------------------------------------------- */
/* Minimal Spec-Compliant glTF 2.0 Binary (.glb) Serializer                   */
/* -------------------------------------------------------------------------- */

function buildGlb(namedMeshes) {
  const bufferChunks = [];
  const bufferViews = [];
  const accessors = [];
  const meshes = [];
  const nodes = [];
  let byteOffset = 0;

  function appendBuffer(typedArray, target) {
    const raw = Buffer.from(typedArray.buffer, typedArray.byteOffset, typedArray.byteLength);
    const pad = (4 - (raw.length % 4)) % 4;
    const padded = pad > 0 ? Buffer.concat([raw, Buffer.alloc(pad)]) : raw;
    const bvIndex = bufferViews.length;
    bufferViews.push({
      buffer: 0,
      byteOffset,
      byteLength: raw.length,
      ...(target ? { target } : {}),
    });
    bufferChunks.push(padded);
    byteOffset += padded.length;
    return bvIndex;
  }

  for (const item of namedMeshes) {
    const { name, positions, normals, uvs, colors, indices } = item;
    const vertCount = positions.length / 3;
    const { min, max } = computeMinMaxVec3(positions);

    const posView = appendBuffer(positions, 34962); // ARRAY_BUFFER
    const normView = appendBuffer(normals, 34962);
    const uvView = appendBuffer(uvs, 34962);
    const colorView = appendBuffer(colors, 34962);

    const useUint16 = vertCount < 65535;
    const indexTyped = useUint16 ? new Uint16Array(indices) : new Uint32Array(indices);
    const idxView = appendBuffer(indexTyped, 34963); // ELEMENT_ARRAY_BUFFER

    const posAcc = accessors.length;
    accessors.push({
      bufferView: posView,
      componentType: 5126, // FLOAT
      count: vertCount,
      type: "VEC3",
      min,
      max,
    });

    const normAcc = accessors.length;
    accessors.push({
      bufferView: normView,
      componentType: 5126,
      count: vertCount,
      type: "VEC3",
    });

    const uvAcc = accessors.length;
    accessors.push({
      bufferView: uvView,
      componentType: 5126,
      count: vertCount,
      type: "VEC2",
    });

    const colorAcc = accessors.length;
    accessors.push({
      bufferView: colorView,
      componentType: 5126,
      count: vertCount,
      type: "VEC3",
    });

    const idxAcc = accessors.length;
    accessors.push({
      bufferView: idxView,
      componentType: useUint16 ? 5123 : 5125, // UNSIGNED_SHORT : UNSIGNED_INT
      count: indexTyped.length,
      type: "SCALAR",
    });

    const meshIndex = meshes.length;
    meshes.push({
      name,
      primitives: [
        {
          attributes: {
            POSITION: posAcc,
            NORMAL: normAcc,
            TEXCOORD_0: uvAcc,
            COLOR_0: colorAcc,
          },
          indices: idxAcc,
          mode: 4, // TRIANGLES
        },
      ],
    });

    nodes.push({
      name,
      mesh: meshIndex,
    });
  }

  const gltf = {
    asset: {
      version: "2.0",
      generator: "QTM-Geological-Asset-Generator-v1",
    },
    scene: 0,
    scenes: [
      {
        name: "Scene",
        nodes: nodes.map((_, idx) => idx),
      },
    ],
    nodes,
    meshes,
    accessors,
    bufferViews,
    buffers: [{ byteLength: byteOffset }],
  };

  const jsonRaw = Buffer.from(JSON.stringify(gltf), "utf8");
  const jsonPad = (4 - (jsonRaw.length % 4)) % 4;
  const jsonChunkData =
    jsonPad > 0 ? Buffer.concat([jsonRaw, Buffer.alloc(jsonPad, 0x20)]) : jsonRaw;

  const binChunkData = Buffer.concat(bufferChunks);
  const totalLength = 12 + 8 + jsonChunkData.length + 8 + binChunkData.length;

  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // 'glTF'
  header.writeUInt32LE(2, 4); // version 2
  header.writeUInt32LE(totalLength, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonChunkData.length, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4); // 'JSON'

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binChunkData.length, 0);
  binHeader.writeUInt32LE(0x004e4942, 4); // 'BIN\0'

  return Buffer.concat([header, jsonHeader, jsonChunkData, binHeader, binChunkData]);
}

function validateGlb(filePath) {
  const buf = fs.readFileSync(filePath);
  const magic = buf.readUInt32LE(0);
  const version = buf.readUInt32LE(4);
  const totalLength = buf.readUInt32LE(8);
  if (magic !== 0x46546c67 || version !== 2 || totalLength !== buf.length) {
    throw new Error(`Invalid GLB header in ${filePath}`);
  }
  const jsonLen = buf.readUInt32LE(12);
  const jsonType = buf.readUInt32LE(16);
  if (jsonType !== 0x4e4f534a) {
    throw new Error(`Missing JSON chunk in ${filePath}`);
  }
  const jsonStr = buf.subarray(20, 20 + jsonLen).toString("utf8");
  const parsed = JSON.parse(jsonStr);
  const triCount = parsed.meshes.reduce((sum, m) => {
    const idxAcc = parsed.accessors[m.primitives[0].indices];
    return sum + idxAcc.count / 3;
  }, 0);
  return {
    bytes: buf.length,
    meshes: parsed.meshes.map((m) => m.name),
    triangles: triCount,
  };
}

/* -------------------------------------------------------------------------- */
/* Asset 1: Terrain Basin (Scene 01 — The Origin)                             */
/* -------------------------------------------------------------------------- */

function generateTerrainBasin() {
  const segX = 104;
  const segZ = 104;
  const width = 112;
  const depth = 112;
  const vertCount = (segX + 1) * (segZ + 1);

  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const colors = new Float32Array(vertCount * 3);
  const indices = new Uint32Array(segX * segZ * 6);

  const colObsidian = hexToLinearRgb("#090B0E");
  const colGraphite = hexToLinearRgb("#1B1F25");
  const colMineralGrey = hexToLinearRgb("#6E685D");
  const colBrassOutcrop = hexToLinearRgb("#9A7848");

  let v = 0;
  for (let iz = 0; iz <= segZ; iz++) {
    const vNorm = iz / segZ;
    const z = (vNorm - 0.5) * depth;

    for (let ix = 0; ix <= segX; ix++) {
      const uNorm = ix / segX;
      const x = (uNorm - 0.5) * width;

      // Domain warp for organic tectonic folding
      const wx = x * 0.045 + fbm3(x * 0.03, 0, z * 0.03, 3, 101) * 1.8;
      const wz = z * 0.045 + fbm3(x * 0.03, 4.2, z * 0.03, 3, 202) * 1.8;

      const ridges = ridged3(wx, 0.5, wz, 5, 303);
      const broad = fbm3(x * 0.018, 1.3, z * 0.018, 4, 404);
      const strata = Math.sin(ridges * 14.0 + broad * 4.0) * 0.28;

      // Canyon carving running toward the Scene 02 descent rift centered near (0, -2..2)
      const canyonCenter = Math.sin(z * 0.055) * 3.8;
      const distFromCanyon = Math.abs(x - canyonCenter);
      const canyonMask = smoothstep(2.2, 18.0, distFromCanyon);

      // Rift pit opening near (0, 0) where camera plunges into Scene 02
      const riftDist = Math.hypot(x * 1.15, (z - 0.5) * 0.88);
      const riftBowl = 1 - smoothstep(2.4, 9.2, riftDist);

      let y = (ridges * 10.5 + broad * 4.2 + strata) * (0.28 + 0.72 * canyonMask);
      // Elevate distant horizon amphitheater for dramatic silhouette
      const edgeRing = smoothstep(20, 52, Math.hypot(x, z));
      y += edgeRing * (ridges * 6.5 + 1.8);
      // Carve deep geological rift throat
      y -= riftBowl * 8.2;
      // Gently lower central foreground floor for camera glide
      y -= (1 - canyonMask) * 1.6;

      positions[v * 3] = x;
      positions[v * 3 + 1] = y;
      positions[v * 3 + 2] = z;

      uvs[v * 2] = uNorm * 10;
      uvs[v * 2 + 1] = vNorm * 10;

      // Elevation & fissure coloring
      const hFactor = smoothstep(-3.0, 9.5, y);
      const ridgeCrest = smoothstep(0.58, 0.88, ridges);
      const outcropBand = smoothstep(0.66, 0.92, ridges) * smoothstep(-0.5, 4.5, y) * (1 - edgeRing * 0.4);

      let rgb = mixRgb(colObsidian, colGraphite, smoothstep(-5.5, 3.0, y));
      rgb = mixRgb(rgb, colMineralGrey, hFactor * 0.52 + ridgeCrest * 0.25);
      rgb = mixRgb(rgb, colBrassOutcrop, outcropBand * 0.34);

      // Darken deep rift throat so underground transition feels fathomless
      const riftShadow = 1 - riftBowl * 0.78;
      colors[v * 3] = rgb[0] * riftShadow;
      colors[v * 3 + 1] = rgb[1] * riftShadow;
      colors[v * 3 + 2] = rgb[2] * riftShadow;

      v++;
    }
  }

  let k = 0;
  const stride = segX + 1;
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;

      indices[k++] = a;
      indices[k++] = c;
      indices[k++] = b;

      indices[k++] = b;
      indices[k++] = c;
      indices[k++] = d;
    }
  }

  const normals = computeNormals(positions, indices);
  return [{ name: "TerrainBasin", positions, normals, uvs, colors, indices }];
}

/* -------------------------------------------------------------------------- */
/* Asset 2: Underground Strata Cross-Section (Scene 02 — The Earth)           */
/* -------------------------------------------------------------------------- */

function buildStrataWall(sideSign) {
  const segZ = 76;
  const segY = 72;
  const zMin = -12;
  const zMax = 12;
  const yTop = 0.6;
  const yBot = -17.5;

  const vertCount = (segZ + 1) * (segY + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const colors = new Float32Array(vertCount * 3);
  const indices = new Uint32Array(segZ * segY * 6);

  // 5 natural sedimentary & metamorphic strata tones (richly legible under subsurface lighting)
  const layer0Basalt = hexToLinearRgb("#181B22");
  const layer1Siltstone = hexToLinearRgb("#696358");
  const layer2UmberShale = hexToLinearRgb("#856D52");
  const layer3GraphiteSlate = hexToLinearRgb("#2A303B");
  const layer4KaolinHorizon = hexToLinearRgb("#DFDAD0");

  let v = 0;
  for (let iy = 0; iy <= segY; iy++) {
    const vNorm = iy / segY;
    const y = lerp(yTop, yBot, vNorm);

    for (let iz = 0; iz <= segZ; iz++) {
      const uNorm = iz / segZ;
      const z = lerp(zMin, zMax, uNorm);

      // Folded geological bedding undulation
      const fold =
        Math.sin(z * 0.24 + sideSign * 0.6) * 0.65 +
        fbm3(sideSign * 2.1, y * 0.22, z * 0.14, 3, 505) * 0.9;
      const strataCoord = y + fold;

      // Distinct stepped ledges per geological stratum
      const terraceWave = Math.sin(strataCoord * 2.35) * 0.34;
      const overhang =
        Math.sin(y * 0.42 + z * 0.11) * 0.55 +
        ridged3(sideSign * 1.4, y * 0.38, z * 0.28, 4, 606) * 1.15;

      // Taper walls slightly narrower near top entry and flare around deep cavern
      const cavernFlare = smoothstep(-2, -14, y) * 1.1;
      const baseOffset = 3.15 + cavernFlare;
      const x = sideSign * (baseOffset + terraceWave + overhang * 0.85);

      positions[v * 3] = x;
      positions[v * 3 + 1] = y;
      positions[v * 3 + 2] = z;

      uvs[v * 2] = uNorm * 4;
      uvs[v * 2 + 1] = vNorm * 4;

      // Strata color blending along folded coordinate
      const s = -strataCoord; // depth positive downward
      let rgb = layer0Basalt;
      if (s < 3.4) {
        rgb = mixRgb(layer0Basalt, layer1Siltstone, smoothstep(1.2, 3.4, s));
      } else if (s < 6.8) {
        rgb = mixRgb(layer1Siltstone, layer2UmberShale, smoothstep(3.4, 6.8, s));
      } else if (s < 10.6) {
        rgb = mixRgb(layer2UmberShale, layer3GraphiteSlate, smoothstep(6.8, 10.6, s));
      } else {
        rgb = mixRgb(layer3GraphiteSlate, layer4KaolinHorizon, smoothstep(10.6, 15.2, s));
      }

      // Subtle crevice darkening & strata banding contrast
      const bandStripe = 0.84 + 0.16 * Math.sin(strataCoord * 9.5);
      const edgeFade = smoothstep(12.0, 9.2, Math.abs(z));
      const ao = (0.72 + 0.28 * (1 - clamp(overhang * 0.55, 0, 0.7))) * bandStripe * (0.45 + 0.55 * edgeFade);

      colors[v * 3] = rgb[0] * ao;
      colors[v * 3 + 1] = rgb[1] * ao;
      colors[v * 3 + 2] = rgb[2] * ao;

      v++;
    }
  }

  let k = 0;
  const stride = segZ + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let iz = 0; iz < segZ; iz++) {
      const a = iy * stride + iz;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;

      // Winding facing inward toward x = 0
      if (sideSign < 0) {
        indices[k++] = a;
        indices[k++] = b;
        indices[k++] = c;
        indices[k++] = b;
        indices[k++] = d;
        indices[k++] = c;
      } else {
        indices[k++] = a;
        indices[k++] = c;
        indices[k++] = b;
        indices[k++] = b;
        indices[k++] = c;
        indices[k++] = d;
      }
    }
  }

  const normals = computeNormals(positions, indices);
  return { positions, normals, uvs, colors, indices };
}

function buildVeinRibbon(sideSign, yBase, yThickness, zSpan, seed, hexColor, xInset = 0.22) {
  const segZ = 48;
  const segY = 10;
  const vertCount = (segZ + 1) * (segY + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const colors = new Float32Array(vertCount * 3);
  const indices = new Uint32Array(segZ * segY * 6);
  const baseRgb = hexToLinearRgb(hexColor);

  let v = 0;
  for (let iy = 0; iy <= segY; iy++) {
    const vNorm = iy / segY;
    const profile = Math.sin(vNorm * Math.PI); // bulge outward in center of vein

    for (let iz = 0; iz <= segZ; iz++) {
      const uNorm = iz / segZ;
      const z = lerp(-zSpan, zSpan, uNorm);
      const fold = Math.sin(z * 0.24 + sideSign * 0.6) * 0.65 + fbm3(sideSign * 2.1, yBase * 0.22, z * 0.14, 3, 505) * 0.9;
      const y = yBase - fold + (vNorm - 0.5) * yThickness;

      const overhang =
        Math.sin(y * 0.42 + z * 0.11) * 0.55 +
        ridged3(sideSign * 1.4, y * 0.38, z * 0.28, 4, 606) * 1.15;
      const cavernFlare = smoothstep(-2, -14, y) * 1.1;
      const wallX = 3.15 + cavernFlare + Math.sin((y + fold) * 2.35) * 0.34 + overhang * 0.85;
      const microBump = fbm3(z * 0.8, y * 1.3, sideSign, 3, seed) * 0.18;
      const x = sideSign * (wallX - xInset * profile - microBump * profile);

      positions[v * 3] = x;
      positions[v * 3 + 1] = y;
      positions[v * 3 + 2] = z;

      uvs[v * 2] = uNorm * 3;
      uvs[v * 2 + 1] = vNorm;

      const shade = 0.78 + 0.22 * profile;
      colors[v * 3] = baseRgb[0] * shade;
      colors[v * 3 + 1] = baseRgb[1] * shade;
      colors[v * 3 + 2] = baseRgb[2] * shade;

      v++;
    }
  }

  let k = 0;
  const stride = segZ + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let iz = 0; iz < segZ; iz++) {
      const a = iy * stride + iz;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      if (sideSign < 0) {
        indices[k++] = a;
        indices[k++] = b;
        indices[k++] = c;
        indices[k++] = b;
        indices[k++] = d;
        indices[k++] = c;
      } else {
        indices[k++] = a;
        indices[k++] = c;
        indices[k++] = b;
        indices[k++] = b;
        indices[k++] = c;
        indices[k++] = d;
      }
    }
  }

  const normals = computeNormals(positions, indices);
  return { positions, normals, uvs, colors, indices };
}

function generateStrataCrossSection() {
  const walls = mergePrimitives([buildStrataWall(-1), buildStrataWall(1)]);
  const brassVeins = mergePrimitives([
    buildVeinRibbon(-1, -7.8, 0.9, 9.5, 701, "#B69158", 0.38),
    buildVeinRibbon(1, -8.8, 0.85, 9.5, 702, "#B08D57", 0.36),
    buildVeinRibbon(-1, -5.2, 0.5, 8.0, 703, "#9C7B49", 0.28),
  ]);
  const kaolinBed = mergePrimitives([
    buildVeinRibbon(-1, -13.2, 2.6, 10.5, 801, "#EAE6DD", 0.55),
    buildVeinRibbon(1, -13.6, 2.8, 10.5, 802, "#E4DFD4", 0.55),
  ]);

  return [
    { name: "StrataWalls", ...walls },
    { name: "BrassVeins", ...brassVeins },
    { name: "KaolinBed", ...kaolinBed },
  ];
}

/* -------------------------------------------------------------------------- */
/* Asset 3: Macro Kaolin Mineral Formation (Scene 03 — The Mineral)           */
/* -------------------------------------------------------------------------- */

function buildSubdividedIcosahedron(detail) {
  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map((p) => {
    const l = Math.hypot(p[0], p[1], p[2]);
    return [p[0] / l, p[1] / l, p[2] / l];
  });

  let faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  let verts = rawVerts;
  for (let d = 0; d < detail; d++) {
    const midCache = new Map();
    const nextFaces = [];

    const getMid = (i1, i2) => {
      const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
      if (midCache.has(key)) return midCache.get(key);
      const a = verts[i1];
      const b = verts[i2];
      const mx = (a[0] + b[0]) * 0.5;
      const my = (a[1] + b[1]) * 0.5;
      const mz = (a[2] + b[2]) * 0.5;
      const len = Math.hypot(mx, my, mz) || 1;
      const idx = verts.length;
      verts.push([mx / len, my / len, mz / len]);
      midCache.set(key, idx);
      return idx;
    };

    for (const [a, b, c] of faces) {
      const ab = getMid(a, b);
      const bc = getMid(b, c);
      const ca = getMid(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = nextFaces;
  }

  return { verts, faces };
}

function buildHexPrism(radius, height, bevel, baseColorHex, rng) {
  const sides = 6;
  const baseRgb = hexToLinearRgb(baseColorHex);
  const pts = [];
  const uvs = [];
  const colors = [];
  const idx = [];

  // Ring 0: bottom cap center (0)
  // Ring 1: bottom outer (1..6)
  // Ring 2: shoulder outer (7..12)
  // Ring 3: top beveled ring (13..18)
  // Ring 4: top cap center (19)
  const addVert = (x, y, z, u, v, shade) => {
    pts.push(x, y, z);
    uvs.push(u, v);
    colors.push(baseRgb[0] * shade, baseRgb[1] * shade, baseRgb[2] * shade);
  };

  addVert(0, 0, 0, 0.5, 0.5, 0.72);
  const angleJitter = [];
  for (let i = 0; i < sides; i++) {
    angleJitter.push((rng() - 0.5) * 0.08);
  }

  // Bottom ring
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + angleJitter[i];
    const r = radius * (0.94 + rng() * 0.1);
    addVert(Math.cos(a) * r, 0, Math.sin(a) * r, i / sides, 0, 0.78);
  }
  // Upper shoulder
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + angleJitter[i];
    const r = radius * 0.96;
    addVert(Math.cos(a) * r, height * (1 - bevel), Math.sin(a) * r, i / sides, 0.75, 0.94);
  }
  // Top beveled rim
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + angleJitter[i];
    const r = radius * 0.76;
    addVert(Math.cos(a) * r, height, Math.sin(a) * r, i / sides, 1, 1.0);
  }
  addVert(0, height * 1.01, 0, 0.5, 0.5, 1.0);

  for (let i = 0; i < sides; i++) {
    const next = (i + 1) % sides;
    // Bottom cap
    idx.push(0, 1 + next, 1 + i);
    // Lower side wall
    idx.push(1 + i, 1 + next, 7 + next, 1 + i, 7 + next, 7 + i);
    // Bevel facet
    idx.push(7 + i, 7 + next, 13 + next, 7 + i, 13 + next, 13 + i);
    // Top cap
    idx.push(19, 13 + i, 13 + next);
  }

  const positions = new Float32Array(pts);
  const indices = new Uint32Array(idx);
  const normals = computeNormals(positions, indices);
  return {
    positions,
    normals,
    uvs: new Float32Array(uvs),
    colors: new Float32Array(colors),
    indices,
  };
}

function transformPrimitive(prim, origin, dir, scaleXYZ, twist) {
  // Build orthonormal basis around dir
  const len = Math.hypot(dir[0], dir[1], dir[2]) || 1;
  const uy = [dir[0] / len, dir[1] / len, dir[2] / len];
  const ref = Math.abs(uy[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  // ux = normalize(cross(ref, uy))
  let ux = [
    ref[1] * uy[2] - ref[2] * uy[1],
    ref[2] * uy[0] - ref[0] * uy[2],
    ref[0] * uy[1] - ref[1] * uy[0],
  ];
  const uxLen = Math.hypot(ux[0], ux[1], ux[2]) || 1;
  ux = [ux[0] / uxLen, ux[1] / uxLen, ux[2] / uxLen];
  const uz = [
    uy[1] * ux[2] - uy[2] * ux[1],
    uy[2] * ux[0] - uy[0] * ux[2],
    uy[0] * ux[1] - uy[1] * ux[0],
  ];

  const ct = Math.cos(twist);
  const st = Math.sin(twist);
  const rx = [ux[0] * ct + uz[0] * st, ux[1] * ct + uz[1] * st, ux[2] * ct + uz[2] * st];
  const rz = [-ux[0] * st + uz[0] * ct, -ux[1] * st + uz[1] * ct, -ux[2] * st + uz[2] * ct];

  const positions = new Float32Array(prim.positions.length);
  for (let i = 0; i < prim.positions.length; i += 3) {
    const lx = prim.positions[i] * scaleXYZ[0];
    const ly = prim.positions[i + 1] * scaleXYZ[1];
    const lz = prim.positions[i + 2] * scaleXYZ[2];
    positions[i] = origin[0] + rx[0] * lx + uy[0] * ly + rz[0] * lz;
    positions[i + 1] = origin[1] + rx[1] * lx + uy[1] * ly + rz[1] * lz;
    positions[i + 2] = origin[2] + rx[2] * lx + uy[2] * ly + rz[2] * lz;
  }

  const normals = computeNormals(positions, prim.indices);
  return {
    positions,
    normals,
    uvs: prim.uvs,
    colors: prim.colors,
    indices: prim.indices,
  };
}

function evalKaolinSurface(nx, ny, nz) {
  // Asymmetric natural mineral boulder proportions
  const sx = nx * 1.24;
  const sy = ny * 0.92;
  const sz = nz * 1.1;

  // Geological cleavage fracture planes (broad natural mineral facets)
  const planes = [
    [0.62, 0.72, 0.31, 0.98],
    [-0.78, 0.36, 0.51, 0.95],
    [0.24, -0.84, 0.48, 0.94],
    [-0.45, -0.58, -0.68, 0.96],
    [0.71, -0.22, -0.66, 0.98],
    [0.05, 0.95, -0.3, 0.92],
  ];

  let facetScale = 1.0;
  for (const [px, py, pz, limit] of planes) {
    const dot = sx * px + sy * py + sz * pz;
    if (dot > limit * 0.64) {
      facetScale -= (dot - limit * 0.64) * 0.36;
    }
  }

  // Domain-warped lamellar clay terraces & natural conchoidal hollows (broad, earthy, non-spiky)
  const warp = fbm3(nx * 1.5, ny * 1.5, nz * 1.5, 4, 910) * 0.38;
  const broadForm = fbm3(nx * 1.9 + warp, ny * 1.9, nz * 1.9, 4, 915) * 0.19;
  const lamellar = Math.sin((ny * 6.5 + nx * 2.4 + warp * 4.2) * Math.PI) * 0.036;
  const softRidges = ridged3(nx * 1.45 + warp, ny * 1.45, nz * 1.45, 3, 920) * 0.14;
  const microGrain = fbm3(nx * 12.0, ny * 12.0, nz * 12.0, 3, 930) * 0.018;

  // Subtle stepped fracture pockets
  const cavityNoise = fbm3(nx * 2.8, ny * 2.8, nz * 2.8, 3, 940);
  const cavity = cavityNoise < -0.14 ? (cavityNoise + 0.14) * 0.42 : 0;

  const r = clamp(
    facetScale * (0.98 + broadForm + softRidges + lamellar + microGrain + cavity),
    0.72,
    1.34
  );
  return {
    pos: [sx * r, sy * r, sz * r],
    ao: clamp(0.55 + softRidges * 1.4 + broadForm * 0.9 + cavity * 1.25, 0.34, 1.0),
    lamellarFactor: smoothstep(-0.02, 0.03, lamellar),
  };
}

function generateKaolinSpecimen() {
  const { verts, faces } = buildSubdividedIcosahedron(5); // 10,242 verts, 20,480 tris
  const positions = new Float32Array(verts.length * 3);
  const uvs = new Float32Array(verts.length * 2);
  const colors = new Float32Array(verts.length * 3);
  const indices = new Uint32Array(faces.length * 3);

  const colCrevice = hexToLinearRgb("#8A8377");
  const colRawClay = hexToLinearRgb("#DFDAD0");
  const colPureAlabaster = hexToLinearRgb("#F5F2EC");

  for (let i = 0; i < verts.length; i++) {
    const [nx, ny, nz] = verts[i];
    const { pos, ao, lamellarFactor } = evalKaolinSurface(nx, ny, nz);

    positions[i * 3] = pos[0];
    positions[i * 3 + 1] = pos[1];
    positions[i * 3 + 2] = pos[2];

    uvs[i * 2] = Math.atan2(nz, nx) / (Math.PI * 2) + 0.5;
    uvs[i * 2 + 1] = Math.acos(clamp(ny, -1, 1)) / Math.PI;

    let rgb = mixRgb(colCrevice, colRawClay, smoothstep(0.4, 0.85, ao));
    rgb = mixRgb(rgb, colPureAlabaster, lamellarFactor * 0.55 * ao);

    colors[i * 3] = rgb[0];
    colors[i * 3 + 1] = rgb[1];
    colors[i * 3 + 2] = rgb[2];
  }

  for (let i = 0; i < faces.length; i++) {
    indices[i * 3] = faces[i][0];
    indices[i * 3 + 1] = faces[i][1];
    indices[i * 3 + 2] = faces[i][2];
  }

  const coreNormals = computeNormals(positions, indices);

  // Clustered pseudo-hexagonal triclinic kaolinite crystal plates emerging from cleavage pockets
  const rng = createRng(891989);
  const crystalPrims = [];
  const clusterDirs = [
    [0.45, 0.72, 0.52],
    [-0.62, 0.54, 0.56],
    [0.72, -0.18, 0.66],
    [-0.48, -0.45, 0.74],
    [0.12, 0.82, -0.55],
    [-0.68, 0.25, -0.68],
    [0.54, -0.52, -0.65],
  ];

  for (const cDir of clusterDirs) {
    const count = 4 + Math.floor(rng() * 2);
    for (let k = 0; k < count; k++) {
      const jitterDir = [
        cDir[0] + (rng() - 0.5) * 0.28,
        cDir[1] + (rng() - 0.5) * 0.28,
        cDir[2] + (rng() - 0.5) * 0.28,
      ];
      const jl = Math.hypot(jitterDir[0], jitterDir[1], jitterDir[2]) || 1;
      const nd = [jitterDir[0] / jl, jitterDir[1] / jl, jitterDir[2] / jl];
      const surf = evalKaolinSurface(nd[0], nd[1], nd[2]);
      const origin = [
        surf.pos[0] * 0.94,
        surf.pos[1] * 0.94,
        surf.pos[2] * 0.94,
      ];

      const radius = 0.075 + rng() * 0.075;
      const height = 0.035 + rng() * 0.055;
      const hex = buildHexPrism(radius, height, 0.28, "#F5F2EC", rng);
      const tiltDir = [
        nd[0] + (rng() - 0.5) * 0.42,
        nd[1] + (rng() - 0.5) * 0.42,
        nd[2] + (rng() - 0.5) * 0.42,
      ];
      crystalPrims.push(transformPrimitive(hex, origin, tiltDir, [1, 1, 0.85 + rng() * 0.28], rng() * Math.PI * 2));
    }
  }

  // Subtle brass mineral inclusions tucked into fracture seams
  const inclusionPrims = [];
  for (let i = 0; i < 16; i++) {
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(2 * rng() - 1);
    const nd = [Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)];
    const surf = evalKaolinSurface(nd[0], nd[1], nd[2]);
    const origin = [surf.pos[0] * 0.985, surf.pos[1] * 0.985, surf.pos[2] * 0.985];
    const hex = buildHexPrism(0.06 + rng() * 0.05, 0.03 + rng() * 0.04, 0.28, "#C29B61", rng);
    inclusionPrims.push(
      transformPrimitive(hex, origin, nd, [1.4, 0.7, 0.6], rng() * Math.PI * 2)
    );
  }

  return [
    { name: "KaolinCore", positions, normals: coreNormals, uvs, colors, indices },
    { name: "KaolinCrystals", ...mergePrimitives(crystalPrims) },
    { name: "BrassInclusions", ...mergePrimitives(inclusionPrims) },
  ];
}

/* -------------------------------------------------------------------------- */
/* Run Generator & Validate Output                                            */
/* -------------------------------------------------------------------------- */

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const jobs = [
  { file: "terrain-basin.glb", builder: generateTerrainBasin },
  { file: "strata-cross-section.glb", builder: generateStrataCrossSection },
  { file: "kaolin-specimen.glb", builder: generateKaolinSpecimen },
];

for (const job of jobs) {
  const outPath = path.join(OUTPUT_DIR, job.file);
  const meshes = job.builder();
  const glbBuffer = buildGlb(meshes);
  fs.writeFileSync(outPath, glbBuffer);
  const stats = validateGlb(outPath);
  console.log(
    `[OK] ${job.file} — ${(stats.bytes / 1024).toFixed(1)} KB | ${stats.triangles} tris | meshes: ${stats.meshes.join(", ")}`
  );
}
