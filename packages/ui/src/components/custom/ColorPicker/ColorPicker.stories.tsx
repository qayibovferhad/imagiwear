import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ColorPicker } from './ColorPicker';
import { ControlPanelCard } from '../../ControlPanelCard';

const meta = {
  title: 'Custom UI/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  args: {
    selectedColor: '#00f5ff',
    onChange: () => {},
  },
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [color, setColor] = useState('#00f5ff');
    return <ColorPicker selectedColor={color} onChange={setColor} />;
  },
};

export const WithCustomColor: Story = {
  render: () => {
    const [color, setColor] = useState('#e11d48');
    return <ColorPicker selectedColor={color} onChange={setColor} />;
  },
};

export const CustomPalette: Story = {
  render: () => {
    const [color, setColor] = useState('#1e40af');
    return (
      <ColorPicker
        selectedColor={color}
        onChange={setColor}
        colors={[
          { name: 'Navy', value: '#1e40af' },
          { name: 'Sky', value: '#0ea5e9' },
          { name: 'Indigo', value: '#6366f1' },
          { name: 'Violet', value: '#8b5cf6' },
          { name: 'Rose', value: '#f43f5e' },
          { name: 'Slate', value: '#334155' },
        ]}
      />
    );
  },
};

export const InsideControlPanel: Story = {
  render: () => {
    const [color, setColor] = useState('#00f5ff');
    return (
      <div style={{ width: 300 }}>
        <ControlPanelCard
          title="Garment Color"
          description="Select the base color for your garment mesh"
        >
          <ColorPicker selectedColor={color} onChange={setColor} />
        </ControlPanelCard>
      </div>
    );
  },
};
