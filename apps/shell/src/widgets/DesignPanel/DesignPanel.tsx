import { useRouter } from 'next/router';
import { useGarmentStore } from '@imagiwear/store';
import { ColorPicker, type ColorSwatch } from '@imagiwear/ui';

const GARMENT_COLORS: ColorSwatch[] = [
  { name: 'Crisp White',    value: '#ffffff' },
  { name: 'Soft Cream',     value: '#fdf6e3' },
  { name: 'Pearl Grey',     value: '#d1d5db' },
  { name: 'Slate',          value: '#64748b' },
  { name: 'Charcoal',       value: '#374151' },
  { name: 'Jet Black',      value: '#0a0a0f' },
  { name: 'Neon Cyan',      value: '#00f5ff' },
  { name: 'Sky Blue',       value: '#38bdf8' },
  { name: 'Electric Blue',  value: '#3b82f6' },
  { name: 'Indigo',         value: '#6366f1' },
  { name: 'Cyber Purple',   value: '#7c3aed' },
  { name: 'Magenta',        value: '#d946ef' },
  { name: 'Hot Pink',       value: '#ec4899' },
  { name: 'Coral',          value: '#f87171' },
  { name: 'Sunset Red',     value: '#ef4444' },
  { name: 'Solar Amber',    value: '#f59e0b' },
  { name: 'Plasma Green',   value: '#22c55e' },
  { name: 'Mint',           value: '#6ee7b7' },
];

const GARMENT_LABELS = {
  TSHIRT: 'Classic T-Shirt',
  LONG_SLEEVE: 'Modern Long Sleeve',
  SWEATSHIRT: 'Streetwear Sweatshirt',
};

export function DesignPanel() {
  const router = useRouter();
  const garmentType = useGarmentStore((s) => s.garmentType);
  const garmentColor = useGarmentStore((s) => s.garmentColor);
  const setGarmentColor = useGarmentStore((s) => s.setGarmentColor);

  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-surface-border bg-surface-elevated">
      <header className="border-b border-surface-border px-5 py-4">
        <h1 className="text-base font-bold tracking-wide text-content-primary">
          Imagi<span className="text-cyber-cyan">Wear</span>
        </h1>
        <p className="mt-0.5 text-xs text-content-muted">AI-powered garment studio</p>
      </header>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
        <div>
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">
            Selected garment
          </p>
          <p className="text-sm font-semibold text-content-primary">
            {GARMENT_LABELS[garmentType]}
          </p>
        </div>

        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">
            Garment color
          </p>
          <ColorPicker selectedColor={garmentColor} onChange={setGarmentColor} colors={GARMENT_COLORS} />
        </div>
      </div>

      <div className="border-t border-surface-border p-4">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-content-muted transition-colors hover:bg-surface-overlay hover:text-content-primary"
        >
          <span>←</span>
          <span>Change garment</span>
        </button>
      </div>
    </aside>
  );
}
