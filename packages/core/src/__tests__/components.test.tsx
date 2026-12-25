import * as React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Badge,
  Button,
  CopyButton,
  Skeleton,
  Spinner,
  ThemeToggle,
  KerdosProvider,
} from '../index'

describe('Button', () => {
  it('renders a button with children', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('is disabled while loading', () => {
    render(<Button loading>Save</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('renders the child element with asChild', () => {
    render(
      <Button asChild>
        <a href="/docs">Docs</a>
      </Button>
    )
    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link).toHaveAttribute('href', '/docs')
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('supports asChild together with loading', () => {
    render(
      <Button asChild loading>
        <a href="/docs">Docs</a>
      </Button>
    )
    const link = screen.getByRole('link')
    expect(link.querySelector('svg')).not.toBeNull()
    expect(link).toHaveTextContent('Docs')
  })
})

describe('forwardRef', () => {
  it('forwards refs on div-based components', () => {
    const badge = React.createRef<HTMLDivElement>()
    const skeleton = React.createRef<HTMLDivElement>()
    const spinner = React.createRef<HTMLDivElement>()
    render(
      <>
        <Badge ref={badge}>New</Badge>
        <Skeleton ref={skeleton} />
        <Spinner ref={spinner} />
      </>
    )
    expect(badge.current).toBeInstanceOf(HTMLDivElement)
    expect(skeleton.current).toBeInstanceOf(HTMLDivElement)
    expect(spinner.current).toBeInstanceOf(HTMLDivElement)
  })

  it('forwards refs on button-based components', () => {
    const copy = React.createRef<HTMLButtonElement>()
    const toggle = React.createRef<HTMLButtonElement>()
    render(
      <KerdosProvider>
        <CopyButton ref={copy} value="x" />
        <ThemeToggle ref={toggle} />
      </KerdosProvider>
    )
    expect(copy.current).toBeInstanceOf(HTMLButtonElement)
    expect(toggle.current).toBeInstanceOf(HTMLButtonElement)
  })
})

describe('Spinner', () => {
  it('has an accessible status role', () => {
    render(<Spinner label="Fetching" />)
    expect(screen.getByRole('status', { name: 'Fetching' })).toBeInTheDocument()
  })
})

describe('CommandSeparator', () => {
  it('is presentational so the listbox only contains options and groups', async () => {
    const { Command, CommandGroup, CommandItem, CommandList, CommandSeparator, CommandInput } = await import('../index')
    window.HTMLElement.prototype.scrollIntoView = () => {}
    class RO {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    ;(globalThis as unknown as { ResizeObserver: typeof RO }).ResizeObserver = RO
    const { container } = render(
      <Command>
        <CommandInput placeholder="Search" />
        <CommandList>
          <CommandGroup heading="A">
            <CommandItem>One</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="B">
            <CommandItem>Two</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )
    expect(container.querySelector('[role="separator"]')).toBeNull()
    expect(container.querySelector('[role="presentation"][aria-hidden="true"]')).not.toBeNull()
    fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: 'one' } })
    expect(container.querySelector('[role="presentation"][aria-hidden="true"]')).toBeNull()
  })
})
