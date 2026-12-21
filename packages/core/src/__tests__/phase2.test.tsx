import * as React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
  Label,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  RadioGroup,
  RadioGroupItem,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from '../index'

describe('Accordion', () => {
  it('opens and closes a section', async () => {
    const user = userEvent.setup()
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="a">
          <AccordionTrigger>Question</AccordionTrigger>
          <AccordionContent>Answer</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    const trigger = screen.getByRole('button', { name: 'Question' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Answer')).toBeVisible()
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Collapsible', () => {
  it('toggles content', async () => {
    const user = userEvent.setup()
    render(
      <Collapsible>
        <CollapsibleTrigger>More</CollapsibleTrigger>
        <CollapsibleContent>Hidden</CollapsibleContent>
      </Collapsible>
    )
    expect(screen.queryByText('Hidden')).toBeNull()
    await user.click(screen.getByText('More'))
    expect(screen.getByText('Hidden')).toBeInTheDocument()
  })
})

describe('RadioGroup', () => {
  it('checks one item at a time and reports changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(
      <RadioGroup defaultValue="a" onValueChange={onChange}>
        <RadioGroupItem value="a" id="a" />
        <Label htmlFor="a">A</Label>
        <RadioGroupItem value="b" id="b" />
        <Label htmlFor="b">B</Label>
      </RadioGroup>
    )
    expect(screen.getByRole('radio', { name: 'A' })).toBeChecked()
    await user.click(screen.getByRole('radio', { name: 'B' }))
    expect(onChange).toHaveBeenCalledWith('b')
    expect(screen.getByRole('radio', { name: 'A' })).not.toBeChecked()
  })
})

describe('Toggle and ToggleGroup', () => {
  it('toggles pressed state', async () => {
    const user = userEvent.setup()
    render(<Toggle aria-label="Bold">B</Toggle>)
    const toggle = screen.getByRole('button', { name: 'Bold' })
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })

  it('supports multiple selection in a group', async () => {
    const user = userEvent.setup()
    render(
      <ToggleGroup type="multiple">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>
    )
    await user.click(screen.getByText('A'))
    await user.click(screen.getByText('B'))
    expect(screen.getByText('A')).toHaveAttribute('data-state', 'on')
    expect(screen.getByText('B')).toHaveAttribute('data-state', 'on')
  })
})

describe('Breadcrumb', () => {
  it('labels the nav and marks the current page', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Now</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument()
    expect(screen.getByText('Now')).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  })

  it('renders a custom element with asChild', () => {
    render(
      <BreadcrumbLink asChild>
        <button>Custom</button>
      </BreadcrumbLink>
    )
    expect(screen.getByRole('button', { name: 'Custom' })).toBeInTheDocument()
  })
})

describe('Pagination', () => {
  it('marks the active page', () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#1">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#2" isActive>
              2
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    expect(screen.getByRole('navigation', { name: 'pagination' })).toBeInTheDocument()
    expect(screen.getByText('2')).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('1')).not.toHaveAttribute('aria-current')
  })
})

describe('Table', () => {
  it('renders semantic table parts', () => {
    render(
      <Table>
        <TableCaption>Invoices</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )
    expect(screen.getByRole('table', { name: 'Invoices' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'ID' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'INV1' })).toBeInTheDocument()
  })
})

describe('Kbd', () => {
  it('renders a kbd element and forwards ref', () => {
    const ref = React.createRef<HTMLElement>()
    render(<Kbd ref={ref}>⌘</Kbd>)
    expect(ref.current?.tagName).toBe('KBD')
  })
})

describe('Sheet', () => {
  it('opens from the trigger and closes with Escape', async () => {
    const user = userEvent.setup()
    render(
      <Sheet>
        <SheetTrigger>Open</SheetTrigger>
        <SheetContent side="left">
          <SheetTitle>Title</SheetTitle>
          <SheetDescription>Body</SheetDescription>
        </SheetContent>
      </Sheet>
    )
    await user.click(screen.getByText('Open'))
    expect(screen.getByRole('dialog', { name: 'Title' })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('AlertDialog', () => {
  it('requires a response and runs the action', async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    render(
      <AlertDialog>
        <AlertDialogTrigger>Delete</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Sure?</AlertDialogTitle>
          <AlertDialogDescription>Cannot undo.</AlertDialogDescription>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onAction}>Yes</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>
    )
    await user.click(screen.getByText('Delete'))
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
    await user.click(screen.getByText('Yes'))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('alertdialog')).toBeNull()
  })
})

describe('Command', () => {
  it('filters items as the user types', () => {
    // cmdk relies on these browser APIs that jsdom lacks
    window.HTMLElement.prototype.scrollIntoView = vi.fn()
    class RO {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('ResizeObserver', RO)

    render(
      <Command>
        <CommandInput placeholder="Search" />
        <CommandList>
          <CommandEmpty>Nothing</CommandEmpty>
          <CommandItem>Apple</CommandItem>
          <CommandItem>Banana</CommandItem>
        </CommandList>
      </Command>
    )
    fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: 'ban' } })
    expect(screen.queryByText('Apple')).toBeNull()
    expect(screen.getByText('Banana')).toBeInTheDocument()
    fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: 'zzz' } })
    expect(screen.getByText('Nothing')).toBeInTheDocument()
  })
})
