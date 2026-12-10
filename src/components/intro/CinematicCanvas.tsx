"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, useProgress } from "@react-three/drei";
import * as THREE from "three";
import { CAMERA_KEYFRAMES, smoothstep } from "@/lib/scenes";
import { GeologicalScene } from "@/components/intro/GeologicalScene";
import { MineralScene } from "@/components/intro/MineralScene";
import { TransformationScene } from "@/components/intro/TransformationScene";
import type { IntroTimelineRef } from "@/types/intro";

interface CinematicCanvasProps {
  timelineRef: React.RefObject<IntroTimelineRef>;
  dpr: [number, number];
  isActive: boolean;
  transformParticleCount: number;
  ambientDustCount: number;
  onLoadProgress: (progress: number, done: boolean) => void;
  onContextLost: () => void;
  introReady: boolean;
}

function ProgressBridge({
  onLoadProgress,
}: {
  onLoadProgress: (progress: number, done: boolean) => void;
}) {
  const { active, progress, loaded, total } = useProgress();
  useEffect(() => {
    const done = !active && (total === 0 || loaded >= total || progress >= 100);
    onLoadProgress(progress, done);
  }, [active, progress, loaded, total, onLoadProgress]);
  return null;
}

function CameraRig({
  timelineRef,
  introReady,
}: {
  timelineRef: React.RefObject<IntroTimelineRef>;
  introReady: boolean;
}) {
  const { camera, scene } = useThree();
  const bgRef = useMemo(() => new THREE.Color("#08090B"), []);
  const targetRef = useMemo(() => new THREE.Vector3(0, 1.8, -6), []);
  const posRef = useMemo(() => new THREE.Vector3(0, 7.0, 26.5), []);
  const fogRef = useRef<THREE.FogExp2 | null>(null);

  const bgBlack = useMemo(() => new THREE.Color("#08090B"), []);
  const bgGraphite = useMemo(() => new THREE.Color("#0F1216"), []);

  useFrame((_, rawDelta) => {
    const tl = timelineRef.current;
    if (!tl) return;
    const delta = Math.min(rawDelta, 0.05);

    // Smooth opening darkness-to-light reveal once preloader exits
    if (introReady) {
      const targetBreath = 1;
      tl.introBreath = THREE.MathUtils.damp(
        tl.introBreath,
        targetBreath,
        tl.reducedMotion ? 8 : 1.6,
        delta
      );
    }

    // Damped timeline progress
    const dampSpeed = tl.reducedMotion ? 16 : 6.2;
    tl.smoothedProgress = THREE.MathUtils.damp(
      tl.smoothedProgress,
      tl.rawProgress,
      dampSpeed,
      delta
    );
    const p = tl.smoothedProgress;

    // Sample piecewise-smooth camera spline keyframes
    let k0 = CAMERA_KEYFRAMES[0];
    let k1 = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
    for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
      if (p >= CAMERA_KEYFRAMES[i].t && p <= CAMERA_KEYFRAMES[i + 1].t) {
        k0 = CAMERA_KEYFRAMES[i];
        k1 = CAMERA_KEYFRAMES[i + 1];
        break;
      }
    }

    const span = Math.max(0.0001, k1.t - k0.t);
    const localT = smoothstep(0, 1, (p - k0.t) / span);

    posRef.set(
      THREE.MathUtils.lerp(k0.pos[0], k1.pos[0], localT),
      THREE.MathUtils.lerp(k0.pos[1], k1.pos[1], localT),
      THREE.MathUtils.lerp(k0.pos[2], k1.pos[2], localT)
    );
    targetRef.set(
      THREE.MathUtils.lerp(k0.lookAt[0], k1.lookAt[0], localT),
      THREE.MathUtils.lerp(k0.lookAt[1], k1.lookAt[1], localT),
      THREE.MathUtils.lerp(k0.lookAt[2], k1.lookAt[2], localT)
    );

    // Subtle controlled mouse parallax (disabled on reduced motion)
    const parallaxScale = tl.reducedMotion ? 0 : tl.isMobile ? 0.14 : 0.42;
    const parallaxDecay = 1 - smoothstep(0.76, 0.94, p) * 0.65;
    posRef.x += tl.mouseX * parallaxScale * parallaxDecay;
    posRef.y += tl.mouseY * (parallaxScale * 0.55) * parallaxDecay;

    camera.position.copy(posRef);
    camera.lookAt(targetRef);

    const persp = camera as THREE.PerspectiveCamera;
    const nextFov = THREE.MathUtils.lerp(k0.fov, k1.fov, localT);
    if (Math.abs(persp.fov - nextFov) > 0.05) {
      persp.fov = nextFov;
      persp.updateProjectionMatrix();
    }

    // Background & fog depth modulation per scene
    const inStrata = smoothstep(0.14, 0.25, p) * (1 - smoothstep(0.38, 0.54, p));
    const inBrand = smoothstep(0.74, 0.88, p);
    bgRef.copy(bgBlack).lerp(bgGraphite, (1 - inBrand) * (0.28 + 0.35 * inStrata));
    scene.background = bgRef;

    if (fogRef.current) {
      fogRef.current.color.copy(bgRef);
      const baseDensity = THREE.MathUtils.lerp(0.017, 0.048, inStrata);
      fogRef.current.density = THREE.MathUtils.lerp(baseDensity, 0.014, inBrand);
    }
  });

  return <fogExp2 ref={fogRef} attach="fog" args={["#08090B", 0.018]} />;
}

export default function CinematicCanvas({
  timelineRef,
  dpr,
  isActive,
  transformParticleCount,
  ambientDustCount,
  onLoadProgress,
  onContextLost,
  introReady,
}: CinematicCanvasProps) {
  return (
    <Canvas
      dpr={dpr}
      frameloop={isActive ? "always" : "never"}
      camera={{ position: [0, 7.0, 26.5], fov: 44, near: 0.1, far: 160 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onContextLost();
        });
      }}
      className="h-full w-full"
    >
      <color attach="background" args={["#08090B"]} />
      <CameraRig timelineRef={timelineRef} introReady={introReady} />

      {/* Zero-network procedural IBL studio reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#C9A467"
          scale={[10, 4, 1]}
          position={[6, 4, 6]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#F3F0EA"
          scale={[8, 6, 1]}
          position={[-6, 5, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.95}
          color="#4F5C6E"
          scale={12}
          position={[0, -6, -6]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ProgressBridge onLoadProgress={onLoadProgress} />

      <Suspense fallback={null}>
        <GeologicalScene timelineRef={timelineRef} dustCount={ambientDustCount} />
        <MineralScene timelineRef={timelineRef} />
        <TransformationScene
          timelineRef={timelineRef}
          particleCount={transformParticleCount}
        />
      </Suspense>
    </Canvas>
  );
}
