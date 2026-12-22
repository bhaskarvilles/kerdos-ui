/**
 * Message Component
 * A single chat message with an avatar and content, for user and assistant turns
 */
'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from './avatar'

export type MessageRole = 'user' | 'assistant' | 'system'

const MessageContext = React.createContext<MessageRole>('assistant')

export const messageVariants = cva('group flex w-full items-start gap-2 py-2', {
  variants: {
    from: {
      user: 'is-user flex-row-reverse justify-start',
      assistant: 'is-assistant justify-start',
      system: 'is-system justify-center',
    },
  },
  defaultVariants: { from: 'assistant' },
})

export interface MessageProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof messageVariants> {
  /**
   * Who sent the message. Controls alignment and styling.
   */
  from: MessageRole
}

/**
 * Message row
 *
 * @example
 * ```tsx
 * <Message from="user">
 *   <MessageContent>How do I theme this?</MessageContent>
 * </Message>
 * <Message from="assistant">
 *   <MessageAvatar name="Kerdos" />
 *   <MessageContent>Use KerdosProvider.</MessageContent>
 * </Message>
 * ```
 */
export const Message = React.forwardRef<HTMLDivElement, MessageProps>(
  ({ className, from, ...props }, ref) => (
    <MessageContext.Provider value={from}>
      <div
        ref={ref}
        data-from={from}
        className={cn(messageVariants({ from }), className)}
        {...props}
      />
    </MessageContext.Provider>
  )
)
Message.displayName = 'Message'

export interface MessageContentProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Message bubble. User messages get a filled bubble; assistant messages are plain text.
 */
export const MessageContent = React.forwardRef<HTMLDivElement, MessageContentProps>(
  ({ className, children, ...props }, ref) => {
    const from = React.useContext(MessageContext)
    return (
      <div
        ref={ref}
        className={cn(
          'flex max-w-[85%] flex-col gap-2 overflow-hidden text-sm leading-6',
          from === 'user' && 'rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-primary-foreground',
          from === 'assistant' && 'text-foreground',
          from === 'system' && 'rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
MessageContent.displayName = 'MessageContent'

export interface MessageAvatarProps extends React.ComponentPropsWithoutRef<typeof Avatar> {
  /** Image URL */
  src?: string
  /** Name used for the fallback initials and the image alt text */
  name?: string
}

/** Small avatar shown beside a message */
export const MessageAvatar = React.forwardRef<
  React.ElementRef<typeof Avatar>,
  MessageAvatarProps
>(({ src, name = 'AI', className, ...props }, ref) => (
  <Avatar ref={ref} size="sm" className={cn('shrink-0', className)} {...props}>
    {src && <AvatarImage src={src} alt={name} />}
    <AvatarFallback className="text-xs">{name.slice(0, 2).toUpperCase()}</AvatarFallback>
  </Avatar>
))
MessageAvatar.displayName = 'MessageAvatar'

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Accessible label
   * @default 'Assistant is typing'
   */
  label?: string
}

/** Three bouncing dots that show the assistant is working */
export const TypingIndicator = React.forwardRef<HTMLSpanElement, TypingIndicatorProps>(
  ({ className, label = 'Assistant is typing', ...props }, ref) => (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cn('inline-flex items-center gap-1 py-2', className)}
      {...props}
    >
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          aria-hidden="true"
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  )
)
TypingIndicator.displayName = 'TypingIndicator'
