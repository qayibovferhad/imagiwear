import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useGarmentStore, type GarmentType } from '@imagiwear/store';

const BASE = import.meta.env.BASE_URL;

const MODEL_PATHS: Record<GarmentType, string> = {
  TSHIRT: `${BASE}models/tshirt.glb`,
  LONG_SLEEVE: `${BASE}models/long_sleeve.glb`,
  SWEATSHIRT: `${BASE}models/sweatshirt.glb`,
};

Object.values(MODEL_PATHS).forEach((path) => useGLTF.preload(path));

export default function TShirtModel() {
  const garmentType = useGarmentStore((s) => s.garmentType);
  const garmentColor = useGarmentStore((s) => s.garmentColor);
  const textureUrl = useGarmentStore((s) => s.currentTextureUrl);

  const { scene } = useGLTF(MODEL_PATHS[garmentType]);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (Array.isArray(child.material)) {
        child.material = child.material.map((m) => m.clone());
      } else if (child.material) {
        child.material = child.material.clone();
      }
    });
    return clone;
  }, [scene]);

  const texture = useMemo(() => {
    if (!textureUrl) return null;
    const tex = new THREE.TextureLoader().load(textureUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    return tex;
  }, [textureUrl]);

  useEffect(() => {
    const color = new THREE.Color(garmentColor);
    clonedScene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const mat of mats as THREE.MeshStandardMaterial[]) {
        mat.color = color;
        mat.map = texture ?? null;
        mat.metalness = 0;
        mat.roughness = 0.85;
        mat.envMapIntensity = 0.15;
        mat.needsUpdate = true;
      }
    });

    return () => {
      texture?.dispose();
    };
  }, [clonedScene, garmentColor, texture]);

  return <primitive object={clonedScene} dispose={null} />;
}
