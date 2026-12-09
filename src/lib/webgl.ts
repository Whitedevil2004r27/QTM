export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    const ext = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export interface DeviceTierConfig {
  isMobile: boolean;
  reducedMotion: boolean;
  dpr: [number, number];
  transformParticleCount: number;
  ambientDustCount: number;
}

export function detectDeviceTier(): DeviceTierConfig {
  if (typeof window === "undefined") {
    return {
      isMobile: false,
      reducedMotion: false,
      dpr: [1, 1.75],
      transformParticleCount: 4200,
      ambientDustCount: 420,
    };
  }

  const isMobile =
    window.innerWidth < 768 ||
    window.matchMedia("(pointer: coarse)").matches;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return {
    isMobile,
    reducedMotion,
    dpr: isMobile ? [1, 1.35] : [1, 1.75],
    transformParticleCount: reducedMotion ? 900 : isMobile ? 1400 : 4200,
    ambientDustCount: reducedMotion ? 100 : isMobile ? 140 : 420,
  };
}
