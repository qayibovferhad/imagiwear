import { useEffect, useRef, useMemo, useCallback } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeEvent } from '@react-three/fiber';
import { useGarmentStore, type GarmentType } from '@imagiwear/store';
import { buildPatternTexture } from '../utils/patternTexture';

const BASE = import.meta.env.BASE_URL;

const MODEL_PATHS: Record<GarmentType, string> = {
  TSHIRT: `${BASE}models/tshirt.glb`,
  LONG_SLEEVE: `${BASE}models/long_sleeve.glb`,
  SWEATSHIRT: `${BASE}models/sweatshirt.glb`,
};

Object.values(MODEL_PATHS).forEach((path) => useGLTF.preload(path));

export default function TShirtModel() {
  const garmentType         = useGarmentStore((s) => s.garmentType);
  const garmentColor        = useGarmentStore((s) => s.garmentColor);
  const secondaryColor      = useGarmentStore((s) => s.secondaryColor);
  const garmentPattern      = useGarmentStore((s) => s.garmentPattern);
  const patternOptions      = useGarmentStore((s) => s.patternOptions);
  const freeStripes         = useGarmentStore((s) => s.freeStripes);
  const meshColors          = useGarmentStore((s) => s.meshColors);
  const isPlacingStripe     = useGarmentStore((s) => s.isPlacingStripe);
  const setDiscoveredMeshes = useGarmentStore((s) => s.setDiscoveredMeshes);
  const placeFreeStripeAtUV = useGarmentStore((s) => s.placeFreeStripeAtUV);

  const { scene } = useGLTF(MODEL_PATHS[garmentType]);
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  // Discover meshes and auto-label by spatial position
  useEffect(() => {
    const meshes: THREE.Mesh[] = [];
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) meshes.push(child);
    });

    const modelBox = new THREE.Box3().setFromObject(clonedScene);
    const modelSize = new THREE.Vector3();
    modelBox.getSize(modelSize);
    const modelCenter = new THREE.Vector3();
    modelBox.getCenter(modelCenter);

    const labelCount: Record<string, number> = {};
    const labels: Record<string, string> = {};

    for (const mesh of meshes) {
      const box = new THREE.Box3().setFromObject(mesh);
      const center = new THREE.Vector3();
      box.getCenter(center);

      const nx = modelSize.x > 0 ? (center.x - modelCenter.x) / (modelSize.x / 2) : 0;
      const ny = modelSize.y > 0 ? (center.y - modelCenter.y) / (modelSize.y / 2) : 0;
      const nz = modelSize.z > 0 ? (center.z - modelCenter.z) / (modelSize.z / 2) : 0;

      let base: string;
      if (ny > 0.55)       base = 'Collar';
      else if (ny < -0.55) base = 'Hem';
      else if (nx < -0.35) base = 'Left Sleeve';
      else if (nx > 0.35)  base = 'Right Sleeve';
      else if (nz < -0.35) base = 'Back';
      else                 base = 'Body';

      labelCount[base] = (labelCount[base] ?? 0) + 1;
      labels[mesh.name] = labelCount[base] > 1 ? `${base} ${labelCount[base]}` : base;
    }

    setDiscoveredMeshes(meshes.map((m) => m.name), labels);
  }, [clonedScene, setDiscoveredMeshes]);

  const patternTexture = useMemo(
    () => buildPatternTexture(garmentPattern, garmentColor, secondaryColor, patternOptions, freeStripes),
    [garmentPattern, garmentColor, secondaryColor, patternOptions, freeStripes],
  );

  const prevTexRef = useRef<THREE.DataTexture | null>(null);

  useEffect(() => {
    if (prevTexRef.current && prevTexRef.current !== patternTexture) {
      prevTexRef.current.dispose();
    }
    prevTexRef.current = patternTexture;

    clonedScene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const perMeshColor = meshColors[child.name];
      const old = child.material as THREE.Material;

      if (perMeshColor) {
        child.material = new THREE.MeshStandardMaterial({
          color: perMeshColor,
          metalness: 0,
          roughness: 0.85,
        });
      } else {
        child.material = new THREE.MeshStandardMaterial({
          map: garmentPattern === 'solid' ? null : patternTexture,
          color: garmentPattern === 'solid' ? garmentColor : '#ffffff',
          metalness: 0,
          roughness: 0.85,
        });
      }
      old?.dispose();
    });
  }, [clonedScene, patternTexture, garmentPattern, garmentColor, meshColors]);

  useEffect(() => () => { prevTexRef.current?.dispose(); }, []);

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    if (!isPlacingStripe || garmentPattern !== 'free_stripe') return;
    e.stopPropagation();
    if (e.uv) {
      const u = Math.min(1, Math.max(0, e.uv.x));
      const v = Math.min(1, Math.max(0, e.uv.y));
      console.log('[TShirtModel] place stripe at UV:', u.toFixed(3), v.toFixed(3));
      placeFreeStripeAtUV(u, v);
    } else {
      console.warn('[TShirtModel] click has no UV — cannot place stripe');
    }
  }, [isPlacingStripe, garmentPattern, placeFreeStripeAtUV]);

  return (
    <primitive
      object={clonedScene}
      dispose={null}
      onClick={handleClick}
    />
  );
}
