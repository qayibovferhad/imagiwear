import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../ui/button';

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { children: 'Generate Design', variant: 'default' },
};

export const Secondary: Story = {
  args: { children: 'Preview', variant: 'secondary' },
};

export const Outline: Story = {
  args: { children: 'Save Draft', variant: 'outline' },
};

export const Ghost: Story = {
  args: { children: 'Reset', variant: 'ghost' },
};

export const Destructive: Story = {
  args: { children: 'Delete Design', variant: 'destructive' },
};

export const Disabled: Story = {
  args: { children: 'Unavailable', variant: 'default', disabled: true },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
      <Button variant="default">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
