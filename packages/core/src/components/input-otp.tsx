/**
 * InputOTP Component
 * A one-time code field made of separate boxes, backed by one real input
 */
'use client'

import * as React from 'react'
import { Minus } from 'lucide-react'
import { cn } from '../lib/utils'

/** Digits only. The default. */
export const REGEXP_ONLY_DIGITS = '^\\d*$'
/** Letters only */
export const REGEXP_ONLY_CHARS = '^[a-zA-Z]*$'
/** Letters and digits */
export const REGEXP_ONLY_DIGITS_AND_CHARS = '^[a-zA-Z0-9]*$'

interface OTPContextValue {
  value: string
  maxLength: number
  focused: boolean
  disabled: boolean
}

const OTPContext = React.createContext<OTPContextValue | null>(null)

export interface InputOTPProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'maxLength' | 'pattern'> {
  /** Number of characters */
  maxLength: number
  /** Value (controlled) */
  value?: string
  /** Initial value when uncontrolled */
  defaultValue?: string
  /** Called on every change with the new value */
  onChange?: (value: string) => void
  /** Called once when every box is filled */
  onComplete?: (value: string) => void
  /**
   * Regular expression source that the whole value must match. Characters that
   * would break it are dropped when pasted.
   * @default REGEXP_ONLY_DIGITS
   */
  pattern?: string
  /** Class for the wrapper that holds the boxes */
  containerClassName?: string
}

/**
 * One-time code input. Put `InputOTPSlot`s inside, optionally grouped with
 * `InputOTPGroup` and split with `InputOTPSeparator`.
 *
 * It is one `<input>`, so autofill from SMS, paste, and screen readers work
 * like any text field. The boxes are a visual layer.
 *
 * @example
 * ```tsx
 * <InputOTP maxLength={6} onComplete={verify} aria-label="Verification code">
 *   <InputOTPGroup>
 *     <InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} />
 *   </InputOTPGroup>
 *   <InputOTPSeparator />
 *   <InputOTPGroup>
 *     <InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} />
 *   </InputOTPGroup>
 * </InputOTP>
 * ```
 */
export const InputOTP = React.forwardRef<HTMLInputElement, InputOTPProps>(
  (
    {
      maxLength,
      value: valueProp,
      defaultValue = '',
      onChange,
      onComplete,
      pattern = REGEXP_ONLY_DIGITS,
      containerClassName,
      className,
      disabled = false,
      inputMode,
      children,
      onFocus,
      onBlur,
      onPaste,
      'aria-label': ariaLabel = 'One-time code',
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue.slice(0, maxLength))
    const [focused, setFocused] = React.useState(false)
    const input = React.useRef<HTMLInputElement>(null)
    React.useImperativeHandle(ref, () => input.current as HTMLInputElement)
    const value = valueProp ?? inner
    const allowed = React.useMemo(() => new RegExp(pattern), [pattern])

    const commit = (next: string) => {
      if (next === value) return
      if (valueProp === undefined) setInner(next)
      onChange?.(next)
      if (next.length === maxLength) onComplete?.(next)
    }

    // The caret always sits at the end, so the active box is the next empty one
    const moveCaretToEnd = () =>
      requestAnimationFrame(() => {
        const el = input.current
        if (el) el.setSelectionRange(el.value.length, el.value.length)
      })

    const ctx = React.useMemo(() => ({ value, maxLength, focused, disabled }), [value, maxLength, focused, disabled])

    return (
      <OTPContext.Provider value={ctx}>
        <div
          data-slot="input-otp"
          className={cn('relative flex items-center gap-2 has-[:disabled]:opacity-50', containerClassName)}
        >
          {children}
          <input
            ref={input}
            value={value}
            disabled={disabled}
            maxLength={maxLength}
            inputMode={inputMode ?? (pattern === REGEXP_ONLY_DIGITS ? 'numeric' : 'text')}
            autoComplete="one-time-code"
            aria-label={ariaLabel}
            spellCheck={false}
            onChange={(event) => {
              const next = event.target.value.slice(0, maxLength)
              if (allowed.test(next)) commit(next)
              moveCaretToEnd()
            }}
            onPaste={(event) => {
              onPaste?.(event)
              if (event.defaultPrevented) return
              event.preventDefault()
              const kept = [...event.clipboardData.getData('text')].filter((char) => allowed.test(char)).join('')
              commit(kept.slice(0, maxLength))
              moveCaretToEnd()
            }}
            onFocus={(event) => {
              setFocused(true)
              moveCaretToEnd()
              onFocus?.(event)
            }}
            onBlur={(event) => {
              setFocused(false)
              onBlur?.(event)
            }}
            onSelect={moveCaretToEnd}
            className={cn('absolute inset-0 h-full w-full cursor-text bg-transparent text-transparent caret-transparent opacity-0 disabled:cursor-not-allowed', className)}
            {...props}
          />
        </div>
      </OTPContext.Provider>
    )
  }
)
InputOTP.displayName = 'InputOTP'

/** Groups boxes that sit together */
export const InputOTPGroup = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn('flex items-center', className)} {...props} />
)
InputOTPGroup.displayName = 'InputOTPGroup'

/** One box. `index` is its position in the code, starting at 0. */
export const InputOTPSlot = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { index: number }>(
  ({ index, className, ...props }, ref) => {
    const ctx = React.useContext(OTPContext)
    if (!ctx) throw new Error('InputOTPSlot must be used inside <InputOTP>')
    const char = ctx.value[index]
    const next = Math.min(ctx.value.length, ctx.maxLength - 1)
    const active = ctx.focused && !ctx.disabled && index === next
    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-active={active || undefined}
        data-filled={char ? true : undefined}
        className={cn(
          'relative flex h-10 w-10 items-center justify-center border-y border-r border-input text-sm shadow-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md',
          active && 'z-10 ring-2 ring-ring',
          className
        )}
        {...props}
      >
        {char}
        {active && !char && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="h-4 w-px animate-caret-blink bg-foreground" />
          </span>
        )}
      </div>
    )
  }
)
InputOTPSlot.displayName = 'InputOTPSlot'

/** A dash between groups of boxes */
export const InputOTPSeparator = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => (
    <div ref={ref} aria-hidden="true" {...props}>
      <Minus className="h-4 w-4" />
    </div>
  )
)
InputOTPSeparator.displayName = 'InputOTPSeparator'
