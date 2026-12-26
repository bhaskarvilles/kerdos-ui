/**
 * Calendar Component
 * A date picker grid built on react-day-picker
 */
'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker, type DayPickerProps } from 'react-day-picker'
import { cn } from '../lib/utils'
import { buttonVariants } from '../lib/variants'

export type CalendarProps = DayPickerProps

/**
 * Calendar. It accepts every react-day-picker prop, including `mode`
 * (`single`, `multiple` or `range`), `selected`, `onSelect`, `disabled` and `locale`.
 *
 * @example
 * ```tsx
 * const [date, setDate] = React.useState<Date | undefined>(new Date())
 * <Calendar mode="single" selected={date} onSelect={setDate} />
 * ```
 */
export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  const lang = props.locale?.code
  return (
    <DayPicker
      labels={{
        // The default label spells the day as "29th", which does not contain the visible "29",
        // so speech control users could not say what they see. Use plain numbers.
        labelDayButton: (date, modifiers) =>
          `${new Intl.DateTimeFormat(lang, { dateStyle: 'full' }).format(date)}${modifiers.today ? ' (today)' : ''}`,
        ...props.labels,
      }}
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'relative flex flex-col gap-4 sm:flex-row',
        month: 'space-y-3',
        month_caption: 'flex h-8 items-center justify-center',
        caption_label: 'text-sm font-medium',
        nav: 'absolute inset-x-0 top-0 flex items-center justify-between',
        button_previous: cn(buttonVariants({ variant: 'outline' }), 'h-8 w-8 bg-transparent p-0 opacity-70 hover:opacity-100'),
        button_next: cn(buttonVariants({ variant: 'outline' }), 'h-8 w-8 bg-transparent p-0 opacity-70 hover:opacity-100'),
        month_grid: 'border-collapse',
        weekdays: 'flex',
        weekday: 'w-9 text-[0.8rem] font-normal text-muted-foreground',
        week: 'mt-1 flex',
        day: 'relative h-9 w-9 p-0 text-center text-sm',
        day_button: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-9 w-9 p-0 font-normal aria-selected:opacity-100'
        ),
        selected: '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button:hover]:bg-primary [&>button:hover]:text-primary-foreground',
        today: '[&>button]:underline [&>button]:underline-offset-4 [&>button]:font-semibold',
        outside: 'text-muted-foreground',
        disabled: 'text-muted-foreground opacity-40',
        hidden: 'invisible',
        range_start: 'rounded-l-md',
        range_end: 'rounded-r-md',
        range_middle: 'bg-accent [&>button]:bg-accent! [&>button]:text-accent-foreground! [&>button]:rounded-none',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: iconClass }) =>
          orientation === 'left' ? (
            <ChevronLeft className={cn('h-4 w-4', iconClass)} />
          ) : (
            <ChevronRight className={cn('h-4 w-4', iconClass)} />
          ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'
