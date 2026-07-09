import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../../blocks/Icon';
import { Bold, Italic, Underline } from '../../icons';
import { Button } from '../Button';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Primitives/Tooltip',
  decorators: [
    (Story) => (
      <Tooltip.Provider delayDuration={200}>
        <Story />
      </Tooltip.Provider>
    ),
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <Button variant="outline">Hover me</Button>
      </Tooltip.Trigger>
      <Tooltip.Content>Tooltips describe the trigger</Tooltip.Content>
    </Tooltip.Root>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip.Root key={side}>
          <Tooltip.Trigger asChild>
            <Button variant="ghost">{side}</Button>
          </Tooltip.Trigger>
          <Tooltip.Content side={side}>Shown on {side}</Tooltip.Content>
        </Tooltip.Root>
      ))}
    </div>
  ),
};

export const OnIconButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 4 }}>
      {(
        [
          ['Bold', Bold],
          ['Italic', Italic],
          ['Underline', Underline],
        ] as const
      ).map(([label, icon]) => (
        <Tooltip.Root key={label}>
          <Tooltip.Trigger asChild>
            <Button variant="ghost" iconOnly aria-label={label}>
              <Icon icon={icon} />
            </Button>
          </Tooltip.Trigger>
          <Tooltip.Content>{label}</Tooltip.Content>
        </Tooltip.Root>
      ))}
    </div>
  ),
};
