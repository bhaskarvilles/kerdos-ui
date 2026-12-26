/**
 * Slider Component
 * An input where the user selects a value from within a given range
 */
'use client'

import * as React from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'
import { cn } from '../lib/utils'

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {}

/**
 * Slider. Pass an array to `defaultValue` or `value`; two values make a range slider.
 *
 * @example
 * ```tsx
 * <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" />
 * ```
 */
export const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, value, defaultValue, ...props }, ref) => {
  const count = (value ?? defaultValue ?? [0]).length
  // Radix puts the name on the root, but screen readers announce the thumbs, so name those too
  const label = props['aria-label']
  const labelledBy = props['aria-labelledby']
  const thumbLabel = (index: number) => {
    if (!label) return undefined
    if (count === 1) return label
    return `${label} ${index === 0 ? 'minimum' : index === count - 1 ? 'maximum' : index + 1}`
  }
  return (
    <SliderPrimitive.Root
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      className={cn('relative flex w-full touch-none select-none items-center', className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      {Array.from({ length: count }, (_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={thumbLabel(i)}
          aria-labelledby={labelledBy}
          className="block h-4 w-4 rounded-full border border-primary/50 bg-background shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  )
})
Slider.displayName = 'Slider'
