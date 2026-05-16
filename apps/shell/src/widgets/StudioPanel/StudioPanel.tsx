import { AIStudioLoader } from '@shell/widgets/AIStudioLoader';

export function StudioPanel() {
  return (
    <aside className="flex h-screen w-80 shrink-0 flex-col border-r border-surface-border bg-surface-elevated">
      <header className="border-b border-surface-border px-5 py-4">
        <h1 className="text-base font-bold tracking-wide text-content-primary">
          Imagi<span className="text-cyber-cyan">Wear</span>
        </h1>
        <p className="mt-0.5 text-xs text-content-muted">AI-powered garment studio</p>
      </header>

      <div className="flex-1 overflow-y-auto">
        <AIStudioLoader />
      </div>
    </aside>
  );
}
