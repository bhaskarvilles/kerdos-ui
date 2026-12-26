import type { ComponentDoc } from './types'

const radix = (name: string, path: string) => ({
  name: `Radix ${name}`,
  href: `https://www.radix-ui.com/primitives/docs/components/${path}`,
})
const className = { name: 'className', type: 'string', description: 'Additional classes merged with the defaults using cn().' }

export const primitives: ComponentDoc[] = [
  {
    slug: 'button-group',
    title: 'Button Group',
    description: 'Joins related buttons into one control with shared borders.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'button-group-demo' },
      { name: 'button-group-split', title: 'Split button', description: 'Pair a button with a dropdown trigger for related actions.' },
    ],
    usage: {
      import: `import { Button, ButtonGroup } from '@kerdosui/react'`,
      code: `<ButtonGroup aria-label="Text alignment">
  <Button variant="outline">Left</Button>
  <Button variant="outline">Center</Button>
  <Button variant="outline">Right</Button>
</ButtonGroup>`,
    },
    api: [
      { name: 'ButtonGroup', props: [
        { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Direction of the group.' },
        className,
      ] },
      { name: 'ButtonGroupText', description: 'Static text in the group, such as a label or unit.', props: [] },
      { name: 'ButtonGroupSeparator', description: 'A divider for groups whose buttons have no border.', props: [] },
    ],
    accessibility: ['Renders role="group". Give it an aria-label when the buttons act as one control, such as a set of alignment options.', 'For toggles, set aria-pressed on each button, or use ToggleGroup.'],
  },
  {
    slug: 'input-group',
    title: 'Input Group',
    description: 'An input with icons, text or buttons attached to its edges, under one focus ring.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'input-group-demo' },
      { name: 'input-group-textarea', title: 'Textarea', description: 'Use block-end addons for a footer, like a composer toolbar.' },
    ],
    usage: {
      import: `import { InputGroup, InputGroupAddon, InputGroupInput } from '@kerdosui/react'`,
      code: `<InputGroup>
  <InputGroupAddon><Search /></InputGroupAddon>
  <InputGroupInput placeholder="Search..." aria-label="Search" />
</InputGroup>`,
    },
    api: [
      { name: 'InputGroupAddon', props: [
        { name: 'align', type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', description: 'Which edge the addon sits on. Clicking it focuses the input.' },
      ] },
      { name: 'InputGroupButton', description: 'A small ghost Button for use inside an addon.', props: [] },
      { name: 'InputGroupText', description: 'Muted text for a unit, prefix or count.', props: [] },
    ],
    accessibility: ['The input has no visible label of its own, so give it an aria-label or point a Label at it.', 'Icon-only buttons need an aria-label.'],
  },
  {
    slug: 'input-otp',
    title: 'Input OTP',
    description: 'A one-time code field made of separate boxes, backed by a single real input.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'input-otp-demo' },
      { name: 'input-otp-pattern', title: 'Letters and digits', description: 'Pass a pattern to allow other characters.' },
    ],
    usage: {
      import: `import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@kerdosui/react'`,
      code: `<InputOTP maxLength={6} onComplete={(code) => verify(code)} aria-label="Verification code">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
    },
    api: [
      { name: 'InputOTP', props: [
        { name: 'maxLength', type: 'number', description: 'Number of characters.' },
        { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial value.' },
        { name: 'onChange', type: '(value: string) => void', description: 'Called with the new value.' },
        { name: 'onComplete', type: '(value: string) => void', description: 'Called once when every box is filled.' },
        { name: 'pattern', type: 'string', default: 'REGEXP_ONLY_DIGITS', description: 'Regular expression the whole value must match. Pasted characters that break it are dropped. Also exported: REGEXP_ONLY_CHARS, REGEXP_ONLY_DIGITS_AND_CHARS.' },
        { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the field.' },
        { name: 'aria-label', type: 'string', default: '"One-time code"', description: 'Accessible name of the input.' },
      ] },
      { name: 'InputOTPSlot', props: [{ name: 'index', type: 'number', description: 'Position of this box in the code, from 0.' }] },
    ],
    keyboard: [
      { keys: 'Backspace', description: 'Deletes the last character.' },
      { keys: 'Ctrl+V / Cmd+V', description: 'Pastes a code. Separators and spaces are dropped.' },
    ],
    accessibility: [
      'It is one text input with autocomplete="one-time-code", so SMS autofill, paste and screen readers behave like any text field. The boxes are decorative.',
      'The caret always sits at the end, so the active box is the next empty one. You cannot place the caret in the middle of a code.',
    ],
  },
  {
    slug: 'field',
    title: 'Field',
    description: 'Layout for a label, control, description and error, with fieldsets for grouping.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'field-demo' },
      { name: 'field-invalid', title: 'Validation', description: 'Pass invalid to color the label and description, and point aria-describedby at the description and the error.' },
    ],
    usage: {
      import: `import { Field, FieldDescription, FieldError, FieldLabel } from '@kerdosui/react'`,
      code: `<Field>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" aria-describedby="email-help" />
  <FieldDescription id="email-help">We never share it.</FieldDescription>
  <FieldError errors={errors} />
</Field>`,
    },
    api: [
      { name: 'Field', props: [
        { name: 'orientation', type: '"vertical" | "horizontal" | "responsive"', default: '"vertical"', description: 'Where the label sits relative to the control. responsive stacks on small screens.' },
        { name: 'invalid', type: 'boolean', default: 'false', description: 'Marks the field invalid and colors its label and description.' },
      ] },
      { name: 'FieldError', props: [{ name: 'errors', type: '(string | { message?: string })[]', description: 'Messages to show. Duplicates are removed. Renders nothing when empty.' }] },
    ],
    accessibility: [
      'FieldSet and FieldLegend render a real fieldset and legend, which screen readers announce as a group.',
      'FieldError uses role="alert". Field only lays things out; for react-hook-form wiring use Form.',
    ],
  },
  {
    slug: 'empty',
    title: 'Empty',
    description: 'An empty state for lists, search results and first-run screens.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'empty-demo' }],
    usage: {
      import: `import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@kerdosui/react'`,
      code: `<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
    <EmptyTitle>No messages</EmptyTitle>
    <EmptyDescription>New messages appear here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Compose</Button></EmptyContent>
</Empty>`,
    },
    api: [{ name: 'EmptyMedia', props: [{ name: 'variant', type: '"default" | "icon"', default: '"default"', description: 'icon draws a rounded tile behind the icon.' }] }],
    accessibility: ['The media is decorative and hidden from screen readers. Put the meaning in the title and description.'],
  },
  {
    slug: 'item',
    title: 'Item',
    description: 'A flexible row for lists, settings and menus: media, text and actions.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'item-demo' }],
    usage: {
      import: `import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@kerdosui/react'`,
      code: `<Item variant="outline">
  <ItemMedia variant="icon"><Shield /></ItemMedia>
  <ItemContent>
    <ItemTitle>Security alerts</ItemTitle>
    <ItemDescription>Get notified about sign-ins.</ItemDescription>
  </ItemContent>
  <ItemActions><Switch aria-label="Security alerts" /></ItemActions>
</Item>`,
    },
    api: [
      { name: 'Item', props: [
        { name: 'variant', type: '"default" | "outline" | "muted"', default: '"default"', description: 'Surface style.' },
        { name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Padding.' },
        { name: 'asChild', type: 'boolean', default: 'false', description: 'Render the child, such as a link, as the item.' },
      ] },
      { name: 'ItemMedia', props: [{ name: 'variant', type: '"default" | "icon" | "image"', default: '"default"', description: 'Frame for the media.' }] },
    ],
    accessibility: ['Item and ItemGroup add no ARIA roles, so a row can be a link, a button or plain content. For a real list, set role="list" on the ItemGroup and role="listitem" on every plain Item. With asChild, the child keeps its own role, so a link stays a link.'],
  },
  {
    slug: 'native-select',
    title: 'Native Select',
    description: 'A styled native select. It uses the browser picker, which is best on touch devices.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'native-select-demo' }],
    usage: {
      import: `import { NativeSelect, NativeSelectOption } from '@kerdosui/react'`,
      code: `<NativeSelect aria-label="Country" defaultValue="">
  <NativeSelectOption value="" disabled>Select a country</NativeSelectOption>
  <NativeSelectOption value="us">United States</NativeSelectOption>
</NativeSelect>`,
    },
    api: [{ name: 'NativeSelect', description: 'Accepts every native select attribute.', props: [{ name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Height.' }] }],
    accessibility: ['It is a real select element, so keyboard, form submission and assistive technology work without extra code. Use Select when you need custom option rendering.'],
  },
  {
    slug: 'combobox',
    title: 'Combobox',
    description: 'Pick one option from a searchable list, with optional server-side search.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'combobox-demo' },
      { name: 'combobox-async', title: 'Async search', description: 'Pass onSearchChange to search on a server, and set options from the response.' },
    ],
    usage: {
      import: `import { Combobox } from '@kerdosui/react'`,
      code: `<Combobox
  options={[{ value: 'next', label: 'Next.js' }, { value: 'remix', label: 'Remix' }]}
  value={value}
  onValueChange={setValue}
  placeholder="Select framework"
/>`,
    },
    api: [
      { name: 'Combobox', props: [
        { name: 'options', type: '{ value: string; label: string; disabled?: boolean }[]', description: 'The choices.' },
        { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial value. An empty string means nothing selected.' },
        { name: 'onValueChange', type: '(value: string) => void', description: 'Called with the new value, or "" when cleared.' },
        { name: 'clearable', type: 'boolean', default: 'false', description: 'Show a clear button.' },
        { name: 'onSearchChange', type: '(query: string) => void', description: 'Turns on server-side search: local filtering is off.' },
        { name: 'loading', type: 'boolean', default: 'false', description: 'Show a loading state in the list.' },
      ] },
    ],
    keyboard: [
      { keys: 'Enter / Space / ArrowDown', description: 'Opens the list from the trigger.' },
      { keys: 'ArrowDown / ArrowUp', description: 'Moves between options.' },
      { keys: 'Enter', description: 'Chooses the highlighted option and closes the list.' },
      { keys: 'Escape', description: 'Closes the list.' },
    ],
    accessibility: ['Use MultiSelect when more than one value is allowed. Give the trigger a visible Label (with id) or an aria-label.'],
  },
  {
    slug: 'carousel',
    title: 'Carousel',
    description: 'A swipeable, keyboard-friendly slider built on Embla, with optional dots.',
    category: 'Components',
    primitive: { name: 'Embla Carousel', href: 'https://www.embla-carousel.com' },
    isNew: true,
    examples: [
      { name: 'carousel-demo' },
      { name: 'carousel-multiple', title: 'Several slides', description: 'Set a basis class on each item to show more than one at a time.' },
    ],
    usage: {
      import: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@kerdosui/react'`,
      code: `<Carousel aria-label="Featured">
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    },
    api: [
      { name: 'Carousel', props: [
        { name: 'opts', type: 'EmblaOptionsType', description: 'Embla options, such as { loop: true, align: "start" }.' },
        { name: 'plugins', type: 'EmblaPluginType[]', description: 'Embla plugins, such as autoplay.' },
        { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Scroll direction.' },
        { name: 'setApi', type: '(api: CarouselApi) => void', description: 'Receives the Embla API, for example to read the current slide.' },
      ] },
      { name: 'CarouselDots', description: 'One button per slide. The current one has aria-current.', props: [] },
    ],
    keyboard: [
      { keys: 'ArrowLeft / ArrowRight', description: 'Previous and next slide (ArrowUp and ArrowDown when vertical).' },
      { keys: 'Tab', description: 'Moves to the previous, next and dot buttons.' },
    ],
    accessibility: ['Renders a region with aria-roledescription="carousel", and each slide is a group with aria-roledescription="slide".', 'If you add autoplay, give people a way to pause it.'],
  },
  {
    slug: 'resizable',
    title: 'Resizable',
    description: 'Panels the user can resize by dragging or with the keyboard.',
    category: 'Components',
    primitive: { name: 'react-resizable-panels', href: 'https://github.com/bvaughn/react-resizable-panels' },
    isNew: true,
    examples: [{ name: 'resizable-demo' }],
    usage: {
      import: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@kerdosui/react'`,
      code: `<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={30}>One</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel defaultSize={70}>Two</ResizablePanel>
</ResizablePanelGroup>`,
    },
    api: [
      { name: 'ResizablePanelGroup', props: [{ name: 'direction', type: '"horizontal" | "vertical"', description: 'Layout direction.' }, { name: 'autoSaveId', type: 'string', description: 'Remember sizes in localStorage under this key.' }] },
      { name: 'ResizablePanel', props: [
        { name: 'defaultSize / minSize / maxSize', type: 'number', description: 'Sizes as percentages of the group.' },
        { name: 'collapsible', type: 'boolean', default: 'false', description: 'Allow collapsing below minSize.' },
      ] },
      { name: 'ResizableHandle', props: [{ name: 'withHandle', type: 'boolean', default: 'false', description: 'Show a grip in the divider.' }] },
    ],
    keyboard: [
      { keys: 'ArrowLeft / ArrowRight', description: 'Moves a horizontal divider (ArrowUp and ArrowDown when vertical).' },
      { keys: 'Home / End', description: 'Moves the divider to its minimum or maximum.' },
    ],
    accessibility: ['The divider is a focusable separator that reports its position with aria-valuenow.'],
  },
  {
    slug: 'menubar',
    title: 'Menubar',
    description: 'A horizontal bar of menus, like the File Edit View bar of a desktop app.',
    category: 'Components',
    primitive: radix('Menubar', 'menubar'),
    isNew: true,
    examples: [{ name: 'menubar-demo' }],
    usage: {
      import: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '@kerdosui/react'`,
      code: `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New Tab</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
    },
    keyboard: [
      { keys: 'ArrowRight / ArrowLeft', description: 'Moves between menus in the bar, and opens or closes submenus.' },
      { keys: 'ArrowDown / ArrowUp', description: 'Moves between items.' },
      { keys: 'Enter / Space', description: 'Opens a menu or runs an item.' },
      { keys: 'Escape', description: 'Closes the menu.' },
    ],
    accessibility: ['Follows the WAI-ARIA menubar pattern. Checkbox and radio items report their state.'],
  },
  {
    slug: 'navigation-menu',
    title: 'Navigation Menu',
    description: 'A site navigation bar with dropdown panels that animate between sizes.',
    category: 'Components',
    primitive: radix('Navigation Menu', 'navigation-menu'),
    isNew: true,
    examples: [{ name: 'navigation-menu-demo' }],
    usage: {
      import: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@kerdosui/react'`,
      code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Products</NavigationMenuTrigger>
      <NavigationMenuContent>...</NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>Docs</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    },
    keyboard: [
      { keys: 'ArrowLeft / ArrowRight', description: 'Moves between triggers and links.' },
      { keys: 'Enter / Space / ArrowDown', description: 'Opens the panel of a trigger.' },
      { keys: 'Escape', description: 'Closes the panel.' },
    ],
    accessibility: ['Renders a nav landmark. Use NavigationMenuLink asChild with your router link so navigation stays client-side.'],
  },
]
