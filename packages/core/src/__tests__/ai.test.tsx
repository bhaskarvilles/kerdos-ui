import * as React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  CodeBlock,
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  Message,
  MessageContent,
  PromptInput,
  PromptInputCounter,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
  Suggestion,
  Suggestions,
  TypewriterText,
  TypingIndicator,
  estimateTokens,
} from '../index'

describe('Message', () => {
  it('marks the sender and renders content', () => {
    render(
      <Message from="user" data-testid="row">
        <MessageContent>Hello</MessageContent>
      </Message>
    )
    expect(screen.getByTestId('row')).toHaveAttribute('data-from', 'user')
    expect(screen.getByText('Hello').className).toMatch(/bg-primary/)
  })

  it('styles assistant messages without a bubble', () => {
    render(
      <Message from="assistant">
        <MessageContent>Hi</MessageContent>
      </Message>
    )
    expect(screen.getByText('Hi').className).not.toMatch(/bg-primary/)
  })

  it('exposes the typing indicator as a status', () => {
    render(<TypingIndicator />)
    expect(screen.getByRole('status', { name: 'Assistant is typing' })).toBeInTheDocument()
  })
})

describe('PromptInput', () => {
  function setup(props: Partial<React.ComponentProps<typeof PromptInput>> = {}) {
    const onSubmit = vi.fn()
    const utils = render(
      <PromptInput onSubmit={onSubmit} {...props}>
        <PromptInputTextarea placeholder="Ask" />
        <PromptInputToolbar>
          <PromptInputCounter />
          <PromptInputSubmit />
        </PromptInputToolbar>
      </PromptInput>
    )
    return { onSubmit, ...utils }
  }

  it('submits trimmed text on Enter and clears the field', async () => {
    const user = userEvent.setup()
    const { onSubmit } = setup()
    const box = screen.getByPlaceholderText('Ask')
    await user.type(box, '  hello world  {Enter}')
    expect(onSubmit).toHaveBeenCalledWith('hello world')
    expect(box).toHaveValue('')
  })

  it('adds a new line with Shift+Enter', async () => {
    const user = userEvent.setup()
    const { onSubmit } = setup()
    const box = screen.getByPlaceholderText('Ask')
    await user.type(box, 'a{Shift>}{Enter}{/Shift}b')
    expect(onSubmit).not.toHaveBeenCalled()
    expect(box).toHaveValue('a\nb')
  })

  it('requires Cmd/Ctrl+Enter when submitOn is mod-enter', async () => {
    const user = userEvent.setup()
    const { onSubmit } = setup({ submitOn: 'mod-enter' })
    const box = screen.getByPlaceholderText('Ask')
    await user.type(box, 'hi{Enter}')
    expect(onSubmit).not.toHaveBeenCalled()
    await user.type(box, '{Control>}{Enter}{/Control}')
    expect(onSubmit).toHaveBeenCalledWith('hi')
  })

  it('does not submit empty input and disables the send button', async () => {
    const user = userEvent.setup()
    const { onSubmit } = setup()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled()
    await user.type(screen.getByPlaceholderText('Ask'), '   {Enter}')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('counts tokens and blocks submit over the limit', async () => {
    const user = userEvent.setup()
    const { onSubmit } = setup({ maxTokens: 2 })
    const box = screen.getByPlaceholderText('Ask')
    await user.type(box, 'abcdefghijkl')
    expect(screen.getByText('3 / 2 tokens')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled()
    await user.type(box, '{Enter}')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('turns into a stop button while streaming', async () => {
    const user = userEvent.setup()
    const onStop = vi.fn()
    const { onSubmit } = setup({ status: 'streaming', onStop, defaultValue: 'draft' })
    await user.click(screen.getByRole('button', { name: 'Stop generating' }))
    expect(onStop).toHaveBeenCalledTimes(1)
    await user.type(screen.getByPlaceholderText('Ask'), '{Enter}')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('supports a controlled value', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    setup({ value: 'fixed', onValueChange })
    await user.type(screen.getByPlaceholderText('Ask'), 'x')
    expect(onValueChange).toHaveBeenCalledWith('fixedx')
    expect(screen.getByPlaceholderText('Ask')).toHaveValue('fixed')
  })

  it('estimates tokens at about four characters each', () => {
    expect(estimateTokens('')).toBe(0)
    expect(estimateTokens('abcd')).toBe(1)
    expect(estimateTokens('abcde')).toBe(2)
  })
})

describe('TypewriterText', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const visible = (container: HTMLElement) =>
    container.querySelector('[aria-hidden="true"]')!.textContent

  it('reveals text over time and exposes the full text to screen readers', () => {
    const onComplete = vi.fn()
    const { container } = render(<TypewriterText text="Hello" speed={10} onComplete={onComplete} />)
    expect(visible(container)).toBe('')
    expect(container.querySelector('.sr-only')!.textContent).toBe('Hello')
    act(() => void vi.advanceTimersByTime(30))
    expect(visible(container)).toBe('Hel')
    act(() => void vi.advanceTimersByTime(100))
    expect(visible(container)).toBe('Hello')
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('keeps typing when the text grows instead of restarting', () => {
    const { container, rerender } = render(<TypewriterText text="Hel" speed={10} />)
    act(() => void vi.advanceTimersByTime(100))
    expect(visible(container)).toBe('Hel')
    rerender(<TypewriterText text="Hello" speed={10} />)
    expect(visible(container)).toBe('Hel')
    act(() => void vi.advanceTimersByTime(50))
    expect(visible(container)).toBe('Hello')
  })

  it('restarts when the text changes to something else', () => {
    const { container, rerender } = render(<TypewriterText text="Hello" speed={10} />)
    act(() => void vi.advanceTimersByTime(100))
    rerender(<TypewriterText text="World" speed={10} />)
    act(() => void vi.advanceTimersByTime(0))
    expect(visible(container)).toBe('')
  })

  it('shows everything at once when animate is false', () => {
    const { container } = render(<TypewriterText text="Instant" animate={false} />)
    expect(visible(container)).toBe('Instant')
  })

  it('can hide the cursor', () => {
    const { container } = render(<TypewriterText text="x" cursor={false} />)
    expect(container.querySelector('[data-slot="cursor"]')).toBeNull()
  })
})

describe('CodeBlock', () => {
  it('renders the language, lines and line numbers', () => {
    const { container } = render(<CodeBlock language="ts" code={'const a = 1\nconst b = 2\n'} showLineNumbers />)
    expect(screen.getByText('ts')).toBeInTheDocument()
    expect(container.querySelectorAll('[data-line]')).toHaveLength(2)
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('prefers the filename over the language', () => {
    render(<CodeBlock language="ts" filename="app.ts" code="x" />)
    expect(screen.getByText('app.ts')).toBeInTheDocument()
  })

  it('highlights the requested lines', () => {
    const { container } = render(<CodeBlock code={'a\nb\nc'} highlightLines={[2]} />)
    expect(container.querySelector('[data-line="2"]')).toHaveAttribute('data-highlighted')
    expect(container.querySelector('[data-line="1"]')).not.toHaveAttribute('data-highlighted')
  })

  it('renders provided html instead of plain lines', () => {
    const { container } = render(<CodeBlock code="x" html='<pre><code><span data-x="1">x</span></code></pre>' />)
    expect(container.querySelector('[data-x="1"]')).not.toBeNull()
    expect(container.querySelector('[data-line]')).toBeNull()
  })

  it('copies the raw code', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    render(<CodeBlock code="npm i kerdos" />)
    fireEvent.click(screen.getByRole('button', { name: /copy/i }))
    await act(async () => {})
    expect(writeText).toHaveBeenCalledWith('npm i kerdos')
  })
})

describe('Reasoning', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const ui = (isStreaming: boolean, duration?: number) => (
    <Reasoning isStreaming={isStreaming} duration={duration}>
      <ReasoningTrigger />
      <ReasoningContent>Because reasons</ReasoningContent>
    </Reasoning>
  )

  it('opens while streaming, then reports the duration and closes', () => {
    const { rerender } = render(ui(true))
    expect(screen.getByText('Thinking...')).toBeInTheDocument()
    expect(screen.getByText('Because reasons')).toBeInTheDocument()

    act(() => void vi.advanceTimersByTime(3000))
    rerender(ui(false))
    expect(screen.getByText('Thought for 3 seconds')).toBeInTheDocument()
    act(() => void vi.advanceTimersByTime(1000))
    expect(screen.queryByText('Because reasons')).toBeNull()
  })

  it('uses an explicit duration and singular wording', () => {
    render(ui(false, 1))
    expect(screen.getByText('Thought for 1 second')).toBeInTheDocument()
  })

  it('toggles from the trigger', () => {
    render(ui(false))
    fireEvent.click(screen.getByText('Thought process'))
    expect(screen.getByText('Because reasons')).toBeInTheDocument()
  })
})

describe('Suggestions', () => {
  it('passes the suggestion text to onSelect', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <Suggestions>
        <Suggestion suggestion="Explain theming" onSelect={onSelect} />
        <Suggestion suggestion="Show a button" onSelect={onSelect} />
      </Suggestions>
    )
    await user.click(screen.getByRole('button', { name: 'Show a button' }))
    expect(onSelect).toHaveBeenCalledWith('Show a button')
  })
})

describe('Conversation', () => {
  it('is a live log region and renders the empty state', () => {
    render(
      <Conversation>
        <ConversationContent>
          <ConversationEmptyState title="Start chatting" description="Say hello" />
        </ConversationContent>
      </Conversation>
    )
    expect(screen.getByRole('log')).toBeInTheDocument()
    expect(screen.getByText('Start chatting')).toBeInTheDocument()
  })

  it('shows the scroll button after scrolling up and hides it at the bottom', async () => {
    const { ConversationScrollButton } = await import('../index')
    render(
      <Conversation>
        <ConversationContent>msgs</ConversationContent>
        <ConversationScrollButton />
      </Conversation>
    )
    const log = screen.getByRole('log')
    Object.defineProperty(log, 'scrollHeight', { value: 1000, configurable: true })
    Object.defineProperty(log, 'clientHeight', { value: 200, configurable: true })
    log.scrollTo = vi.fn() as unknown as typeof log.scrollTo

    log.scrollTop = 100
    fireEvent.scroll(log)
    const button = screen.getByRole('button', { name: 'Scroll to latest message' })
    fireEvent.click(button)
    expect(log.scrollTo).toHaveBeenCalledWith({ top: 1000, behavior: 'smooth' })

    log.scrollTop = 800
    fireEvent.scroll(log)
    expect(screen.queryByRole('button', { name: 'Scroll to latest message' })).toBeNull()
  })
})
