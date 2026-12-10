import type { Meta, StoryObj } from '@storybook/react';
import { ReservationCard } from './ReservationCard';
import { RESERVATIONS } from '../../data/listings';

const meta: Meta<typeof ReservationCard> = {
  title: 'Components/ReservationCard',
  component: ReservationCard,
};
export default meta;

type Story = StoryObj<typeof ReservationCard>;

export const Upcoming: Story = { args: { reservation: RESERVATIONS[0] } };
export const Canceled: Story = { args: { reservation: RESERVATIONS[3] } };
