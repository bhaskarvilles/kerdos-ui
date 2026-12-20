/**
 * CopyButton Component
 * Button with clipboard copy functionality and visual feedback
 */

'use client'

import * as React from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '../lib/utils'
import { useClipboard } from '../hooks/use-clipboard'
import { Button, type ButtonProps } from './button'

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick'> {
  /**
   * Text to copy to clipboard
   */
  value: string
  /**
   * Duration to show "copied" state in milliseconds
   * @default 2000
   */
  timeout?: number
  /**
   * Custom icon for copy state
   */
  copyIcon?: React.ReactNode
  /**
   * Custom icon for copied state
   */
  copiedIcon?: React.ReactNode
}

/**
 * Copy button with animated feedback
 *
 * @example
 * ```tsx
 * <CopyButton value="npm install @kerdosui/react" />
 * <CopyButton value={code} variant="ghost" size="sm" />
 * ```
 */
export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      timeout = 2000,
      copyIcon,
      copiedIcon,
      className,
      variant = 'ghost',
      size = 'icon',
      ...props
    },
    ref
  ) => {
    const { copied, copy } = useClipboard({ timeout })
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn('relative', className)}
        onClick={() => copy(value)}
        {...props}
      >
        {copied ? (
          copiedIcon || <Check className="h-4 w-4" />
        ) : (
          copyIcon || <Copy className="h-4 w-4" />
        )}
        <span className="sr-only">
          {copied ? 'Copied' : 'Copy to clipboard'}
        </span>
      </Button>
    )
  }
)
CopyButton.displayName = 'CopyButton'
