/**
 * DataTable Component
 * A table with sorting, filtering, pagination, row selection and column visibility, built on TanStack Table
 */
'use client'

import * as React from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState,
} from '@tanstack/react-table'
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  SlidersHorizontal,
} from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './button'
import { Checkbox } from './checkbox'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'
import { Input } from './input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table'

export type { ColumnDef, Column }

export interface DataTableProps<TData, TValue = unknown>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Column definitions from TanStack Table
   */
  columns: ColumnDef<TData, TValue>[]
  /**
   * Rows to show
   */
  data: TData[]
  /**
   * Column id to filter with the search box. The box is hidden when omitted.
   */
  filterColumn?: string
  /**
   * Placeholder for the search box
   * @default 'Filter...'
   */
  filterPlaceholder?: string
  /**
   * Rows per page at the start
   * @default 10
   */
  pageSize?: number
  /**
   * Choices in the rows per page menu
   * @default [10, 20, 50]
   */
  pageSizeOptions?: number[]
  /**
   * Show the menu that hides and shows columns
   * @default true
   */
  columnToggle?: boolean
  /**
   * Shown when there are no rows
   * @default 'No results.'
   */
  emptyMessage?: React.ReactNode
  /**
   * Accessible name for the table
   */
  caption?: string
  /**
   * Stable id for each row. Defaults to the row index.
   * Set it when rows can reorder so selection follows the row.
   */
  getRowId?: (row: TData, index: number) => string
  /**
   * Called with the selected rows when the selection changes
   */
  onSelectionChange?: (rows: TData[]) => void
  /**
   * Extra controls placed next to the search box
   */
  toolbar?: React.ReactNode
}

/**
 * Data table. Sorting, filtering and paging run in the browser on the `data` you pass.
 *
 * @example
 * ```tsx
 * const columns: ColumnDef<Payment>[] = [
 *   createSelectColumn<Payment>(),
 *   { accessorKey: 'email', header: ({ column }) => <DataTableColumnHeader column={column} title="Email" /> },
 *   { accessorKey: 'amount', header: 'Amount' },
 * ]
 *
 * <DataTable columns={columns} data={payments} filterColumn="email" />
 * ```
 */
export function DataTable<TData, TValue = unknown>({
  columns,
  data,
  filterColumn,
  filterPlaceholder = 'Filter...',
  pageSize = 10,
  pageSizeOptions = [10, 20, 50],
  columnToggle = true,
  emptyMessage = 'No results.',
  caption,
  getRowId,
  onSelectionChange,
  toolbar,
  className,
  ...props
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  const table = useReactTable({
    data,
    columns,
    getRowId,
    state: { sorting, columnFilters, columnVisibility, rowSelection },
    initialState: { pagination: { pageSize } },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const onSelectionRef = React.useRef(onSelectionChange)
  onSelectionRef.current = onSelectionChange
  React.useEffect(() => {
    onSelectionRef.current?.(table.getSelectedRowModel().rows.map((row) => row.original))
  }, [rowSelection, table])

  const hasSelection = table.getAllLeafColumns().some((column) => column.id === 'select')
  const filterCol = filterColumn ? table.getColumn(filterColumn) : undefined
  const hideable = table.getAllLeafColumns().filter((column) => column.getCanHide())
  const { pageIndex, pageSize: size } = table.getState().pagination
  const pageCount = Math.max(table.getPageCount(), 1)
  const filteredCount = table.getFilteredRowModel().rows.length

  return (
    <div className={cn('w-full space-y-4', className)} {...props}>
      {(filterCol || columnToggle || toolbar) && (
        <div className="flex flex-wrap items-center gap-2">
          {filterCol && (
            <Input
              aria-label={filterPlaceholder}
              placeholder={filterPlaceholder}
              value={(filterCol.getFilterValue() as string) ?? ''}
              onChange={(event) => filterCol.setFilterValue(event.target.value)}
              className="h-9 max-w-xs"
            />
          )}
          {toolbar}
          {columnToggle && hideable.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="ml-auto">
                  <SlidersHorizontal className="h-4 w-4" /> Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {hideable.map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  >
                    {typeof column.columnDef.header === 'string' ? column.columnDef.header : column.id}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      )}

      <div className="rounded-md border">
        <Table aria-label={caption}>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}
                    >
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={table.getVisibleLeafColumns().length || 1} className="h-24 text-center text-muted-foreground">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-muted-foreground" aria-live="polite">
          {hasSelection
            ? `${table.getSelectedRowModel().rows.length} of ${filteredCount} row(s) selected.`
            : `${filteredCount} row(s).`}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground" id="dt-rows-per-page">
              Rows per page
            </span>
            <Select value={String(size)} onValueChange={(value) => table.setPageSize(Number(value))}>
              <SelectTrigger aria-labelledby="dt-rows-per-page" className="h-8 w-[4.5rem]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((option) => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="font-medium">
            Page {pageIndex + 1} of {pageCount}
          </span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Go to first page" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Go to previous page" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Go to next page" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" aria-label="Go to last page" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
DataTable.displayName = 'DataTable'

export interface DataTableColumnHeaderProps<TData, TValue> extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>
  title: string
}

/** Column header with a sort button. Plain text when the column cannot be sorted. */
export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
  ...props
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) return <div className={cn(className)} {...props}>{title}</div>
  const sorted = column.getIsSorted()
  return (
    <div className={cn('flex items-center', className)} {...props}>
      <Button
        variant="ghost"
        size="sm"
        className="-ml-3 h-8"
        aria-label={`Sort by ${title}${sorted === 'asc' ? ', currently ascending' : sorted === 'desc' ? ', currently descending' : ''}`}
        onClick={() => column.toggleSorting(sorted === 'asc')}
      >
        {title}
        {sorted === 'desc' ? <ArrowDown className="h-4 w-4" /> : sorted === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ChevronsUpDown className="h-4 w-4 opacity-50" />}
      </Button>
    </div>
  )
}
DataTableColumnHeader.displayName = 'DataTableColumnHeader'

/** A column of checkboxes for selecting rows, with a select all box in the header */
export function createSelectColumn<TData>(): ColumnDef<TData, unknown> {
  return {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows on this page"
        checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? 'indeterminate' : false}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox aria-label="Select row" checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} />
    ),
    enableSorting: false,
    enableHiding: false,
  }
}
