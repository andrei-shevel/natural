import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../../blocks/Icon';
import { Copy, Pencil, Settings, Trash2 } from '../../icons';
import { Button } from '../Button';
import { Menu } from './Menu';

const meta = {
  title: 'Primitives/Menu',
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline">Actions</Button>
      </Menu.Trigger>
      <Menu.Content align="start">
        <Menu.Label>Project</Menu.Label>
        <Menu.Item>
          <Icon icon={Pencil} /> Rename
        </Menu.Item>
        <Menu.Item>
          <Icon icon={Copy} /> Duplicate
        </Menu.Item>
        <Menu.Separator />
        <Menu.Sub>
          <Menu.SubTrigger>
            <Icon icon={Settings} /> Preferences
          </Menu.SubTrigger>
          <Menu.SubContent>
            <Menu.Item>General</Menu.Item>
            <Menu.Item>Notifications</Menu.Item>
          </Menu.SubContent>
        </Menu.Sub>
        <Menu.Separator />
        <Menu.Item danger>
          <Icon icon={Trash2} /> Delete
        </Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

function SelectionMenu() {
  const [showDone, setShowDone] = useState(true);
  const [sort, setSort] = useState('name');

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline">View options</Button>
      </Menu.Trigger>
      <Menu.Content align="start">
        <Menu.CheckboxItem checked={showDone} onCheckedChange={setShowDone}>
          Show completed
        </Menu.CheckboxItem>
        <Menu.Separator />
        <Menu.Label>Sort by</Menu.Label>
        <Menu.RadioGroup value={sort} onValueChange={setSort}>
          <Menu.RadioItem value="name">Name</Menu.RadioItem>
          <Menu.RadioItem value="date">Date created</Menu.RadioItem>
        </Menu.RadioGroup>
      </Menu.Content>
    </Menu.Root>
  );
}

export const WithSelection: Story = {
  render: () => <SelectionMenu />,
};
