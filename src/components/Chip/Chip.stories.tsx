import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
};
export default meta;

type Story = StoryObj<typeof Chip>;

export const Default: Story = { args: { label: 'Guesthouse', selected: false } };
export const Selected: Story = { args: { label: 'Hotels', selected: true } };
export const Disabled: Story = { args: { label: 'Resort', disabled: true } };
