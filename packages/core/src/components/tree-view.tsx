/**
 * TreeView Component
 * A hierarchical list that follows the WAI-ARIA tree pattern
 */
'use client'
import * as React from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '../lib/utils'

export interface TreeNodeState {
  expanded: boolean
  selected: boolean
}

export interface TreeNode {
  /** Unique across the whole tree */
  id: string
  label: React.ReactNode
  /** Text used for type-ahead when `label` is not a string */
  textValue?: string
  icon?: React.ReactNode | ((state: TreeNodeState) => React.ReactNode)
  /** An array, even an empty one, makes the node a parent */
  children?: TreeNode[]
  /** Can be focused but not selected or expanded */
  disabled?: boolean
}

export type TreeSelectionMode = 'none' | 'single' | 'multiple'

export interface TreeViewProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onSelect' | 'defaultValue' | 'children'> {
  data: TreeNode[]
  /**
   * @default "single"
   */
  selectionMode?: TreeSelectionMode
  /** Selected ids (controlled) */
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (ids: string[]) => void
  /** Expanded parent ids (controlled) */
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Called on Enter or click, for example to open a file */
  onAction?: (node: TreeNode) => void
  /** Custom label rendering */
  renderLabel?: (node: TreeNode, state: TreeNodeState) => React.ReactNode
}

interface FlatNode {
  node: TreeNode
  level: number
  /** Position among its siblings, from 1 */
  posinset: number
  setsize: number
  parentId?: string
}

function isParent(node: TreeNode) {
  return Array.isArray(node.children)
}

function textOf(node: TreeNode) {
  return (node.textValue ?? (typeof node.label === 'string' ? node.label : node.id)).toLowerCase()
}

/** Nodes in display order, skipping the children of collapsed parents */
export function flattenTree(nodes: TreeNode[], expanded: Set<string>, level = 1, parentId?: string): FlatNode[] {
  const out: FlatNode[] = []
  for (const [i, node] of nodes.entries()) {
    out.push({ node, level, parentId, posinset: i + 1, setsize: nodes.length })
    if (node.children && expanded.has(node.id)) out.push(...flattenTree(node.children, expanded, level + 1, node.id))
  }
  return out
}

function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const set = React.useCallback(
    (next: T) => {
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
    [value, onChange]
  )
  return [current, set] as const
}

/**
 * Tree view
 *
 * @example
 * ```tsx
 * <TreeView
 *   aria-label="Docs"
 *   data={[{ id: 'guides', label: 'Guides', children: [{ id: 'install', label: 'Installation' }] }]}
 *   defaultExpanded={['guides']}
 *   onAction={(node) => open(node.id)}
 * />
 * ```
 */
export const TreeView = React.forwardRef<HTMLUListElement, TreeViewProps>(
  (
    {
      data,
      selectionMode = 'single',
      selected: selectedProp,
      defaultSelected = [],
      onSelectedChange,
      expanded: expandedProp,
      defaultExpanded = [],
      onExpandedChange,
      onAction,
      renderLabel,
      className,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const [selectedList, setSelectedList] = useControllable(selectedProp, defaultSelected, onSelectedChange)
    const [expandedList, setExpandedList] = useControllable(expandedProp, defaultExpanded, onExpandedChange)
    const selected = React.useMemo(() => new Set(selectedList), [selectedList])
    const expanded = React.useMemo(() => new Set(expandedList), [expandedList])
    const visible = React.useMemo(() => flattenTree(data, expanded), [data, expanded])
    const index = React.useMemo(() => new Map(visible.map((f, i) => [f.node.id, i])), [visible])

    const [focusedId, setFocusedId] = React.useState<string>()
    const items = React.useRef(new Map<string, HTMLLIElement>())
    const anchor = React.useRef<string>()
    const typeahead = React.useRef({ text: '', at: 0 })

    // Exactly one item is in the tab order: the focused one if it is visible,
    // else the first selected visible item, else the first item.
    const tabbableId =
      (focusedId && index.has(focusedId) && focusedId) ||
      visible.find((f) => selected.has(f.node.id))?.node.id ||
      visible[0]?.node.id

    const focus = (id: string | undefined) => {
      if (!id) return
      setFocusedId(id)
      items.current.get(id)?.focus()
    }

    const setExpanded = (id: string, open: boolean) => {
      if (open === expanded.has(id)) return
      setExpandedList(open ? [...expandedList, id] : expandedList.filter((x) => x !== id))
    }

    const select = (id: string, mode: 'replace' | 'toggle' | 'range' = 'replace') => {
      if (selectionMode === 'none') return
      const node = visible[index.get(id) ?? -1]?.node
      if (!node || node.disabled) return
      if (selectionMode === 'single' || mode === 'replace') {
        anchor.current = id
        if (!(selected.size === 1 && selected.has(id))) setSelectedList([id])
        return
      }
      if (mode === 'toggle') {
        anchor.current = id
        setSelectedList(selected.has(id) ? selectedList.filter((x) => x !== id) : [...selectedList, id])
        return
      }
      const from = index.get(anchor.current ?? id) ?? index.get(id)!
      const to = index.get(id)!
      const [a, b] = from < to ? [from, to] : [to, from]
      setSelectedList(visible.slice(a, b + 1).filter((f) => !f.node.disabled).map((f) => f.node.id))
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented || !tabbableId) return
      const current = focusedId && index.has(focusedId) ? focusedId : tabbableId
      const i = index.get(current)!
      const flat = visible[i]
      const node = flat.node
      const multi = selectionMode === 'multiple'
      const move = (to: number) => {
        const target = visible[Math.max(0, Math.min(visible.length - 1, to))]
        if (!target) return
        focus(target.node.id)
        if (multi && event.shiftKey) select(target.node.id, 'range')
      }
      let handled = true
      switch (event.key) {
        case 'ArrowDown':
          move(i + 1)
          break
        case 'ArrowUp':
          move(i - 1)
          break
        case 'Home':
          move(0)
          break
        case 'End':
          move(visible.length - 1)
          break
        case 'ArrowRight':
          if (isParent(node) && !node.disabled) {
            if (!expanded.has(node.id)) setExpanded(node.id, true)
            else if (node.children!.length) move(i + 1)
          }
          break
        case 'ArrowLeft':
          if (isParent(node) && expanded.has(node.id)) setExpanded(node.id, false)
          else if (flat.parentId) focus(flat.parentId)
          break
        case 'Enter':
          if (isParent(node) && !node.disabled) setExpanded(node.id, !expanded.has(node.id))
          select(node.id, multi && (event.ctrlKey || event.metaKey) ? 'toggle' : 'replace')
          if (!node.disabled) onAction?.(node)
          break
        case ' ':
          select(node.id, multi ? (event.shiftKey ? 'range' : 'toggle') : 'replace')
          break
        case '*': {
          // Expand every sibling of the focused node
          const siblings = visible.filter((f) => f.parentId === flat.parentId && isParent(f.node) && !f.node.disabled)
          setExpandedList([...new Set([...expandedList, ...siblings.map((f) => f.node.id)])])
          break
        }
        default:
          if (multi && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
            setSelectedList(visible.filter((f) => !f.node.disabled).map((f) => f.node.id))
          } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
            const now = Date.now()
            const t = typeahead.current
            t.text = now - t.at > 500 ? event.key.toLowerCase() : t.text + event.key.toLowerCase()
            t.at = now
            // Typing the same letter again cycles through the items that start with it
            const search = /^(.)\1*$/.test(t.text) ? t.text[0] : t.text
            const start = search.length === 1 ? i + 1 : i
            const order = [...visible.slice(start), ...visible.slice(0, start)]
            const match = order.find((f) => textOf(f.node).startsWith(search))
            if (match) focus(match.node.id)
          } else {
            handled = false
          }
      }
      if (handled) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    // Items render as one flat list. aria-level, aria-posinset and aria-setsize
    // carry the structure, so each item's accessible name is just its own label.
    const renderItem = ({ node, level, posinset, setsize }: FlatNode) => {
      const parent = isParent(node)
      const open = parent && expanded.has(node.id)
      const isSelected = selected.has(node.id)
      const state = { expanded: open, selected: isSelected }
      const icon = typeof node.icon === 'function' ? node.icon(state) : node.icon
      return (
        <li
          key={node.id}
          ref={(el) => {
            if (el) items.current.set(node.id, el)
            else items.current.delete(node.id)
          }}
          role="treeitem"
          aria-level={level}
          aria-setsize={setsize}
          aria-posinset={posinset}
          aria-expanded={parent ? open : undefined}
          aria-selected={selectionMode === 'none' ? undefined : isSelected}
          aria-disabled={node.disabled || undefined}
          data-selected={isSelected || undefined}
          tabIndex={node.id === tabbableId ? 0 : -1}
          onFocus={() => setFocusedId(node.id)}
          onClick={(e) => {
            focus(node.id)
            if (node.disabled) return
            if (parent) setExpanded(node.id, !open)
            const multi = selectionMode === 'multiple'
            select(node.id, multi && e.shiftKey ? 'range' : multi && (e.ctrlKey || e.metaKey) ? 'toggle' : 'replace')
            onAction?.(node)
          }}
          className={cn(
            'flex h-8 cursor-default select-none items-center gap-1.5 rounded-md pr-2 text-sm outline-hidden transition-colors',
            'hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring',
            isSelected && 'bg-accent font-medium text-accent-foreground',
            node.disabled && 'cursor-not-allowed opacity-50 hover:bg-transparent'
          )}
          style={{ paddingLeft: `${(level - 1) * 1.25 + 0.25}rem` }}
        >
          {parent ? (
            <ChevronRight
              className={cn('h-4 w-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-90')}
              aria-hidden="true"
            />
          ) : (
            <span className="w-4 shrink-0" aria-hidden="true" />
          )}
          {icon && (
            <span className="flex shrink-0 items-center text-muted-foreground [&_svg]:h-4 [&_svg]:w-4" aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="truncate">{renderLabel ? renderLabel(node, state) : node.label}</span>
        </li>
      )
    }

    return (
      <ul
        ref={ref}
        role="tree"
        aria-multiselectable={selectionMode === 'multiple' || undefined}
        className={cn('w-full space-y-px', className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {visible.map(renderItem)}
      </ul>
    )
  }
)
TreeView.displayName = 'TreeView'
