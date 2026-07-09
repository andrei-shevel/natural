import type { Meta, StoryObj } from '@storybook/react-vite';

import { Bell, Calendar, Heart, Search, Settings, Star } from '../../icons';
import { Icon } from './Icon';

const meta = {
  title: 'Blocks/Icon',
  component: Icon,
  args: { icon: Star, size: 16 },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Icon {...args} size={12} />
      <Icon {...args} size={16} />
      <Icon {...args} size={20} />
      <Icon {...args} size={24} />
    </div>
  ),
};

export const Sampler: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Icon icon={Search} />
      <Icon icon={Settings} />
      <Icon icon={Bell} />
      <Icon icon={Calendar} />
      <Icon icon={Heart} />
      <Icon icon={Star} />
    </div>
  ),
};

export const InheritsColor: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', color: 'var(--accent)' }}>
      <Icon icon={Heart} size={20} />
      Icons use currentColor
    </div>
  ),
};
