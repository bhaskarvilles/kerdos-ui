/**
 * Combobox Component
 * Pick one option from a searchable list
 */
/* PopoverTrigger adds aria-controls to the combobox button at runtime, which the linter cannot see. */
/* eslint-disable jsx-a11y/role-has-required-aria-props */
'use client'

import * as React from 'react'
import { Check, ChevronsUpDown, Loader2, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './command'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

export interface ComboboxOption {
  /** Unique value */
  value: string
  /** Text shown in the list and on the trigger */
  label: string
  /** Prevent selecting */
  disabled?: boolean
}

export interface ComboboxProps {
  /** Options to choose from. For async search, pass the current results. */
  options: ComboboxOption[]
  /** Selected value (controlled). An empty string means nothing is selected. */
  value?: string
  /** Initial value when uncontrolled */
  defaultValue?: string
  /** Called with the new value, or an empty string when cleared */
  onValueChange?: (value: string) => void
  /** Text shown when nothing is selected */
  placeholder?: string
  /** Placeholder of the search box */
  searchPlaceholder?: string
  /** Shown when no option matches */
  emptyMessage?: string
  /**
   * Show a button that clears the choice
   * @default false
   */
  clearable?: boolean
  /** Disable the control */
  disabled?: boolean
  /**
   * Called as the user types. When set, the list is not filtered here, so you can
   * fetch matches from a server and pass them in `options`.
   */
  onSearchChange?: (query: string) => void
  /** Show a loading state in the list */
  loading?: boolean
  /** Id for the trigger, so a Label can point to it */
  id?: string
  /** Accessible name when there is no visible label */
  'aria-label'?: string
  /** Class for the trigger button */
  className?: string
}

/**
 * Combobox
 *
 * @example
 * ```tsx
 * <Combobox
 *   options={[{ value: 'next', label: 'Next.js' }, { value: 'remix', label: 'Remix' }]}
 *   value={value}
 *   onValueChange={setValue}
 *   placeholder="Select framework"
 * />
 * ```
 */
export const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(
  (
    {
      options,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      placeholder = 'Select an option',
      searchPlaceholder = 'Search...',
      emptyMessage = 'No results found.',
      clearable = false,
      disabled = false,
      onSearchChange,
      loading = false,
      id,
      className,
      ...aria
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue)
    const [open, setOpen] = React.useState(false)
    const [query, setQuery] = React.useState('')
    const value = valueProp ?? inner

    // Keep the chosen label even when async results no longer contain it
    const labels = React.useRef(new Map<string, string>())
    options.forEach((o) => labels.current.set(o.value, o.label))
    const label = value ? (labels.current.get(value) ?? value) : ''

    const commit = (next: string) => {
      if (valueProp === undefined) setInner(next)
      onValueChange?.(next)
    }

    return (
      <div className="relative w-fit">
        <Popover
          open={open}
          onOpenChange={(next) => {
            if (disabled) return
            if (!next) {
              setQuery('')
              onSearchChange?.('')
            }
            setOpen(next)
          }}
        >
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
                'flex h-10 w-[240px] items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-left text-sm shadow-xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                clearable && value && 'pr-14',
                className
              )}
              {...aria}
            >
              <span className={cn('truncate', !label && 'text-muted-foreground')}>{label || placeholder}</span>
              <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" aria-hidden="true" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-[var(--radix-popover-trigger-width)] min-w-[12rem] p-0" align="start">
            <Command shouldFilter={!onSearchChange}>
              <CommandInput
                placeholder={searchPlaceholder}
                value={query}
                onValueChange={(next) => {
                  setQuery(next)
                  onSearchChange?.(next)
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
                {!loading && (
                  <CommandGroup>
                    {options.map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.label}
                        keywords={[option.value]}
                        disabled={option.disabled}
                        aria-selected={option.value === value}
                        onSelect={() => {
                          commit(option.value)
                          setOpen(false)
                        }}
                      >
                        <Check className={cn('h-4 w-4', option.value === value ? 'opacity-100' : 'opacity-0')} aria-hidden="true" />
                        {option.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                )}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        {clearable && value && !disabled && (
          <button
            type="button"
            aria-label="Clear selection"
            onClick={() => commit('')}
            className="absolute right-8 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    )
  }
)
Combobox.displayName = 'Combobox'
