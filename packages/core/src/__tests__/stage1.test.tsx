import * as React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  Button,
  ButtonGroup,
  ButtonGroupText,
  Carousel,
  CarouselContent,
  CarouselItem,
  Combobox,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  NativeSelect,
  NativeSelectOption,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  REGEXP_ONLY_CHARS,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  navigationMenuTriggerStyle,
  type CarouselApi,
} from '../index'

beforeEach(() => {
  window.HTMLElement.prototype.scrollIntoView = vi.fn()
  window.HTMLElement.prototype.hasPointerCapture = vi.fn(() => false)
  window.HTMLElement.prototype.setPointerCapture = vi.fn()
  window.HTMLElement.prototype.releasePointerCapture = vi.fn()
  class Observer {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  }
  vi.stubGlobal('ResizeObserver', Observer)
  vi.stubGlobal('IntersectionObserver', Observer)
  window.requestAnimationFrame = ((cb: FrameRequestCallback) => {
    cb(0)
    return 0
  }) as typeof window.requestAnimationFrame
})

describe('ButtonGroup', () => {
  it('is a labelled group and joins children', () => {
    render(
      <ButtonGroup aria-label="Align">
        <Button variant="outline">Left</Button>
        <Button variant="outline">Right</Button>
        <ButtonGroupText>px</ButtonGroupText>
      </ButtonGroup>
    )
    const group = screen.getByRole('group', { name: 'Align' })
    expect(group).toHaveAttribute('data-orientation', 'horizontal')
    expect(group.className).toContain('rounded-l-none')
  })

  it('supports a vertical layout', () => {
    render(<ButtonGroup orientation="vertical" aria-label="v" />)
    expect(screen.getByRole('group')).toHaveClass('flex-col')
  })
})

describe('InputGroup', () => {
  it('focuses the input when the addon is clicked, but not when a button inside it is', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <InputGroup>
        <InputGroupAddon data-testid="addon">@</InputGroupAddon>
        <InputGroupInput aria-label="Handle" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={onClick}>Copy</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    )
    await user.click(screen.getByTestId('addon'))
    expect(screen.getByLabelText('Handle')).toHaveFocus()
    ;(document.activeElement as HTMLElement).blur()
    await user.click(screen.getByRole('button', { name: 'Copy' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(screen.getByLabelText('Handle')).not.toHaveFocus()
  })

  it('marks addon alignment and passes input props through', () => {
    render(
      <InputGroup>
        <InputGroupAddon align="block-start" data-testid="a">x</InputGroupAddon>
        <InputGroupInput aria-label="n" placeholder="Name" disabled />
      </InputGroup>
    )
    expect(screen.getByTestId('a')).toHaveAttribute('data-align', 'block-start')
    expect(screen.getByPlaceholderText('Name')).toBeDisabled()
  })
})

describe('Field', () => {
  it('connects the label to the control and describes the group', () => {
    render(
      <Field>
        <FieldLabel htmlFor="e">Email</FieldLabel>
        <input id="e" aria-describedby="e-help" />
        <FieldDescription id="e-help">We never share it.</FieldDescription>
      </Field>
    )
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('We never share it.')
  })

  it('flags invalid fields and orientation', () => {
    render(
      <Field invalid orientation="horizontal" data-testid="f">
        <FieldContent>x</FieldContent>
      </Field>
    )
    expect(screen.getByTestId('f')).toHaveAttribute('data-invalid', 'true')
    expect(screen.getByTestId('f')).toHaveAttribute('data-orientation', 'horizontal')
  })

  it('FieldError dedupes messages, announces them and renders nothing when empty', () => {
    const { rerender, container } = render(<FieldError errors={[{ message: 'Too short' }, 'Too short', { message: 'No digits' }, undefined]} />)
    const alert = screen.getByRole('alert')
    expect(within(alert).getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Too short', 'No digits'])
    rerender(<FieldError errors={['Required']} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
    expect(screen.getByRole('alert').querySelector('ul')).toBeNull()
    rerender(<FieldError errors={[]} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('FieldSet uses a real fieldset with a legend', () => {
    render(
      <FieldSet>
        <FieldLegend>Notifications</FieldLegend>
      </FieldSet>
    )
    expect(screen.getByRole('group', { name: 'Notifications' }).tagName).toBe('FIELDSET')
  })
})

describe('Empty and Item', () => {
  it('Empty renders its parts and hides decorative media', () => {
    render(
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon" data-testid="m">i</EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
    expect(screen.getByText('No results')).toBeInTheDocument()
    expect(screen.getByTestId('m')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByTestId('m')).toHaveAttribute('data-variant', 'icon')
  })

  it('Item has no list roles by default, can opt in, and can render a link with asChild', () => {
    render(
      <ItemGroup role="list">
        <Item variant="outline" role="listitem">
          <ItemContent>
            <ItemTitle>Billing</ItemTitle>
            <ItemDescription>Manage plans.</ItemDescription>
          </ItemContent>
        </Item>
        <Item asChild>
          <a href="/docs">Docs</a>
        </Item>
      </ItemGroup>
    )
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs')
  })

  it('Item adds no ARIA roles unless asked, so mixed rows stay valid', () => {
    const { container } = render(
      <ItemGroup>
        <Item>x</Item>
      </ItemGroup>
    )
    expect(container.querySelector('[role]')).toBeNull()
  })
})

describe('NativeSelect', () => {
  it('renders a real select that changes value', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <NativeSelect aria-label="Country" defaultValue="" onChange={onChange}>
        <NativeSelectOption value="" disabled>
          Select
        </NativeSelectOption>
        <NativeSelectOption value="us">United States</NativeSelectOption>
        <NativeSelectOption value="de">Germany</NativeSelectOption>
      </NativeSelect>
    )
    const select = screen.getByRole('combobox', { name: 'Country' })
    await user.selectOptions(select, 'de')
    expect(select).toHaveValue('de')
    expect(onChange).toHaveBeenCalled()
    expect(screen.getAllByRole('option')).toHaveLength(3)
  })

  it('supports sizes and disabling', () => {
    render(<NativeSelect aria-label="s" size="sm" disabled />)
    const select = screen.getByRole('combobox')
    expect(select).toHaveClass('h-9')
    expect(select).toBeDisabled()
  })
})

describe('InputOTP', () => {
  const setup = (props: Partial<React.ComponentProps<typeof InputOTP>> = {}) => {
    const onChange = vi.fn()
    const onComplete = vi.fn()
    const utils = render(
      <InputOTP maxLength={6} onChange={onChange} onComplete={onComplete} {...props}>
        <InputOTPGroup>
          {[0, 1, 2].map((i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    )
    return { onChange, onComplete, input: screen.getByLabelText('One-time code') as HTMLInputElement, ...utils }
  }
  const boxes = (c: HTMLElement) => [...c.querySelectorAll('[data-active], [aria-hidden="true"].relative')].map((e) => e.textContent)

  it('is a single labelled input that suits SMS autofill', () => {
    const { input } = setup()
    expect(input).toHaveAttribute('autocomplete', 'one-time-code')
    expect(input).toHaveAttribute('inputmode', 'numeric')
    expect(input).toHaveAttribute('maxlength', '6')
  })

  it('fills boxes as you type and completes once', async () => {
    const user = userEvent.setup()
    const { input, onChange, onComplete, container } = setup()
    await user.type(input, '1234')
    expect(onChange).toHaveBeenLastCalledWith('1234')
    expect(onComplete).not.toHaveBeenCalled()
    await user.type(input, '56')
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(onComplete).toHaveBeenCalledWith('123456')
    expect(container.querySelectorAll('[data-filled]')).toHaveLength(6)
  })

  it('ignores characters the pattern does not allow', async () => {
    const user = userEvent.setup()
    const { input, onChange } = setup()
    await user.type(input, '1a2b3')
    expect(input.value).toBe('123')
    expect(onChange).toHaveBeenLastCalledWith('123')
  })

  it('accepts letters when the pattern allows them', async () => {
    const user = userEvent.setup()
    const { input } = setup({ pattern: REGEXP_ONLY_CHARS })
    await user.type(input, 'ab1c')
    expect(input.value).toBe('abc')
    expect(input).toHaveAttribute('inputmode', 'text')
  })

  it('pastes a code, dropping separators and truncating', async () => {
    const user = userEvent.setup()
    const { input, onComplete } = setup()
    input.focus()
    await user.paste('123 456-789')
    expect(input.value).toBe('123456')
    expect(onComplete).toHaveBeenCalledWith('123456')
  })

  it('deletes with backspace and can complete again', async () => {
    const user = userEvent.setup()
    const { input, onComplete } = setup({ defaultValue: '12345' })
    await user.click(input)
    await user.keyboard('{Backspace}')
    expect(input.value).toBe('1234')
    await user.keyboard('56')
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('marks the next empty box as active only while focused', async () => {
    const user = userEvent.setup()
    const { input, container } = setup({ defaultValue: '12' })
    expect(container.querySelector('[data-active]')).toBeNull()
    await user.click(input)
    const active = container.querySelector('[data-active]')!
    expect(active).toBe(container.querySelectorAll('[aria-hidden="true"].relative')[2])
    await user.tab()
    expect(container.querySelector('[data-active]')).toBeNull()
  })

  it('works controlled and respects disabled', async () => {
    const user = userEvent.setup()
    const { input, onChange, rerender } = setup({ value: '99' })
    await user.type(input, '1')
    expect(onChange).toHaveBeenCalledWith('991')
    expect(input.value).toBe('99')
    rerender(
      <InputOTP maxLength={6} value="" disabled>
        <InputOTPSlot index={0} />
      </InputOTP>
    )
    expect(screen.getByLabelText('One-time code')).toBeDisabled()
  })

  it('InputOTPSlot needs an InputOTP parent', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const stop = (e: ErrorEvent) => e.preventDefault()
    window.addEventListener('error', stop)
    expect(() => render(<InputOTPSlot index={0} />)).toThrow(/InputOTP/)
    window.removeEventListener('error', stop)
    spy.mockRestore()
    void boxes
  })
})

describe('Combobox', () => {
  const options = [
    { value: 'next', label: 'Next.js' },
    { value: 'remix', label: 'Remix' },
    { value: 'astro', label: 'Astro', disabled: true },
  ]

  it('shows the placeholder, filters, selects and closes', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Combobox aria-label="Framework" options={options} onValueChange={onValueChange} placeholder="Pick one" />)
    const trigger = screen.getByRole('combobox', { name: 'Framework' })
    expect(trigger).toHaveTextContent('Pick one')
    await user.click(trigger)
    await user.type(await screen.findByPlaceholderText('Search...'), 'rem')
    expect(screen.getAllByRole('option')).toHaveLength(1)
    await user.click(screen.getByRole('option', { name: /Remix/ }))
    expect(onValueChange).toHaveBeenCalledWith('remix')
    expect(trigger).toHaveTextContent('Remix')
    expect(screen.queryByPlaceholderText('Search...')).toBeNull()
  })

  it('clears the choice when clearable', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Combobox aria-label="F" options={options} defaultValue="next" clearable onValueChange={onValueChange} />)
    expect(screen.getByRole('combobox')).toHaveTextContent('Next.js')
    await user.click(screen.getByRole('button', { name: 'Clear selection' }))
    expect(onValueChange).toHaveBeenCalledWith('')
    expect(screen.getByRole('combobox')).toHaveTextContent('Select an option')
  })

  it('does not select disabled options and can be disabled', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    const { rerender } = render(<Combobox aria-label="F" options={options} onValueChange={onValueChange} />)
    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: /Astro/ }))
    expect(onValueChange).not.toHaveBeenCalled()
    await user.keyboard('{Escape}')
    rerender(<Combobox aria-label="F" options={options} disabled />)
    expect(screen.getByRole('combobox', { name: 'F' })).toBeDisabled()
  })

  it('keeps the chosen label when async results change', async () => {
    const user = userEvent.setup()
    function Async() {
      const [results, setResults] = React.useState([{ value: 'a', label: 'Alpha' }])
      return <Combobox aria-label="A" options={results} onSearchChange={(q) => q === 'zz' && setResults([{ value: 'z', label: 'Zeta' }])} />
    }
    render(<Async />)
    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: /Alpha/ }))
    await user.click(screen.getByRole('combobox'))
    await user.type(await screen.findByPlaceholderText('Search...'), 'zz')
    expect(await screen.findByRole('option', { name: /Zeta/ })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.getByRole('combobox')).toHaveTextContent('Alpha')
  })
})

describe('Carousel', () => {
  it('has carousel and slide semantics and hands out its API', async () => {
    let api: CarouselApi
    render(
      <Carousel setApi={(a) => (api = a)} aria-label="Photos">
        <CarouselContent>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
      </Carousel>
    )
    const region = screen.getByRole('region', { name: 'Photos' })
    expect(region).toHaveAttribute('aria-roledescription', 'carousel')
    const slides = screen.getAllByRole('group')
    expect(slides).toHaveLength(2)
    expect(slides[0]).toHaveAttribute('aria-roledescription', 'slide')
    await vi.waitFor(() => expect(api).toBeDefined())
  })

  it('moves with the arrow keys', async () => {
    let api: NonNullable<CarouselApi> | undefined
    render(
      <Carousel setApi={(a) => (api = a ?? undefined)} aria-label="c">
        <CarouselContent>
          <CarouselItem>One</CarouselItem>
          <CarouselItem>Two</CarouselItem>
        </CarouselContent>
      </Carousel>
    )
    await vi.waitFor(() => expect(api).toBeDefined())
    const next = vi.spyOn(api!, 'scrollNext')
    const prev = vi.spyOn(api!, 'scrollPrev')
    fireEvent.keyDown(screen.getByText('One'), { key: 'ArrowRight' })
    fireEvent.keyDown(screen.getByText('One'), { key: 'ArrowLeft' })
    expect(next).toHaveBeenCalledTimes(1)
    expect(prev).toHaveBeenCalledTimes(1)
  })

  it('throws when its parts are used outside a Carousel', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const stop = (e: ErrorEvent) => e.preventDefault()
    window.addEventListener('error', stop)
    expect(() => render(<CarouselItem>x</CarouselItem>)).toThrow(/Carousel/)
    window.removeEventListener('error', stop)
    spy.mockRestore()
  })
})

describe('Resizable', () => {
  it('renders panels with a focusable separator', () => {
    render(
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel defaultSize={30}>A</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={70}>B</ResizablePanel>
      </ResizablePanelGroup>
    )
    const handle = screen.getByRole('separator')
    expect(handle).toHaveAttribute('tabindex', '0')
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })
  // Keyboard resizing needs real layout, so it is covered by the Playwright suite
})

describe('Menubar', () => {
  it('opens a menu and runs an item', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={onSelect}>New tab</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Undo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    )
    expect(screen.getByRole('menubar')).toBeInTheDocument()
    await user.click(screen.getByRole('menuitem', { name: 'File' }))
    await user.click(await screen.findByRole('menuitem', { name: 'New tab' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})

describe('NavigationMenu', () => {
  it('opens a panel with links', async () => {
    const user = userEvent.setup()
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>
              Docs
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('href', '/docs')
    await user.click(screen.getByRole('button', { name: 'Products' }))
    expect(await screen.findByRole('link', { name: 'Analytics' })).toHaveAttribute('href', '/analytics')
    expect(screen.getByRole('button', { name: 'Products' })).toHaveAttribute('aria-expanded', 'true')
    void act
  })
})
