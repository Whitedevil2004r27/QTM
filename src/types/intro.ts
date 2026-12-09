export type SceneIndex = 0 | 1 | 2 | 3 | 4 | 5;

export type TransformationStage =
  | "EXTRACTION"
  | "PROCESSING"
  | "CLASSIFICATION"
  | "REFINEMENT";

export interface SceneDefinition {
  index: SceneIndex;
  code: string;
  label: string;
  shortLabel: string;
  start: number;
  end: number;
  anchorProgress: number;
  eyebrow?: string;
  headline?: string;
  subline?: string;
}

export interface IntroTimelineRef {
  rawProgress: number;
  smoothedProgress: number;
  introBreath: number;
  mouseX: number;
  mouseY: number;
  activeScene: SceneIndex;
  isMobile: boolean;
  reducedMotion: boolean;
}

export type WebGLSupportStatus = "checking" | "supported" | "unsupported";
