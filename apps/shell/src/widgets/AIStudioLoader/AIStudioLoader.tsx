'use client';

import dynamic from 'next/dynamic';
import type { FC } from 'react';
import { MfeErrorBoundary } from '@imagiwear/ui';
import { loadRemoteDefault } from '@shell/lib/mfRemote';

const AI_STUDIO_URL =
  process.env.NEXT_PUBLIC_AI_STUDIO_REMOTE_URL ?? 'http://localhost:3002';

function Skeleton() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="h-28 animate-pulse rounded-lg bg-surface-overlay" />
      <div className="h-40 animate-pulse rounded-lg bg-surface-overlay" />
    </div>
  );
}

const AIStudio = dynamic(
  () =>
    loadRemoteDefault<FC>({
      name: 'aiStudio',
      entry: `${AI_STUDIO_URL}/remoteEntry.js`,
      expose: 'aiStudio/AIStudio',
    }),
  { ssr: false, loading: () => <Skeleton /> },
);

export function AIStudioLoader() {
  return (
    <MfeErrorBoundary name="AI Studio" fallback={<Skeleton />}>
      <AIStudio />
    </MfeErrorBoundary>
  );
}
