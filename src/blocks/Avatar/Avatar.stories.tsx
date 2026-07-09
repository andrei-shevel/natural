import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './Avatar';

// Inline SVG portrait so stories never hit the network.
const portrait =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<rect width="64" height="64" fill="#d6d3d1"/>' +
      '<circle cx="32" cy="24" r="12" fill="#78716c"/>' +
      '<ellipse cx="32" cy="56" rx="20" ry="14" fill="#78716c"/>' +
      '</svg>',
  );

const meta = {
  title: 'Blocks/Avatar',
  component: Avatar,
  args: { name: 'Ada Lovelace', size: 'md' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};

export const WithImage: Story = {
  args: { src: portrait },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar {...args} size="sm" />
      <Avatar {...args} size="md" />
      <Avatar {...args} size="lg" />
      <Avatar {...args} size="sm" src={portrait} />
      <Avatar {...args} size="md" src={portrait} />
      <Avatar {...args} size="lg" src={portrait} />
    </div>
  ),
};

export const SingleName: Story = {
  args: { name: 'Plato' },
};
