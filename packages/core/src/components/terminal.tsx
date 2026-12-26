/**
 * Terminal Component
 * Command output with ANSI colors, auto-scroll and copy
 */
'use client'
import * as React from 'react'
import { LoaderCircle, Terminal as TerminalIcon, Trash2 } from 'lucide-react'
import { cn } from '../lib/utils'
import { CopyButton } from './copy-button'

export interface AnsiSegment {
  text: string
  /** Tailwind classes for the color and weight */
  className?: string
}

// Standard and bright foreground colors. Chosen to stay readable on the dark terminal background.
const FG: Record<number, string> = {
  30: 'text-zinc-400',
  31: 'text-red-400',
  32: 'text-green-400',
  33: 'text-yellow-300',
  34: 'text-blue-400',
  35: 'text-fuchsia-400',
  36: 'text-cyan-300',
  37: 'text-zinc-200',
  90: 'text-zinc-300',
  91: 'text-red-300',
  92: 'text-green-300',
  93: 'text-yellow-200',
  94: 'text-blue-300',
  95: 'text-fuchsia-300',
  96: 'text-cyan-200',
  97: 'text-white',
}

// eslint-disable-next-line no-control-regex
const SGR = /\u001b\[([\d;]*)m/g
// Other escape sequences (cursor movement, clear line) are dropped
// eslint-disable-next-line no-control-regex
const OTHER_ESCAPES = /\u001b\[[\d;?]*[A-Za-ln-z]/g

/**
 * Split text with ANSI SGR codes into styled segments. Supports bold, dim,
 * italic, underline, the 16 foreground colors and resets. Unknown codes are ignored.
 */
export function parseAnsi(input: string): AnsiSegment[] {
  const source = input.replace(OTHER_ESCAPES, '')
  const segments: AnsiSegment[] = []
  let fg: string | undefined
  let bold = false
  let dim = false
  let italic = false
  let underline = false
  let last = 0
  const push = (text: string) => {
    if (!text) return
    const className = cn(fg, bold && 'font-bold', dim && 'opacity-70', italic && 'italic', underline && 'underline') || undefined
    const prev = segments[segments.length - 1]
    if (prev && prev.className === className) prev.text += text
    else segments.push({ text, className })
  }
  for (const match of source.matchAll(SGR)) {
    push(source.slice(last, match.index))
    last = (match.index ?? 0) + match[0].length
    const codes = match[1] === '' ? [0] : match[1].split(';').map(Number)
    for (const code of codes) {
      if (code === 0) [fg, bold, dim, italic, underline] = [undefined, false, false, false, false]
      else if (code === 1) bold = true
      else if (code === 2) dim = true
      else if (code === 3) italic = true
      else if (code === 4) underline = true
      else if (code === 22) bold = dim = false
      else if (code === 23) italic = false
      else if (code === 24) underline = false
      else if (code === 39) fg = undefined
      else if (FG[code]) fg = FG[code]
    }
  }
  push(source.slice(last))
  return segments
}

/** Remove ANSI codes, for copying */
export function stripAnsi(input: string): string {
  return input.replace(SGR, '').replace(OTHER_ESCAPES, '')
}

export interface TerminalProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** The output so far. May contain ANSI color codes. */
  output: string
  /** Shown in the title bar, for example the command */
  title?: React.ReactNode
  /** Shows a spinner while the command runs */
  isRunning?: boolean
  /**
   * Keep the view pinned to the bottom as output arrives, unless the user scrolled up
   * @default true
   */
  autoScroll?: boolean
  /** Shows a clear button */
  onClear?: () => void
  /** Max height of the output area. @default "20rem" */
  maxHeight?: string
}

/**
 * Terminal output
 *
 * @example
 * ```tsx
 * <Terminal title="pnpm test" output={log} isRunning={running} />
 * ```
 */
export const Terminal = React.forwardRef<HTMLDivElement, TerminalProps>(
  ({ output, title, isRunning = false, autoScroll = true, onClear, maxHeight = '20rem', className, ...props }, ref) => {
    const scrollRef = React.useRef<HTMLPreElement>(null)
    const pinned = React.useRef(true)
    const segments = React.useMemo(() => parseAnsi(output), [output])
    const plain = React.useMemo(() => stripAnsi(output), [output])

    React.useLayoutEffect(() => {
      const el = scrollRef.current
      if (autoScroll && el && pinned.current) el.scrollTop = el.scrollHeight
    }, [output, autoScroll])

    return (
      <div
        ref={ref}
        className={cn('not-prose w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200', className)}
        {...props}
      >
        <div className="flex items-center gap-2 border-b border-zinc-800 px-3 py-1.5">
          <TerminalIcon className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate font-mono text-xs text-zinc-300">{title ?? 'Terminal'}</span>
          {isRunning && (
            <span className="flex items-center gap-1 text-xs text-zinc-400">
              <LoaderCircle className="h-3.5 w-3.5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              Running
            </span>
          )}
          <CopyButton
            value={plain}
            size="icon"
            className="h-7 w-7 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Copy output"
          />
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              aria-label="Clear output"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <pre
          ref={scrollRef}
          // A scrollable region must be reachable by keyboard
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          role="log"
          aria-live="off"
          aria-label={typeof title === 'string' ? `${title} output` : 'Terminal output'}
          aria-busy={isRunning}
          onScroll={(e) => {
            const el = e.currentTarget
            pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24
          }}
          style={{ maxHeight }}
          className="overflow-auto p-3 font-mono text-xs leading-5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <code>
            {segments.map((segment, i) =>
              segment.className ? (
                <span key={i} className={segment.className}>
                  {segment.text}
                </span>
              ) : (
                <React.Fragment key={i}>{segment.text}</React.Fragment>
              )
            )}
          </code>
        </pre>
      </div>
    )
  }
)
Terminal.displayName = 'Terminal'
