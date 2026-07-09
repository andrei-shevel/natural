import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../../blocks/Icon';
import { Search, X } from '../../icons';
import { Input } from './Input';

const meta = {
  title: 'Primitives/Input',
  component: Input,
  args: {
    placeholder: 'Type something…',
    variant: 'default',
    size: 'md',
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Inline: Story = {
  args: { variant: 'inline', placeholder: 'Inline input' },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12, width: 280 }}>
      <Input {...args} size="sm" placeholder="Small" />
      <Input {...args} size="md" placeholder="Medium" />
    </div>
  ),
};

export const WithIcons: Story = {
  args: {
    placeholder: 'Search…',
    leftIcon: <Icon icon={Search} />,
    rightIcon: <Icon icon={X} />,
  },
};

export const ErrorState: Story = {
  args: { error: true, defaultValue: 'not-an-email' },
};

export const Disabled: Story = {
  args: { disabled: true, placeholder: 'Disabled' },
};

export const Multiline: Story = {
  args: { as: 'textarea', placeholder: 'Write a longer note…', rows: 4 },
};
