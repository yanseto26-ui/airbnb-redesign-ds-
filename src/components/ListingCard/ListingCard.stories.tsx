import type { Meta, StoryObj } from '@storybook/react';
import { ListingCard } from './ListingCard';
import { LISTINGS } from '../../data/listings';

const meta: Meta<typeof ListingCard> = {
  title: 'Components/ListingCard',
  component: ListingCard,
};
export default meta;

type Story = StoryObj<typeof ListingCard>;

export const Default: Story = {
  args: { listing: LISTINGS[0], isFavorite: false },
};

export const Favorited: Story = {
  args: { listing: LISTINGS[1], isFavorite: true },
};
