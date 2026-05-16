import { cn } from '../../../utils/cn';
import { Button } from '../../ui/button';
import { Spinner } from '../Spinner';

export interface PromptInputProps {
  value: string;
  onChange: (val: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  placeholder?: string;
  className?: string;
}

const DEFAULT_PLACEHOLDER =
  'Describe your garment texture… e.g. "iridescent carbon fibre weave with neon blue circuit traces"';

export function PromptInput({
  value,
  onChange,
  onGenerate,
  isLoading,
  placeholder = DEFAULT_PLACEHOLDER,
  className,
}: PromptInputProps) {
  const canGenerate = !isLoading && value.trim().length > 0;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (canGenerate) onGenerate();
          }
        }}
        placeholder={placeholder}
        disabled={isLoading}
        rows={3}
        aria-label="AI texture prompt"
        className={cn(
          'w-full resize-none rounded-lg border border-surface-border bg-surface-elevated px-3 py-2.5',
          'text-sm text-content-primary placeholder:text-content-muted',
          'transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan focus-visible:shadow-glow-sm',
          'disabled:cursor-not-allowed disabled:opacity-40',
          isLoading && 'border-cyber-cyan/30 shadow-glow-sm',
        )}
      />

      {/* Neon gradient sweep bar — fades in while loading */}
      <div
        className={cn(
          'h-0.5 w-full overflow-hidden rounded-full transition-opacity duration-500',
          isLoading ? 'opacity-100' : 'opacity-0',
        )}
        aria-hidden="true"
      >
        <div
          className="h-full w-full animate-cyber-sweep"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #7c3aed, #00f5ff, #d946ef, #00f5ff, #7c3aed)',
            backgroundSize: '200% 100%',
          }}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="truncate text-xs text-content-muted">
          {isLoading
            ? 'AI is synthesizing your texture…'
            : value.length > 0
              ? `${value.length} chars · ↵ to generate`
              : 'Shift+Enter for new line'}
        </p>
        <Button size="sm" disabled={!canGenerate} onClick={onGenerate} className="shrink-0">
          {isLoading ? (
            <>
              <Spinner />
              Generating…
            </>
          ) : (
            'Generate'
          )}
        </Button>
      </div>
    </div>
  );
}
