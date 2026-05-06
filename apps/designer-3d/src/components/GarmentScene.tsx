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
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div style={{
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
      }}>
        ImagiWear — 3D Designer
      </div>
  
    </div>
  );
}
