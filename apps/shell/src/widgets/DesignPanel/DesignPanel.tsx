import { useState } from 'react';
import { useRouter } from 'next/router';
import { useGarmentStore, type GarmentPattern, type FreeStripe } from '@imagiwear/store';
import { ColorPicker, type ColorSwatch } from '@imagiwear/ui';

function Slider({
  label, value, min, max, step = 1, format,
  onChange,
}: {
  label: string; value: number; min: number; max: number; step?: number;
  format?: (v: number) => string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-content-muted">{label}</span>
        <span className="font-mono text-[10px] text-cyber-cyan">{format ? format(value) : value}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 w-full cursor-pointer appearance-none rounded-full bg-surface-overlay accent-cyber-cyan"
      />
    </div>
  );
}

const GARMENT_LABELS = {
  TSHIRT: 'Classic T-Shirt',
  LONG_SLEEVE: 'Modern Long Sleeve',
  SWEATSHIRT: 'Streetwear Sweatshirt',
};

const GARMENT_COLORS: ColorSwatch[] = [
  { name: 'Crisp White',   value: '#ffffff' },
  { name: 'Soft Cream',    value: '#fdf6e3' },
  { name: 'Pearl Grey',    value: '#d1d5db' },
  { name: 'Slate',         value: '#64748b' },
  { name: 'Charcoal',      value: '#374151' },
  { name: 'Jet Black',     value: '#0a0a0f' },
  { name: 'Neon Cyan',     value: '#00f5ff' },
  { name: 'Sky Blue',      value: '#38bdf8' },
  { name: 'Electric Blue', value: '#3b82f6' },
  { name: 'Indigo',        value: '#6366f1' },
  { name: 'Cyber Purple',  value: '#7c3aed' },
  { name: 'Magenta',       value: '#d946ef' },
  { name: 'Hot Pink',      value: '#ec4899' },
  { name: 'Coral',         value: '#f87171' },
  { name: 'Sunset Red',    value: '#ef4444' },
  { name: 'Solar Amber',   value: '#f59e0b' },
  { name: 'Plasma Green',  value: '#22c55e' },
  { name: 'Mint',          value: '#6ee7b7' },
];

type PatternOption = { value: GarmentPattern; label: string; preview: React.ReactNode };

function StripePreview({ dir }: { dir: 'h' | 'v' }) {
  return (
    <div className={`flex h-full w-full ${dir === 'v' ? 'flex-row' : 'flex-col'}`}>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className={`flex-1 ${i % 2 === 0 ? 'bg-content-primary/80' : 'bg-cyber-cyan/60'}`} />
      ))}
    </div>
  );
}

const PATTERNS: PatternOption[] = [
  { value: 'solid',       label: 'Solid',    preview: <div className="h-full w-full rounded bg-content-primary/80" /> },
  { value: 'h_stripe',    label: 'H-Stripe', preview: <StripePreview dir="h" /> },
  { value: 'v_stripe',    label: 'V-Stripe', preview: <StripePreview dir="v" /> },
  { value: 'color_block', label: 'Block',    preview: <div className="flex h-full w-full flex-col overflow-hidden rounded"><div className="flex-1 bg-content-primary/80" /><div className="flex-1 bg-cyber-cyan/60" /></div> },
  { value: 'gradient',    label: 'Gradient', preview: <div className="h-full w-full rounded bg-gradient-to-br from-content-primary/80 to-cyber-cyan/60" /> },
  { value: 'free_stripe', label: 'Custom',   preview: <div className="relative h-full w-full overflow-hidden rounded bg-content-primary/30"><div className="absolute left-[20%] top-0 h-full w-[15%] -rotate-12 bg-cyber-cyan/70" /><div className="absolute left-[55%] top-0 h-full w-[10%] rotate-6 bg-cyber-magenta/60" /></div> },
];

type Tab = 'global' | 'parts';

export function DesignPanel() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('global');
  const [selectedMesh, setSelectedMesh] = useState<string | null>(null);

  const garmentType       = useGarmentStore((s) => s.garmentType);
  const garmentColor      = useGarmentStore((s) => s.garmentColor);
  const secondaryColor    = useGarmentStore((s) => s.secondaryColor);
  const garmentPattern    = useGarmentStore((s) => s.garmentPattern);
  const meshColors        = useGarmentStore((s) => s.meshColors);
  const discoveredMeshes  = useGarmentStore((s) => s.discoveredMeshes);
  const meshLabels        = useGarmentStore((s) => s.meshLabels);
  const patternOptions    = useGarmentStore((s) => s.patternOptions);
  const freeStripes         = useGarmentStore((s) => s.freeStripes);
  const isPlacingStripe     = useGarmentStore((s) => s.isPlacingStripe);
  const pendingStripe       = useGarmentStore((s) => s.pendingStripe);
  const setGarmentColor     = useGarmentStore((s) => s.setGarmentColor);
  const setSecondaryColor = useGarmentStore((s) => s.setSecondaryColor);
  const setGarmentPattern   = useGarmentStore((s) => s.setGarmentPattern);
  const setPatternOptions   = useGarmentStore((s) => s.setPatternOptions);
  const addFreeStripe       = useGarmentStore((s) => s.addFreeStripe);
  const removeFreeStripe    = useGarmentStore((s) => s.removeFreeStripe);
  const updateFreeStripe    = useGarmentStore((s) => s.updateFreeStripe);
  const startPlacingStripe  = useGarmentStore((s) => s.startPlacingStripe);
  const cancelPlacingStripe = useGarmentStore((s) => s.cancelPlacingStripe);
  const setPendingStripe    = useGarmentStore((s) => s.setPendingStripe);
  const setMeshColor      = useGarmentStore((s) => s.setMeshColor);
  const resetMeshColors   = useGarmentStore((s) => s.resetMeshColors);

  const showSecondary = garmentPattern !== 'solid';
  const selectedColor = selectedMesh ? (meshColors[selectedMesh] ?? garmentColor) : garmentColor;

  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-surface-border bg-surface-elevated">
      <header className="border-b border-surface-border px-5 py-4">
        <h1 className="text-base font-bold tracking-wide text-content-primary">
          Imagi<span className="text-cyber-cyan">Wear</span>
        </h1>
        <p className="mt-0.5 text-xs text-content-muted">{GARMENT_LABELS[garmentType]}</p>
      </header>

      <div className="flex border-b border-surface-border">
        {(['global', 'parts'] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] transition-colors ${
              tab === t
                ? 'border-b-2 border-cyber-cyan text-cyber-cyan'
                : 'text-content-muted hover:text-content-secondary'
            }`}
          >
            {t === 'global' ? 'Global' : 'Parts'}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5">

        {tab === 'global' && (
          <>
            <div>
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Pattern</p>
              <div className="grid grid-cols-5 gap-2">
                {PATTERNS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setGarmentPattern(p.value)}
                    title={p.label}
                    className={`flex flex-col items-center gap-1 rounded-lg border p-1 transition-all ${
                      garmentPattern === p.value
                        ? 'border-cyber-cyan shadow-glow-sm'
                        : 'border-surface-border hover:border-cyber-cyan/40'
                    }`}
                  >
                    <div className="h-8 w-full overflow-hidden rounded">{p.preview}</div>
                    <span className="font-mono text-[8px] uppercase tracking-wide text-content-muted">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {(garmentPattern === 'h_stripe' || garmentPattern === 'v_stripe') && (
              <div className="flex flex-col gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Pattern options</p>

                <Slider
                  label="Stripe count"
                  value={patternOptions.stripeCount}
                  min={2} max={20}
                  onChange={(v) => setPatternOptions({ stripeCount: v, customStripes: patternOptions.customStripes.length > 0 ? patternOptions.customStripes.slice(0, v) : [] })}
                />

                {/* Custom stripes */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-content-muted">
                      Custom stripe colors
                    </span>
                    {patternOptions.customStripes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setPatternOptions({ customStripes: [] })}
                        className="font-mono text-[9px] uppercase tracking-widest text-content-muted hover:text-cyber-cyan"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {patternOptions.customStripes.map((color, i) => (
                      <div key={i} className="group relative">
                        <label className="block h-7 w-7 cursor-pointer rounded-full border-2 border-surface-border transition-all hover:border-cyber-cyan/60"
                          style={{ backgroundColor: color }}
                          title={`Stripe ${i + 1}`}
                        >
                          <input
                            type="color"
                            value={color}
                            onChange={(e) => {
                              const next = [...patternOptions.customStripes];
                              next[i] = e.target.value;
                              setPatternOptions({ customStripes: next });
                            }}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            const next = patternOptions.customStripes.filter((_, j) => j !== i);
                            setPatternOptions({ customStripes: next });
                          }}
                          className="absolute -right-1 -top-1 hidden h-3.5 w-3.5 items-center justify-center rounded-full bg-surface-overlay text-[8px] text-content-muted hover:bg-destructive hover:text-white group-hover:flex"
                        >
                          ×
                        </button>
                      </div>
                    ))}

                    {patternOptions.customStripes.length < patternOptions.stripeCount && (
                      <button
                        type="button"
                        onClick={() => setPatternOptions({ customStripes: [...patternOptions.customStripes, garmentColor] })}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-dashed border-surface-border text-xs text-content-muted hover:border-cyber-cyan/60 hover:text-cyber-cyan"
                        title="Add stripe color"
                      >
                        +
                      </button>
                    )}
                  </div>

                  {patternOptions.customStripes.length === 0 && (
                    <p className="mt-1.5 font-mono text-[9px] text-content-muted/60">
                      + to add custom colors per stripe
                    </p>
                  )}
                </div>
              </div>
            )}

            {garmentPattern === 'color_block' && (
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Pattern options</p>
                <Slider
                  label="Split position"
                  value={patternOptions.splitPosition}
                  min={0.1} max={0.9} step={0.01}
                  format={(v) => `${Math.round(v * 100)}%`}
                  onChange={(v) => setPatternOptions({ splitPosition: v })}
                />
              </div>
            )}

            {garmentPattern === 'gradient' && (
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Pattern options</p>
                <Slider
                  label="Angle"
                  value={patternOptions.gradientAngle}
                  min={0} max={360}
                  format={(v) => `${v}°`}
                  onChange={(v) => setPatternOptions({ gradientAngle: v })}
                />
              </div>
            )}

            {garmentPattern === 'free_stripe' && (
              <div className="flex flex-col gap-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Stripes</p>

                {/* Place on shirt mode */}
                <div className="flex flex-col gap-2 rounded-lg border border-surface-border bg-surface/60 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-widest text-content-secondary">Place on shirt</p>

                  <div className="flex items-center gap-2">
                    <span className="w-12 font-mono text-[9px] uppercase tracking-wide text-content-muted">Color</span>
                    <label className="relative flex h-6 w-6 cursor-pointer rounded-full border border-surface-border"
                      style={{ backgroundColor: pendingStripe.color }}>
                      <input type="color" value={pendingStripe.color}
                        onChange={(e) => setPendingStripe({ color: e.target.value })}
                        className="absolute inset-0 cursor-pointer opacity-0" />
                    </label>
                    <span className="font-mono text-[9px] text-content-muted">{pendingStripe.color.toUpperCase()}</span>
                  </div>

                  <Slider label="Width" value={pendingStripe.width} min={0.01} max={0.5} step={0.01}
                    format={(v) => `${Math.round(v * 100)}%`}
                    onChange={(v) => setPendingStripe({ width: v })} />

                  <Slider label="Angle" value={pendingStripe.angle} min={0} max={180}
                    format={(v) => `${v}°`}
                    onChange={(v) => setPendingStripe({ angle: v })} />

                  {isPlacingStripe ? (
                    <button type="button" onClick={cancelPlacingStripe}
                      className="mt-1 w-full rounded-lg border border-cyber-cyan bg-cyber-cyan/10 py-2 font-mono text-[9px] uppercase tracking-widest text-cyber-cyan animate-pulse">
                      Click on shirt to place · Cancel
                    </button>
                  ) : (
                    <button type="button" onClick={startPlacingStripe}
                      className="mt-1 w-full rounded-lg border border-dashed border-cyber-cyan/40 py-2 font-mono text-[9px] uppercase tracking-widest text-cyber-cyan hover:bg-cyber-cyan/10">
                      + Place on shirt
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-content-muted">Added stripes</span>
                  <button
                    type="button"
                    onClick={addFreeStripe}
                    className="flex items-center gap-1 rounded-md border border-dashed border-surface-border px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-content-muted hover:border-cyber-cyan/40 hover:text-cyber-cyan"
                  >
                    + Manual
                  </button>
                </div>

                {freeStripes.length === 0 && (
                  <p className="font-mono text-[9px] text-content-muted/60">No stripes yet. Click + Add stripe.</p>
                )}

                {freeStripes.map((stripe: FreeStripe, i: number) => (
                  <div key={stripe.id} className="flex flex-col gap-3 rounded-lg border border-surface-border bg-surface/60 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-content-secondary">
                        Stripe {i + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFreeStripe(stripe.id)}
                        className="font-mono text-[9px] text-content-muted hover:text-destructive"
                      >
                        Remove
                      </button>
                    </div>

                    {/* Color */}
                    <div className="flex items-center gap-2">
                      <span className="w-12 font-mono text-[9px] uppercase tracking-wide text-content-muted">Color</span>
                      <label className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-surface-border"
                        style={{ backgroundColor: stripe.color }}>
                        <input
                          type="color"
                          value={stripe.color}
                          onChange={(e) => updateFreeStripe(stripe.id, { color: e.target.value })}
                          className="absolute inset-0 cursor-pointer opacity-0"
                        />
                      </label>
                      <span className="font-mono text-[9px] text-content-muted">{stripe.color.toUpperCase()}</span>
                    </div>

                    <Slider
                      label="Position"
                      value={stripe.position}
                      min={0} max={1} step={0.01}
                      format={(v) => `${Math.round(v * 100)}%`}
                      onChange={(v) => updateFreeStripe(stripe.id, { position: v })}
                    />
                    <Slider
                      label="Width"
                      value={stripe.width}
                      min={0.01} max={0.5} step={0.01}
                      format={(v) => `${Math.round(v * 100)}%`}
                      onChange={(v) => updateFreeStripe(stripe.id, { width: v })}
                    />
                    <Slider
                      label="Angle"
                      value={stripe.angle}
                      min={0} max={180}
                      format={(v) => `${v}°`}
                      onChange={(v) => updateFreeStripe(stripe.id, { angle: v })}
                    />
                  </div>
                ))}
              </div>
            )}

            {garmentPattern !== 'free_stripe' && (
              <>
                <div>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">
                    {showSecondary ? 'Primary color' : 'Color'}
                  </p>
                  <ColorPicker selectedColor={garmentColor} onChange={setGarmentColor} colors={GARMENT_COLORS} />
                </div>

                {showSecondary && (
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Secondary color</p>
                    <ColorPicker selectedColor={secondaryColor} onChange={setSecondaryColor} colors={GARMENT_COLORS} />
                  </div>
                )}
              </>
            )}

            {garmentPattern === 'free_stripe' && (
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Base color</p>
                <ColorPicker selectedColor={garmentColor} onChange={setGarmentColor} colors={GARMENT_COLORS} />
              </div>
            )}
          </>
        )}

        {tab === 'parts' && (
          <>
            {discoveredMeshes.length === 0 ? (
              <p className="text-xs text-content-muted">Loading model parts...</p>
            ) : (
              <>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">Select part</p>
                    {Object.keys(meshColors).length > 0 && (
                      <button
                        type="button"
                        onClick={() => { resetMeshColors(); setSelectedMesh(null); }}
                        className="font-mono text-[9px] uppercase tracking-widest text-content-muted hover:text-cyber-cyan"
                      >
                        Reset all
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {discoveredMeshes.map((name) => {
                      const color = meshColors[name] ?? garmentColor;
                      const isSelected = selectedMesh === name;
                      const label = meshLabels[name] ?? name.replace(/_/g, ' ');
                      return (
                        <button
                          key={name}
                          type="button"
                          onClick={() => setSelectedMesh(isSelected ? null : name)}
                          title={name}
                          className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-all ${
                            isSelected
                              ? 'border-cyber-cyan shadow-glow-sm'
                              : 'border-surface-border hover:border-cyber-cyan/40'
                          }`}
                        >
                          <div
                            className="h-4 w-4 shrink-0 rounded-full border border-surface-border"
                            style={{ backgroundColor: color }}
                          />
                          <span className="truncate font-mono text-[9px] uppercase tracking-wide text-content-muted">
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedMesh && (
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">
                      {meshLabels[selectedMesh] ?? selectedMesh.replace(/_/g, ' ')} · color
                    </p>
                    <ColorPicker
                      selectedColor={selectedColor}
                      onChange={(c) => setMeshColor(selectedMesh, c)}
                      colors={GARMENT_COLORS}
                    />
                  </div>
                )}
              </>
            )}
          </>
        )}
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
