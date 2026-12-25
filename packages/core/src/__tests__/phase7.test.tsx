import * as React from 'react'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  DataTable,
  DataTableColumnHeader,
  FileUpload,
  MultiSelect,
  Progress,
  matchesAccept,
  validateFile,
  type ColumnDef,
  type DataTableServerState,
  type MultiSelectOption,
} from '../index'

// cmdk and Radix need a few browser APIs jsdom lacks
beforeEach(() => {
  window.HTMLElement.prototype.scrollIntoView = vi.fn()
  window.HTMLElement.prototype.hasPointerCapture = vi.fn(() => false)
  window.HTMLElement.prototype.setPointerCapture = vi.fn()
  window.HTMLElement.prototype.releasePointerCapture = vi.fn()
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('ResizeObserver', RO)
})

// ---------------------------------------------------------------- MultiSelect
const options: MultiSelectOption[] = [
  { value: 'react', label: 'React', group: 'Libraries' },
  { value: 'vue', label: 'Vue', group: 'Libraries' },
  { value: 'next', label: 'Next.js', group: 'Frameworks' },
  { value: 'remix', label: 'Remix', group: 'Frameworks', disabled: true },
  { value: 'other', label: 'Other' },
]

function Controlled(props: Partial<React.ComponentProps<typeof MultiSelect>>) {
  const [value, setValue] = React.useState<string[]>(props.defaultValue ?? [])
  return (
    <MultiSelect
      aria-label="Tech"
      options={options}
      {...props}
      value={value}
      onValueChange={(next) => {
        setValue(next)
        props.onValueChange?.(next)
      }}
    />
  )
}

describe('MultiSelect', () => {
  it('shows the placeholder and opens a grouped list', async () => {
    const user = userEvent.setup()
    render(<Controlled placeholder="Pick tech" />)
    const trigger = screen.getByRole('combobox', { name: 'Tech' })
    expect(screen.getByText('Pick tech')).toBeInTheDocument()
    await user.click(trigger)
    expect(await screen.findByText('Libraries')).toBeInTheDocument()
    expect(screen.getByText('Frameworks')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(5)
  })

  it('selects and deselects options and shows chips', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Controlled onValueChange={onValueChange} />)
    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: /React/ }))
    await user.click(screen.getByRole('option', { name: /Vue/ }))
    expect(onValueChange).toHaveBeenLastCalledWith(['react', 'vue'])
    expect(screen.getByRole('option', { name: /React/ })).toHaveAttribute('aria-checked', 'true')
    await user.click(screen.getByRole('option', { name: /React/ }))
    expect(onValueChange).toHaveBeenLastCalledWith(['vue'])
  })

  it('removes a value from its chip and clears all', async () => {
    const user = userEvent.setup()
    render(<Controlled defaultValue={['react', 'vue']} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Remove React' }))
    expect(screen.queryByText('React')).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Clear selection' }))
    expect(screen.queryByText('Vue')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Clear selection' })).toBeNull()
  })

  it('collapses extra chips into a +N badge', () => {
    render(<Controlled defaultValue={['react', 'vue', 'next', 'other']} maxCount={2} />)
    expect(screen.getByText('+2 more')).toBeInTheDocument()
    expect(screen.queryByText('Next.js')).toBeNull()
  })

  it('filters by typing and shows the empty message', async () => {
    const user = userEvent.setup()
    render(<Controlled emptyMessage="Nothing matches" />)
    await user.click(screen.getByRole('combobox'))
    await user.type(await screen.findByPlaceholderText('Search...'), 'vu')
    expect(screen.getAllByRole('option')).toHaveLength(1)
    await user.clear(screen.getByPlaceholderText('Search...'))
    await user.type(screen.getByPlaceholderText('Search...'), 'zzz')
    expect(screen.getByText('Nothing matches')).toBeInTheDocument()
  })

  it('does not toggle a disabled option', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<Controlled onValueChange={onValueChange} />)
    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: /Remix/ }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('removes the last value with Backspace in an empty search box', async () => {
    const user = userEvent.setup()
    render(<Controlled defaultValue={['react', 'vue']} />)
    await user.click(screen.getByRole('combobox'))
    await user.type(await screen.findByPlaceholderText('Search...'), '{Backspace}')
    expect(screen.queryByRole('button', { name: 'Remove Vue' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Remove React' })).toBeInTheDocument()
  })

  it('leaves filtering to the server when onSearchChange is set, and keeps chip labels', async () => {
    const user = userEvent.setup()
    const onSearchChange = vi.fn()
    function Async() {
      const [value, setValue] = React.useState<string[]>([])
      const [results, setResults] = React.useState<MultiSelectOption[]>([{ value: 'a', label: 'Alpha' }])
      return (
        <MultiSelect
          aria-label="Async"
          options={results}
          value={value}
          onValueChange={setValue}
          onSearchChange={(q) => {
            onSearchChange(q)
            if (q === 'be') setResults([{ value: 'b', label: 'Beta' }])
          }}
        />
      )
    }
    render(<Async />)
    await user.click(screen.getByRole('combobox'))
    await user.click(await screen.findByRole('option', { name: /Alpha/ }))
    await user.type(screen.getByPlaceholderText('Search...'), 'be')
    expect(onSearchChange).toHaveBeenCalledWith('be')
    // "Alpha" is not in the new results, but still shows on its chip
    expect(await screen.findByRole('option', { name: /Beta/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Remove Alpha' })).toBeInTheDocument()
  })

  it('shows a loading state and can be disabled', async () => {
    const user = userEvent.setup()
    const { rerender } = render(<MultiSelect aria-label="L" options={[]} loading />)
    await user.click(screen.getByRole('combobox'))
    expect(await screen.findByRole('status')).toHaveTextContent('Loading')
    await user.keyboard('{Escape}')
    rerender(<MultiSelect aria-label="L" options={[]} disabled />)
    expect(screen.getByRole('combobox', { name: 'L' })).toBeDisabled()
  })
})

// ---------------------------------------------------------------- FileUpload
const file = (name: string, type: string, size = 1000) => {
  const f = new File(['x'.repeat(Math.min(size, 10))], name, { type })
  Object.defineProperty(f, 'size', { value: size })
  return f
}

describe('matchesAccept and validateFile', () => {
  it('matches extensions, exact types, wildcards and everything when empty', () => {
    expect(matchesAccept({ name: 'a.PDF', type: 'application/pdf' }, '.pdf')).toBe(true)
    expect(matchesAccept({ name: 'a.png', type: 'image/png' }, 'image/*')).toBe(true)
    expect(matchesAccept({ name: 'a.png', type: 'image/png' }, 'application/pdf, image/png')).toBe(true)
    expect(matchesAccept({ name: 'a.txt', type: 'text/plain' }, 'image/*,.pdf')).toBe(false)
    expect(matchesAccept({ name: 'a.txt', type: 'text/plain' }, '')).toBe(true)
    expect(matchesAccept({ name: 'a.txt', type: 'text/plain' }, undefined)).toBe(true)
  })

  it('rejects by type and by size with readable messages', () => {
    expect(validateFile(file('a.png', 'image/png'), { accept: 'image/*', maxSize: 2000 })).toBeNull()
    expect(validateFile(file('a.txt', 'text/plain'), { accept: 'image/*' })).toMatchObject({ reason: 'type' })
    const big = validateFile(file('big.png', 'image/png', 5 * 1024 * 1024), { maxSize: 1024 * 1024 })
    expect(big).toMatchObject({ reason: 'size' })
    expect(big!.message).toContain('1 MB')
  })
})

describe('FileUpload', () => {
  const inputOf = (container: HTMLElement) => container.querySelector('[data-slot="file-input"]') as HTMLInputElement

  beforeEach(() => {
    let n = 0
    URL.createObjectURL = vi.fn(() => `blob:preview-${n++}`)
    URL.revokeObjectURL = vi.fn()
  })
  afterEach(() => vi.useRealTimers())

  it('lists files chosen with the picker, with sizes and image previews', async () => {
    const { container } = render(<FileUpload multiple />)
    await act(async () => {
      fireEvent.change(inputOf(container), { target: { files: [file('photo.png', 'image/png', 2048), file('notes.txt', 'text/plain', 10)] } })
    })
    const list = screen.getByRole('list', { name: 'Selected files' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('photo.png')).toBeInTheDocument()
    expect(screen.getByText('2 KB')).toBeInTheDocument()
    expect(list.querySelectorAll('img')).toHaveLength(1)
  })

  it('accepts dropped files and highlights while dragging', () => {
    render(<FileUpload multiple />)
    const zone = screen.getByRole('button', { name: /Drop files here/ })
    fireEvent.dragEnter(zone)
    expect(zone).toHaveAttribute('data-dragging')
    fireEvent.dragLeave(zone)
    expect(zone).not.toHaveAttribute('data-dragging')
    fireEvent.dragEnter(zone)
    fireEvent.drop(zone, { dataTransfer: { files: [file('a.pdf', 'application/pdf')] } })
    expect(zone).not.toHaveAttribute('data-dragging')
    expect(screen.getByText('a.pdf')).toBeInTheDocument()
  })

  it('rejects wrong types and oversized files and reports them', async () => {
    const onFilesRejected = vi.fn()
    const onFilesAccepted = vi.fn()
    const { container } = render(
      <FileUpload multiple accept="image/*" maxSize={1000} onFilesRejected={onFilesRejected} onFilesAccepted={onFilesAccepted} />
    )
    await act(async () => {
      fireEvent.change(inputOf(container), {
        target: { files: [file('ok.png', 'image/png', 500), file('doc.pdf', 'application/pdf', 100), file('huge.png', 'image/png', 9000)] },
      })
    })
    expect(onFilesAccepted).toHaveBeenCalledWith([expect.objectContaining({ name: 'ok.png' })])
    expect(onFilesRejected.mock.calls[0][0].map((r: { reason: string }) => r.reason)).toEqual(['type', 'size'])
    expect(screen.getByText('doc.pdf is not an accepted file type.')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })

  it('enforces maxFiles and skips duplicates', async () => {
    const { container } = render(<FileUpload multiple maxFiles={2} />)
    const change = async (...files: File[]) =>
      act(async () => void fireEvent.change(inputOf(container), { target: { files } }))
    await change(file('a.txt', 'text/plain', 1), file('b.txt', 'text/plain', 2))
    await change(file('c.txt', 'text/plain', 3))
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText(/up to 2 files/)).toBeInTheDocument()
    await change(file('a.txt', 'text/plain', 1))
    expect(screen.getByText('a.txt was already added.')).toBeInTheDocument()
  })

  it('keeps only one file when multiple is off, replacing the previous one', async () => {
    const { container } = render(<FileUpload />)
    await act(async () => void fireEvent.change(inputOf(container), { target: { files: [file('one.txt', 'text/plain', 1)] } }))
    await act(async () => void fireEvent.change(inputOf(container), { target: { files: [file('two.txt', 'text/plain', 2), file('three.txt', 'text/plain', 3)] } }))
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.getByText('two.txt')).toBeInTheDocument()
    expect(screen.getByText(/Only one file is allowed/)).toBeInTheDocument()
  })

  it('removes a file and releases its preview URL', async () => {
    const user = userEvent.setup()
    const { container } = render(<FileUpload />)
    await act(async () => void fireEvent.change(inputOf(container), { target: { files: [file('p.png', 'image/png', 5)] } }))
    await user.click(screen.getByRole('button', { name: 'Remove p.png' }))
    expect(screen.queryByText('p.png')).toBeNull()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:preview-0')
  })

  it('uploads with progress, then marks the file done', async () => {
    let report: (n: number) => void = () => {}
    let finish: () => void = () => {}
    const upload = vi.fn(
      (_f: File, ctx: { onProgress: (n: number) => void }) =>
        new Promise<void>((resolve) => {
          report = ctx.onProgress
          finish = resolve
        })
    )
    const { container } = render(<FileUpload upload={upload} />)
    await act(async () => void fireEvent.change(inputOf(container), { target: { files: [file('a.zip', 'application/zip', 50)] } }))
    expect(upload).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('listitem')).toHaveAttribute('data-status', 'uploading')
    act(() => report(40))
    expect(screen.getByRole('progressbar', { name: 'Uploading a.zip' })).toHaveAttribute('aria-valuenow', '40')
    await act(async () => finish())
    expect(screen.getByRole('listitem')).toHaveAttribute('data-status', 'done')
    expect(screen.getByLabelText('Uploaded')).toBeInTheDocument()
  })

  it('shows upload errors and can retry', async () => {
    const user = userEvent.setup()
    const upload = vi.fn().mockRejectedValueOnce(new Error('Server said no')).mockResolvedValueOnce(undefined)
    const { container } = render(<FileUpload upload={upload} />)
    await act(async () => void fireEvent.change(inputOf(container), { target: { files: [file('a.zip', 'application/zip', 50)] } }))
    expect(await screen.findByText(/Server said no/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Retry a.zip' }))
    await waitFor(() => expect(screen.getByRole('listitem')).toHaveAttribute('data-status', 'done'))
    expect(upload).toHaveBeenCalledTimes(2)
  })

  it('aborts an in-flight upload when the file is removed', async () => {
    const user = userEvent.setup()
    let signal: AbortSignal | undefined
    const upload = vi.fn((_f: File, ctx: { signal: AbortSignal }) => {
      signal = ctx.signal
      return new Promise<void>(() => {})
    })
    const { container } = render(<FileUpload upload={upload} />)
    await act(async () => void fireEvent.change(inputOf(container), { target: { files: [file('a.zip', 'application/zip', 50)] } }))
    await user.click(screen.getByRole('button', { name: 'Remove a.zip' }))
    expect(signal?.aborted).toBe(true)
  })

  it('opens the picker with the keyboard and ignores everything when disabled', async () => {
    const user = userEvent.setup()
    const { container, rerender } = render(<FileUpload />)
    const click = vi.spyOn(inputOf(container), 'click')
    screen.getByRole('button', { name: /Drop files here/ }).focus()
    await user.keyboard('{Enter}')
    expect(click).toHaveBeenCalledTimes(1)
    rerender(<FileUpload disabled />)
    fireEvent.drop(screen.getByRole('button', { name: /Drop files here/ }), { dataTransfer: { files: [file('a.txt', 'text/plain')] } })
    expect(screen.queryByRole('list')).toBeNull()
    expect(screen.getByRole('button', { name: /Drop files here/ })).toHaveAttribute('aria-disabled', 'true')
  })
})

// ---------------------------------------------------------------- DataTable server mode
interface Person {
  id: string
  name: string
}
const people: Person[] = Array.from({ length: 5 }, (_, i) => ({ id: `p${i}`, name: `Person ${i}` }))
const personColumns: ColumnDef<Person>[] = [
  { accessorKey: 'name', header: ({ column }) => <DataTableColumnHeader column={column} title="Name" /> },
]
const baseState: DataTableServerState = { pageIndex: 0, pageSize: 5, sorting: [], filter: '' }

describe('DataTable server mode', () => {
  afterEach(() => vi.useRealTimers())

  it('uses rowCount for page totals and shows the rows it is given', () => {
    render(<DataTable columns={personColumns} data={people} server={{ state: baseState, onStateChange: vi.fn(), rowCount: 42 }} />)
    expect(screen.getAllByRole('row')).toHaveLength(6)
    expect(screen.getByText('Page 1 of 9')).toBeInTheDocument()
    expect(screen.getByText('42 row(s).')).toBeInTheDocument()
  })

  it('asks the server for the next page instead of paging locally', async () => {
    const user = userEvent.setup()
    const onStateChange = vi.fn()
    render(<DataTable columns={personColumns} data={people} server={{ state: baseState, onStateChange, rowCount: 42 }} />)
    await user.click(screen.getByRole('button', { name: 'Go to next page' }))
    expect(onStateChange).toHaveBeenCalledWith({ ...baseState, pageIndex: 1 })
    await user.click(screen.getByRole('button', { name: 'Go to last page' }))
    expect(onStateChange).toHaveBeenLastCalledWith({ ...baseState, pageIndex: 8 })
  })

  it('reflects the server state: current page and disabled previous button', () => {
    render(<DataTable columns={personColumns} data={people} server={{ state: { ...baseState, pageIndex: 8 }, onStateChange: vi.fn(), rowCount: 42 }} />)
    expect(screen.getByText('Page 9 of 9')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to next page' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Go to previous page' })).not.toBeDisabled()
  })

  it('reports sorting and returns to the first page', async () => {
    const user = userEvent.setup()
    const onStateChange = vi.fn()
    render(<DataTable columns={personColumns} data={people} server={{ state: { ...baseState, pageIndex: 3 }, onStateChange, rowCount: 42 }} />)
    await user.click(screen.getByRole('button', { name: /Sort by Name/ }))
    expect(onStateChange).toHaveBeenCalledWith({ ...baseState, pageIndex: 0, sorting: [{ id: 'name', desc: false }] })
  })

  it('does not reorder rows itself when sorting', () => {
    render(
      <DataTable
        columns={personColumns}
        data={[...people].reverse()}
        server={{ state: { ...baseState, sorting: [{ id: 'name', desc: false }] }, onStateChange: vi.fn(), rowCount: 5 }}
      />
    )
    const first = screen.getAllByRole('row')[1]
    expect(first).toHaveTextContent('Person 4')
    expect(screen.getByRole('columnheader', { name: /Name/ })).toHaveAttribute('aria-sort', 'ascending')
  })

  it('debounces the filter and resets to the first page', async () => {
    vi.useFakeTimers()
    const onStateChange = vi.fn()
    render(
      <DataTable
        columns={personColumns}
        data={people}
        filterColumn="name"
        server={{ state: { ...baseState, pageIndex: 2 }, onStateChange, rowCount: 42, debounceMs: 200 }}
      />
    )
    const box = screen.getByPlaceholderText('Filter...')
    fireEvent.change(box, { target: { value: 'a' } })
    fireEvent.change(box, { target: { value: 'ad' } })
    fireEvent.change(box, { target: { value: 'ada' } })
    expect(onStateChange).not.toHaveBeenCalled()
    act(() => void vi.advanceTimersByTime(199))
    expect(onStateChange).not.toHaveBeenCalled()
    act(() => void vi.advanceTimersByTime(2))
    expect(onStateChange).toHaveBeenCalledTimes(1)
    expect(onStateChange).toHaveBeenCalledWith({ ...baseState, pageIndex: 0, filter: 'ada' })
  })

  it('changing the page size goes back to page one', async () => {
    const user = userEvent.setup()
    const onStateChange = vi.fn()
    render(<DataTable columns={personColumns} data={people} pageSizeOptions={[5, 10]} server={{ state: { ...baseState, pageIndex: 3 }, onStateChange, rowCount: 42 }} />)
    await user.click(screen.getByRole('combobox', { name: /Rows per page/ }))
    await user.click(await screen.findByRole('option', { name: '10' }))
    expect(onStateChange).toHaveBeenCalledWith({ ...baseState, pageIndex: 0, pageSize: 10 })
  })

  it('marks the table busy while loading', () => {
    const { container } = render(<DataTable columns={personColumns} data={people} server={{ state: baseState, onStateChange: vi.fn(), rowCount: 5, loading: true }} />)
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull()
    expect(screen.getByText(/Loading\.\.\./)).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------- Progress
describe('Progress', () => {
  it('exposes its value to assistive technology', () => {
    render(<Progress value={30} aria-label="Upload" />)
    const bar = screen.getByRole('progressbar', { name: 'Upload' })
    expect(bar).toHaveAttribute('aria-valuenow', '30')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
  })
})

// ---------------------------------------------------------------- accessibility regressions
describe('accessibility regressions found by axe', () => {
  it('Slider names every thumb, with minimum and maximum for ranges', async () => {
    const { Slider } = await import('../index')
    const single = render(<Slider defaultValue={[30]} aria-label="Volume" />)
    expect(screen.getByRole('slider', { name: 'Volume' })).toBeInTheDocument()
    single.unmount()
    render(<Slider defaultValue={[20, 80]} aria-label="Price" />)
    expect(screen.getByRole('slider', { name: 'Price minimum' })).toBeInTheDocument()
    expect(screen.getByRole('slider', { name: 'Price maximum' })).toBeInTheDocument()
  })

  it('Chart wraps its hidden data table in a clipping div', async () => {
    const { Chart } = await import('../index')
    const { container } = render(
      <Chart data={[{ x: 'a', y: 1 }]} xKey="x" series={[{ key: 'y' }]} />
    )
    const table = container.querySelector('table')!
    // A table ignores overflow clipping, so the sr-only class must be on its parent div
    expect(table.className).not.toContain('sr-only')
    expect(table.parentElement!.tagName).toBe('DIV')
    expect(table.parentElement!.className).toContain('sr-only')
  })

  it('menu shortcuts are tagged so they can follow the highlighted item color', async () => {
    const { CommandShortcut, DropdownMenuShortcut, ContextMenuShortcut } = await import('../index')
    const { container } = render(
      <>
        <CommandShortcut>⌘K</CommandShortcut>
        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
        <ContextMenuShortcut>⌘R</ContextMenuShortcut>
      </>
    )
    expect(container.querySelectorAll('[data-slot="shortcut"]')).toHaveLength(3)
  })

  it('FileUpload drop zone is named by its content, not a shorter aria-label', () => {
    render(<FileUpload accept="image/*" label="Drop images here" />)
    const zone = screen.getByRole('button', { name: /Drop images here/ })
    expect(zone).not.toHaveAttribute('aria-label')
    expect(zone).toHaveAccessibleName(/Accepts image\/\*/)
  })
})
