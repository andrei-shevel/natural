import type { Meta, StoryObj } from '@storybook/react-vite';

import { Kbd } from './Kbd';

const meta = {
  title: 'Blocks/Kbd',
  component: Kbd,
  args: { keys: ['⌘', 'K'] },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Combo: Story = {};

export const SingleKey: Story = {
  args: { keys: ['Esc'] },
};

export const NamedKeys: Story = {
  args: { keys: ['Ctrl', 'Shift', 'P'] },
};

export const InText: Story = {
  render: (args) => (
    <p style={{ color: 'var(--text)' }}>
      Press <Kbd {...args} /> to open the command palette.
    </p>
  ),
};
