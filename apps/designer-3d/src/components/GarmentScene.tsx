import { OrbitControls, Environment } from '@react-three/drei';
import { Canvas, useLoader } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import { useGarmentStore } from '@imagiwear/store';

// Separated into its own component so useLoader's Suspense boundary works correctly.
function TexturedGarment({ url, color }: { url: string; color: string }) {
  const texture = useLoader(THREE.TextureLoader, url);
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

export default function GarmentScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 4], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <GarmentModel />
      <OrbitControls enablePan={false} minDistance={2} maxDistance={8} />
      <Environment preset="studio" />
    </Canvas>
  );
}
