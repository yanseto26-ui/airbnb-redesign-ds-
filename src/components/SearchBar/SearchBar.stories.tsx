import type { Meta, StoryObj } from '@storybook/react';
import { SearchBar } from './SearchBar';

const meta: Meta<typeof SearchBar> = {
  title: 'Components/SearchBar',
  component: SearchBar,
};
export default meta;

type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {
  args: {
    where: '',
    checkIn: '2026-11-13',
    checkOut: '2026-11-18',
    guests: 2,
    onWhereChange: () => {},
    onCheckInChange: () => {},
    onCheckOutChange: () => {},
    onGuestsChange: () => {},
    onSearch: () => {},
  },
};
