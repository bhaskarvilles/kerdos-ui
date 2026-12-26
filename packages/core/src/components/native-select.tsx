/**
 * NativeSelect Component
 * A styled native select element. Best for mobile and for long, simple lists.
 */
import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../lib/utils'

export interface NativeSelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /**
   * Height of the control
   * @default 'default'
   */
  size?: 'sm' | 'default'
}

/**
 * Native select. It uses the browser's own picker, so it is accessible and works
 * well on touch devices. Use `Select` when you need custom option rendering.
 *
 * @example
 * ```tsx
 * <NativeSelect aria-label="Country" defaultValue="">
 *   <NativeSelectOption value="" disabled>Select a country</NativeSelectOption>
 *   <NativeSelectOption value="us">United States</NativeSelectOption>
 * </NativeSelect>
 * ```
 */
export const NativeSelect = React.forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ className, size = 'default', children, ...props }, ref) => (
    <div className="relative flex w-fit has-[select:disabled]:opacity-50" data-slot="native-select-wrapper">
      <select
        ref={ref}
        data-size={size}
        className={cn(
          'w-full min-w-0 appearance-none rounded-md border border-input bg-transparent px-3 pr-9 text-sm shadow-xs outline-hidden transition-colors',
          'focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed aria-invalid:border-destructive',
          size === 'sm' ? 'h-9' : 'h-10',
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground opacity-70" aria-hidden="true" />
    </div>
  )
)
NativeSelect.displayName = 'NativeSelect'

/** An option. Use `disabled` with an empty value for a placeholder. */
export const NativeSelectOption = React.forwardRef<HTMLOptionElement, React.OptionHTMLAttributes<HTMLOptionElement>>(
  ({ className, ...props }, ref) => <option ref={ref} className={cn('bg-popover text-popover-foreground', className)} {...props} />
)
NativeSelectOption.displayName = 'NativeSelectOption'

/** A labelled group of options */
export const NativeSelectOptGroup = React.forwardRef<HTMLOptGroupElement, React.OptgroupHTMLAttributes<HTMLOptGroupElement>>(
  ({ className, ...props }, ref) => <optgroup ref={ref} className={cn('bg-popover text-popover-foreground', className)} {...props} />
)
NativeSelectOptGroup.displayName = 'NativeSelectOptGroup'
