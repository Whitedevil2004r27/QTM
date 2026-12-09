"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { createBrassVeinMaps, createGeologicalRockMaps, createKaolinMaps } from "@/lib/textures";
import { clamp01, sceneWeight, smoothstep } from "@/lib/scenes";
import type { IntroTimelineRef } from "@/types/intro";

interface GeologicalSceneProps {
  timelineRef: React.RefObject<IntroTimelineRef>;
  dustCount: number;
}

const MIST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIST_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float radial = 1.0 - smoothstep(0.18, 0.5, length(centered));
    float n1 = fbm(vUv * 4.5 + vec2(uTime * 0.018, -uTime * 0.012));
    float n2 = fbm(vUv * 8.0 - vec2(uTime * 0.014, uTime * 0.01));
    float mist = smoothstep(0.32, 0.78, n1 * 0.65 + n2 * 0.35);
    float alpha = radial * mist * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

const SHAFT_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const SHAFT_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 3.8);
    float verticalFade = smoothstep(0.05, 0.35, vUv.y) * (1.0 - smoothstep(0.5, 0.96, vUv.y));
    float streak = 0.72 + 0.28 * sin(vUv.x * 16.0 + uTime * 0.35 + vUv.y * 4.0);
    float alpha = fresnel * verticalFade * streak * uIntensity;
    if (alpha < 0.002) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function createSoftDustTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function GeologicalScene({ timelineRef, dustCount }: GeologicalSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const riftLightRef = useRef<THREE.PointLight>(null);
  const strataLightRef = useRef<THREE.PointLight>(null);
  const strataCoolLightRef = useRef<THREE.PointLight>(null);
  const deepLightRef = useRef<THREE.PointLight>(null);
  const mistMatRef = useRef<THREE.ShaderMaterial>(null);
  const mistMat2Ref = useRef<THREE.ShaderMaterial>(null);
  const shaftMatsRef = useRef<THREE.ShaderMaterial[]>([]);
  const dustMatRef = useRef<THREE.PointsMaterial>(null);

  const terrainGltf = useGLTF("/models/terrain-basin.glb");
  const strataGltf = useGLTF("/models/strata-cross-section.glb");

  const rockMaps = useMemo(() => createGeologicalRockMaps(), []);
  const kaolinMaps = useMemo(() => createKaolinMaps(), []);
  const brassMaps = useMemo(() => createBrassVeinMaps(), []);
  const dustMap = useMemo(() => createSoftDustTexture(), []);

  const terrainObj = useMemo(() => {
    const clone = terrainGltf.scene.clone(true);
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      normalMap: rockMaps.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: rockMaps.roughnessMap,
      roughness: 0.9,
      metalness: 0.08,
    });
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = mat;
      }
    });
    return { clone, mat };
  }, [terrainGltf.scene, rockMaps]);

  const strataObj = useMemo(() => {
    const clone = strataGltf.scene.clone(true);
    const wallsMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      normalMap: rockMaps.normalMap,
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughnessMap: rockMaps.roughnessMap,
      roughness: 0.88,
      metalness: 0.09,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: brassMaps.roughnessMap,
      roughness: 0.28,
      metalness: 0.84,
      emissive: new THREE.Color("#291E0E"),
      emissiveIntensity: 0.45,
    });
    const kaolinMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      normalMap: kaolinMaps.normalMap,
      normalScale: new THREE.Vector2(0.95, 0.95),
      roughnessMap: kaolinMaps.roughnessMap,
      roughness: 0.56,
      metalness: 0.02,
      sheen: 0.4,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color("#F3F0EA"),
    });

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.name === "BrassVeins") {
          mesh.material = brassMat;
        } else if (mesh.name === "KaolinBed") {
          mesh.material = kaolinMat;
        } else {
          mesh.material = wallsMat;
        }
      }
    });
    return { clone, wallsMat, brassMat, kaolinMat };
  }, [strataGltf.scene, rockMaps, brassMaps, kaolinMaps]);

  const dustGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const band = i % 3;
      if (band === 0) {
        // Surface basin dust
        pos[i * 3] = (Math.random() - 0.5) * 34;
        pos[i * 3 + 1] = Math.random() * 6.5 - 0.5;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 38;
      } else {
        // Underground chasm dust motes
        pos[i * 3] = (Math.random() - 0.5) * 6.4;
        pos[i * 3 + 1] = -Math.random() * 17.5;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 14.0;
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [dustCount]);

  useEffect(() => {
    return () => {
      terrainObj.mat.dispose();
      strataObj.wallsMat.dispose();
      strataObj.brassMat.dispose();
      strataObj.kaolinMat.dispose();
      dustGeo.dispose();
      dustMap.dispose();
    };
  }, [terrainObj, strataObj, dustGeo, dustMap]);

  useFrame((state) => {
    const tl = timelineRef.current;
    if (!tl || !rootRef.current) return;
    const p = tl.smoothedProgress;
    const breath = tl.introBreath;
    const t = state.clock.elapsedTime;

    // Hide Scenes 01-02 completely once past Scene 03 handoff for GPU performance
    const isVisible = p < 0.62;
    rootRef.current.visible = isVisible;
    if (!isVisible) return;

    const originPresence = 1 - smoothstep(0.18, 0.36, p);
    const strataWeight = sceneWeight(p, 0.13, 0.22, 0.36, 0.54);

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 2.65 * breath * (0.35 + 0.65 * originPresence);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = 0.85 * breath * (0.4 + 0.6 * originPresence);
    }
    if (riftLightRef.current) {
      riftLightRef.current.intensity = (2.8 + Math.sin(t * 0.8) * 0.25) * breath * clamp01(originPresence + strataWeight);
    }
    if (strataLightRef.current) {
      const travelY = THREE.MathUtils.lerp(-1.0, -14.5, smoothstep(0.15, 0.38, p));
      strataLightRef.current.position.set(Math.sin(t * 0.3) * 0.5, travelY, 2.2);
      strataLightRef.current.intensity = 28 * strataWeight * breath;
    }
    if (strataCoolLightRef.current) {
      const coolY = THREE.MathUtils.lerp(-3.5, -16.5, smoothstep(0.16, 0.4, p));
      strataCoolLightRef.current.position.set(-0.6, coolY, -2.0);
      strataCoolLightRef.current.intensity = 16 * strataWeight * breath;
    }
    if (deepLightRef.current) {
      deepLightRef.current.intensity = 14 * strataWeight * breath;
    }

    if (mistMatRef.current) {
      mistMatRef.current.uniforms.uTime.value = t;
      mistMatRef.current.uniforms.uOpacity.value = 0.28 * breath * originPresence;
    }
    if (mistMat2Ref.current) {
      mistMat2Ref.current.uniforms.uTime.value = t * 1.2 + 12.0;
      mistMat2Ref.current.uniforms.uOpacity.value = 0.18 * breath * originPresence;
    }

    for (let i = 0; i < shaftMatsRef.current.length; i++) {
      const mat = shaftMatsRef.current[i];
      if (!mat) continue;
      mat.uniforms.uTime.value = t + i * 3.1;
      mat.uniforms.uIntensity.value = (0.14 - i * 0.025) * strataWeight * breath;
    }

    if (dustMatRef.current) {
      dustMatRef.current.opacity = 0.34 * breath * clamp01(originPresence + strataWeight);
    }
  });

  const mistUniforms1 = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#8C8578") },
    }),
    []
  );
  const mistUniforms2 = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uColor: { value: new THREE.Color("#B08D57") },
    }),
    []
  );

  const shaftUniformSets = useMemo(
    () => [
      {
        uTime: { value: 0 },
        uIntensity: { value: 0 },
        uColor: { value: new THREE.Color("#C7A36A") },
      },
      {
        uTime: { value: 0 },
        uIntensity: { value: 0 },
        uColor: { value: new THREE.Color("#9B9385") },
      },
      {
        uTime: { value: 0 },
        uIntensity: { value: 0 },
        uColor: { value: new THREE.Color("#E7E1D6") },
      },
    ],
    []
  );

  return (
    <group ref={rootRef}>
      {/* Scene 01 Raking Atmospheric Lighting */}
      <directionalLight
        ref={keyLightRef}
        position={[24, 15, -18]}
        color="#D7AF74"
        intensity={0}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-22, 12, 20]}
        color="#7C8BA1"
        intensity={0}
      />
      <pointLight
        ref={riftLightRef}
        position={[0, -2.5, 0]}
        color="#B08D57"
        distance={26}
        decay={1.8}
        intensity={0}
      />

      {/* Scene 02 Subsurface Strata Lighting */}
      <pointLight
        ref={strataLightRef}
        position={[0, -4, 2.2]}
        color="#E6BF84"
        distance={26}
        decay={1.25}
        intensity={0}
      />
      <pointLight
        ref={strataCoolLightRef}
        position={[-0.6, -7, -2.0]}
        color="#9EB0C7"
        distance={24}
        decay={1.3}
        intensity={0}
      />
      <pointLight
        ref={deepLightRef}
        position={[0, -14.5, 0.8]}
        color="#EFECE4"
        distance={20}
        decay={1.35}
        intensity={0}
      />

      {/* Sculpted Surface Terrain */}
      <primitive object={terrainObj.clone} />

      {/* Sculpted Subsurface Strata Cross-Section */}
      <primitive object={strataObj.clone} position={[0, -1.6, 0]} />

      {/* Surface Drifting Mist Layers */}
      <mesh position={[0, 1.15, 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[76, 76]} />
        <shaderMaterial
          ref={mistMatRef}
          vertexShader={MIST_VERT}
          fragmentShader={MIST_FRAG}
          uniforms={mistUniforms1}
          transparent
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 2.35, -4]} rotation={[-Math.PI / 2, 0, 0.4]}>
        <planeGeometry args={[68, 68]} />
        <shaderMaterial
          ref={mistMat2Ref}
          vertexShader={MIST_VERT}
          fragmentShader={MIST_FRAG}
          uniforms={mistUniforms2}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Volumetric Subsurface Light Shafts */}
      {[
        { pos: [-0.4, -7.2, -1.2] as [number, number, number], rot: [0.06, 0, 0.14] as [number, number, number], rTop: 1.0, rBot: 2.8, h: 16 },
        { pos: [0.7, -8.5, 0.4] as [number, number, number], rot: [-0.04, 0, -0.11] as [number, number, number], rTop: 0.85, rBot: 2.4, h: 17 },
        { pos: [0.0, -10.8, -0.4] as [number, number, number], rot: [0.02, 0, 0.03] as [number, number, number], rTop: 1.2, rBot: 3.1, h: 15 },
      ].map((shaft, idx) => (
        <mesh key={idx} position={shaft.pos} rotation={shaft.rot}>
          <cylinderGeometry args={[shaft.rTop, shaft.rBot, shaft.h, 28, 1, true]} />
          <shaderMaterial
            ref={(el) => {
              if (el) shaftMatsRef.current[idx] = el;
            }}
            vertexShader={SHAFT_VERT}
            fragmentShader={SHAFT_FRAG}
            uniforms={shaftUniformSets[idx]}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Atmospheric & Subsurface Dust Motes */}
      <points geometry={dustGeo}>
        <pointsMaterial
          ref={dustMatRef}
          color="#DCD5C9"
          map={dustMap}
          alphaTest={0.01}
          size={0.14}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

useGLTF.preload("/models/terrain-basin.glb");
useGLTF.preload("/models/strata-cross-section.glb");
