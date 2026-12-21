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
const asChild = {
  name: 'asChild',
  type: 'boolean',
  default: 'false',
  description: 'Merge props onto the single child element instead of rendering a default element.',
}

export const core: ComponentDoc[] = [
  {
    slug: 'accordion',
    title: 'Accordion',
    description: 'A vertically stacked set of interactive headings that each reveal a section of content.',
    category: 'Components',
    primitive: radix('Accordion', 'accordion'),
    isNew: true,
    examples: [{ name: 'accordion-demo' }, { name: 'accordion-multiple', title: 'Multiple', description: 'Use type="multiple" to let several sections stay open.' }],
    usage: {
      import: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@kerdosui/react'`,
      code: `<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes. It follows the WAI-ARIA pattern.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    },
    api: [
      {
        name: 'Accordion',
        props: [
          { name: 'type', type: '"single" | "multiple"', description: 'Whether one or several items can be open.' },
          { name: 'collapsible', type: 'boolean', default: 'false', description: 'With type="single", allows closing the open item.' },
          { name: 'value / defaultValue', type: 'string | string[]', description: 'Controlled or initial open items.' },
          { name: 'onValueChange', type: '(value) => void', description: 'Called when the open items change.' },
        ],
      },
      { name: 'AccordionItem', props: [{ name: 'value', type: 'string', description: 'Unique value for the item.' }, { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents opening.' }] },
    ],
    keyboard: [
      { keys: 'Space / Enter', description: 'Toggles the focused section.' },
      { keys: 'ArrowDown / ArrowUp', description: 'Moves focus between triggers.' },
      { keys: 'Home / End', description: 'Moves focus to the first or last trigger.' },
    ],
  },
  {
    slug: 'alert-dialog',
    title: 'Alert Dialog',
    description: 'A modal that interrupts the user with important content and expects a response.',
    category: 'Components',
    primitive: radix('Alert Dialog', 'alert-dialog'),
    isNew: true,
    examples: [{ name: 'alert-dialog-demo' }],
    usage: {
      import: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@kerdosui/react'`,
      code: `<AlertDialog>
  <AlertDialogTrigger>Open</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    },
    keyboard: [
      { keys: 'Escape', description: 'Closes the dialog.' },
      { keys: 'Tab', description: 'Moves focus within the dialog; focus is trapped.' },
    ],
    accessibility: ['Unlike Dialog, it does not close when the overlay is clicked, and focus starts on the Cancel button.'],
  },
  {
    slug: 'aspect-ratio',
    title: 'Aspect Ratio',
    description: 'Displays content within a desired ratio.',
    category: 'Components',
    primitive: radix('Aspect Ratio', 'aspect-ratio'),
    isNew: true,
    examples: [{ name: 'aspect-ratio-demo' }],
    usage: {
      import: `import { AspectRatio } from '@kerdosui/react'`,
      code: `<AspectRatio ratio={16 / 9}>
  <img src="..." alt="..." className="h-full w-full object-cover" />
</AspectRatio>`,
    },
    api: [{ name: 'AspectRatio', props: [{ name: 'ratio', type: 'number', default: '1', description: 'Width divided by height.' }] }],
  },
  {
    slug: 'breadcrumb',
    title: 'Breadcrumb',
    description: 'Displays the path to the current resource using a hierarchy of links.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'breadcrumb-demo' }, { name: 'breadcrumb-collapsed', title: 'Collapsed', description: 'Custom separators and an ellipsis for long paths.' }],
    usage: {
      import: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@kerdosui/react'`,
      code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    },
    api: [{ name: 'BreadcrumbLink', props: [asChild] }],
    accessibility: ['Renders a nav landmark labelled "breadcrumb" and marks the current page with aria-current="page".', 'With a framework router, use BreadcrumbLink asChild with your Link component.'],
  },
  {
    slug: 'collapsible',
    title: 'Collapsible',
    description: 'An interactive component which expands and collapses a panel.',
    category: 'Components',
    primitive: radix('Collapsible', 'collapsible'),
    isNew: true,
    examples: [{ name: 'collapsible-demo' }],
    usage: {
      import: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@kerdosui/react'`,
      code: `<Collapsible>
  <CollapsibleTrigger>Can I use this in my project?</CollapsibleTrigger>
  <CollapsibleContent>Yes. Free to use for personal and commercial projects.</CollapsibleContent>
</Collapsible>`,
    },
    api: [{ name: 'Collapsible', props: [
      { name: 'open / defaultOpen', type: 'boolean', description: 'Controlled or initial state.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when toggled.' },
    ] }],
    keyboard: [{ keys: 'Space / Enter', description: 'Toggles the panel.' }],
  },
  {
    slug: 'context-menu',
    title: 'Context Menu',
    description: 'Displays a menu to the user, triggered by a right click or long press.',
    category: 'Components',
    primitive: radix('Context Menu', 'context-menu'),
    isNew: true,
    examples: [{ name: 'context-menu-demo' }],
    usage: {
      import: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@kerdosui/react'`,
      code: `<ContextMenu>
  <ContextMenuTrigger>Right click</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Profile</ContextMenuItem>
    <ContextMenuItem>Billing</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    },
    keyboard: [
      { keys: 'ArrowDown / ArrowUp', description: 'Moves between items.' },
      { keys: 'ArrowRight / ArrowLeft', description: 'Opens and closes submenus.' },
      { keys: 'Enter / Space', description: 'Activates the item.' },
      { keys: 'Escape', description: 'Closes the menu.' },
    ],
  },
  {
    slug: 'drawer',
    title: 'Drawer',
    description: 'A drawer component that can be dragged closed, built on Vaul.',
    category: 'Components',
    primitive: { name: 'Vaul', href: 'https://vaul.emilkowal.ski' },
    isNew: true,
    examples: [{ name: 'drawer-demo' }],
    usage: {
      import: `import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@kerdosui/react'`,
      code: `<Drawer>
  <DrawerTrigger>Open</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Are you absolutely sure?</DrawerTitle>
      <DrawerDescription>This action cannot be undone.</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>`,
    },
    api: [{ name: 'Drawer', props: [
      { name: 'direction', type: '"bottom" | "top" | "left" | "right"', default: '"bottom"', description: 'Edge the drawer opens from.' },
      { name: 'shouldScaleBackground', type: 'boolean', default: 'true', description: 'Scales the page behind the drawer.' },
      { name: 'snapPoints', type: '(number | string)[]', description: 'Heights the drawer can rest at.' },
    ] }],
    accessibility: ['Always render a DrawerTitle.'],
  },
  {
    slug: 'dropdown-menu',
    title: 'Dropdown Menu',
    description: 'Displays a menu to the user, triggered by a button.',
    category: 'Components',
    primitive: radix('Dropdown Menu', 'dropdown-menu'),
    isNew: true,
    examples: [{ name: 'dropdown-menu-demo' }, { name: 'dropdown-menu-checkboxes', title: 'Checkboxes and radio items' }],
    usage: {
      import: `import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@kerdosui/react'`,
      code: `<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Billing</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    },
    api: [{ name: 'DropdownMenuItem', props: [
      { name: 'inset', type: 'boolean', default: 'false', description: 'Indents the item to align with items that have indicators.' },
      { name: 'onSelect', type: '(event: Event) => void', description: 'Called when the item is chosen.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents selection.' },
    ] }],
    keyboard: [
      { keys: 'Space / Enter', description: 'Opens the menu from the trigger and activates items.' },
      { keys: 'ArrowDown / ArrowUp', description: 'Moves between items.' },
      { keys: 'ArrowRight / ArrowLeft', description: 'Opens and closes submenus.' },
      { keys: 'Escape', description: 'Closes the menu.' },
    ],
  },
  {
    slug: 'hover-card',
    title: 'Hover Card',
    description: 'For sighted users to preview content available behind a link.',
    category: 'Components',
    primitive: radix('Hover Card', 'hover-card'),
    isNew: true,
    examples: [{ name: 'hover-card-demo' }],
    usage: {
      import: `import { HoverCard, HoverCardContent, HoverCardTrigger } from '@kerdosui/react'`,
      code: `<HoverCard>
  <HoverCardTrigger>Hover</HoverCardTrigger>
  <HoverCardContent>The library for building user interfaces.</HoverCardContent>
</HoverCard>`,
    },
    api: [{ name: 'HoverCard', props: [
      { name: 'openDelay', type: 'number', default: '700', description: 'Delay before opening, in ms.' },
      { name: 'closeDelay', type: 'number', default: '300', description: 'Delay before closing, in ms.' },
    ] }],
    accessibility: ['Hover cards are ignored by keyboard and touch users, so never put essential content in one.'],
  },
  {
    slug: 'kbd',
    title: 'Kbd',
    description: 'Displays a keyboard key or shortcut.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'kbd-demo' }],
    usage: { import: `import { Kbd } from '@kerdosui/react'`, code: `<Kbd>⌘</Kbd> <Kbd>K</Kbd>` },
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    description: 'Pagination with page navigation, next and previous links.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'pagination-demo' }],
    usage: {
      import: `import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@kerdosui/react'`,
      code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    },
    api: [{ name: 'PaginationLink', props: [
      { name: 'isActive', type: 'boolean', default: 'false', description: 'Marks the current page with aria-current="page".' },
      { name: 'size', type: '"default" | "sm" | "lg" | "icon"', default: '"icon"', description: 'Button size.' },
    ] }],
    accessibility: ['Renders a nav landmark labelled "pagination".', 'PaginationLink renders an anchor. Wrap your router link with its own styles if you need client-side navigation.'],
  },
  {
    slug: 'popover',
    title: 'Popover',
    description: 'Displays rich content in a portal, triggered by a button.',
    category: 'Components',
    primitive: radix('Popover', 'popover'),
    isNew: true,
    examples: [{ name: 'popover-demo' }],
    usage: {
      import: `import { Popover, PopoverContent, PopoverTrigger } from '@kerdosui/react'`,
      code: `<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>Place content for the popover here.</PopoverContent>
</Popover>`,
    },
    api: [{ name: 'PopoverContent', props: [
      { name: 'side', type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: 'Preferred side of the trigger.' },
      { name: 'align', type: '"start" | "center" | "end"', default: '"center"', description: 'Alignment against the trigger.' },
      { name: 'sideOffset', type: 'number', default: '4', description: 'Distance from the trigger in px.' },
    ] }],
    keyboard: [
      { keys: 'Space / Enter', description: 'Opens and closes the popover from the trigger.' },
      { keys: 'Tab', description: 'Moves focus through the content.' },
      { keys: 'Escape', description: 'Closes the popover and returns focus to the trigger.' },
    ],
  },
  {
    slug: 'radio-group',
    title: 'Radio Group',
    description: 'A set of checkable buttons where no more than one can be checked at a time.',
    category: 'Components',
    primitive: radix('Radio Group', 'radio-group'),
    isNew: true,
    examples: [{ name: 'radio-group-demo' }],
    usage: {
      import: `import { Label, RadioGroup, RadioGroupItem } from '@kerdosui/react'`,
      code: `<RadioGroup defaultValue="option-one">
  <div className="flex items-center gap-2">
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">Option One</Label>
  </div>
</RadioGroup>`,
    },
    api: [{ name: 'RadioGroup', props: [
      { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial value.' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the value changes.' },
      { name: 'orientation', type: '"horizontal" | "vertical"', description: 'Arrow-key direction.' },
    ] }],
    keyboard: [
      { keys: 'Tab', description: 'Moves focus to the checked item, or the first item.' },
      { keys: 'ArrowDown / ArrowRight', description: 'Moves to and checks the next item.' },
      { keys: 'ArrowUp / ArrowLeft', description: 'Moves to and checks the previous item.' },
    ],
  },
  {
    slug: 'scroll-area',
    title: 'Scroll Area',
    description: 'Augments native scrolling for custom, cross-browser styling.',
    category: 'Components',
    primitive: radix('Scroll Area', 'scroll-area'),
    isNew: true,
    examples: [{ name: 'scroll-area-demo' }],
    usage: {
      import: `import { ScrollArea } from '@kerdosui/react'`,
      code: `<ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
  Long content here.
</ScrollArea>`,
    },
    api: [{ name: 'ScrollBar', props: [{ name: 'orientation', type: '"vertical" | "horizontal"', default: '"vertical"', description: 'Add a horizontal ScrollBar for two-axis scrolling.' }] }],
  },
  {
    slug: 'select',
    title: 'Select',
    description: 'Displays a list of options for the user to pick from, triggered by a button.',
    category: 'Components',
    primitive: radix('Select', 'select'),
    isNew: true,
    examples: [{ name: 'select-demo' }, { name: 'select-grouped', title: 'Groups', description: 'Group items with labels and separators.' }],
    usage: {
      import: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@kerdosui/react'`,
      code: `<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="light">Light</SelectItem>
    <SelectItem value="dark">Dark</SelectItem>
    <SelectItem value="system">System</SelectItem>
  </SelectContent>
</Select>`,
    },
    api: [{ name: 'Select', props: [
      { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial value.' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the value changes.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
      { name: 'name', type: 'string', description: 'Form field name for native form submission.' },
    ] }],
    keyboard: [
      { keys: 'Space / Enter / ArrowDown', description: 'Opens the list from the trigger.' },
      { keys: 'ArrowDown / ArrowUp', description: 'Moves between options.' },
      { keys: 'Escape', description: 'Closes the list.' },
    ],
  },
  {
    slug: 'sheet',
    title: 'Sheet',
    description: 'Extends the Dialog to display content that complements the main content of the screen.',
    category: 'Components',
    primitive: radix('Dialog', 'dialog'),
    isNew: true,
    examples: [{ name: 'sheet-demo' }, { name: 'sheet-side', title: 'Side', description: 'Use the side prop to choose the edge.' }],
    usage: {
      import: `import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@kerdosui/react'`,
      code: `<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Are you absolutely sure?</SheetTitle>
      <SheetDescription>This action cannot be undone.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
    },
    api: [{ name: 'SheetContent', props: [{ name: 'side', type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: 'Edge the sheet slides from.' }, className] }],
    keyboard: [{ keys: 'Escape', description: 'Closes the sheet.' }, { keys: 'Tab', description: 'Moves focus within the sheet; focus is trapped.' }],
    accessibility: ['Always render a SheetTitle. Hide it with className="sr-only" if it should not be visible.'],
  },
  {
    slug: 'slider',
    title: 'Slider',
    description: 'An input where the user selects a value from within a given range.',
    category: 'Components',
    primitive: radix('Slider', 'slider'),
    isNew: true,
    examples: [{ name: 'slider-demo' }, { name: 'slider-range', title: 'Range', description: 'Pass two values to get a range slider.' }],
    usage: {
      import: `import { Slider } from '@kerdosui/react'`,
      code: `<Slider defaultValue={[33]} max={100} step={1} aria-label="Volume" />`,
    },
    api: [{ name: 'Slider', props: [
      { name: 'value / defaultValue', type: 'number[]', description: 'One value per thumb.' },
      { name: 'onValueChange', type: '(value: number[]) => void', description: 'Called while dragging.' },
      { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: 'Range and increment.' },
      { name: 'minStepsBetweenThumbs', type: 'number', default: '0', description: 'Minimum gap between thumbs.' },
    ] }],
    keyboard: [
      { keys: 'ArrowRight / ArrowUp', description: 'Increases the value by one step.' },
      { keys: 'ArrowLeft / ArrowDown', description: 'Decreases the value by one step.' },
      { keys: 'Home / End', description: 'Sets the minimum or maximum value.' },
    ],
    accessibility: ['Give the slider an aria-label or associate a Label so screen readers announce its purpose.'],
  },
  {
    slug: 'sonner',
    title: 'Sonner',
    description: 'An opinionated toast component. Mount the Toaster once, then call toast() anywhere.',
    category: 'Components',
    primitive: { name: 'Sonner', href: 'https://sonner.emilkowal.ski' },
    isNew: true,
    examples: [{ name: 'sonner-demo' }],
    usage: {
      import: `import { Toaster, toast } from '@kerdosui/react'`,
      code: `// Once, inside KerdosProvider
<Toaster />

// Anywhere
toast('Event has been created')
toast.success('Changes saved')
toast.error('Something went wrong')`,
    },
    api: [{ name: 'Toaster', props: [
      { name: 'position', type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"', default: '"bottom-right"', description: 'Where toasts appear.' },
      { name: 'richColors', type: 'boolean', default: 'false', description: 'Colored success, error and warning toasts.' },
      { name: 'closeButton', type: 'boolean', default: 'false', description: 'Adds a close button to each toast.' },
    ] }],
    accessibility: ['Toasts are announced politely to screen readers and pause while hovered or focused.'],
  },
  {
    slug: 'table',
    title: 'Table',
    description: 'A responsive table component.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'table-demo' }],
    usage: {
      import: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@kerdosui/react'`,
      code: `<Table>
  <TableCaption>A list of your recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV001</TableCell>
      <TableCell>Paid</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    },
    accessibility: ['Uses native table elements, so headers and captions are announced correctly.'],
  },
  {
    slug: 'toggle',
    title: 'Toggle',
    description: 'A two-state button that can be either on or off.',
    category: 'Components',
    primitive: radix('Toggle', 'toggle'),
    isNew: true,
    examples: [{ name: 'toggle-demo' }, { name: 'toggle-outline', title: 'Outline and sizes' }],
    usage: {
      import: `import { Toggle } from '@kerdosui/react'`,
      code: `<Toggle aria-label="Toggle italic">
  <Italic />
</Toggle>`,
    },
    api: [{ name: 'Toggle', props: [
      { name: 'variant', type: '"default" | "outline"', default: '"default"', description: 'Visual style.' },
      { name: 'size', type: '"default" | "sm" | "lg"', default: '"default"', description: 'Button size.' },
      { name: 'pressed / defaultPressed', type: 'boolean', description: 'Controlled or initial state.' },
      { name: 'onPressedChange', type: '(pressed: boolean) => void', description: 'Called when toggled.' },
    ] }],
    keyboard: [{ keys: 'Space / Enter', description: 'Toggles the button.' }],
  },
  {
    slug: 'toggle-group',
    title: 'Toggle Group',
    description: 'A set of two-state buttons that can be toggled on or off.',
    category: 'Components',
    primitive: radix('Toggle Group', 'toggle-group'),
    isNew: true,
    examples: [{ name: 'toggle-group-demo' }],
    usage: {
      import: `import { ToggleGroup, ToggleGroupItem } from '@kerdosui/react'`,
      code: `<ToggleGroup type="single">
  <ToggleGroupItem value="a">A</ToggleGroupItem>
  <ToggleGroupItem value="b">B</ToggleGroupItem>
</ToggleGroup>`,
    },
    api: [{ name: 'ToggleGroup', props: [
      { name: 'type', type: '"single" | "multiple"', description: 'Whether one or several items can be on.' },
      { name: 'variant', type: '"default" | "outline"', default: '"default"', description: 'Shared by all items.' },
      { name: 'size', type: '"default" | "sm" | "lg"', default: '"default"', description: 'Shared by all items.' },
    ] }],
    keyboard: [
      { keys: 'Tab', description: 'Moves focus into the group.' },
      { keys: 'ArrowRight / ArrowLeft', description: 'Moves between items.' },
      { keys: 'Space / Enter', description: 'Toggles the focused item.' },
    ],
  },
]
