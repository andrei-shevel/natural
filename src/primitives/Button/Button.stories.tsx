import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../../blocks/Icon';
import { ArrowRight, Plus, Trash2 } from '../../icons';
import { Button } from './Button';

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: {
    children: 'Button',
    variant: 'solid',
    size: 'md',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {};

export const Variants: Story = {
  args: {
    variant: 'outline',
  },

  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} variant="solid">
        Solid
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
      <Button {...args} variant="danger">
        Danger
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button {...args} leftIcon={<Icon icon={Plus} />}>
        New item
      </Button>
      <Button {...args} variant="outline" rightIcon={<Icon icon={ArrowRight} />}>
        Continue
      </Button>
    </div>
  ),
};

export const IconOnly: Story = {
  args: {
    iconOnly: true,
    variant: 'ghost',
    'aria-label': 'Delete',
    children: <Icon icon={Trash2} />,
  },
};

export const Loading: Story = {
  args: { loading: true, children: 'Saving…' },
};

export const Disabled: Story = {
  args: { disabled: true, children: 'Disabled' },
};

export const AsChildLink: Story = {
  render: (args) => (
    <Button {...args} asChild variant="outline" rightIcon={<Icon icon={ArrowRight} />}>
      <a href="#storybook">Rendered as a link</a>
    </Button>
  ),
};
