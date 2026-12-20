/**
 * ThemeToggle Component
 * Toggle between light and dark modes
 */

'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '../lib/utils'
import { useKerdosTheme } from '../lib/context'
import { Button, type ButtonProps } from './button'

export interface ThemeToggleProps extends Omit<ButtonProps, 'onClick'> {}

/**
 * Theme toggle button with animated icon transition
 *
 * @example
 * ```tsx
 * <ThemeToggle />
 * <ThemeToggle variant="outline" size="sm" />
 * ```
 */
export const ThemeToggle = React.forwardRef<HTMLButtonElement, ThemeToggleProps>(
  ({ className, variant = 'ghost', size = 'icon', ...props }, ref) => {
    const { toggleMode } = useKerdosTheme()
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        onClick={toggleMode}
        className={cn('relative', className)}
        {...props}
      >
        <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>
    )
  }
)
ThemeToggle.displayName = 'ThemeToggle'
