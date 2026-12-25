/**
 * DatePicker Component
 * A button that opens a calendar in a popover
 */
'use client'

import * as React from 'react'
import { CalendarIcon } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './button'
import { Calendar, type CalendarProps } from './calendar'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

export interface DatePickerProps {
  /**
   * Selected date (controlled)
   */
  value?: Date
  /**
   * Initial date when uncontrolled
   */
  defaultValue?: Date
  /**
   * Called when the user picks or clears a date
   */
  onValueChange?: (date: Date | undefined) => void
  /**
   * Text shown when no date is selected
   * @default 'Pick a date'
   */
  placeholder?: string
  /**
   * Turn a date into text. Defaults to a long localized date such as "March 4, 2026".
   */
  formatDate?: (date: Date) => string
  /**
   * Disable the button
   * @default false
   */
  disabled?: boolean
  /**
   * Extra props for the Calendar, such as `disabled` to block dates or `fromYear`
   */
  calendarProps?: Omit<Extract<CalendarProps, { mode?: 'single' }>, 'mode' | 'selected' | 'onSelect'>
  /** Class for the trigger button */
  className?: string
  /** Id for the trigger button, so a Label can point to it */
  id?: string
  /** Accessible name when there is no visible label */
  'aria-label'?: string
}

const defaultFormat = (date: Date) => new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(date)

/**
 * Date picker
 *
 * @example
 * ```tsx
 * <DatePicker value={date} onValueChange={setDate} placeholder="Due date" />
 * ```
 */
export const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    { value, defaultValue, onValueChange, placeholder = 'Pick a date', formatDate = defaultFormat, disabled, calendarProps, className, id, ...aria },
    ref
  ) => {
    const [inner, setInner] = React.useState<Date | undefined>(defaultValue)
    const [open, setOpen] = React.useState(false)
    const controlled = value !== undefined
    const date = controlled ? value : inner

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            id={id}
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn('w-[240px] justify-start text-left font-normal', !date && 'text-muted-foreground', className)}
            {...aria}
          >
            <CalendarIcon className="h-4 w-4" />
            {date ? formatDate(date) : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            {...calendarProps}
            mode="single"
            selected={date}
            defaultMonth={date ?? calendarProps?.defaultMonth}
            onSelect={(next) => {
              if (!controlled) setInner(next)
              onValueChange?.(next)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    )
  }
)
DatePicker.displayName = 'DatePicker'
