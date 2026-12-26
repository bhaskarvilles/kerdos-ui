/**
 * MultiSelect Component
 * Pick several options from a searchable, groupable list. Shows the picks as chips.
 */
/* PopoverTrigger adds aria-controls to the combobox button at runtime, which the linter cannot see. */
/* eslint-disable jsx-a11y/role-has-required-aria-props */
'use client'

import * as React from 'react'
import { Check, ChevronsUpDown, Loader2, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { Badge } from './badge'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from './popover'

export interface MultiSelectOption {
  /** Unique value */
  value: string
  /** Text shown in the list and on the chip */
  label: string
  /** Heading to list the option under. Options without one are listed first. */
  group?: string
  /** Prevent selecting or deselecting */
  disabled?: boolean
}

export interface MultiSelectProps {
  /** Options to choose from. For async search, pass the current results. */
  options: MultiSelectOption[]
  /** Selected values (controlled) */
  value?: string[]
  /** Initial selection when uncontrolled */
  defaultValue?: string[]
  /** Called with the new list of values */
  onValueChange?: (value: string[]) => void
  /** Text shown when nothing is selected */
  placeholder?: string
  /** Placeholder of the search box */
  searchPlaceholder?: string
  /** Shown when no option matches */
  emptyMessage?: string
  /**
   * Chips to show before collapsing the rest into "+N more"
   * @default 3
   */
  maxCount?: number
  /**
   * Show a button that clears the selection
   * @default true
   */
  clearable?: boolean
  /** Disable the control */
  disabled?: boolean
  /**
   * Called as the user types in the search box. When set, the list is not
   * filtered here, so you can fetch matching options from a server and pass them
   * in `options`.
   */
  onSearchChange?: (query: string) => void
  /** Show a loading state in the list, for async search */
  loading?: boolean
  /** Id for the trigger, so a Label can point to it */
  id?: string
  /** Accessible name when there is no visible label */
  'aria-label'?: string
  /** Class for the outer container */
  className?: string
}

/**
 * MultiSelect
 *
 * @example
 * ```tsx
 * <MultiSelect
 *   options={[{ value: 'react', label: 'React' }, { value: 'vue', label: 'Vue' }]}
 *   value={values}
 *   onValueChange={setValues}
 *   placeholder="Frameworks"
 * />
 * ```
 */
export const MultiSelect = React.forwardRef<HTMLButtonElement, MultiSelectProps>(
  (
    {
      options,
      value,
      defaultValue = [],
      onValueChange,
      placeholder = 'Select options',
      searchPlaceholder = 'Search...',
      emptyMessage = 'No results found.',
      maxCount = 3,
      clearable = true,
      disabled = false,
      onSearchChange,
      loading = false,
      id,
      className,
      ...aria
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<string[]>(defaultValue)
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState('')
    const [width, setWidth] = React.useState<number>()
    const container = React.useRef<HTMLDivElement>(null)
    const selected = value ?? inner
    const server = !!onSearchChange

    // Remember labels so chips stay readable after async options change
    const labels = React.useRef(new Map<string, string>())
    options.forEach((o) => labels.current.set(o.value, o.label))
    const labelOf = (v: string) => labels.current.get(v) ?? v

    const setSelected = (next: string[]) => {
      if (value === undefined) setInner(next)
      onValueChange?.(next)
    }
    const toggle = (v: string) =>
      setSelected(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v])

    const grouped = React.useMemo(() => {
      const map = new Map<string, MultiSelectOption[]>()
      for (const option of options) {
        const key = option.group ?? ''
        map.set(key, [...(map.get(key) ?? []), option])
      }
      return [...map.entries()].sort(([a], [b]) => (a === '' ? -1 : b === '' ? 1 : 0))
    }, [options])

    const shown = selected.slice(0, maxCount)
    const hidden = selected.length - shown.length

    return (
      <Popover
        open={open}
        onOpenChange={(next) => {
          if (disabled) return
          if (next) setWidth(container.current?.offsetWidth)
          if (!next) {
            setQuery('')
            onSearchChange?.('')
          }
          setOpen(next)
        }}
      >
        <PopoverAnchor asChild>
          <div
            ref={container}
            className={cn(
              'flex min-h-10 w-full items-center gap-1 rounded-md border border-input bg-transparent px-2 py-1 text-sm shadow-xs focus-within:ring-2 focus-within:ring-ring',
              disabled && 'cursor-not-allowed opacity-50',
              className
            )}
          >
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
              {shown.map((v) => (
                <Badge key={v} variant="secondary" className="gap-1 pr-1">
                  {labelOf(v)}
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={`Remove ${labelOf(v)}`}
                    onClick={() => toggle(v)}
                    className="rounded-sm p-0.5 hover:bg-foreground/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </Badge>
              ))}
              {hidden > 0 && <Badge variant="outline">+{hidden} more</Badge>}
              <PopoverTrigger asChild>
                <button
                  ref={ref}
                  id={id}
                  type="button"
                  role="combobox"
                  aria-expanded={open}
                  aria-haspopup="listbox"
                  disabled={disabled}
                  className={cn(
                    'flex h-8 min-w-[4rem] flex-1 items-center justify-between rounded-sm px-1 text-left focus-visible:outline-hidden',
                    selected.length > 0 && 'text-muted-foreground'
                  )}
                  {...aria}
                >
                  <span className="truncate">
                    {selected.length === 0 ? <span className="text-muted-foreground">{placeholder}</span> : null}
                    {selected.length > 0 && <span className="sr-only">{selected.length} selected</span>}
                  </span>
                </button>
              </PopoverTrigger>
            </div>
            {clearable && selected.length > 0 && !disabled && (
              <button
                type="button"
                aria-label="Clear selection"
                onClick={() => setSelected([])}
                className="rounded-sm p-1 text-muted-foreground hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <ChevronsUpDown className="mr-1 h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
          </div>
        </PopoverAnchor>
        <PopoverContent className="p-0" align="start" style={{ width }}>
          <Command shouldFilter={!server}>
            <CommandInput
              placeholder={searchPlaceholder}
              value={query}
              onValueChange={(next) => {
                setQuery(next)
                onSearchChange?.(next)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Backspace' && query === '' && selected.length > 0) {
                  setSelected(selected.slice(0, -1))
                }
              }}
            />
            <CommandList>
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-6 text-sm text-muted-foreground" role="status">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Loading...
                </div>
              ) : (
                <CommandEmpty>{emptyMessage}</CommandEmpty>
              )}
              {!loading &&
                grouped.map(([group, items]) => (
                  <CommandGroup key={group || 'ungrouped'} heading={group || undefined}>
                    {items.map((option) => {
                      const checked = selected.includes(option.value)
                      return (
                        <CommandItem
                          key={option.value}
                          value={option.label}
                          keywords={[option.value]}
                          disabled={option.disabled}
                          onSelect={() => toggle(option.value)}
                          aria-checked={checked}
                          role="option"
                        >
                          <span
                            className={cn(
                              'flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                              checked ? 'bg-primary text-primary-foreground' : 'opacity-50 [&_svg]:invisible'
                            )}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          {option.label}
                        </CommandItem>
                      )
                    })}
                  </CommandGroup>
                ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    )
  }
)
MultiSelect.displayName = 'MultiSelect'
