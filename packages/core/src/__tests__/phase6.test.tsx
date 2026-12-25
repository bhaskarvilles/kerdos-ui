import * as React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'
import {
  Button,
  Calendar,
  DataTable,
  DataTableColumnHeader,
  DatePicker,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Stepper,
  Timeline,
  TimelineItem,
  createSelectColumn,
  type ColumnDef,
} from '../index'

// ---------------------------------------------------------------- Form
function SignupForm({ onSubmit }: { onSubmit: (v: { email: string }) => void }) {
  const form = useForm<{ email: string }>({ defaultValues: { email: '' } })
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          rules={{ required: 'Email is required', pattern: { value: /\S+@\S+/, message: 'Enter a valid email' } }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>We never share it.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Save</Button>
      </form>
    </Form>
  )
}

describe('Form', () => {
  it('links label, input and description', () => {
    render(<SignupForm onSubmit={vi.fn()} />)
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'false')
    const describedBy = input.getAttribute('aria-describedby')!
    expect(document.getElementById(describedBy.split(' ')[0])).toHaveTextContent('We never share it.')
  })

  it('shows validation errors accessibly and blocks submit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<SignupForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Save' }))

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Email is required')
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input.getAttribute('aria-describedby')).toContain(alert.id)
    expect(screen.getByText('Email').className).toMatch(/destructive/)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits valid values and clears the error', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<SignupForm onSubmit={onSubmit} />)
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await screen.findByRole('alert')
    await user.type(screen.getByLabelText('Email'), 'ada@example.com')
    await user.click(screen.getByRole('button', { name: 'Save' }))
    await vi.waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit.mock.calls[0][0]).toEqual({ email: 'ada@example.com' })
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('throws when parts are used outside a field', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const stop = (e: ErrorEvent) => e.preventDefault()
    window.addEventListener('error', stop)
    function Bad() {
      const form = useForm()
      return (
        <Form {...form}>
          <FormItem>
            <FormLabel>x</FormLabel>
          </FormItem>
        </Form>
      )
    }
    expect(() => render(<Bad />)).toThrow(/FormField/)
    window.removeEventListener('error', stop)
    spy.mockRestore()
  })
})

// ---------------------------------------------------------------- Stepper
describe('Stepper', () => {
  const steps = [{ title: 'Account' }, { title: 'Profile' }, { title: 'Review' }]

  it('marks complete, current and upcoming steps', () => {
    render(<Stepper steps={steps} current={1} />)
    const items = screen.getAllByRole('listitem')
    expect(items.map((i) => i.getAttribute('data-status'))).toEqual(['complete', 'current', 'upcoming'])
    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[0]).not.toHaveAttribute('aria-current')
    expect(screen.getByText(/Account/).textContent).toContain('completed')
    expect(screen.getByText(/Review/).textContent).toContain('not started')
  })

  it('is not interactive without onStepClick', () => {
    render(<Stepper steps={steps} current={1} />)
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })

  it('lets users go back but not skip ahead by default', async () => {
    const user = userEvent.setup()
    const onStepClick = vi.fn()
    render(<Stepper steps={steps} current={1} onStepClick={onStepClick} />)
    expect(screen.getAllByRole('button')).toHaveLength(2)
    await user.click(screen.getByRole('button', { name: /Account/ }))
    expect(onStepClick).toHaveBeenCalledWith(0)
  })

  it('supports custom clickability and error steps', () => {
    render(
      <Stepper
        steps={[{ title: 'A' }, { title: 'B', error: true }, { title: 'C' }]}
        current={0}
        onStepClick={() => {}}
        isStepClickable={() => true}
        orientation="vertical"
      />
    )
    expect(screen.getAllByRole('button')).toHaveLength(3)
    expect(screen.getByText(/B/).textContent).toContain('has an error')
  })
})

// ---------------------------------------------------------------- Timeline
describe('Timeline', () => {
  it('renders events with machine-readable times', () => {
    render(
      <Timeline>
        <TimelineItem title="Deployed" time="2 min ago" dateTime="2026-01-01T10:00:00Z" status="success">
          Version 2.1 is live.
        </TimelineItem>
        <TimelineItem title="Build passed" />
      </Timeline>
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('2 min ago').closest('time')).toHaveAttribute('datetime', '2026-01-01T10:00:00Z')
    expect(screen.getByText('Version 2.1 is live.')).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------- DataTable
interface Row {
  id: string
  name: string
  amount: number
}
const rows: Row[] = Array.from({ length: 25 }, (_, i) => ({
  id: `r${i + 1}`,
  name: `User ${String(i + 1).padStart(2, '0')}`,
  amount: (i * 37) % 100,
}))
const columns: ColumnDef<Row>[] = [
  createSelectColumn<Row>(),
  { accessorKey: 'name', header: ({ column }) => <DataTableColumnHeader column={column} title="Name" /> },
  { accessorKey: 'amount', header: 'Amount' },
]

const bodyRows = () => screen.getAllByRole('row').slice(1)
const names = () => bodyRows().map((r) => within(r).queryByText(/User \d+/)?.textContent)

describe('DataTable', () => {
  it('renders the first page and page status', () => {
    render(<DataTable columns={columns} data={rows} getRowId={(r) => r.id} />)
    expect(bodyRows()).toHaveLength(10)
    expect(screen.getByText('Page 1 of 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to previous page' })).toBeDisabled()
  })

  it('pages forward and back', async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={rows} />)
    await user.click(screen.getByRole('button', { name: 'Go to next page' }))
    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument()
    expect(names()[0]).toBe('User 11')
    await user.click(screen.getByRole('button', { name: 'Go to last page' }))
    expect(bodyRows()).toHaveLength(5)
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Go to first page' }))
    expect(names()[0]).toBe('User 01')
  })

  it('sorts a column and reports it with aria-sort', async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={rows} />)
    const header = screen.getByRole('columnheader', { name: /Name/ })
    expect(header).not.toHaveAttribute('aria-sort')
    await user.click(screen.getByRole('button', { name: /Sort by Name/ }))
    expect(header).toHaveAttribute('aria-sort', 'ascending')
    await user.click(screen.getByRole('button', { name: /Sort by Name/ }))
    expect(header).toHaveAttribute('aria-sort', 'descending')
    expect(names()[0]).toBe('User 25')
  })

  it('filters rows by a column', async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={rows} filterColumn="name" filterPlaceholder="Filter names" />)
    await user.type(screen.getByPlaceholderText('Filter names'), 'User 2')
    expect(bodyRows()).toHaveLength(6) // 20 to 25
    expect(screen.getByText('0 of 6 row(s) selected.')).toBeInTheDocument()
  })

  it('shows the empty message when nothing matches', async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={rows} filterColumn="name" emptyMessage="Nothing here" />)
    await user.type(screen.getByPlaceholderText('Filter...'), 'zzz')
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })

  it('selects rows and reports them', async () => {
    const user = userEvent.setup()
    const onSelectionChange = vi.fn()
    render(<DataTable columns={columns} data={rows} getRowId={(r) => r.id} onSelectionChange={onSelectionChange} />)
    expect(screen.getByText('0 of 25 row(s) selected.')).toBeInTheDocument()

    await user.click(screen.getAllByRole('checkbox', { name: 'Select row' })[1])
    expect(screen.getByText('1 of 25 row(s) selected.')).toBeInTheDocument()
    expect(onSelectionChange).toHaveBeenLastCalledWith([rows[1]])

    await user.click(screen.getByRole('checkbox', { name: 'Select all rows on this page' }))
    expect(screen.getByText('10 of 25 row(s) selected.')).toBeInTheDocument()
    expect(onSelectionChange.mock.lastCall![0]).toHaveLength(10)
    expect(bodyRows()[0]).toHaveAttribute('data-state', 'selected')
  })

  it('changes the page size', async () => {
    const user = userEvent.setup()
    // Radix Select needs these browser APIs
    window.HTMLElement.prototype.hasPointerCapture = vi.fn(() => false)
    window.HTMLElement.prototype.setPointerCapture = vi.fn()
    window.HTMLElement.prototype.releasePointerCapture = vi.fn()
    window.HTMLElement.prototype.scrollIntoView = vi.fn()
    render(<DataTable columns={columns} data={rows} />)
    await user.click(screen.getByRole('combobox', { name: /Rows per page/ }))
    await user.click(await screen.findByRole('option', { name: '20' }))
    expect(bodyRows()).toHaveLength(20)
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()
  })

  it('hides a column from the columns menu', async () => {
    const user = userEvent.setup()
    render(<DataTable columns={columns} data={rows} />)
    expect(screen.getByRole('columnheader', { name: 'Amount' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Columns/ }))
    await user.click(await screen.findByRole('menuitemcheckbox', { name: 'Amount' }))
    expect(screen.queryByRole('columnheader', { name: 'Amount' })).toBeNull()
  })
})

// ---------------------------------------------------------------- Calendar and DatePicker
describe('Calendar', () => {
  it('selects a day', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<Calendar mode="single" defaultMonth={new Date(2026, 2, 1)} onSelect={onSelect} />)
    expect(screen.getByText('March 2026')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /March 14, 2026/ }))
    expect(onSelect).toHaveBeenCalled()
    const picked = onSelect.mock.calls[0][0] as Date
    expect([picked.getFullYear(), picked.getMonth(), picked.getDate()]).toEqual([2026, 2, 14])
  })

  it('labels each day with a name that contains its visible number', () => {
    render(<Calendar mode="single" defaultMonth={new Date(2026, 2, 1)} today={new Date(2026, 2, 14)} />)
    const day = screen.getByRole('button', { name: /March 14, 2026/ })
    expect(day).toHaveTextContent('14')
    expect(day.getAttribute('aria-label')).toMatch(/Saturday/)
    expect(day.getAttribute('aria-label')).toContain('(today)')
    // "14" appears as a whole word, not only as "14th"
    expect(day.getAttribute('aria-label')!.split(/\W+/)).toContain('14')
  })

  it('moves between months', async () => {
    const user = userEvent.setup()
    render(<Calendar mode="single" defaultMonth={new Date(2026, 2, 1)} />)
    await user.click(screen.getByRole('button', { name: /next month/i }))
    expect(screen.getByText('April 2026')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /previous month/i }))
    await user.click(screen.getByRole('button', { name: /previous month/i }))
    expect(screen.getByText('February 2026')).toBeInTheDocument()
  })

  it('selects a range', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    function Range() {
      const [range, setRange] = React.useState<import('react-day-picker').DateRange | undefined>()
      return (
        <Calendar
          mode="range"
          defaultMonth={new Date(2026, 2, 1)}
          selected={range}
          onSelect={(next) => {
            setRange(next)
            onSelect(next)
          }}
        />
      )
    }
    render(<Range />)
    await user.click(screen.getByRole('button', { name: /March 10, 2026/ }))
    await user.click(screen.getByRole('button', { name: /March 12, 2026/ }))
    const range = onSelect.mock.lastCall![0] as { from: Date; to: Date }
    expect(range.from.getDate()).toBe(10)
    expect(range.to.getDate()).toBe(12)
  })

  it('does not allow disabled days', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Calendar
        mode="single"
        defaultMonth={new Date(2026, 2, 1)}
        disabled={{ before: new Date(2026, 2, 10) }}
        onSelect={onSelect}
      />
    )
    expect(screen.getByRole('button', { name: /March 9, 2026/ })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: /March 9, 2026/ }))
    expect(onSelect).not.toHaveBeenCalled()
  })
})

describe('DatePicker', () => {
  it('shows the placeholder, then the picked date, and closes', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <DatePicker
        onValueChange={onValueChange}
        formatDate={(d) => d.toISOString().slice(0, 10)}
        calendarProps={{ defaultMonth: new Date(2026, 5, 1) }}
        aria-label="Due date"
      />
    )
    const trigger = screen.getByRole('button', { name: 'Due date' })
    expect(trigger).toHaveTextContent('Pick a date')
    await user.click(trigger)
    await user.click(await screen.findByRole('button', { name: /June 15, 2026/ }))
    expect(onValueChange).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('grid')).toBeNull()
    expect(trigger.textContent).toMatch(/2026-06-1[45]/)
  })

  it('works controlled and can be disabled', () => {
    const { rerender } = render(<DatePicker value={new Date(2026, 0, 5)} formatDate={() => 'FIXED'} />)
    expect(screen.getByRole('button')).toHaveTextContent('FIXED')
    rerender(<DatePicker disabled />)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
