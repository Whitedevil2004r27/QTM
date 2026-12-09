import type { SceneDefinition, SceneIndex, TransformationStage } from "@/types/intro";

export const QTM_PALETTE = {
  black: "#08090B",
  graphite: "#14161A",
  mineral: "#8C8578",
  bone: "#F3F0EA",
  brass: "#B08D57",
} as const;

export const SCENE_DEFINITIONS: readonly SceneDefinition[] = [
  {
    index: 0,
    code: "01",
    label: "THE ORIGIN",
    shortLabel: "ORIGIN",
    start: 0.0,
    end: 0.17,
    anchorProgress: 0.08,
    eyebrow: "SCENE 01 · THE ORIGIN",
    headline: "EVERYTHING BEGINS BENEATH THE SURFACE.",
  },
  {
    index: 1,
    code: "02",
    label: "THE EARTH",
    shortLabel: "EARTH",
    start: 0.17,
    end: 0.36,
    anchorProgress: 0.265,
    eyebrow: "SCENE 02 · THE EARTH",
    subline: "DESCENDING THROUGH GEOLOGICAL STRATA",
  },
  {
    index: 2,
    code: "03",
    label: "THE MINERAL",
    shortLabel: "MINERAL",
    start: 0.36,
    end: 0.56,
    anchorProgress: 0.46,
    eyebrow: "SCENE 03 · THE MINERAL",
    headline: "DISCOVERING THE MATERIALS THAT SHAPE INDUSTRY.",
    subline: "KAOLIN FORMATION",
  },
  {
    index: 3,
    code: "04",
    label: "THE TRANSFORMATION",
    shortLabel: "TRANSFORM",
    start: 0.56,
    end: 0.76,
    anchorProgress: 0.66,
    eyebrow: "SCENE 04 · THE TRANSFORMATION",
    subline: "FROM RAW EARTH TO REFINED PURITY",
  },
  {
    index: 4,
    code: "05",
    label: "THE BRAND REVEAL",
    shortLabel: "IDENTITY",
    start: 0.76,
    end: 0.9,
    anchorProgress: 0.83,
  },
  {
    index: 5,
    code: "06",
    label: "ENTER QTM",
    shortLabel: "ENTER",
    start: 0.9,
    end: 1.0,
    anchorProgress: 0.97,
  },
] as const;

export const TRANSFORMATION_STAGES: readonly {
  id: TransformationStage;
  start: number;
  end: number;
}[] = [
  { id: "EXTRACTION", start: 0.56, end: 0.61 },
  { id: "PROCESSING", start: 0.61, end: 0.665 },
  { id: "CLASSIFICATION", start: 0.665, end: 0.715 },
  { id: "REFINEMENT", start: 0.715, end: 0.76 },
] as const;

export function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function sceneWeight(
  progress: number,
  inStart: number,
  inEnd: number,
  outStart: number,
  outEnd: number
): number {
  const fadeIn = smoothstep(inStart, inEnd, progress);
  const fadeOut = 1 - smoothstep(outStart, outEnd, progress);
  return fadeIn * fadeOut;
}

export function getSceneForProgress(progress: number): SceneIndex {
  for (let i = SCENE_DEFINITIONS.length - 1; i >= 0; i--) {
    if (progress >= SCENE_DEFINITIONS[i].start) {
      return SCENE_DEFINITIONS[i].index;
    }
  }
  return 0;
}

export function getTransformationStage(progress: number): TransformationStage {
  for (const stage of TRANSFORMATION_STAGES) {
    if (progress >= stage.start && progress < stage.end) {
      return stage.id;
    }
  }
  return progress >= 0.715 ? "REFINEMENT" : "EXTRACTION";
}

export interface CameraKeyframe {
  t: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

export const CAMERA_KEYFRAMES: readonly CameraKeyframe[] = [
  // Scene 01: High forward glide over dark terrain basin toward rift
  { t: 0.0, pos: [0.0, 7.0, 26.5], lookAt: [0.0, 1.8, -6.0], fov: 44 },
  { t: 0.14, pos: [0.0, 4.2, 6.2], lookAt: [0.0, -1.6, -2.5], fov: 46 },
  // Scene 02: Descent into the geological cross-section chasm
  { t: 0.2, pos: [0.15, 0.2, 3.2], lookAt: [0.0, -6.5, -1.5], fov: 50 },
  { t: 0.34, pos: [-0.25, -12.6, 2.9], lookAt: [0.0, -19.0, -0.5], fov: 48 },
  // Scene 03: Macro slow orbit around Kaolin mineral at [0, -24, 0]
  { t: 0.39, pos: [3.8, -22.6, 3.8], lookAt: [0.0, -24.35, 0.0], fov: 41 },
  { t: 0.48, pos: [0.45, -23.1, 4.95], lookAt: [0.0, -24.4, 0.0], fov: 39 },
  { t: 0.56, pos: [-3.5, -23.0, 3.45], lookAt: [0.0, -24.3, 0.0], fov: 41 },
  // Scene 04: Pullback witnessing vertical mineral transformation
  { t: 0.65, pos: [-0.8, -23.0, 6.4], lookAt: [0.0, -23.2, 0.0], fov: 43 },
  { t: 0.76, pos: [0.0, -22.2, 8.2], lookAt: [0.0, -22.6, 0.0], fov: 44 },
  // Scene 05 & 06: Dark luxury calm backdrop for Brand Reveal & Enter QTM
  { t: 0.88, pos: [0.0, -21.8, 9.6], lookAt: [0.0, -22.0, 0.0], fov: 42 },
  { t: 1.0, pos: [0.0, -21.7, 9.9], lookAt: [0.0, -22.0, 0.0], fov: 42 },
];
