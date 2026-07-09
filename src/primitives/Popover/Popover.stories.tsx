import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../Button';
import { Input } from '../Input';
import { Popover } from './Popover';

const meta = {
  title: 'Primitives/Popover',
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="outline">Share</Button>
      </Popover.Trigger>
      <Popover.Content style={{ width: 260 }}>
        <div style={{ display: 'grid', gap: 8 }}>
          <Input size="sm" placeholder="Add people by email…" />
          <Popover.Close asChild>
            <Button size="sm">Send invite</Button>
          </Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  ),
};

export const WithArrow: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="outline">Details</Button>
      </Popover.Trigger>
      <Popover.Content withArrow side="top">
        Popovers can point at their trigger with an arrow.
      </Popover.Content>
    </Popover.Root>
  ),
};
