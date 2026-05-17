import { useRouter } from 'next/router';
import { useGarmentStore, type GarmentType } from '@imagiwear/store';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@imagiwear/ui';

type GarmentOption = {
  type: GarmentType;
  name: string;
  tagline: string;
  description: string;
  accent: string;
};

const OPTIONS: GarmentOption[] = [
  {
    type: 'TSHIRT',
    name: 'Classic T-Shirt',
    tagline: 'Everyday canvas',
    description: 'Lightweight cotton silhouette built for vivid prints and crisp color fields.',
    accent: 'from-cyber-cyan/40 via-cyber-cyan/10 to-transparent',
  },
  {
    type: 'LONG_SLEEVE',
    name: 'Modern Long Sleeve',
    tagline: 'Sculpted form',
    description: 'Extended sleeves with structured drape — engineered for layered, technical looks.',
    accent: 'from-cyber-purple/50 via-cyber-purple/10 to-transparent',
  },
  {
    type: 'SWEATSHIRT',
    name: 'Streetwear Sweatshirt',
    tagline: 'Heavyweight statement',
    description: 'Bold fleece body with oversized cut — the canvas for high-contrast streetwear drops.',
    accent: 'from-cyber-magenta/50 via-cyber-magenta/10 to-transparent',
  },
];

export default function GarmentSelectionPage() {
  const router = useRouter();
  const setGarmentType = useGarmentStore((s) => s.setGarmentType);

  const handleSelect = (type: GarmentType) => {
    setGarmentType(type);
    router.push('/studio');
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,245,255,0.08),_transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-8 py-16">
        <header className="mb-14 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-cyber-cyan">
            Step 01 · Choose your canvas
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-content-primary sm:text-5xl">
            Imagi<span className="text-cyber-cyan">Wear</span> Studio
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-content-secondary">
            Select a garment silhouette to enter the 3D design workspace. Every choice loads a
            tailored mesh into the studio.
          </p>
        </header>

        <div className="grid flex-1 grid-cols-1 gap-6 md:grid-cols-3">
          {OPTIONS.map((opt) => (
            <button
              key={opt.type}
              type="button"
              onClick={() => handleSelect(opt.type)}
              className="group relative text-left focus:outline-none"
            >
              <Card className="relative h-full overflow-hidden border-surface-border bg-surface-elevated/80 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-cyber-cyan/60 group-hover:shadow-glow-cyan group-focus-visible:border-cyber-cyan group-focus-visible:shadow-glow-cyan">
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${opt.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <CardHeader className="relative z-10 space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyber-cyan/80">
                    {opt.tagline}
                  </p>
                  <CardTitle className="text-2xl text-content-primary">{opt.name}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-content-secondary">
                    {opt.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 flex h-40 items-center justify-center">
                  <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-surface-border bg-surface/60">
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-content-muted">
                      {opt.type.replace('_', ' ')} · preview
                    </span>
                  </div>
                </CardContent>

                <div className="relative z-10 flex items-center justify-between border-t border-surface-border px-6 py-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-content-secondary">
                    Enter studio
                  </span>
                  <span className="text-cyber-cyan transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Card>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
