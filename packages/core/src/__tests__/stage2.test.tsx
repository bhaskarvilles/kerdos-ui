import * as React from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { File, FileCode, FileImage, FileJson } from 'lucide-react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  Attachment,
  Attachments,
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
  Checkpoint,
  Confirmation,
  FileTree,
  InlineCitation,
  ModelSelector,
  Plan,
  PlanContent,
  PlanHeader,
  PlanStep,
  Shimmer,
  Source,
  Sources,
  SourcesContent,
  SourcesTrigger,
  Terminal,
  TokenUsage,
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
  TreeView,
  fileIcon,
  flattenTree,
  formatTokens,
  formatToolValue,
  parseAnsi,
  sourceHost,
  stripAnsi,
  toTreeNodes,
  type ConfirmationState,
  type TreeNode,
} from '../index'

beforeEach(() => {
  window.HTMLElement.prototype.scrollIntoView = vi.fn()
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('ResizeObserver', Observer)
})

describe('Tool', () => {
  it('shows the name and status, and reveals input and output', async () => {
    const user = userEvent.setup()
    render(
      <Tool state="completed">
        <ToolHeader name="search_docs" />
        <ToolContent>
          <ToolInput input={{ query: 'dark mode' }} />
          <ToolOutput output={{ hits: 2 }} />
        </ToolContent>
      </Tool>
    )
    const trigger = screen.getByRole('button', { name: /search_docs/ })
    expect(trigger).toHaveTextContent('Completed')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(screen.getByText(/"query": "dark mode"/)).toBeInTheDocument()
    expect(screen.getByText('Result')).toBeInTheDocument()
  })

  it('shows errors as an alert and hides an empty output', () => {
    const { rerender } = render(
      <Tool state="error" defaultOpen>
        <ToolHeader name="run" />
        <ToolContent>
          <ToolOutput errorText="Permission denied" />
        </ToolContent>
      </Tool>
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Permission denied')
    rerender(
      <Tool state="running" defaultOpen>
        <ToolHeader name="run" />
        <ToolContent>
          <ToolOutput />
        </ToolContent>
      </Tool>
    )
    expect(screen.queryByText('Result')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /run/ })).toHaveTextContent('Running')
  })

  it('formats values', () => {
    expect(formatToolValue('plain')).toBe('plain')
    expect(formatToolValue({ a: 1 })).toBe('{\n  "a": 1\n}')
    expect(formatToolValue(undefined)).toBe('')
    const cyclic: Record<string, unknown> = {}
    cyclic.self = cyclic
    expect(formatToolValue(cyclic)).toBe('[object Object]')
  })
})

describe('Plan', () => {
  it('counts finished steps and announces each status', () => {
    render(
      <Plan defaultOpen>
        <PlanHeader title="Add dark mode" description="Three steps" />
        <PlanContent>
          <PlanStep status="done">Add ThemeScript</PlanStep>
          <PlanStep status="skipped">Write tests</PlanStep>
          <PlanStep status="in-progress">Wrap the app</PlanStep>
          <PlanStep>Add a toggle</PlanStep>
        </PlanContent>
      </Plan>
    )
    expect(screen.getByRole('button', { name: /Add dark mode/ })).toHaveTextContent('2 of 4')
    const steps = screen.getAllByRole('listitem')
    expect(steps.map((s) => s.textContent)).toEqual([
      'Add ThemeScript, done',
      'Write tests, skipped',
      'Wrap the app, in progress',
      'Add a toggle, pending',
    ])
  })
})

describe('ChainOfThought', () => {
  it('lists steps with their status', async () => {
    const user = userEvent.setup()
    render(
      <ChainOfThought>
        <ChainOfThoughtHeader />
        <ChainOfThoughtContent>
          <ChainOfThoughtStep label="Searching" status="complete">
            <ChainOfThoughtSearchResults results={['theming', 'dark-mode']} />
          </ChainOfThoughtStep>
          <ChainOfThoughtStep label="Writing" status="active" />
        </ChainOfThoughtContent>
      </ChainOfThought>
    )
    await user.click(screen.getByRole('button', { name: 'Chain of thought' }))
    expect(screen.getByText('Searching').textContent).toBe('Searching, done')
    expect(screen.getByText('Writing').textContent).toBe('Writing, in progress')
    expect(screen.getByText('dark-mode')).toBeInTheDocument()
  })
})

describe('Sources and InlineCitation', () => {
  it('reads host names', () => {
    expect(sourceHost('https://www.example.com/a?b')).toBe('example.com')
    expect(sourceHost('not a url')).toBe('not a url')
  })

  it('collapses a list of sources that open in new tabs', async () => {
    const user = userEvent.setup()
    render(
      <Sources>
        <SourcesTrigger count={2} />
        <SourcesContent>
          <Source href="https://ui.kerdos.in/docs" title="Docs" />
          <Source href="https://github.com/x" />
        </SourcesContent>
      </Sources>
    )
    await user.click(screen.getByRole('button', { name: 'Used 2 sources' }))
    const link = screen.getByRole('link', { name: /Docs/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
    expect(screen.getByRole('link', { name: /github.com/ })).toBeInTheDocument()
  })

  it('opens a popover of citations from a keyboard-reachable chip', async () => {
    const user = userEvent.setup()
    render(
      <p>
        <InlineCitation
          sources={[
            { href: 'https://ui.kerdos.in/docs/theming', title: 'Theming', description: 'CSS variables' },
            { href: 'https://tailwindcss.com/docs' },
          ]}
        >
          Themes are CSS variables
        </InlineCitation>
      </p>
    )
    // The visible text is part of the name, as WCAG 2.5.3 requires
    const chip = screen.getByRole('button', { name: 'Sources: ui.kerdos.in +1' })
    chip.focus()
    await user.keyboard('{Enter}')
    expect(await screen.findByRole('link', { name: /Theming/ })).toHaveAttribute('href', 'https://ui.kerdos.in/docs/theming')
    expect(screen.getByText('CSS variables')).toBeInTheDocument()
  })

  it('renders only the text when there are no sources', () => {
    render(<InlineCitation sources={[]}>Plain</InlineCitation>)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})

describe('Confirmation', () => {
  function Harness({ onApprove }: { onApprove: () => void }) {
    const [state, setState] = React.useState<ConfirmationState>('pending')
    return (
      <Confirmation
        title="Delete 3 files?"
        description="rm build/*.js"
        state={state}
        onApprove={() => {
          onApprove()
          setState('approved')
        }}
        onReject={() => setState('rejected')}
      />
    )
  }

  it('is a labelled group whose decision is announced and focused', async () => {
    const user = userEvent.setup()
    const onApprove = vi.fn()
    render(<Harness onApprove={onApprove} />)
    const group = screen.getByRole('group', { name: 'Delete 3 files?' })
    expect(group).toHaveAccessibleDescription('rm build/*.js')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    await user.click(screen.getByRole('button', { name: 'Approve' }))
    expect(onApprove).toHaveBeenCalledOnce()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Approved')
    expect(screen.getByRole('status')).toHaveFocus()
  })
})

describe('TokenUsage', () => {
  it('summarises usage on the trigger and details it in a popover', async () => {
    const user = userEvent.setup()
    render(
      <TokenUsage used={150_000} max={200_000} breakdown={{ input: 120_000, output: 30_000 }} cost={0.5} model="Sonnet" locale="en-US" />
    )
    const trigger = screen.getByRole('button', { name: 'Context used: 75%, 150K of 200K tokens' })
    expect(trigger).toHaveTextContent('75%')
    await user.click(trigger)
    const meter = await screen.findByRole('meter', { name: 'Context used' })
    expect(meter).toHaveAttribute('aria-valuenow', '150000')
    expect(meter).toHaveAttribute('aria-valuetext', '150K of 200K tokens')
    expect(screen.getByText('Sonnet')).toBeInTheDocument()
    expect(screen.getByText('$0.50')).toBeInTheDocument()
    expect(screen.getByText('Input').nextSibling).toHaveTextContent('120K')
  })

  it('clamps and handles a zero window', () => {
    render(<TokenUsage used={10} max={0} />)
    expect(screen.getByRole('button')).toHaveTextContent('0%')
    expect(formatTokens(1234, 'en-US')).toBe('1.2K')
  })
})

describe('ModelSelector', () => {
  const models = [
    { id: 'sonnet', name: 'Claude Sonnet', provider: 'Anthropic', contextWindow: 200_000, tags: ['Vision'] },
    { id: 'haiku', name: 'Claude Haiku', provider: 'Anthropic' },
    { id: 'mini', name: 'GPT mini', provider: 'OpenAI', description: 'Fast' },
  ]

  it('groups models by provider and selects one', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<ModelSelector models={models} defaultValue="sonnet" onValueChange={onValueChange} />)
    const trigger = screen.getByRole('combobox', { name: 'Model: Claude Sonnet' })
    await user.click(trigger)
    expect(screen.getByText('Anthropic')).toBeInTheDocument()
    expect(screen.getByText('OpenAI')).toBeInTheDocument()
    expect(screen.getByText('200K context')).toBeInTheDocument()
    await user.type(screen.getByPlaceholderText('Search models...'), 'gpt')
    expect(screen.queryByText('Claude Haiku')).not.toBeInTheDocument()
    await user.click(screen.getByRole('option', { name: /GPT mini/ }))
    expect(onValueChange).toHaveBeenCalledWith('mini')
    expect(screen.getByRole('combobox', { name: 'Model: GPT mini' })).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Terminal', () => {
  it('parses ANSI colors, weights and resets', () => {
    expect(parseAnsi('\u001b[32mok\u001b[0m done')).toEqual([
      { text: 'ok', className: 'text-green-400' },
      { text: ' done', className: undefined },
    ])
    expect(parseAnsi('\u001b[1;31mERR\u001b[22m!')).toEqual([
      { text: 'ERR', className: 'text-red-400 font-bold' },
      { text: '!', className: 'text-red-400' },
    ])
    expect(parseAnsi('\u001b[2K\u001b[1Gline')).toEqual([{ text: 'line', className: undefined }])
    expect(stripAnsi('\u001b[33mwarn\u001b[39m')).toBe('warn')
  })

  it('renders output in a focusable, labelled log', () => {
    const onClear = vi.fn()
    render(<Terminal title="pnpm test" output={'\u001b[32m✓\u001b[0m 3 passed'} isRunning onClear={onClear} />)
    const log = screen.getByRole('log', { name: 'pnpm test output' })
    expect(log).toHaveAttribute('tabindex', '0')
    expect(log).toHaveAttribute('aria-busy', 'true')
    expect(log).toHaveTextContent('✓ 3 passed')
    expect(within(log).getByText('✓')).toHaveClass('text-green-400')
    expect(screen.getByText('Running')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Clear output' }))
    expect(onClear).toHaveBeenCalled()
  })
})

describe('Attachment', () => {
  it('shows name, size and a named remove button, and previews images', () => {
    const onRemove = vi.fn()
    render(
      <Attachments>
        <Attachment file={{ id: '1', name: 'report.pdf', size: 1_572_864 }} onRemove={onRemove} />
        <Attachment file={{ id: '2', name: 'shot.png', type: 'image/png', url: 'blob:x' }} />
        <Attachment file={{ id: '3', name: 'big.zip' }} error="Too large" />
      </Attachments>
    )
    expect(screen.getByRole('list', { name: 'Attachments' })).toBeInTheDocument()
    expect(screen.getByText('1.5 MB')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Remove report.pdf' }))
    expect(onRemove).toHaveBeenCalled()
    expect(document.querySelector('img')).toHaveAttribute('src', 'blob:x')
    expect(screen.getByText('Too large')).toHaveClass('text-destructive')
  })
})

describe('Checkpoint and Shimmer', () => {
  it('restores a checkpoint', () => {
    const onRestore = vi.fn()
    render(<Checkpoint label="10:42" onRestore={onRestore} />)
    expect(screen.getByText('10:42')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Restore checkpoint' }))
    expect(onRestore).toHaveBeenCalled()
  })

  it('renders shimmer text with reduced-motion fallbacks', () => {
    render(<Shimmer duration={3}>Thinking...</Shimmer>)
    const el = screen.getByText('Thinking...')
    expect(el).toHaveClass('animate-shimmer', 'motion-reduce:animate-none')
    expect(el).toHaveStyle({ animationDuration: '3s' })
  })
})

const tree: TreeNode[] = [
  {
    id: 'docs',
    label: 'Docs',
    children: [
      { id: 'install', label: 'Installation' },
      { id: 'theming', label: 'Theming' },
    ],
  },
  { id: 'components', label: 'Components', children: [{ id: 'button', label: 'Button' }] },
  { id: 'blocks', label: 'Blocks' },
  { id: 'old', label: 'Archive', disabled: true },
]

function items() {
  return screen.getAllByRole('treeitem')
}
function item(name: string) {
  return screen.getByRole('treeitem', { name })
}

describe('TreeView', () => {
  it('flattens only expanded branches', () => {
    expect(flattenTree(tree, new Set()).map((f) => f.node.id)).toEqual(['docs', 'components', 'blocks', 'old'])
    expect(flattenTree(tree, new Set(['docs'])).map((f) => `${f.node.id}:${f.level}`)).toEqual([
      'docs:1',
      'install:2',
      'theming:2',
      'components:1',
      'blocks:1',
      'old:1',
    ])
  })

  it('exposes tree semantics with one tab stop', () => {
    render(<TreeView aria-label="Site" data={tree} defaultExpanded={['docs']} />)
    expect(screen.getByRole('tree', { name: 'Site' })).toBeInTheDocument()
    const docs = item('Docs')
    expect(docs).toHaveAttribute('aria-expanded', 'true')
    expect(docs).toHaveAttribute('aria-level', '1')
    expect(docs).toHaveAttribute('aria-posinset', '1')
    expect(docs).toHaveAttribute('aria-setsize', '4')
    expect(item('Theming')).toHaveAttribute('aria-level', '2')
    expect(item('Theming')).toHaveAttribute('aria-posinset', '2')
    expect(item('Blocks')).not.toHaveAttribute('aria-expanded')
    expect(item('Blocks')).toHaveAttribute('aria-selected', 'false')
    expect(item('Archive')).toHaveAttribute('aria-disabled', 'true')
    // A flat list: structure comes from aria-level, so names are only the item's own label
    expect(screen.queryByRole('group')).not.toBeInTheDocument()
    expect(item('Docs')).toHaveAccessibleName('Docs')
    expect(items().filter((el) => el.tabIndex === 0)).toEqual([docs])
  })

  it('moves, expands and collapses with the arrow keys', async () => {
    const user = userEvent.setup()
    render(<TreeView aria-label="Site" data={tree} />)
    await user.tab()
    expect(item('Docs')).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(item('Docs')).toHaveAttribute('aria-expanded', 'true')
    expect(item('Docs')).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(item('Installation')).toHaveFocus()
    await user.keyboard('{ArrowDown}{ArrowDown}')
    expect(item('Components')).toHaveFocus()
    await user.keyboard('{ArrowUp}{ArrowLeft}')
    expect(item('Docs')).toHaveFocus()
    await user.keyboard('{ArrowLeft}')
    expect(item('Docs')).toHaveAttribute('aria-expanded', 'false')
    await user.keyboard('{End}')
    expect(item('Archive')).toHaveFocus()
    await user.keyboard('{Home}')
    expect(item('Docs')).toHaveFocus()
    expect(item('Docs').tabIndex).toBe(0)
  })

  it('expands all siblings with * and finds items by typing', async () => {
    const user = userEvent.setup()
    render(<TreeView aria-label="Site" data={tree} />)
    await user.tab()
    await user.keyboard('*')
    expect(item('Docs')).toHaveAttribute('aria-expanded', 'true')
    expect(item('Components')).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('b')
    expect(item('Button')).toHaveFocus()
    await user.keyboard('b')
    expect(item('Blocks')).toHaveFocus()
  })

  it('selects one item and runs onAction on Enter and click', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    const onSelectedChange = vi.fn()
    render(<TreeView aria-label="Site" data={tree} onAction={onAction} onSelectedChange={onSelectedChange} />)
    await user.click(screen.getByText('Blocks'))
    expect(item('Blocks')).toHaveAttribute('aria-selected', 'true')
    expect(onAction).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'blocks' }))
    await user.keyboard('{ArrowUp}{Enter}')
    expect(item('Components')).toHaveAttribute('aria-selected', 'true')
    expect(item('Components')).toHaveAttribute('aria-expanded', 'true')
    expect(item('Blocks')).toHaveAttribute('aria-selected', 'false')
    expect(onSelectedChange).toHaveBeenLastCalledWith(['components'])
    // Disabled items take focus but cannot be selected
    await user.keyboard('{End} ')
    expect(item('Archive')).toHaveFocus()
    expect(item('Archive')).toHaveAttribute('aria-selected', 'false')
    expect(onAction).toHaveBeenCalledTimes(2)
  })

  it('supports multiple selection with Space, Shift and Ctrl+A', async () => {
    const user = userEvent.setup()
    render(<TreeView aria-label="Site" data={tree} selectionMode="multiple" />)
    expect(screen.getByRole('tree')).toHaveAttribute('aria-multiselectable', 'true')
    await user.tab()
    await user.keyboard(' {ArrowDown} ')
    expect(item('Docs')).toHaveAttribute('aria-selected', 'true')
    expect(item('Components')).toHaveAttribute('aria-selected', 'true')
    await user.keyboard(' ')
    expect(item('Components')).toHaveAttribute('aria-selected', 'false')
    await user.keyboard('{Shift>}{ArrowDown}{/Shift}')
    expect(item('Components')).toHaveAttribute('aria-selected', 'true')
    expect(item('Blocks')).toHaveAttribute('aria-selected', 'true')
    await user.keyboard('{Control>}a{/Control}')
    expect(items().filter((el) => el.getAttribute('aria-selected') === 'true')).toHaveLength(3)
  })

  it('has no aria-selected when selection is off, and respects controlled props', async () => {
    const user = userEvent.setup()
    const onExpandedChange = vi.fn()
    render(<TreeView aria-label="Site" data={tree} selectionMode="none" expanded={[]} onExpandedChange={onExpandedChange} />)
    expect(item('Docs')).not.toHaveAttribute('aria-selected')
    await user.click(screen.getByText('Docs'))
    expect(onExpandedChange).toHaveBeenCalledWith(['docs'])
    expect(item('Docs')).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps a tab stop when the focused item is hidden', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<TreeView aria-label="Site" data={tree} expanded={['docs']} />)
    await user.click(screen.getByText('Theming'))
    rerender(<TreeView aria-label="Site" data={tree} expanded={[]} />)
    expect(items().filter((el) => el.tabIndex === 0)).toHaveLength(1)
  })
})

describe('FileTree', () => {
  const files = [
    { name: 'README.md' },
    { name: 'src', children: [{ name: 'app.tsx' }, { name: 'lib', children: [] }] },
    { name: 'package.json' },
  ]

  it('sorts folders first and uses paths as ids', () => {
    const nodes = toTreeNodes(files)
    expect(nodes.map((n) => n.id)).toEqual(['src', 'package.json', 'README.md'])
    expect(nodes[0].children!.map((n) => n.id)).toEqual(['src/lib', 'src/app.tsx'])
    expect(toTreeNodes(files, false).map((n) => n.id)).toEqual(['README.md', 'src', 'package.json'])
  })

  it('picks icons by extension', () => {
    expect(fileIcon('a.json')).toBe(FileJson)
    expect(fileIcon('a.TSX')).toBe(FileCode)
    expect(fileIcon('logo.svg')).toBe(FileImage)
    expect(fileIcon('Makefile')).toBe(File)
  })

  it('opens files but not folders', async () => {
    const user = userEvent.setup()
    const onFileOpen = vi.fn()
    render(<FileTree aria-label="Files" data={files} onFileOpen={onFileOpen} />)
    await user.click(screen.getByText('src'))
    expect(onFileOpen).not.toHaveBeenCalled()
    await user.click(screen.getByText('app.tsx'))
    expect(onFileOpen).toHaveBeenCalledWith('src/app.tsx')
    // An empty folder is still a folder
    expect(item('lib')).toHaveAttribute('aria-expanded', 'false')
  })
})
