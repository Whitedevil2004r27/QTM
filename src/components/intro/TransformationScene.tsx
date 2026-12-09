"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { clamp01, smoothstep } from "@/lib/scenes";
import type { IntroTimelineRef } from "@/types/intro";

interface TransformationSceneProps {
  timelineRef: React.RefObject<IntroTimelineRef>;
  particleCount: number;
}

const PARTICLE_VERT = /* glsl */ `
  attribute vec3 aOrigin;
  attribute vec3 aOrbit;
  attribute vec3 aRefined;
  attribute float aGrade;
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uStage; // 0 = mineral origin -> 0.5 = vortex -> 1.0 = classified -> 1.4 = ambient brand dust
  uniform float uPixelRatio;
  uniform float uReducedMotion;

  varying float vGrade;
  varying float vAlpha;
  varying float vSpark;

  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  void main() {
    vGrade = aGrade;
    float motionScale = mix(1.0, 0.25, uReducedMotion);

    // Phase weights across Scene 04 -> Scene 05/06
    float wExtract = smoothstep(0.0, 0.28, uStage);
    float wVortex = smoothstep(0.22, 0.58, uStage);
    float wClassify = smoothstep(0.52, 0.88, uStage);
    float wAmbient = smoothstep(0.88, 1.32, uStage);

    // Spiral spin during extraction & classification vortex
    float spinAngle = (uTime * 0.55 * motionScale + uStage * 4.5 + aPhase * 6.2831) * (1.0 - wAmbient * 0.72);
    float cs = cos(spinAngle * wExtract);
    float sn = sin(spinAngle * wExtract);

    vec3 vortexPos = aOrbit;
    vortexPos.xz = mat2(cs, -sn, sn, cs) * aOrbit.xz;
    vortexPos.y += sin(uTime * 0.8 * motionScale + aPhase * 12.0) * 0.16 * motionScale;

    // Classification separation:
    // Heavy raw impurities (aGrade < 0.30) sink downward & fade out;
    // Refined kaolin platelets (aGrade >= 0.30) ascend into luminous laminar flow.
    vec3 classifiedPos = aRefined;
    if (aGrade < 0.30) {
      classifiedPos.y -= 2.4 * wClassify;
      classifiedPos.xz *= 1.35;
    } else {
      classifiedPos.y += sin(uTime * 0.65 * motionScale + aPhase * 9.0) * 0.12;
    }

    // Gentle peaceful brand backdrop dispersion
    vec3 ambientPos = classifiedPos * vec3(2.35, 1.45, 1.8) + vec3(
      sin(uTime * 0.18 * motionScale + aPhase * 21.0) * 0.65,
      cos(uTime * 0.14 * motionScale + aPhase * 17.0) * 0.45,
      sin(uTime * 0.12 * motionScale + aPhase * 13.0) * 0.4
    );

    vec3 pos = mix(aOrigin, vortexPos, easeInOutCubic(wExtract * 0.85 + wVortex * 0.15));
    pos = mix(pos, classifiedPos, easeInOutCubic(wClassify));
    pos = mix(pos, ambientPos, easeInOutCubic(wAmbient));

    // Visibility & spark highlights
    float appear = smoothstep(0.0, 0.12, uStage);
    float heavyFade = aGrade < 0.30 ? (1.0 - smoothstep(0.58, 0.82, uStage)) : 1.0;
    float ambientDim = mix(1.0, 0.48, wAmbient);
    vAlpha = appear * heavyFade * ambientDim;
    vSpark = smoothstep(0.84, 0.99, aGrade) * (0.65 + 0.35 * sin(uTime * 1.9 + aPhase * 19.0));

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float baseSize = aSize * mix(1.0, 0.72, wAmbient) * uPixelRatio;
    gl_PointSize = clamp(baseSize * (18.0 / max(1.0, -mvPos.z)), 1.0, 14.0);
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  varying float vGrade;
  varying float vAlpha;
  varying float vSpark;

  void main() {
    vec2 centered = gl_PointCoord - vec2(0.5);
    float dist = length(centered);
    if (dist > 0.5) discard;

    float radial = pow(1.0 - dist * 2.0, 1.65);

    vec3 rawMineral = vec3(0.549, 0.522, 0.471);   // #8C8578
    vec3 pureBone = vec3(0.953, 0.941, 0.918);     // #F3F0EA
    vec3 brassGold = vec3(0.690, 0.553, 0.341);    // #B08D57

    vec3 col = mix(rawMineral, pureBone, smoothstep(0.24, 0.68, vGrade));
    col = mix(col, brassGold, vSpark * 0.9);

    float alpha = radial * vAlpha * mix(0.68, 0.95, smoothstep(0.3, 0.9, vGrade));
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function TransformationScene({ timelineRef, particleCount }: TransformationSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const ringMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const dummyPos = new Float32Array(particleCount * 3);
    const origin = new Float32Array(particleCount * 3);
    const orbit = new Float32Array(particleCount * 3);
    const refined = new Float32Array(particleCount * 3);
    const grade = new Float32Array(particleCount);
    const size = new Float32Array(particleCount);
    const phase = new Float32Array(particleCount);

    // Deterministic LCG PRNG for reproducible cinematic choreography
    let seed = 198901;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < particleCount; i++) {
      // Origin: on/around the kaolin mineral shell
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rOrigin = 0.85 + rand() * 0.65;
      origin[i * 3] = Math.sin(phi) * Math.cos(theta) * rOrigin * 1.25;
      origin[i * 3 + 1] = Math.cos(phi) * rOrigin * 0.95;
      origin[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * rOrigin * 1.1;

      dummyPos[i * 3] = origin[i * 3];
      dummyPos[i * 3 + 1] = origin[i * 3 + 1];
      dummyPos[i * 3 + 2] = origin[i * 3 + 2];

      // Orbit: laminar helical processing cylinder
      const orbitAngle = rand() * Math.PI * 2;
      const orbitR = 1.25 + rand() * 1.85;
      const orbitY = (rand() - 0.5) * 3.8;
      orbit[i * 3] = Math.cos(orbitAngle) * orbitR;
      orbit[i * 3 + 1] = orbitY;
      orbit[i * 3 + 2] = Math.sin(orbitAngle) * orbitR;

      // Refined: silky stratified laminar ribbon / floating pure crystal cloud
      const ribbonU = (rand() - 0.5) * 7.2;
      const ribbonAngle = ribbonU * 0.65 + (rand() - 0.5) * 0.55;
      const ribbonThick = (rand() - 0.5) * 0.85;
      refined[i * 3] = ribbonU;
      refined[i * 3 + 1] = Math.sin(ribbonU * 0.55) * 0.65 + ribbonThick * 0.45 + 0.6;
      refined[i * 3 + 2] = Math.cos(ribbonAngle) * 1.15 + ribbonThick * 0.6;

      grade[i] = rand();
      size[i] = 1.1 + rand() * 1.9;
      phase[i] = rand();
    }

    geo.setAttribute("position", new THREE.BufferAttribute(dummyPos, 3));
    geo.setAttribute("aOrigin", new THREE.BufferAttribute(origin, 3));
    geo.setAttribute("aOrbit", new THREE.BufferAttribute(orbit, 3));
    geo.setAttribute("aRefined", new THREE.BufferAttribute(refined, 3));
    geo.setAttribute("aGrade", new THREE.BufferAttribute(grade, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    return geo;
  }, [particleCount]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uStage: { value: 0 },
      uPixelRatio: { value: 1 },
      uReducedMotion: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    return () => {
      particleGeo.dispose();
    };
  }, [particleGeo]);

  useFrame((state) => {
    const tl = timelineRef.current;
    if (!tl || !rootRef.current) return;
    const p = tl.smoothedProgress;
    const t = state.clock.elapsedTime;

    const visible = p > 0.52;
    rootRef.current.visible = visible;
    if (!visible) return;

    // Map progress [0.54 .. 0.96] -> uStage [0.0 .. 1.35]
    const stageVal = clamp01((p - 0.54) / 0.25) * 1.0 + smoothstep(0.76, 0.96, p) * 0.36;
    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = t;
      shaderMatRef.current.uniforms.uStage.value = stageVal;
      shaderMatRef.current.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
      shaderMatRef.current.uniforms.uReducedMotion.value = tl.reducedMotion ? 1 : 0;
    }

    // Minimalist architectural brass light rings active exclusively during processing/classification
    const ringPresence =
      smoothstep(0.55, 0.62, p) * (1 - smoothstep(0.75, 0.84, p));

    for (const mat of ringMatsRef.current) {
      if (mat) mat.opacity = 0.58 * ringPresence;
    }

    const motion = tl.reducedMotion ? 0.15 : 1;
    if (ring1Ref.current) {
      ring1Ref.current.visible = ringPresence > 0.01;
      ring1Ref.current.rotation.x = Math.PI * 0.38 + t * 0.22 * motion;
      ring1Ref.current.rotation.y = t * 0.18 * motion;
    }
    if (ring2Ref.current) {
      ring2Ref.current.visible = ringPresence > 0.01;
      ring2Ref.current.rotation.x = -Math.PI * 0.28 + t * 0.15 * motion;
      ring2Ref.current.rotation.z = t * 0.24 * motion;
    }
    if (ring3Ref.current) {
      ring3Ref.current.visible = ringPresence > 0.01;
      ring3Ref.current.rotation.y = -t * 0.28 * motion;
      ring3Ref.current.rotation.z = Math.PI * 0.18;
    }
  });

  return (
    <group ref={rootRef} position={[0, -24, 0]}>
      <points geometry={particleGeo} frustumCulled={false}>
        <shaderMaterial
          ref={shaderMatRef}
          vertexShader={PARTICLE_VERT}
          fragmentShader={PARTICLE_FRAG}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Precision Optical Brass Rings (abstract classification geometry — no false machinery) */}
      {[
        { ref: ring1Ref, radius: 2.35, tube: 0.008 },
        { ref: ring2Ref, radius: 2.85, tube: 0.0065 },
        { ref: ring3Ref, radius: 3.35, tube: 0.0055 },
      ].map((cfg, idx) => (
        <mesh key={idx} ref={cfg.ref} visible={false}>
          <torusGeometry args={[cfg.radius, cfg.tube, 12, 120]} />
          <meshStandardMaterial
            ref={(el) => {
              if (el) ringMatsRef.current[idx] = el;
            }}
            color="#B08D57"
            emissive="#8F6E3C"
            emissiveIntensity={0.65}
            metalness={0.92}
            roughness={0.2}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
