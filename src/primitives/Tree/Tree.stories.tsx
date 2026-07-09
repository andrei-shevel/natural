import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../../blocks/Icon';
import { FileCode, FileText, Folder, FolderOpen, ImageIcon } from '../../icons';
import { Tree } from './Tree';

const meta = {
  title: 'Primitives/Tree',
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <Tree.Root aria-label="Documentation" defaultExpanded={['getting-started']}>
        <Tree.Item value="getting-started" label="Getting started">
          <Tree.Item value="installation" label="Installation" />
          <Tree.Item value="theming" label="Theming" />
        </Tree.Item>
        <Tree.Item value="components" label="Components">
          <Tree.Item value="button" label="Button" />
          <Tree.Item value="dialog" label="Dialog" />
          <Tree.Item value="menu" label="Menu" />
        </Tree.Item>
        <Tree.Item value="changelog" label="Changelog" />
      </Tree.Root>
    </div>
  ),
};

function FileExplorer() {
  const [expanded, setExpanded] = useState<string[]>(['src', 'src/primitives']);
  const [selected, setSelected] = useState<string | null>('src/index.ts');

  const folder = (value: string) => <Icon icon={expanded.includes(value) ? FolderOpen : Folder} />;

  return (
    <div style={{ width: 260 }}>
      <Tree.Root
        aria-label="Files"
        expanded={expanded}
        onExpandedChange={setExpanded}
        selected={selected}
        onSelectedChange={setSelected}
      >
        <Tree.Item value="src" label={<>{folder('src')} src</>}>
          <Tree.Item value="src/primitives" label={<>{folder('src/primitives')} primitives</>}>
            <Tree.Item
              value="src/primitives/Button.tsx"
              label={
                <>
                  <Icon icon={FileCode} /> Button.tsx
                </>
              }
            />
            <Tree.Item
              value="src/primitives/Dialog.tsx"
              label={
                <>
                  <Icon icon={FileCode} /> Dialog.tsx
                </>
              }
            />
          </Tree.Item>
          <Tree.Item value="src/assets" label={<>{folder('src/assets')} assets</>}>
            <Tree.Item
              value="src/assets/logo.svg"
              label={
                <>
                  <Icon icon={ImageIcon} /> logo.svg
                </>
              }
            />
          </Tree.Item>
          <Tree.Item
            value="src/index.ts"
            label={
              <>
                <Icon icon={FileCode} /> index.ts
              </>
            }
          />
        </Tree.Item>
        <Tree.Item
          value="README.md"
          label={
            <>
              <Icon icon={FileText} /> README.md
            </>
          }
        />
      </Tree.Root>
      <p style={{ marginTop: 16, color: 'var(--text-muted)', fontSize: 'var(--text-meta-size)' }}>
        Selected: {selected ?? 'none'}
        <br />
        ⌘/⌥-click an expanded folder to collapse it and everything inside.
      </p>
    </div>
  );
}

export const FileStructure: Story = {
  render: () => <FileExplorer />,
};
