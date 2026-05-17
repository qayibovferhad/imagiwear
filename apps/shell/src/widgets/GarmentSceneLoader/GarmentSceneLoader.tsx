'use client';

import dynamic from 'next/dynamic';
import type { FC } from 'react';
import { MfeErrorBoundary } from '@imagiwear/ui';
import { loadRemoteDefault } from '@shell/lib/mfRemote';

const DESIGNER_URL =
  process.env.NEXT_PUBLIC_DESIGNER_REMOTE_URL ?? 'http://localhost:3001';

function ScenePlaceholder() {
  return (
    <div className="flex h-full items-center justify-center bg-surface">
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-surface-border px-12 py-14 text-center">
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent" />
        <p className="font-mono text-xs uppercase tracking-widest text-content-muted">
          3D Garment Mesh Viewer
        </p>
        <p className="text-xs text-content-muted/60">
          Remote designer&#8209;3d will mount here
        </p>
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent" />
      </div>
    </div>
  );
}

const GarmentScene = dynamic(
  () =>
    loadRemoteDefault<FC>({
      name: 'designer3d',
      entry: `${DESIGNER_URL}/remoteEntry.js`,
      expose: 'designer3d/GarmentScene',
    }),
  { ssr: false, loading: () => <ScenePlaceholder /> },
);

export function GarmentSceneLoader() {
  return (
    <MfeErrorBoundary name="Designer 3D" fallback={<ScenePlaceholder />}>
      <GarmentScene />
    </MfeErrorBoundary>
  );
}
