"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { createBrassVeinMaps, createKaolinMaps } from "@/lib/textures";
import { sceneWeight, smoothstep } from "@/lib/scenes";
import type { IntroTimelineRef } from "@/types/intro";

interface MineralSceneProps {
  timelineRef: React.RefObject<IntroTimelineRef>;
}

export function MineralScene({ timelineRef }: MineralSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const specimenRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.SpotLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const bounceLightRef = useRef<THREE.PointLight>(null);

  const kaolinGltf = useGLTF("/models/kaolin-specimen.glb");
  const kaolinMaps = useMemo(() => createKaolinMaps(), []);
  const brassMaps = useMemo(() => createBrassVeinMaps(), []);

  const specimenObj = useMemo(() => {
    const clone = kaolinGltf.scene.clone(true);

    const coreMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      normalMap: kaolinMaps.normalMap,
      normalScale: new THREE.Vector2(1.65, 1.65),
      roughnessMap: kaolinMaps.roughnessMap,
      roughness: 0.78,
      metalness: 0.02,
      sheen: 0.38,
      sheenRoughness: 0.72,
      sheenColor: new THREE.Color("#F3F0EA"),
      clearcoat: 0.04,
      clearcoatRoughness: 0.75,
      transparent: true,
      opacity: 1,
    });

    const crystalMat = new THREE.MeshPhysicalMaterial({
      vertexColors: true,
      normalMap: kaolinMaps.normalMap,
      normalScale: new THREE.Vector2(0.75, 0.75),
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.32,
      clearcoatRoughness: 0.35,
      reflectivity: 0.52,
      transparent: true,
      opacity: 1,
    });

    const inclusionMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      normalMap: brassMaps.normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughnessMap: brassMaps.roughnessMap,
      roughness: 0.25,
      metalness: 0.88,
      emissive: new THREE.Color("#332310"),
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 1,
    });

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.name === "KaolinCrystals") {
          mesh.material = crystalMat;
        } else if (mesh.name === "BrassInclusions") {
          mesh.material = inclusionMat;
        } else {
          mesh.material = coreMat;
        }
      }
    });

    return { clone, coreMat, crystalMat, inclusionMat };
  }, [kaolinGltf.scene, kaolinMaps, brassMaps]);

  useEffect(() => {
    return () => {
      specimenObj.coreMat.dispose();
      specimenObj.crystalMat.dispose();
      specimenObj.inclusionMat.dispose();
    };
  }, [specimenObj]);

  useFrame((state) => {
    const tl = timelineRef.current;
    if (!tl || !rootRef.current || !specimenRef.current) return;
    const p = tl.smoothedProgress;
    const t = state.clock.elapsedTime;

    // Visible from lower strata transition (0.28) through Scene 04 extraction dissolve (0.64)
    const visible = p > 0.26 && p < 0.65;
    rootRef.current.visible = visible;
    if (!visible) return;

    const enterWeight = smoothstep(0.3, 0.4, p);
    const dissolve = smoothstep(0.555, 0.635, p);
    const presence = enterWeight * (1 - dissolve);
    const macroLighting = sceneWeight(p, 0.3, 0.4, 0.56, 0.64);

    specimenObj.coreMat.opacity = presence;
    specimenObj.crystalMat.opacity = presence;
    specimenObj.inclusionMat.opacity = presence;

    // Gentle living mineral levitation + slow rotation
    const scale = (0.94 + enterWeight * 0.16) * (1 - dissolve * 0.28);
    specimenRef.current.scale.setScalar(scale);
    specimenRef.current.position.y = Math.sin(t * 0.55) * 0.09;
    if (!tl.reducedMotion) {
      specimenRef.current.rotation.y = t * 0.11 + (p - 0.36) * 1.4;
      specimenRef.current.rotation.x = Math.sin(t * 0.32) * 0.06;
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 42 * macroLighting;
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = 14 * macroLighting;
    }
    if (bounceLightRef.current) {
      bounceLightRef.current.intensity = 5.5 * macroLighting;
    }
  });

  return (
    <group ref={rootRef} position={[0, -24, 0]}>
      {/* Dedicated Macro Studio 3-Point Lighting */}
      <spotLight
        ref={keyLightRef}
        position={[3.8, 3.6, 4.4]}
        angle={0.55}
        penumbra={0.85}
        color="#F6F1E7"
        distance={18}
        decay={1.6}
        intensity={0}
      />
      <pointLight
        ref={rimLightRef}
        position={[-4.2, -1.2, -3.5]}
        color="#C99E60"
        distance={16}
        decay={1.5}
        intensity={0}
      />
      <pointLight
        ref={bounceLightRef}
        position={[0.5, -3.8, 2.5]}
        color="#8E96A4"
        distance={14}
        decay={1.6}
        intensity={0}
      />

      {/* Sculpted Kaolin Mineral Formation */}
      <group ref={specimenRef}>
        <primitive object={specimenObj.clone} />
      </group>
    </group>
  );
}

useGLTF.preload("/models/kaolin-specimen.glb");
