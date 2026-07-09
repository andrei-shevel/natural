import type { Meta, StoryObj } from '@storybook/react-vite';

import type { DialogSize } from './Dialog';
import { Button } from '../Button';
import { Dialog } from './Dialog';

const meta = {
  title: 'Primitives/Dialog',
} satisfies Meta;

export default meta;
type Story = StoryObj;

function DemoDialog({ size }: { size: DialogSize }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="outline">Open {size} dialog</Button>
      </Dialog.Trigger>
      <Dialog.Content size={size}>
        <Dialog.Title>Rename project</Dialog.Title>
        <Dialog.Description>
          This changes the display name everywhere the project appears.
        </Dialog.Description>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
          <Dialog.Close asChild>
            <Button variant="ghost">Cancel</Button>
          </Dialog.Close>
          <Dialog.Close asChild>
            <Button>Save</Button>
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const Basic: Story = {
  render: () => <DemoDialog size="md" />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <DemoDialog size="sm" />
      <DemoDialog size="md" />
      <DemoDialog size="lg" />
      <DemoDialog size="full" />
    </div>
  ),
};
