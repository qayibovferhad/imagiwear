import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { PromptInput } from './PromptInput';
import { ControlPanelCard } from '../../ControlPanelCard';

const meta = {
  title: 'Custom UI/PromptInput',
  component: PromptInput,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    value: '',
    onChange: () => {},
    onGenerate: () => {},
    isLoading: false,
  },
} satisfies Meta<typeof PromptInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('');
    return (
      <div style={{ width: 420 }}>
        <PromptInput
          value={value}
          onChange={setValue}
          onGenerate={() => {}}
          isLoading={false}
        />
      </div>
    );
  },
};

export const IsLoading: Story = {
  render: () => (
    <div style={{ width: 420 }}>
      <PromptInput
        value="iridescent carbon fibre weave with neon blue circuit traces"
        onChange={() => {}}
        onGenerate={() => {}}
        isLoading={true}
      />
    </div>
  ),
};

export const InsideControlPanel: Story = {
  render: () => {
    const [value, setValue] = useState('');
    const [loading, setLoading] = useState(false);

    function handleGenerate() {
      setLoading(true);
      // Simulates a 3-second generation cycle so the loading animation is inspectable
      setTimeout(() => setLoading(false), 3000);
    }

    return (
      <div style={{ width: 320 }}>
        <ControlPanelCard
          title="AI Texture"
          description="Describe your design and generate a texture"
        >
          <PromptInput
            value={value}
            onChange={setValue}
            onGenerate={handleGenerate}
            isLoading={loading}
          />
        </ControlPanelCard>
      </div>
    );
  },
};
