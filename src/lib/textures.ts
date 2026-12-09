"use client";

import * as THREE from "three";

interface PbrTextureSet {
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const textureCache = new Map<string, PbrTextureSet>();

function hash2d(x: number, y: number, seed: number): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function tileableNoise(u: number, v: number, period: number, seed: number): number {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const x0 = ((ix % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y0 = ((iy % period) + period) % period;
  const y1 = (y0 + 1) % period;

  const n00 = hash2d(x0, y0, seed);
  const n10 = hash2d(x1, y0, seed);
  const n01 = hash2d(x0, y1, seed);
  const n11 = hash2d(x1, y1, seed);

  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

function tileableFbm(u: number, v: number, basePeriod: number, octaves: number, seed: number): number {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let p = basePeriod;
  for (let i = 0; i < octaves; i++) {
    sum += amp * tileableNoise(u, v, p, seed + i * 71);
    norm += amp;
    amp *= 0.5;
    p *= 2;
  }
  return sum / norm;
}

function buildNormalAndRoughness(
  key: string,
  size: number,
  repeat: [number, number],
  normalStrength: number,
  heightFn: (u: number, v: number) => number,
  roughFn: (u: number, v: number, h: number) => number
): PbrTextureSet {
  const cached = textureCache.get(key);
  if (cached) return cached;

  const heights = new Float32Array(size * size);
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext("2d")!;
  const roughImg = roughCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const h = heightFn(u, v);
      const idx = y * size + x;
      heights[idx] = h;
      const rVal = Math.max(0, Math.min(255, Math.round(roughFn(u, v, h) * 255)));
      const p = idx * 4;
      roughImg.data[p] = rVal;
      roughImg.data[p + 1] = rVal;
      roughImg.data[p + 2] = rVal;
      roughImg.data[p + 3] = 255;
    }
  }
  roughCtx.putImageData(roughImg, 0, 0);

  const normCanvas = document.createElement("canvas");
  normCanvas.width = size;
  normCanvas.height = size;
  const normCtx = normCanvas.getContext("2d")!;
  const normImg = normCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const ym1 = (y - 1 + size) % size;
    const yp1 = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm1 = (x - 1 + size) % size;
      const xp1 = (x + 1) % size;

      const dX = (heights[y * size + xp1] - heights[y * size + xm1]) * normalStrength;
      const dY = (heights[yp1 * size + x] - heights[ym1 * size + x]) * normalStrength;

      let nx = -dX;
      let ny = -dY;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len;
      ny /= len;
      nz /= len;

      const p = (y * size + x) * 4;
      normImg.data[p] = Math.round((nx * 0.5 + 0.5) * 255);
      normImg.data[p + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      normImg.data[p + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      normImg.data[p + 3] = 255;
    }
  }
  normCtx.putImageData(normImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(normCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeat[0], repeat[1]);
  normalMap.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeat[0], repeat[1]);
  roughnessMap.needsUpdate = true;

  const set = { normalMap, roughnessMap };
  textureCache.set(key, set);
  return set;
}

export function createGeologicalRockMaps(): PbrTextureSet {
  return buildNormalAndRoughness(
    "rock-strata",
    256,
    [2, 2],
    3.6,
    (u, v) => {
      const f = tileableFbm(u, v, 8, 4, 111);
      const bedding = Math.sin((v * 8 + f * 1.4) * Math.PI * 2) * 0.14;
      const cracks = 1 - Math.abs(tileableNoise(u, v, 16, 222) * 2 - 1);
      return f * 0.72 + bedding + cracks * 0.14;
    },
    (u, v, h) => {
      const micro = tileableNoise(u, v, 32, 333);
      return 0.72 + (1 - h) * 0.18 + micro * 0.08;
    }
  );
}

export function createKaolinMaps(): PbrTextureSet {
  return buildNormalAndRoughness(
    "kaolin-clay",
    256,
    [3, 3],
    2.4,
    (u, v) => {
      const silky = tileableFbm(u, v, 10, 4, 444);
      const lamellar = Math.sin((v * 6 + silky * 1.8) * Math.PI * 2) * 0.1;
      const microPores = tileableNoise(u, v, 48, 555) * 0.15;
      return silky * 0.75 + lamellar + microPores;
    },
    (u, v, h) => {
      const sheen = tileableNoise(u, v, 24, 666);
      return 0.48 + (1 - h) * 0.24 + sheen * 0.12;
    }
  );
}

export function createBrassVeinMaps(): PbrTextureSet {
  return buildNormalAndRoughness(
    "brass-vein",
    256,
    [2, 2],
    2.8,
    (u, v) => {
      const streak = tileableFbm(u * 1.5, v * 0.5, 8, 3, 777);
      const grain = tileableNoise(u, v, 32, 888) * 0.2;
      return streak * 0.8 + grain;
    },
    (_u, _v, h) => 0.24 + (1 - h) * 0.22
  );
}
