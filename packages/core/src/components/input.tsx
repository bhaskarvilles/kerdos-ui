/**
 * Input Component
 * Text input field with variants
 */

'use client'

import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { inputVariants } from '../lib/variants'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

/**
 * Input component for text entry
 *
 * @example
 * ```tsx
 * <Input type="email" placeholder="Email" />
 * <Input type="password" placeholder="Password" />
 * <Input variant="ghost" placeholder="Search..." />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, inputSize, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant, inputSize }), className)}
        ref={ref}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

export { inputVariants }
