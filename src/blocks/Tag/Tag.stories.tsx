import type { Meta, StoryObj } from '@storybook/react-vite';

import type { TagColor } from './Tag';
import { Tag } from './Tag';

const colors: TagColor[] = ['blue', 'green', 'pink', 'violet', 'neutral'];

const meta = {
  title: 'Blocks/Tag',
  component: Tag,
  args: { label: 'Design', color: 'blue', size: 'md' },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {colors.map((color) => (
        <Tag {...args} key={color} color={color} label={color} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Tag {...args} size="sm" label="Small" />
      <Tag {...args} size="md" label="Medium" />
    </div>
  ),
};

export const Translucent: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {colors.map((color) => (
        <Tag {...args} key={color} translucent color={color} label={color} />
      ))}
    </div>
  ),
};
