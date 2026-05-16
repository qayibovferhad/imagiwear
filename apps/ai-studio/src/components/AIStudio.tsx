import { useState } from 'react';
import { useGarmentStore } from '@imagiwear/store';
import { ColorPicker, ControlPanelCard, PromptInput } from '@imagiwear/ui';
import '@/styles/globals.css';

export default function AIStudio() {
  const garmentColor = useGarmentStore((s) => s.garmentColor);
  const setGarmentColor = useGarmentStore((s) => s.setGarmentColor);
  const setTextureUrl = useGarmentStore((s) => s.setTextureUrl);

  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleGenerate() {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
      setTextureUrl(url);
      setIsLoading(false);
    }, 3000);
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <ControlPanelCard
        title="Garment Color"
        description="Base color applied to the 3D mesh"
      >
        <ColorPicker selectedColor={garmentColor} onChange={setGarmentColor} />
      </ControlPanelCard>

      <ControlPanelCard
        title="AI Texture"
        description="Describe your design and generate a texture"
      >
        <PromptInput
          value={prompt}
          onChange={setPrompt}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />
      </ControlPanelCard>
    </div>
  );
}
