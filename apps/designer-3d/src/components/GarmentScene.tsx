import { Component, Suspense } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { useGarmentStore } from '@imagiwear/store';
import TShirtModel from './TShirtModel';

function SceneFallback() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#1c1c27" wireframe />
    </mesh>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err: Error, info: ErrorInfo) {
    console.warn('[GarmentScene] model error:', err.message, info.componentStack);
  }

  render() {
    if (this.state.failed) return <SceneFallback />;
    return this.props.children;
  }
}

export default function GarmentScene() {
  const isPlacingStripe = useGarmentStore((s) => s.isPlacingStripe);

  return (
    <div style={{ width: '100%', height: '100%', background: '#0a0a0f', cursor: isPlacingStripe ? 'crosshair' : 'default' }}>
      <Canvas camera={{ position: [0, 1.2, 3.2], fov: 35 }} shadows>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 4]} intensity={1.0} castShadow />
        <directionalLight position={[-4, 2, -2]} intensity={0.2} color="#ffffff" />

        <SceneErrorBoundary>
          <Suspense fallback={<SceneFallback />}>
            <TShirtModel />
            <Environment preset="warehouse" backgroundIntensity={0} />
          </Suspense>
        </SceneErrorBoundary>

        <OrbitControls
          enabled={!isPlacingStripe}
          enablePan={false}
          minDistance={1.8}
          maxDistance={6}
          target={[0, 1, 0]}
        />
      </Canvas>
    </div>
  );
}
