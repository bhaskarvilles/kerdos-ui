/**
 * PromptInput Component
 * A growing text box for chat prompts with submit, stop and a token counter
 */
'use client'

import * as React from 'react'
import { ArrowUp, Square } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './button'

export type PromptInputStatus = 'ready' | 'submitted' | 'streaming' | 'error'

interface PromptInputContextValue {
  value: string
  setValue: (value: string) => void
  submit: () => void
  stop: () => void
  status: PromptInputStatus
  disabled: boolean
  submitOn: 'enter' | 'mod-enter'
  maxLength?: number
  maxTokens?: number
  countTokens: (text: string) => number
  textareaRef: React.RefObject<HTMLTextAreaElement>
}

const PromptInputContext = React.createContext<PromptInputContextValue | null>(null)

function usePromptInput() {
  const ctx = React.useContext(PromptInputContext)
  if (!ctx) throw new Error('PromptInput parts must be used within <PromptInput>')
  return ctx
}

/** Rough token estimate: about four characters per token for English text */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4)
}

export interface PromptInputProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  /**
   * Called with the trimmed text when the user submits. Not called for empty input.
   */
  onSubmit?: (value: string) => void
  /**
   * Called when the user presses the stop button while streaming
   */
  onStop?: () => void
  /**
   * Controlled value
   */
  value?: string
  /**
   * Initial value when uncontrolled
   * @default ''
   */
  defaultValue?: string
  /**
   * Called when the text changes
   */
  onValueChange?: (value: string) => void
  /**
   * Generation state. While `streaming`, the submit button becomes a stop button
   * and submitting is blocked.
   * @default 'ready'
   */
  status?: PromptInputStatus
  /**
   * Disable the whole input
   * @default false
   */
  disabled?: boolean
  /**
   * Which key combination submits. With `mod-enter`, plain Enter adds a new line.
   * @default 'enter'
   */
  submitOn?: 'enter' | 'mod-enter'
  /**
   * Maximum number of characters
   */
  maxLength?: number
  /**
   * Maximum number of tokens. Submitting over the limit is blocked.
   */
  maxTokens?: number
  /**
   * Custom token counter. Defaults to a rough characters / 4 estimate.
   * @default estimateTokens
   */
  countTokens?: (text: string) => number
  /**
   * Clear the text after a successful submit
   * @default true
   */
  clearOnSubmit?: boolean
}

/**
 * Prompt input form
 *
 * @example
 * ```tsx
 * <PromptInput onSubmit={(text) => send(text)} status={status} onStop={stop}>
 *   <PromptInputTextarea placeholder="Ask anything" />
 *   <PromptInputToolbar>
 *     <PromptInputCounter />
 *     <PromptInputSubmit />
 *   </PromptInputToolbar>
 * </PromptInput>
 * ```
 */
export const PromptInput = React.forwardRef<HTMLFormElement, PromptInputProps>(
  (
    {
      className,
      onSubmit,
      onStop,
      value: valueProp,
      defaultValue = '',
      onValueChange,
      status = 'ready',
      disabled = false,
      submitOn = 'enter',
      maxLength,
      maxTokens,
      countTokens = estimateTokens,
      clearOnSubmit = true,
      children,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue)
    const controlled = valueProp !== undefined
    const value = controlled ? valueProp : inner
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)

    const setValue = React.useCallback(
      (next: string) => {
        if (!controlled) setInner(next)
        onValueChange?.(next)
      },
      [controlled, onValueChange]
    )

    const busy = status === 'streaming' || status === 'submitted'
    const overLimit = maxTokens !== undefined && countTokens(value) > maxTokens

    const submit = React.useCallback(() => {
      const text = value.trim()
      if (!text || disabled || busy || overLimit) return
      onSubmit?.(text)
      if (clearOnSubmit) setValue('')
    }, [value, disabled, busy, overLimit, onSubmit, clearOnSubmit, setValue])

    const stop = React.useCallback(() => onStop?.(), [onStop])

    const ctx = React.useMemo<PromptInputContextValue>(
      () => ({
        value,
        setValue,
        submit,
        stop,
        status,
        disabled,
        submitOn,
        maxLength,
        maxTokens,
        countTokens,
        textareaRef,
      }),
      [value, setValue, submit, stop, status, disabled, submitOn, maxLength, maxTokens, countTokens]
    )

    return (
      <PromptInputContext.Provider value={ctx}>
        <form
          ref={ref}
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
          className={cn(
            'flex w-full flex-col rounded-xl border bg-background p-2 shadow-xs transition-colors focus-within:ring-2 focus-within:ring-ring',
            disabled && 'opacity-60',
            className
          )}
          {...props}
        >
          {children}
        </form>
      </PromptInputContext.Provider>
    )
  }
)
PromptInput.displayName = 'PromptInput'

export interface PromptInputTextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange'> {
  /**
   * Smallest number of rows
   * @default 1
   */
  minRows?: number
  /**
   * Height in pixels at which the textarea stops growing and scrolls
   * @default 200
   */
  maxHeight?: number
  /**
   * Called on each change, after the value updates
   */
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>
}

/** Textarea that grows with its content. Enter submits; Shift+Enter adds a line. */
export const PromptInputTextarea = React.forwardRef<HTMLTextAreaElement, PromptInputTextareaProps>(
  ({ className, minRows = 1, maxHeight = 200, onChange, onKeyDown, placeholder = 'Send a message', ...props }, ref) => {
    const { value, setValue, submit, disabled, submitOn, maxLength, textareaRef } = usePromptInput()
    React.useImperativeHandle(ref, () => textareaRef.current as HTMLTextAreaElement)

    React.useLayoutEffect(() => {
      const el = textareaRef.current
      if (!el) return
      el.style.height = 'auto'
      el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
      el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
    }, [value, maxHeight, textareaRef])

    return (
      <textarea
        ref={textareaRef}
        rows={minRows}
        value={value}
        disabled={disabled}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-label={props['aria-label'] ?? placeholder}
        onChange={(e) => {
          setValue(e.target.value)
          onChange?.(e)
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.defaultPrevented || e.key !== 'Enter' || e.nativeEvent.isComposing) return
          const wantsSubmit = submitOn === 'enter' ? !e.shiftKey : e.metaKey || e.ctrlKey
          if (wantsSubmit) {
            e.preventDefault()
            submit()
          }
        }}
        className={cn(
          'w-full resize-none bg-transparent px-2 py-1.5 text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed',
          className
        )}
        {...props}
      />
    )
  }
)
PromptInputTextarea.displayName = 'PromptInputTextarea'

/** Row below the textarea for tools, the counter and the submit button */
export const PromptInputToolbar = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('mt-1 flex items-center justify-between gap-2 px-1', className)} {...props} />
  )
)
PromptInputToolbar.displayName = 'PromptInputToolbar'

/** Group for buttons on the left of the toolbar */
export const PromptInputTools = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center gap-1', className)} {...props} />
  )
)
PromptInputTools.displayName = 'PromptInputTools'

export interface PromptInputCounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * What to count
   * @default 'tokens'
   */
  unit?: 'tokens' | 'characters'
}

/** Live count of tokens or characters. Turns red past the limit. */
export const PromptInputCounter = React.forwardRef<HTMLSpanElement, PromptInputCounterProps>(
  ({ className, unit = 'tokens', ...props }, ref) => {
    const { value, maxLength, maxTokens, countTokens } = usePromptInput()
    const count = unit === 'tokens' ? countTokens(value) : value.length
    const max = unit === 'tokens' ? maxTokens : maxLength
    const over = max !== undefined && count > max
    return (
      <span
        ref={ref}
        aria-live="polite"
        className={cn('ml-auto text-xs tabular-nums text-muted-foreground', over && 'text-destructive', className)}
        {...props}
      >
        {count.toLocaleString()}
        {max !== undefined && ` / ${max.toLocaleString()}`} {unit}
      </span>
    )
  }
)
PromptInputCounter.displayName = 'PromptInputCounter'

/** Send button. Becomes a stop button while the status is `streaming`. */
export const PromptInputSubmit = React.forwardRef<
  HTMLButtonElement,
  Omit<React.ComponentPropsWithoutRef<typeof Button>, 'type'>
>(({ className, children, ...props }, ref) => {
  const { value, status, stop, disabled, maxTokens, countTokens } = usePromptInput()
  const streaming = status === 'streaming'
  const empty = value.trim().length === 0
  const overLimit = maxTokens !== undefined && countTokens(value) > maxTokens

  return (
    <Button
      ref={ref}
      type={streaming ? 'button' : 'submit'}
      size="icon"
      aria-label={streaming ? 'Stop generating' : 'Send message'}
      disabled={disabled || (!streaming && (empty || overLimit || status === 'submitted'))}
      onClick={streaming ? stop : undefined}
      className={cn('h-8 w-8 rounded-lg', className)}
      {...props}
    >
      {children ?? (streaming ? <Square className="h-3.5 w-3.5 fill-current" /> : <ArrowUp className="h-4 w-4" />)}
    </Button>
  )
})
PromptInputSubmit.displayName = 'PromptInputSubmit'
