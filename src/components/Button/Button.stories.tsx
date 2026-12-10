import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'ghost'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { variant: 'primary', size: 'lg', children: 'Reserve', fullWidth: false },
};

export const Secondary: Story = {
  args: { variant: 'secondary', size: 'md', children: 'Next' },
};

export const Tertiary: Story = {
  args: { variant: 'tertiary', size: 'md', children: 'Show more' },
};

export const Disabled: Story = {
  args: { variant: 'primary', size: 'lg', children: 'Reserve', disabled: true },
};
