import { StudioPanel } from '@shell/widgets/StudioPanel';
import { GarmentSceneLoader } from '@shell/widgets/GarmentSceneLoader';

export default function StudioPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <StudioPanel />
      <main className="relative flex-1 overflow-hidden">
        <GarmentSceneLoader />
      </main>
    </div>
  );
}
