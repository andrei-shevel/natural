import type { Meta, StoryObj } from '@storybook/react-vite';

import { Spinner } from './Spinner';

const meta = {
  title: 'Blocks/Spinner',
  component: Spinner,
  args: { size: 16 },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Spinner size={12} />
      <Spinner size={16} />
      <Spinner size={20} />
    </div>
  ),
};

export const CustomLabel: Story = {
  args: { size: 20, label: 'Uploading attachment' },
};
