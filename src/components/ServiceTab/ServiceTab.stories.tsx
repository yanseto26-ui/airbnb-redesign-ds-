import type { Meta, StoryObj } from '@storybook/react';
import { ServiceTab } from './ServiceTab';

const meta: Meta<typeof ServiceTab> = {
  title: 'Components/ServiceTab',
  component: ServiceTab,
};
export default meta;

type Story = StoryObj<typeof ServiceTab>;

export const Active: Story = {
  args: { id: 'All', label: 'All', iconSrc: '/assets/icons/Type=All.png', active: true, onSelect: () => {} },
};

export const Experiences: Story = {
  args: { id: 'Experiences', label: 'Experiences', iconSrc: '/assets/icons/Type=Experiences.png', active: false, onSelect: () => {} },
};
