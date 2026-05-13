import type { Meta, StoryObj } from '@storybook/react';
import { ControlPanelCard } from './ControlPanelCard';
import { Button } from '../ui/button';

const meta = {
  title: 'UI/ControlPanelCard',
  component: ControlPanelCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    highlighted: { control: 'boolean' },
  },
} satisfies Meta<typeof ControlPanelCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const placeholder = (
  <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>
    Content area — place controls, lists, or inputs here.
  </p>
);

export const Default: Story = {
  args: {
    title: 'AI Texture',
    description: 'Describe your design and generate a texture',
    children: placeholder,
  },
};

export const Highlighted: Story = {
  args: {
    title: 'Active Layer',
    description: 'Currently selected design layer',
    highlighted: true,
    children: placeholder,
  },
};

export const WithActions: Story = {
  args: {
    title: 'Design History',
    description: '3 saved designs',
    actions: <Button size="sm" variant="outline">View all</Button>,
    children: placeholder,
  },
};

export const NoDescription: Story = {
  args: {
    title: 'Color Picker',
    children: placeholder,
  },
};
