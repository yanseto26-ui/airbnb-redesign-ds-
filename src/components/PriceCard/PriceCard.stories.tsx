import type { Meta, StoryObj } from '@storybook/react';
import { PriceCard } from './PriceCard';

const meta: Meta<typeof PriceCard> = {
  title: 'Components/PriceCard',
  component: PriceCard,
};
export default meta;

type Story = StoryObj<typeof PriceCard>;

export const Reservation: Story = {
  args: {
    pricePerNight: 440,
    originalPricePerNight: 500,
    rating: 4.98,
    reviewsCount: 487,
    checkIn: '2026-11-13',
    checkOut: '2026-11-18',
    guests: 2,
    maxGuests: 4,
    nights: 5,
    cleaningFee: 200,
    longStayDiscount: 300,
    onCheckInChange: () => {},
    onCheckOutChange: () => {},
    onGuestsChange: () => {},
    onReserve: () => {},
  },
};
