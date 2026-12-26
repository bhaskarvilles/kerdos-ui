import type { ComponentDoc } from './types'

const className = {
  name: 'className',
  type: 'string',
  description: 'Additional classes merged with the defaults using cn().',
}

export const agents: ComponentDoc[] = [
  {
    slug: 'tool',
    title: 'Tool',
    description: "A model's tool call: its name and status, with the arguments and result in a collapsible panel.",
    category: 'AI',
    isNew: true,
    examples: [{ name: 'tool-demo' }],
    usage: {
      import: `import { Tool, ToolContent, ToolHeader, ToolInput, ToolOutput } from '@kerdosui/react'`,
      code: `<Tool state={part.state}>
  <ToolHeader name={part.toolName} />
  <ToolContent>
    <ToolInput input={part.input} />
    <ToolOutput output={part.output} errorText={part.errorText} />
  </ToolContent>
</Tool>`,
    },
    api: [
      { name: 'Tool', description: 'A Radix Collapsible, so open, defaultOpen and onOpenChange work.', props: [
        { name: 'state', type: '"pending" | "running" | "awaiting-approval" | "completed" | "error" | "denied"', default: '"pending"', description: 'Shown as an icon and label in the header.' },
        className,
      ] },
      { name: 'ToolHeader', props: [
        { name: 'name', type: 'string', description: 'The tool name, shown in a monospace font.' },
        { name: 'icon', type: 'ReactNode', description: 'Replaces the wrench icon.' },
      ] },
      { name: 'ToolInput', props: [
        { name: 'input', type: 'unknown', description: 'Arguments. Objects are printed as JSON.' },
        { name: 'label', type: 'string', default: '"Parameters"', description: 'Section heading.' },
      ] },
      { name: 'ToolOutput', description: 'Renders nothing until there is an output or an error.', props: [
        { name: 'output', type: 'unknown', description: 'The result. Objects are printed as JSON; React elements render as they are.' },
        { name: 'errorText', type: 'string', description: 'Shown instead of the output, as an alert.' },
      ] },
      { name: 'ToolStatus', description: 'The status icon and label on their own.', props: [{ name: 'state', type: 'ToolState', description: 'Status to show.' }] },
    ],
    accessibility: [
      'The header is a button with aria-expanded. Its name includes the tool name and status, for example "search_docs Completed".',
      'Errors use role="alert", so they are announced when they appear.',
    ],
  },
  {
    slug: 'plan',
    title: 'Plan',
    description: 'The steps an agent intends to take, as a checklist with a "2 of 5" count.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'plan-demo' }],
    usage: {
      import: `import { Plan, PlanContent, PlanHeader, PlanStep } from '@kerdosui/react'`,
      code: `<Plan defaultOpen isStreaming={streaming}>
  <PlanHeader title="Add dark mode" description="Three files change." />
  <PlanContent>
    <PlanStep status="done">Add ThemeScript to the layout</PlanStep>
    <PlanStep status="in-progress">Wrap the app in KerdosProvider</PlanStep>
    <PlanStep>Add a ThemeToggle</PlanStep>
  </PlanContent>
</Plan>`,
    },
    api: [
      { name: 'Plan', description: 'A Radix Collapsible.', props: [
        { name: 'isStreaming', type: 'boolean', default: 'false', description: 'Pulses the title while the plan is being written.' },
      ] },
      { name: 'PlanHeader', props: [
        { name: 'title', type: 'ReactNode', description: 'Plan name.' },
        { name: 'description', type: 'ReactNode', description: 'One line under the title.' },
      ] },
      { name: 'PlanStep', props: [
        { name: 'status', type: '"pending" | "in-progress" | "done" | "skipped" | "error"', default: '"pending"', description: 'Done and skipped steps count toward the progress in the header.' },
        { name: 'description', type: 'ReactNode', description: 'Detail under the step.' },
      ] },
    ],
    accessibility: [
      'Steps are an ordered list. Each one ends with its status in screen reader text, for example "Run the tests, pending".',
      'The count in the header only sees PlanStep elements placed directly inside PlanContent, including ones from an array.',
    ],
  },
  {
    slug: 'chain-of-thought',
    title: 'Chain of Thought',
    description: 'The steps a model went through, as a collapsible timeline with search results.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'chain-of-thought-demo' }],
    usage: {
      import: `import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
} from '@kerdosui/react'`,
      code: `<ChainOfThought defaultOpen>
  <ChainOfThoughtHeader />
  <ChainOfThoughtContent>
    <ChainOfThoughtStep label="Searching the docs">
      <ChainOfThoughtSearchResults results={['theming', 'dark-mode']} />
    </ChainOfThoughtStep>
    <ChainOfThoughtStep label="Writing the answer" status="active" />
  </ChainOfThoughtContent>
</ChainOfThought>`,
    },
    api: [
      { name: 'ChainOfThoughtStep', props: [
        { name: 'label', type: 'ReactNode', description: 'What the step does.' },
        { name: 'description', type: 'ReactNode', description: 'Detail under the label.' },
        { name: 'status', type: '"complete" | "active" | "pending"', default: '"complete"', description: 'Sets the icon. Active spins unless you pass your own icon.' },
        { name: 'icon', type: 'ElementType', description: 'A component such as a lucide icon.' },
      ] },
      { name: 'ChainOfThoughtSearchResults', props: [{ name: 'results', type: 'ReactNode[]', description: 'Short labels shown as chips.' }] },
    ],
    accessibility: ['Steps are an ordered list, and each label ends with its status in screen reader text.'],
  },
  {
    slug: 'sources',
    title: 'Sources',
    description: 'A collapsible "Used 3 sources" list of the pages an answer is based on.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'sources-demo' }],
    usage: {
      import: `import { Source, Sources, SourcesContent, SourcesTrigger } from '@kerdosui/react'`,
      code: `<Sources>
  <SourcesTrigger count={sources.length} />
  <SourcesContent>
    {sources.map((s) => (
      <Source key={s.href} href={s.href} title={s.title} />
    ))}
  </SourcesContent>
</Sources>`,
    },
    api: [
      { name: 'SourcesTrigger', props: [{ name: 'count', type: 'number', description: 'Shown as "Used 3 sources".' }] },
      { name: 'Source', props: [
        { name: 'href', type: 'string', description: 'Link target. Opens in a new tab with rel="noreferrer".' },
        { name: 'title', type: 'string', description: 'Link text. Defaults to the host name.' },
      ] },
    ],
    accessibility: ['Each link says "(opens in a new tab)" to screen readers.'],
  },
  {
    slug: 'inline-citation',
    registryItems: ['sources'],
    title: 'Inline Citation',
    description: 'A citation chip after a sentence that opens a list of its sources.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'inline-citation-demo' }],
    usage: {
      import: `import { InlineCitation } from '@kerdosui/react'`,
      code: `<InlineCitation sources={[{ href: 'https://ui.kerdos.in/docs/theming', title: 'Theming' }]}>
  Kerdos themes are CSS variables.
</InlineCitation>`,
    },
    api: [
      { name: 'InlineCitation', props: [
        { name: 'sources', type: '{ href: string; title?: string; description?: string }[]', description: 'The chip shows the first host name and "+N" for the rest. With none, only the text renders.' },
      ] },
    ],
    accessibility: [
      'The chip is a popover button rather than a hover card, so it works with a keyboard and on touch screens.',
      'Its accessible name lists every source, for example "Sources: Theming, Theme variables".',
    ],
  },
  {
    slug: 'confirmation',
    title: 'Confirmation',
    description: 'Ask the user to approve or reject an action an agent wants to take.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'confirmation-demo' }],
    usage: {
      import: `import { Confirmation } from '@kerdosui/react'`,
      code: `<Confirmation
  title="Run a command?"
  description={<code>pnpm add zod</code>}
  state={state}
  onApprove={() => approve(call.id)}
  onReject={() => reject(call.id)}
/>`,
    },
    api: [
      { name: 'Confirmation', props: [
        { name: 'title', type: 'ReactNode', description: 'What the agent wants to do. Names the group.' },
        { name: 'description', type: 'ReactNode', description: 'Details. Code elements inside are styled.' },
        { name: 'state', type: '"pending" | "approved" | "rejected"', default: '"pending"', description: 'Buttons show only while pending.' },
        { name: 'onApprove / onReject', type: '() => void', description: 'Called by the buttons. Update state yourself.' },
        { name: 'approveLabel / rejectLabel', type: 'string', default: '"Approve" / "Reject"', description: 'Button text.' },
        { name: 'approvedText / rejectedText', type: 'ReactNode', default: '"Approved" / "Rejected"', description: 'Shown after the decision.' },
      ] },
    ],
    accessibility: [
      'A group named by the title and described by the description.',
      'The result is a status message that is always in the page, so screen readers announce it when it changes.',
      'When a button was used, focus moves to the result after the decision, because the buttons are removed.',
    ],
  },
  {
    slug: 'token-usage',
    title: 'Token Usage',
    description: "How much of a model's context window is used, with a token breakdown and cost.",
    category: 'AI',
    isNew: true,
    examples: [{ name: 'token-usage-demo' }],
    usage: {
      import: `import { TokenUsage } from '@kerdosui/react'`,
      code: `<TokenUsage
  used={usage.totalTokens}
  max={200_000}
  breakdown={{ input: usage.inputTokens, output: usage.outputTokens }}
  cost={0.18}
  model="Claude Sonnet"
/>`,
    },
    api: [
      { name: 'TokenUsage', props: [
        { name: 'used / max', type: 'number', description: 'Tokens used and the window size. The ring turns amber at 75% and red at 90%.' },
        { name: 'breakdown', type: '{ input?, output?, reasoning?, cached? }', description: 'Rows in the popover. Only the keys you pass are shown.' },
        { name: 'cost', type: 'number', description: 'Formatted as currency.' },
        { name: 'currency', type: 'string', default: '"USD"', description: 'ISO currency code.' },
        { name: 'model', type: 'string', description: 'Popover heading.' },
        { name: 'locale', type: 'string', description: 'Locale for numbers. Defaults to the browser locale.' },
      ] },
    ],
    accessibility: [
      'The trigger is named in full, for example "Context used: 21%, 42.8K of 200K tokens".',
      'The bar in the popover is a meter with the value in words.',
    ],
  },
  {
    slug: 'model-selector',
    title: 'Model Selector',
    description: 'Pick an AI model from a searchable list grouped by provider, with context size and tags.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'model-selector-demo' }],
    usage: {
      import: `import { ModelSelector } from '@kerdosui/react'`,
      code: `<ModelSelector
  models={[
    { id: 'claude-sonnet', name: 'Claude Sonnet', provider: 'Anthropic', contextWindow: 200000 },
    { id: 'gpt-large', name: 'GPT Large', provider: 'OpenAI', tags: ['Vision'] },
  ]}
  value={model}
  onValueChange={setModel}
/>`,
    },
    api: [
      { name: 'ModelSelector', props: [
        { name: 'models', type: 'ModelOption[]', description: '{ id, name, provider?, description?, contextWindow?, tags?, disabled? }. Grouped by provider in the order given.' },
        { name: 'value / defaultValue', type: 'string', description: 'Selected model id.' },
        { name: 'onValueChange', type: '(id: string) => void', description: 'Called with the chosen id.' },
        { name: 'aria-label', type: 'string', default: '"Model"', description: 'The trigger reads as "Model: Claude Sonnet".' },
      ] },
    ],
    keyboard: [
      { keys: 'Enter / Space', description: 'Opens the list.' },
      { keys: 'Type', description: 'Filters by name, id, provider and tags.' },
      { keys: 'ArrowUp / ArrowDown', description: 'Moves through the models.' },
      { keys: 'Escape', description: 'Closes the list.' },
    ],
  },
  {
    slug: 'terminal',
    title: 'Terminal',
    description: 'Command output with ANSI colors, auto-scroll, copy and clear.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'terminal-demo' }],
    usage: {
      import: `import { Terminal } from '@kerdosui/react'`,
      code: `<Terminal title="pnpm test" output={log} isRunning={running} onClear={() => setLog('')} />`,
    },
    api: [
      { name: 'Terminal', props: [
        { name: 'output', type: 'string', description: 'Output so far. Bold, dim, italic, underline and the 16 standard colors are shown; cursor codes are dropped.' },
        { name: 'title', type: 'ReactNode', default: '"Terminal"', description: 'Title bar text, usually the command.' },
        { name: 'isRunning', type: 'boolean', default: 'false', description: 'Shows a spinner and sets aria-busy.' },
        { name: 'autoScroll', type: 'boolean', default: 'true', description: 'Follows new output unless the user has scrolled up.' },
        { name: 'onClear', type: '() => void', description: 'Shows a clear button.' },
        { name: 'maxHeight', type: 'string', default: '"20rem"', description: 'Height before the output scrolls.' },
      ] },
      { name: 'parseAnsi / stripAnsi', description: 'The helpers the component uses, exported for your own rendering.', props: [] },
    ],
    accessibility: [
      'The output is a log region that can be focused and scrolled with the keyboard.',
      'It is not a live region, so long output is not read aloud line by line. Announce the result yourself, for example with a toast.',
      'The copy button copies the text without color codes.',
    ],
  },
  {
    slug: 'attachment',
    title: 'Attachment',
    description: 'File chips for a prompt or message, with image previews, sizes, upload and error states.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'attachment-demo' }],
    usage: {
      import: `import { Attachment, Attachments } from '@kerdosui/react'`,
      code: `<Attachments>
  {files.map((file) => (
    <Attachment key={file.id} file={file} onRemove={() => remove(file.id)} />
  ))}
</Attachments>`,
    },
    api: [
      { name: 'Attachment', props: [
        { name: 'file', type: '{ id, name, type?, size?, url? }', description: 'Images with a url show a thumbnail. Other files get an icon from their type or extension.' },
        { name: 'onRemove', type: '() => void', description: 'Shows a remove button named "Remove <file name>".' },
        { name: 'uploading', type: 'boolean', default: 'false', description: 'Shows a spinner.' },
        { name: 'error', type: 'string', description: 'Shown in place of the size, in red.' },
      ] },
    ],
    accessibility: ['Attachments is a list named "Attachments". Thumbnails are decorative because the file name is next to them.'],
  },
  {
    slug: 'checkpoint',
    title: 'Checkpoint',
    description: 'A marker in a conversation that the user can roll back to.',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'checkpoint-demo' }],
    usage: {
      import: `import { Checkpoint } from '@kerdosui/react'`,
      code: `<Checkpoint label="Before rename, 10:42" onRestore={() => restore(checkpoint.id)} />`,
    },
    api: [
      { name: 'Checkpoint', props: [
        { name: 'label', type: 'ReactNode', default: '"Checkpoint"', description: 'Shown in the middle of the line.' },
        { name: 'onRestore', type: '() => void', description: 'Shows a restore button.' },
        { name: 'restoreLabel', type: 'string', default: '"Restore checkpoint"', description: 'Button text.' },
      ] },
    ],
  },
  {
    slug: 'shimmer',
    title: 'Shimmer',
    description: 'Text with a light sweeping across it, for states such as "Thinking...".',
    category: 'AI',
    isNew: true,
    examples: [{ name: 'shimmer-demo' }],
    usage: {
      import: `import { Shimmer } from '@kerdosui/react'`,
      code: `<Shimmer>Searching the docs...</Shimmer>`,
    },
    api: [{ name: 'Shimmer', props: [{ name: 'duration', type: 'number', default: '2', description: 'Seconds per sweep.' }, className] }],
    accessibility: ['With reduced motion turned on, the text is shown in the muted color without the animation.'],
  },
  {
    slug: 'tree-view',
    title: 'Tree View',
    description: 'A hierarchical list with expand, collapse, type-ahead and single or multiple selection.',
    category: 'Components',
    isNew: true,
    primitive: { name: 'WAI-ARIA tree pattern', href: 'https://www.w3.org/WAI/ARIA/apg/patterns/treeview/' },
    examples: [
      { name: 'tree-view-demo' },
      { name: 'tree-view-multiple', title: 'Multiple selection', description: 'Space toggles an item, Shift with the arrows extends the selection, and Ctrl+A selects everything visible.' },
    ],
    usage: {
      import: `import { TreeView, type TreeNode } from '@kerdosui/react'`,
      code: `const data: TreeNode[] = [
  { id: 'guides', label: 'Guides', children: [{ id: 'install', label: 'Installation' }] },
  { id: 'blocks', label: 'Blocks' },
]

<TreeView aria-label="Docs" data={data} defaultExpanded={['guides']} onAction={(node) => open(node.id)} />`,
    },
    api: [
      { name: 'TreeView', props: [
        { name: 'data', type: 'TreeNode[]', description: '{ id, label, textValue?, icon?, children?, disabled? }. A node with a children array, even an empty one, is a parent. icon can be a function of { expanded, selected }.' },
        { name: 'selectionMode', type: '"none" | "single" | "multiple"', default: '"single"', description: 'With none, items have no aria-selected.' },
        { name: 'selected / defaultSelected', type: 'string[]', description: 'Selected ids.' },
        { name: 'onSelectedChange', type: '(ids: string[]) => void', description: 'Called with the new selection.' },
        { name: 'expanded / defaultExpanded', type: 'string[]', description: 'Expanded parent ids.' },
        { name: 'onExpandedChange', type: '(ids: string[]) => void', description: 'Called with the new expanded ids.' },
        { name: 'onAction', type: '(node: TreeNode) => void', description: 'Called on Enter or click, for example to open a page.' },
        { name: 'renderLabel', type: '(node, state) => ReactNode', description: 'Custom label content.' },
      ] },
    ],
    keyboard: [
      { keys: 'ArrowDown / ArrowUp', description: 'Next or previous visible item.' },
      { keys: 'ArrowRight', description: 'Expands a closed parent, or moves to its first child.' },
      { keys: 'ArrowLeft', description: 'Collapses an open parent, or moves to the parent.' },
      { keys: 'Home / End', description: 'First or last visible item.' },
      { keys: 'Enter', description: 'Selects, toggles a parent and calls onAction.' },
      { keys: 'Space', description: 'Selects. In multiple mode it toggles; with Shift it selects a range.' },
      { keys: '*', description: 'Expands every sibling of the focused item.' },
      { keys: 'Type a letter', description: 'Moves to the next item that starts with it.' },
    ],
    accessibility: [
      'A tree with treeitems that carry aria-level, aria-posinset, aria-setsize and aria-expanded, so screen readers announce "level 2, 1 of 3, expanded".',
      'Only one item is in the tab order. Tab leaves the tree; arrow keys move inside it.',
      'Disabled items can be focused, so they are discoverable, but not selected or expanded.',
      'Give the tree an aria-label or aria-labelledby.',
    ],
  },
  {
    slug: 'file-tree',
    title: 'File Tree',
    description: 'A file explorer with folder and file-type icons, built on Tree View.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'file-tree-demo' }],
    usage: {
      import: `import { FileTree } from '@kerdosui/react'`,
      code: `<FileTree
  aria-label="Project files"
  data={[{ name: 'src', children: [{ name: 'app.tsx' }] }, { name: 'package.json' }]}
  defaultExpanded={['src']}
  onFileOpen={(path) => openFile(path)}
/>`,
    },
    api: [
      { name: 'FileTree', description: 'Takes every TreeView prop except data, onAction and renderLabel. Ids are slash-separated paths.', props: [
        { name: 'data', type: '{ name, children?, disabled? }[]', description: 'Files and folders. A node with children, even empty, is a folder.' },
        { name: 'sortFoldersFirst', type: 'boolean', default: 'true', description: 'Folders before files, each alphabetically. Off keeps your order.' },
        { name: 'onFileOpen', type: '(path: string) => void', description: 'Called when a file is clicked or opened with Enter. Folders only expand.' },
      ] },
    ],
    keyboard: [{ keys: 'Same as Tree View', description: 'Arrow keys, Home, End, Enter, Space, * and type-ahead.' }],
  },
]
