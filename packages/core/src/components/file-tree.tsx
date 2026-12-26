/**
 * FileTree Component
 * A file explorer built on TreeView, with folder and file-type icons
 */
'use client'
import * as React from 'react'
import { File, FileCode, FileImage, FileJson, FileText, Folder, FolderOpen } from 'lucide-react'
import { TreeView, type TreeNode, type TreeViewProps } from './tree-view'

export interface FileTreeNode {
  name: string
  /** Present (even empty) for folders */
  children?: FileTreeNode[]
  disabled?: boolean
}

export interface FileTreeProps extends Omit<TreeViewProps, 'data' | 'onAction' | 'renderLabel'> {
  /** Files and folders. Ids are slash-separated paths, such as "src/app/page.tsx". */
  data: FileTreeNode[]
  /**
   * List folders before files, each alphabetically
   * @default true
   */
  sortFoldersFirst?: boolean
  /** Called with the path when a file (not a folder) is opened */
  onFileOpen?: (path: string) => void
}

const codeExt = new Set(['ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'css', 'html', 'py', 'go', 'rs', 'java', 'sh', 'yml', 'yaml', 'toml', 'vue', 'svelte'])
const imageExt = new Set(['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'avif', 'ico'])
const textExt = new Set(['md', 'mdx', 'txt', 'rst'])

/** The icon for a file name */
export function fileIcon(name: string): React.ElementType {
  const ext = name.includes('.') ? name.split('.').pop()!.toLowerCase() : ''
  if (ext === 'json') return FileJson
  if (codeExt.has(ext)) return FileCode
  if (imageExt.has(ext)) return FileImage
  if (textExt.has(ext)) return FileText
  return File
}

function sortNodes(nodes: FileTreeNode[]) {
  return [...nodes].sort((a, b) => {
    const folder = Number(Array.isArray(b.children)) - Number(Array.isArray(a.children))
    return folder || a.name.localeCompare(b.name)
  })
}

/** Convert file nodes to tree nodes with path ids */
export function toTreeNodes(nodes: FileTreeNode[], sort = true, parent = ''): TreeNode[] {
  return (sort ? sortNodes(nodes) : nodes).map((node) => {
    const id = parent ? `${parent}/${node.name}` : node.name
    if (Array.isArray(node.children)) {
      return {
        id,
        label: node.name,
        disabled: node.disabled,
        icon: ({ expanded }) => (expanded ? <FolderOpen /> : <Folder />),
        children: toTreeNodes(node.children, sort, id),
      }
    }
    const Icon = fileIcon(node.name)
    return { id, label: node.name, disabled: node.disabled, icon: <Icon /> }
  })
}

/**
 * File tree
 *
 * @example
 * ```tsx
 * <FileTree
 *   aria-label="Project files"
 *   data={[{ name: 'src', children: [{ name: 'app.tsx' }] }, { name: 'package.json' }]}
 *   defaultExpanded={['src']}
 *   onFileOpen={(path) => openFile(path)}
 * />
 * ```
 */
export const FileTree = React.forwardRef<HTMLUListElement, FileTreeProps>(
  ({ data, sortFoldersFirst = true, onFileOpen, className, ...props }, ref) => {
    const nodes = React.useMemo(() => toTreeNodes(data, sortFoldersFirst), [data, sortFoldersFirst])
    return (
      <TreeView
        ref={ref}
        data={nodes}
        className={className}
        onAction={(node) => {
          if (!node.children) onFileOpen?.(node.id)
        }}
        {...props}
      />
    )
  }
)
FileTree.displayName = 'FileTree'
