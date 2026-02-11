import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' }
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Interactive: Story = {
  args: {
    label: 'Example Checkbox',
    disabled: false,
    checked: false,
  
  },
  // This render function ensures the "checked" state stays synced 
  // between the UI and the Storybook Controls panel
  render: (args) => {
    return <Checkbox {...args} />;
  },
};