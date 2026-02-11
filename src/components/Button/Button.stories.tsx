import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'borderless', 'tertiary'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    size: 'md',
    disabled: false
  },
  
  render: (args) => {
    return <Button {...args}>Label</Button>;
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
    disabled: false
  },
  render: (args) => {
    return <Button {...args}>Label</Button>;
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    size: 'md',
    disabled: false
  },
  render: (args) => {
    return <Button {...args}>Label</Button>;
  },
};

export const Borderless: Story = {
  args: {
    variant: 'borderless',
    size: 'md',
    disabled: false
  },
  render: (args) => {
    return <Button {...args}>Label</Button>;
  },
};

export const Inverse: Story = {
  args: {
    variant: 'inverse',
    size: 'md',
    disabled: false
  },
  render: (args) => {
    return <Button {...args}>Label</Button>;
  },
};

export const OutlineInverse: Story = {
  args: {
    variant: 'outlineInverse',
    size: 'md',
    disabled: false
  },
  render: (args) => {
    return <Button {...args}>Label</Button>;
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Button variant="default" size="lg">Large</Button>
      <Button variant="default">Default</Button>
      <Button variant="default" size="sm">Small</Button>
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    size: 'md',
    disabled: true
  },
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} variant="default">Default</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="outline">Outline</Button>
      <Button {...args} variant="borderless">Borderless</Button>
      <Button {...args} variant="inverse">Inverse</Button>
      <Button {...args} variant="outlineInverse">Outline Inverse</Button>
    </div>
  ),
};
