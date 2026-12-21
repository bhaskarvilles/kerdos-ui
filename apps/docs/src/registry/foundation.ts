import type { ComponentDoc } from './types'

const radix = (name: string, path: string) => ({
  name: `Radix ${name}`,
  href: `https://www.radix-ui.com/primitives/docs/components/${path}`,
})

const className = {
  name: 'className',
  type: 'string',
  description: 'Additional classes merged with the defaults using cn().',
}

export const foundation: ComponentDoc[] = [
  {
    slug: 'alert',
    title: 'Alert',
    description: 'Displays a callout for user attention.',
    category: 'Components',
    examples: [
      { name: 'alert-demo' },
      { name: 'alert-variants', title: 'Variants' },
    ],
    usage: {
      import: `import { Alert, AlertDescription, AlertTitle } from '@kerdosui/react'`,
      code: `<Alert>
  <Terminal className="h-4 w-4" />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components to your app using the CLI.
  </AlertDescription>
</Alert>`,
    },
    api: [
      {
        name: 'Alert',
        props: [
          {
            name: 'variant',
            type: '"default" | "destructive" | "success" | "warning" | "info"',
            default: '"default"',
            description: 'Visual style of the alert.',
          },
          className,
        ],
      },
    ],
    accessibility: ['Renders with role="alert" so screen readers announce it.'],
  },
  {
    slug: 'avatar',
    title: 'Avatar',
    description: 'An image element with a fallback for representing the user.',
    category: 'Components',
    primitive: radix('Avatar', 'avatar'),
    examples: [{ name: 'avatar-demo' }, { name: 'avatar-sizes', title: 'Sizes' }],
    usage: {
      import: `import { Avatar, AvatarFallback, AvatarImage } from '@kerdosui/react'`,
      code: `<Avatar>
  <AvatarImage src="https://github.com/bhaskarvilles.png" alt="@bhaskarvilles" />
  <AvatarFallback>BV</AvatarFallback>
</Avatar>`,
    },
    api: [
      {
        name: 'Avatar',
        props: [
          { name: 'size', type: '"sm" | "default" | "lg" | "xl"', default: '"default"', description: 'Avatar dimensions.' },
          className,
        ],
      },
      {
        name: 'AvatarFallback',
        props: [
          { name: 'delayMs', type: 'number', description: 'Delay before showing the fallback, to avoid a flash while the image loads.' },
        ],
      },
    ],
  },
  {
    slug: 'badge',
    title: 'Badge',
    description: 'Displays a badge or a component that looks like a badge.',
    category: 'Components',
    examples: [{ name: 'badge-demo' }],
    usage: {
      import: `import { Badge } from '@kerdosui/react'`,
      code: `<Badge variant="outline">Badge</Badge>`,
    },
    api: [
      {
        name: 'Badge',
        props: [
          { name: 'variant', type: '"default" | "secondary" | "destructive" | "outline"', default: '"default"', description: 'Visual style.' },
          className,
        ],
      },
    ],
  },
  {
    slug: 'button',
    title: 'Button',
    description: 'Displays a button or a component that looks like a button.',
    category: 'Components',
    examples: [
      { name: 'button-demo' },
      { name: 'button-variants', title: 'Variants' },
      { name: 'button-sizes', title: 'Sizes' },
      { name: 'button-loading', title: 'Loading', description: 'Shows a spinner and disables the button.' },
      { name: 'button-as-child', title: 'As Child', description: 'Use asChild to render the button styles on another element, such as a link.' },
    ],
    usage: {
      import: `import { Button } from '@kerdosui/react'`,
      code: `<Button variant="outline">Button</Button>`,
    },
    api: [
      {
        name: 'Button',
        props: [
          { name: 'variant', type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"', default: '"default"', description: 'Visual style.' },
          { name: 'size', type: '"default" | "sm" | "lg" | "icon"', default: '"default"', description: 'Button size.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner and disables the button.' },
          { name: 'asChild', type: 'boolean', default: 'false', description: 'Merge props onto the single child element instead of rendering a <button>.' },
          className,
        ],
      },
    ],
    keyboard: [
      { keys: 'Space', description: 'Activates the button.' },
      { keys: 'Enter', description: 'Activates the button.' },
    ],
  },
  {
    slug: 'card',
    title: 'Card',
    description: 'Displays a card with header, content, and footer.',
    category: 'Components',
    examples: [{ name: 'card-demo' }, { name: 'card-variants', title: 'Variants' }],
    usage: {
      import: `import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@kerdosui/react'`,
      code: `<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>`,
    },
    api: [
      {
        name: 'Card',
        props: [
          { name: 'variant', type: '"default" | "glass" | "elevated" | "outline"', default: '"default"', description: 'Surface style. glass adds a blurred translucent background.' },
          className,
        ],
      },
    ],
  },
  {
    slug: 'checkbox',
    title: 'Checkbox',
    description: 'A control that allows the user to toggle between checked and not checked.',
    category: 'Components',
    primitive: radix('Checkbox', 'checkbox'),
    examples: [{ name: 'checkbox-demo' }, { name: 'checkbox-disabled', title: 'States' }],
    usage: {
      import: `import { Checkbox } from '@kerdosui/react'`,
      code: `<Checkbox />`,
    },
    api: [
      {
        name: 'Checkbox',
        props: [
          { name: 'checked', type: 'boolean | "indeterminate"', description: 'Controlled checked state.' },
          { name: 'defaultChecked', type: 'boolean | "indeterminate"', description: 'Initial state when uncontrolled.' },
          { name: 'onCheckedChange', type: '(checked: boolean | "indeterminate") => void', description: 'Called when the state changes.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
        ],
      },
    ],
    keyboard: [{ keys: 'Space', description: 'Toggles the checkbox.' }],
  },
  {
    slug: 'command',
    title: 'Command',
    description: 'Fast, composable command menu with search and keyboard navigation.',
    category: 'Components',
    primitive: { name: 'cmdk', href: 'https://cmdk.paco.me' },
    isNew: true,
    examples: [
      { name: 'command-demo' },
      { name: 'command-dialog', title: 'Dialog', description: 'Open the menu in a modal with a keyboard shortcut.' },
    ],
    usage: {
      import: `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@kerdosui/react'`,
      code: `<Command>
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Search Emoji</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    },
    api: [
      {
        name: 'Command',
        props: [
          { name: 'value', type: 'string', description: 'Controlled selected item value.' },
          { name: 'shouldFilter', type: 'boolean', default: 'true', description: 'Set to false to filter items yourself, e.g. for async search.' },
          { name: 'loop', type: 'boolean', default: 'false', description: 'Wrap keyboard navigation at the ends of the list.' },
        ],
      },
      {
        name: 'CommandDialog',
        props: [
          { name: 'open', type: 'boolean', description: 'Controlled open state.' },
          { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when the dialog opens or closes.' },
          { name: 'title', type: 'string', default: '"Command menu"', description: 'Visually hidden dialog title for screen readers.' },
        ],
      },
      {
        name: 'CommandItem',
        props: [
          { name: 'onSelect', type: '(value: string) => void', description: 'Called when the item is chosen with click or Enter.' },
          { name: 'value', type: 'string', description: 'Value used for filtering. Defaults to the text content.' },
          { name: 'keywords', type: 'string[]', description: 'Extra terms that match this item.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents selection.' },
        ],
      },
    ],
    keyboard: [
      { keys: 'ArrowDown / ArrowUp', description: 'Moves selection between items.' },
      { keys: 'Enter', description: 'Runs the selected item.' },
      { keys: 'Escape', description: 'Closes CommandDialog.' },
    ],
  },
  {
    slug: 'copy-button',
    title: 'Copy Button',
    description: 'Copies text to the clipboard and confirms with a checkmark.',
    category: 'Components',
    examples: [{ name: 'copy-button-demo' }],
    usage: {
      import: `import { CopyButton } from '@kerdosui/react'`,
      code: `<CopyButton value="pnpm add @kerdosui/react" />`,
    },
    api: [
      {
        name: 'CopyButton',
        description: 'Accepts all Button props except onClick.',
        props: [
          { name: 'value', type: 'string', description: 'Text to copy.' },
          { name: 'timeout', type: 'number', default: '2000', description: 'How long the copied state lasts, in ms.' },
          { name: 'copyIcon', type: 'ReactNode', description: 'Replaces the copy icon.' },
          { name: 'copiedIcon', type: 'ReactNode', description: 'Replaces the checkmark icon.' },
        ],
      },
    ],
  },
  {
    slug: 'dialog',
    title: 'Dialog',
    description: 'A window overlaid on the page, rendering the content underneath inert.',
    category: 'Components',
    primitive: radix('Dialog', 'dialog'),
    examples: [{ name: 'dialog-demo' }],
    usage: {
      import: `import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@kerdosui/react'`,
      code: `<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <DialogDescription>This action cannot be undone.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    },
    api: [
      {
        name: 'Dialog',
        props: [
          { name: 'open', type: 'boolean', description: 'Controlled open state.' },
          { name: 'defaultOpen', type: 'boolean', description: 'Initial open state when uncontrolled.' },
          { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when the dialog opens or closes.' },
          { name: 'modal', type: 'boolean', default: 'true', description: 'Blocks interaction with the rest of the page.' },
        ],
      },
    ],
    keyboard: [
      { keys: 'Space / Enter', description: 'Opens the dialog from the trigger.' },
      { keys: 'Tab', description: 'Moves focus within the dialog; focus is trapped.' },
      { keys: 'Escape', description: 'Closes the dialog and returns focus to the trigger.' },
    ],
    accessibility: ['Always render a DialogTitle. Hide it with className="sr-only" if it should not be visible.'],
  },
  {
    slug: 'input',
    title: 'Input',
    description: 'Displays a form input field.',
    category: 'Components',
    examples: [{ name: 'input-demo' }, { name: 'input-with-label', title: 'With label and states' }],
    usage: {
      import: `import { Input } from '@kerdosui/react'`,
      code: `<Input type="email" placeholder="Email" />`,
    },
    api: [
      {
        name: 'Input',
        description: 'Accepts all native <input> attributes.',
        props: [
          { name: 'variant', type: '"default" | "ghost"', default: '"default"', description: 'ghost removes the border and shadow.' },
          { name: 'inputSize', type: '"sm" | "default" | "lg"', default: '"default"', description: 'Input height.' },
        ],
      },
    ],
  },
  {
    slug: 'label',
    title: 'Label',
    description: 'Renders an accessible label associated with a control.',
    category: 'Components',
    primitive: radix('Label', 'label'),
    examples: [{ name: 'label-demo' }],
    usage: {
      import: `import { Label } from '@kerdosui/react'`,
      code: `<Label htmlFor="email">Your email address</Label>`,
    },
  },
  {
    slug: 'progress',
    title: 'Progress',
    description: 'Displays an indicator showing the completion progress of a task.',
    category: 'Components',
    primitive: radix('Progress', 'progress'),
    examples: [{ name: 'progress-demo' }, { name: 'progress-variants', title: 'Variants' }],
    usage: {
      import: `import { Progress } from '@kerdosui/react'`,
      code: `<Progress value={33} aria-label="Upload progress" />`,
    },
    api: [
      {
        name: 'Progress',
        props: [
          { name: 'value', type: 'number', description: 'Progress from 0 to 100.' },
          { name: 'variant', type: '"default" | "success" | "warning" | "destructive"', default: '"default"', description: 'Indicator color.' },
        ],
      },
    ],
  },
  {
    slug: 'separator',
    title: 'Separator',
    description: 'Visually or semantically separates content.',
    category: 'Components',
    primitive: radix('Separator', 'separator'),
    examples: [{ name: 'separator-demo' }],
    usage: {
      import: `import { Separator } from '@kerdosui/react'`,
      code: `<Separator />`,
    },
    api: [
      {
        name: 'Separator',
        props: [
          { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Direction of the line.' },
          { name: 'decorative', type: 'boolean', default: 'true', description: 'When true, hidden from assistive technology.' },
        ],
      },
    ],
  },
  {
    slug: 'skeleton',
    title: 'Skeleton',
    description: 'Placeholder shown while content is loading.',
    category: 'Components',
    examples: [{ name: 'skeleton-demo' }, { name: 'skeleton-card', title: 'Card' }],
    usage: {
      import: `import { Skeleton } from '@kerdosui/react'`,
      code: `<Skeleton className="h-4 w-[250px]" />`,
    },
    api: [
      {
        name: 'Skeleton',
        props: [
          { name: 'variant', type: '"default" | "text" | "circle" | "rectangular"', default: '"default"', description: 'Shape preset.' },
          className,
        ],
      },
    ],
  },
  {
    slug: 'spinner',
    title: 'Spinner',
    description: 'An animated indicator for loading states.',
    category: 'Components',
    examples: [{ name: 'spinner-demo' }],
    usage: {
      import: `import { Spinner } from '@kerdosui/react'`,
      code: `<Spinner label="Loading results" />`,
    },
    api: [
      {
        name: 'Spinner',
        props: [
          { name: 'size', type: '"sm" | "default" | "lg" | "xl"', default: '"default"', description: 'Spinner size.' },
          { name: 'variant', type: '"default" | "secondary" | "muted"', default: '"default"', description: 'Spinner color.' },
          { name: 'label', type: 'string', default: '"Loading"', description: 'Accessible label announced to screen readers.' },
        ],
      },
    ],
    accessibility: ['Renders role="status" with the label, so the loading state is announced.'],
  },
  {
    slug: 'switch',
    title: 'Switch',
    description: 'A control that allows the user to toggle between on and off.',
    category: 'Components',
    primitive: radix('Switch', 'switch'),
    examples: [{ name: 'switch-demo' }],
    usage: {
      import: `import { Switch } from '@kerdosui/react'`,
      code: `<Switch />`,
    },
    api: [
      {
        name: 'Switch',
        props: [
          { name: 'checked', type: 'boolean', description: 'Controlled state.' },
          { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Called when toggled.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
        ],
      },
    ],
    keyboard: [
      { keys: 'Space', description: 'Toggles the switch.' },
      { keys: 'Enter', description: 'Toggles the switch.' },
    ],
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    description: 'A set of layered sections of content, displayed one at a time.',
    category: 'Components',
    primitive: radix('Tabs', 'tabs'),
    examples: [{ name: 'tabs-demo' }],
    usage: {
      import: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kerdosui/react'`,
      code: `<Tabs defaultValue="account" className="w-[400px]">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
    },
    api: [
      {
        name: 'Tabs',
        props: [
          { name: 'value', type: 'string', description: 'Controlled active tab.' },
          { name: 'defaultValue', type: 'string', description: 'Initial tab when uncontrolled.' },
          { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the tab changes.' },
          { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Arrow-key direction.' },
        ],
      },
    ],
    keyboard: [
      { keys: 'Tab', description: 'Moves focus into the tab list, then to the active panel.' },
      { keys: 'ArrowLeft / ArrowRight', description: 'Moves between tabs.' },
      { keys: 'Home / End', description: 'Moves to the first or last tab.' },
    ],
  },
  {
    slug: 'textarea',
    title: 'Textarea',
    description: 'Displays a form textarea.',
    category: 'Components',
    examples: [{ name: 'textarea-demo' }],
    usage: {
      import: `import { Textarea } from '@kerdosui/react'`,
      code: `<Textarea placeholder="Type your message here." />`,
    },
  },
  {
    slug: 'theme-toggle',
    title: 'Theme Toggle',
    description: 'Switches between light and dark mode with an animated icon.',
    category: 'Components',
    examples: [{ name: 'theme-toggle-demo' }],
    usage: {
      import: `import { ThemeToggle } from '@kerdosui/react'`,
      code: `<ThemeToggle />`,
    },
    api: [
      {
        name: 'ThemeToggle',
        description: 'Accepts all Button props except onClick. Must be inside KerdosProvider.',
        props: [
          { name: 'variant', type: 'ButtonVariant', default: '"ghost"', description: 'Button style.' },
          { name: 'size', type: 'ButtonSize', default: '"icon"', description: 'Button size.' },
        ],
      },
    ],
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    description: 'A popup that displays information related to an element on hover or focus.',
    category: 'Components',
    primitive: radix('Tooltip', 'tooltip'),
    examples: [
      { name: 'tooltip-demo' },
      { name: 'tooltip-composed', title: 'Composed', description: 'Use the parts directly for full control over side and timing.' },
    ],
    usage: {
      import: `import { Tooltip } from '@kerdosui/react'`,
      code: `<Tooltip content="Add to library">
  <Button variant="outline">Hover</Button>
</Tooltip>`,
    },
    api: [
      {
        name: 'Tooltip',
        description: 'Convenience wrapper around the Tooltip parts.',
        props: [
          { name: 'content', type: 'ReactNode', description: 'Tooltip body.' },
          { name: 'side', type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: 'Preferred side.' },
          { name: 'delayDuration', type: 'number', default: '200', description: 'Delay before opening, in ms.' },
        ],
      },
    ],
    keyboard: [
      { keys: 'Tab', description: 'Opens the tooltip when the trigger receives focus.' },
      { keys: 'Escape', description: 'Closes the tooltip.' },
    ],
  },
]
