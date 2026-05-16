import { useRef } from 'react';
import { cn } from '../../../utils/cn';

export interface ColorSwatch {
  name: string;
  value: string;
}

export interface ColorPickerProps {
  selectedColor: string;
  onChange: (color: string) => void;
  colors?: ColorSwatch[];
  className?: string;
}

const DEFAULT_COLORS: ColorSwatch[] = [
  { name: 'Neon Cyan', value: '#00f5ff' },
  { name: 'Cyber Purple', value: '#7c3aed' },
  { name: 'Magenta', value: '#d946ef' },
  { name: 'Electric Blue', value: '#3b82f6' },
  { name: 'Plasma Green', value: '#22c55e' },
  { name: 'Solar Amber', value: '#f59e0b' },
  { name: 'Deep Space', value: '#0a0a0f' },
  { name: 'Crisp White', value: '#f8fafc' },
];

const ACTIVE_SWATCH = 'scale-105 shadow-glow-cyan ring-2 ring-primary ring-offset-2 ring-offset-background';
const BASE_SWATCH =
  'h-8 w-8 rounded-full border border-surface-border transition-all duration-200 ' +
  'hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function ColorPicker({
  selectedColor,
  onChange,
  colors = DEFAULT_COLORS,
  className,
}: ColorPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const activePreset = colors.find(
    (c) => c.value.toLowerCase() === selectedColor.toLowerCase(),
  );
  const isCustomActive = !activePreset;

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div role="group" aria-label="Garment color swatches" className="flex flex-wrap gap-2">

        {/* Preset swatches */}
        {colors.map((swatch) => {
          const isSelected = swatch.value.toLowerCase() === selectedColor.toLowerCase();
          return (
            <button
              key={swatch.value}
              type="button"
              aria-label={swatch.name}
              aria-pressed={isSelected}
              title={`${swatch.name} · ${swatch.value}`}
              onClick={() => onChange(swatch.value)}
              className={cn(BASE_SWATCH, isSelected && ACTIVE_SWATCH)}
              style={{ backgroundColor: swatch.value }}
            />
          );
        })}

        {/* Custom color button — overlays a native <input type="color"> */}
        <button
          type="button"
          aria-label="Pick a custom color"
          aria-pressed={isCustomActive}
          title={isCustomActive ? `Custom · ${selectedColor.toUpperCase()}` : 'Pick a custom color'}
          onClick={() => inputRef.current?.click()}
          className={cn(
            BASE_SWATCH,
            'relative flex items-center justify-center',
            isCustomActive
              ? ACTIVE_SWATCH
              : 'border-dashed bg-gradient-to-tr from-cyber-purple/20 to-cyber-cyan/20',
          )}
          style={isCustomActive ? { backgroundColor: selectedColor } : undefined}
        >
          {!isCustomActive && (
            <span className="text-xs font-bold leading-none text-content-secondary" aria-hidden="true">
              +
            </span>
          )}
          {/* Native picker — invisible, triggered by the button above */}
          <input
            ref={inputRef}
            type="color"
            value={selectedColor.startsWith('#') ? selectedColor : '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-hidden="true"
            tabIndex={-1}
          />
        </button>
      </div>

      {/* Selected color readout */}
      <div className="flex items-center gap-2">
        <span
          className="h-3 w-3 shrink-0 rounded-full border border-surface-border"
          style={{ backgroundColor: selectedColor }}
          aria-hidden="true"
        />
        <p className="font-mono text-xs text-content-secondary">
          {activePreset?.name ?? 'Custom'} · {selectedColor.toUpperCase()}
        </p>
      </div>
    </div>
  );
}
