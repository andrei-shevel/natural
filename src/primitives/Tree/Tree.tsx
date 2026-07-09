import {
  Children,
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  CSSProperties,
  FocusEvent,
  ForwardedRef,
  HTMLAttributes,
  KeyboardEvent,
  LiHTMLAttributes,
  MouseEvent,
  ReactNode,
} from 'react';
import cx from 'clsx';

import { ChevronRight } from '../../icons';
import { Icon } from '../../blocks/Icon';

import styles from './Tree.module.scss';

// Generic tree view implementing the WAI-ARIA treeview pattern with a roving
// tabindex: single selection, expand/collapse, full keyboard navigation
// (arrows, Home/End, Enter/Space, typeahead). Domain-agnostic by design —
// file-explorer concerns (per-type icons, sort order, rename…) belong in the
// consumer, which maps its data onto `Tree.Item` nesting. An item with
// children is a branch; collapsed branches unmount their children.
// Modifier-click (⌘/⌥/Ctrl) on an expanded branch collapses it together with
// all expanded descendants, without changing the selection. The recursive
// counterpart (expand-all) is deliberately absent: collapsed subtrees are
// unmounted, so their values are unknowable here.

type TreeContextValue = {
  selected: string | null;
  select: (value: string) => void;
  expanded: readonly string[];
  toggleExpanded: (value: string) => void;
  collapseDeep: (value: string) => void;
  focused: string | null;
  setFocused: (value: string) => void;
};

const TreeContext = createContext<TreeContextValue | null>(null);
const DepthContext = createContext(0);

function assignRef<T>(ref: ForwardedRef<T>, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) ref.current = node;
}

// ⌥ matches the VS Code gesture; ⌘/Ctrl cover the platform-natural reflexes.
function isRecursiveCollapse(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.altKey;
}

export type TreeRootProps = HTMLAttributes<HTMLUListElement> & {
  /** Controlled selected item value. */
  selected?: string | null;
  defaultSelected?: string | null;
  onSelectedChange?: (value: string) => void;
  /** Controlled list of expanded branch values. */
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (values: string[]) => void;
};

const Root = forwardRef<HTMLUListElement, TreeRootProps>(function TreeRoot(
  {
    selected: selectedProp,
    defaultSelected = null,
    onSelectedChange,
    expanded: expandedProp,
    defaultExpanded = [],
    onExpandedChange,
    className,
    onKeyDown,
    children,
    ...rest
  },
  ref,
) {
  const rootRef = useRef<HTMLUListElement | null>(null);
  const typeaheadRef = useRef({ buffer: '', timer: 0 });

  const [internalSelected, setInternalSelected] = useState(defaultSelected);
  const selected = selectedProp !== undefined ? selectedProp : internalSelected;
  const select = useCallback(
    (value: string) => {
      if (selectedProp === undefined) setInternalSelected(value);
      onSelectedChange?.(value);
    },
    [selectedProp, onSelectedChange],
  );

  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const expanded = expandedProp !== undefined ? expandedProp : internalExpanded;
  const toggleExpanded = useCallback(
    (value: string) => {
      const next = expanded.includes(value)
        ? expanded.filter((v) => v !== value)
        : [...expanded, value];
      if (expandedProp === undefined) setInternalExpanded(next);
      onExpandedChange?.(next);
    },
    [expanded, expandedProp, onExpandedChange],
  );

  // Collapses a branch and every expanded branch inside it in one state
  // update. Only rendered descendants can be expanded, so the DOM query is
  // exhaustive.
  const collapseDeep = useCallback(
    (value: string) => {
      const item = rootRef.current?.querySelector<HTMLElement>(
        `[data-tree-value="${CSS.escape(value)}"]`,
      );
      if (!item) return;
      const remove = new Set([value]);
      for (const el of item.querySelectorAll<HTMLElement>(
        '[role="treeitem"][aria-expanded="true"]',
      )) {
        if (el.dataset.treeValue !== undefined) remove.add(el.dataset.treeValue);
      }
      const next = expanded.filter((v) => !remove.has(v));
      if (next.length === expanded.length) return;
      if (expandedProp === undefined) setInternalExpanded(next);
      onExpandedChange?.(next);
    },
    [expanded, expandedProp, onExpandedChange],
  );

  const [focused, setFocused] = useState<string | null>(null);

  // Roving tabindex needs exactly one tabbable item. Whenever the focused
  // value no longer maps to a rendered item (initial mount, collapse of an
  // ancestor, subtree removal), fall back to the selected item, else the
  // first item. Collapsed branches unmount their children, so every rendered
  // treeitem is visible.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[role="treeitem"]'));
    if (focused !== null && items.some((el) => el.dataset.treeValue === focused)) return;
    const fallback = items.find((el) => el.dataset.treeValue === selected) ?? items[0];
    const next = fallback?.dataset.treeValue ?? null;
    if (next !== focused) setFocused(next);
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const root = rootRef.current;
    const item = (event.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
    if (!root || !item) return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[role="treeitem"]'));
    const index = items.indexOf(item);
    const value = item.dataset.treeValue ?? '';
    // null → leaf; 'true'/'false' → expanded/collapsed branch.
    const expandedAttr = item.getAttribute('aria-expanded');

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        items[index + 1]?.focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        items[index - 1]?.focus();
        break;
      case 'ArrowRight':
        event.preventDefault();
        if (expandedAttr === 'false') toggleExpanded(value);
        else if (expandedAttr === 'true')
          item.querySelector<HTMLElement>('[role="treeitem"]')?.focus();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        if (expandedAttr === 'true') toggleExpanded(value);
        else item.parentElement?.closest<HTMLElement>('[role="treeitem"]')?.focus();
        break;
      case 'Home':
        event.preventDefault();
        items[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        items[items.length - 1]?.focus();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        select(value);
        if (expandedAttr !== null) toggleExpanded(value);
        break;
      default: {
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
        const typeahead = typeaheadRef.current;
        window.clearTimeout(typeahead.timer);
        typeahead.buffer += event.key.toLowerCase();
        typeahead.timer = window.setTimeout(() => {
          typeahead.buffer = '';
        }, 600);
        for (let offset = 1; offset <= items.length; offset += 1) {
          const candidate = items[(index + offset) % items.length];
          const text = candidate.querySelector(':scope > [data-tree-row]')?.textContent ?? '';
          if (text.trim().toLowerCase().startsWith(typeahead.buffer)) {
            candidate.focus();
            break;
          }
        }
      }
    }
  };

  const context = useMemo<TreeContextValue>(
    () => ({ selected, select, expanded, toggleExpanded, collapseDeep, focused, setFocused }),
    [selected, select, expanded, toggleExpanded, collapseDeep, focused],
  );

  return (
    <ul
      ref={(node) => {
        rootRef.current = node;
        assignRef(ref, node);
      }}
      role="tree"
      className={cx(styles.root, className)}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      <TreeContext.Provider value={context}>{children}</TreeContext.Provider>
    </ul>
  );
});

export type TreeItemProps = Omit<LiHTMLAttributes<HTMLLIElement>, 'value'> & {
  /** Unique value identifying this item for selection/expansion state. */
  value: string;
  /** Row content. Child `Tree.Item`s go in `children` and make this a branch. */
  label: ReactNode;
  children?: ReactNode;
};

const Item = forwardRef<HTMLLIElement, TreeItemProps>(function TreeItem(
  { value, label, className, children, onFocus, ...rest },
  ref,
) {
  const context = useContext(TreeContext);
  if (!context) throw new Error('Tree.Item must be used within Tree.Root');
  const { selected, select, expanded, toggleExpanded, collapseDeep, focused, setFocused } = context;
  const depth = useContext(DepthContext);
  const liRef = useRef<HTMLLIElement | null>(null);

  const isBranch = Children.toArray(children).length > 0;
  const isSelected = selected === value;
  const isExpanded = isBranch && expanded.includes(value);

  const handleRowClick = (event: MouseEvent<HTMLDivElement>) => {
    if (isRecursiveCollapse(event) && isExpanded) {
      collapseDeep(value);
    } else {
      select(value);
      if (isBranch) toggleExpanded(value);
    }
    liRef.current?.focus();
  };

  const handleCaretClick = (event: MouseEvent<HTMLSpanElement>) => {
    event.stopPropagation();
    if (isRecursiveCollapse(event) && isExpanded) collapseDeep(value);
    else toggleExpanded(value);
    liRef.current?.focus();
  };

  const handleFocus = (event: FocusEvent<HTMLLIElement>) => {
    onFocus?.(event);
    // Focus events from nested items bubble here — only track our own.
    if (event.target === event.currentTarget) setFocused(value);
  };

  return (
    <li
      ref={(node) => {
        liRef.current = node;
        assignRef(ref, node);
      }}
      role="treeitem"
      aria-level={depth + 1}
      aria-selected={isSelected}
      aria-expanded={isBranch ? isExpanded : undefined}
      tabIndex={focused === value ? 0 : -1}
      data-tree-value={value}
      className={cx(styles.item, className)}
      onFocus={handleFocus}
      {...rest}
    >
      <div
        data-tree-row=""
        className={cx(styles.row, isSelected && styles['row-selected'])}
        style={{ '--tree-depth': depth } as CSSProperties}
        onClick={handleRowClick}
      >
        <span
          className={cx(styles.caret, isExpanded && styles['caret-expanded'])}
          aria-hidden="true"
          onClick={isBranch ? handleCaretClick : undefined}
        >
          {isBranch ? <Icon icon={ChevronRight} size={14} /> : null}
        </span>
        <span className={styles.label}>{label}</span>
      </div>
      {isExpanded ? (
        <ul role="group" className={styles.group}>
          <DepthContext.Provider value={depth + 1}>{children}</DepthContext.Provider>
        </ul>
      ) : null}
    </li>
  );
});

export const Tree = {
  Root,
  Item,
};
