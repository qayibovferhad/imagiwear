import { useState } from 'react';
import { useGarmentStore } from '@imagiwear/store';

function buildPollinationsUrl(prompt: string): string {
  const params = new URLSearchParams({
    width: '512',
    height: '512',
    nologo: 'true',
    seed: String(Math.floor(Math.random() * 1_000_000)),
  });
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params}`;
}

export default function AIStudio() {
  const [prompt, setPrompt] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const setTextureUrl = useGarmentStore((s) => s.setTextureUrl);
  const setGarmentColor = useGarmentStore((s) => s.setGarmentColor);
  const garmentColor = useGarmentStore((s) => s.garmentColor);
  const reset = useGarmentStore((s) => s.reset);

  const handleGenerate = () => {
    const trimmed = prompt.trim();
    if (!trimmed) return;

    setIsLoading(true);
    // Pollinations serves images synchronously via URL — no async fetch needed.
    const url = buildPollinationsUrl(trimmed);
    setPreviewUrl(url);
    setTextureUrl(url);
    setIsLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerate();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '24px' }}>
      <div>
        <p style={{ fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>AI Studio</p>
        <p style={{ fontSize: '12px', color: '#6b7280' }}>
          Describe your design — press ⌘ Enter or click Generate.
        </p>
      </div>

      <textarea
        rows={4}
        placeholder="e.g. floral pattern with blue roses on white fabric…"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{
          width: '100%',
          borderRadius: '8px',
          border: '1px solid #d1d5db',
          padding: '10px 12px',
          fontSize: '14px',
          resize: 'vertical',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label style={{ fontSize: '12px', color: '#374151' }}>Colour</label>
          <input
            type="color"
            value={garmentColor}
            onChange={(e) => setGarmentColor(e.target.value)}
            style={{ width: '48px', height: '36px', cursor: 'pointer', borderRadius: '4px' }}
          />
        </div>
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          style={{
            flex: 1,
            padding: '10px 16px',
            borderRadius: '8px',
            background: '#4f46e5',
            color: '#fff',
            border: 'none',
            cursor: isLoading || !prompt.trim() ? 'not-allowed' : 'pointer',
            opacity: isLoading || !prompt.trim() ? 0.5 : 1,
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          {isLoading ? 'Generating…' : 'Generate Design'}
        </button>
      </div>

      {previewUrl && (
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
          <img
            src={previewUrl}
            alt="Generated design preview"
            style={{ width: '100%', display: 'block' }}
            loading="lazy"
          />
        </div>
      )}

      <button
        onClick={() => {
          reset();
          setPreviewUrl(null);
          setPrompt('');
        }}
        style={{
          background: 'none',
          border: 'none',
          color: '#9ca3af',
          fontSize: '13px',
          textDecoration: 'underline',
          cursor: 'pointer',
        }}
      >
        Reset
      </button>
    </div>
  );
}
