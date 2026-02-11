import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl']
    },
  }
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    size: 'sm',
  },
  render: (args) => (
    <div className="flex gap-4">
      <Avatar {...args} src="https://mockmind-api.uifaces.co/content/human/222.jpg" text="OC"/>
      <Avatar {...args} />
      <Avatar {...args} src="https://mockmind-api.uifaces.co/content/human/125.jpg" text="OC"/>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex gap-4">
      <Avatar size="sm" src="https://mockmind-api.uifaces.co/content/human/222.jpg"/>
      <Avatar size="md" text="OC"/>
      <Avatar size="lg" src="https://mockmind-api.uifaces.co/content/human/125.jpg"/>
    </div>
  ),
};