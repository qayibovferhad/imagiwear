import { OrbitControls, Environment } from '@react-three/drei';
import { Canvas, useLoader, useThree } from '@react-three/fiber';
import { useEffect, Suspense } from 'react';
import * as THREE from 'three';
import { useGarmentStore } from '@imagiwear/store';

function TexturedGarment({ url, color }: { url: string; color: string }) {
  const texture = useLoader(THREE.TextureLoader, url);

  // Release GPU memory and clear the loader cache when this URL is replaced.
  // Pollinations URLs are unique per generation (random seed), so cache re-use never happens.
  useEffect(() => {
    return () => {
      useLoader.clear(THREE.TextureLoader, url);
      texture.dispose();
    };
  }, [url, texture]);

  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[1, 2, 0.3]} />
      <meshStandardMaterial color={color} map={texture} />
    </mesh>
  );
}

function PlainGarment({ color }: { color: string }) {
  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[1, 2, 0.3]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function GarmentModel() {
  const currentTextureUrl = useGarmentStore((s) => s.currentTextureUrl);
  const garmentColor = useGarmentStore((s) => s.garmentColor);

  if (currentTextureUrl) {
    return (
      <Suspense fallback={<PlainGarment color={garmentColor} />}>
        <TexturedGarment url={currentTextureUrl} color={garmentColor} />
      </Suspense>
    );
  }

  return <PlainGarment color={garmentColor} />;
}

// Must live inside <Canvas> so useThree() resolves.
// Subscribes to the Zustand store and calls invalidate() on every change,
// which is required because the Canvas uses frameloop="demand".
function StoreInvalidator() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => useGarmentStore.subscribe(invalidate), [invalidate]);
  return null;
}

export default function GarmentScene() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          zIndex: 10,
          background: 'rgba(255,255,255,0.85)',
          borderRadius: 8,
          padding: '8px 14px',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 14,
          fontWeight: 600,
          color: '#111827',
        }}
      >
        ImagiWear
      </div>
      <Canvas shadows frameloop="demand" camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} castShadow />
        <Suspense fallback={null}>
          <GarmentModel />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls makeDefault />
        <StoreInvalidator />
      </Canvas>
    </div>
  );
}
