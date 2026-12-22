/**
 * CodeBlock Component
 * A code viewer with a language badge, line numbers and a copy button
 */
'use client'

import * as React from 'react'
import { cn } from '../lib/utils'
import { CopyButton } from './copy-button'

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * The source code. This is what the copy button copies.
   */
  code: string
  /**
   * Language label shown in the header, such as `tsx`
   */
  language?: string
  /**
   * File name shown in the header instead of the language
   */
  filename?: string
  /**
   * Show line numbers
   * @default false
   */
  showLineNumbers?: boolean
  /**
   * 1-based line numbers to highlight
   */
  highlightLines?: number[]
  /**
   * Pre-highlighted HTML for the code area, for example from Shiki's `codeToHtml`.
   * Must come from a trusted source. When set, line numbers and line highlights
   * are not applied.
   */
  html?: string
  /**
   * Maximum height before the code scrolls, as a CSS value
   */
  maxHeight?: string
}

/**
 * Code block. It renders plain text by default and accepts `html` from any
 * highlighter, so the library stays free of a syntax highlighting dependency.
 *
 * @example
 * ```tsx
 * <CodeBlock language="tsx" code={`const x = 1`} showLineNumbers />
 * ```
 */
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    { code, language, filename, showLineNumbers = false, highlightLines, html, maxHeight, className, ...props },
    ref
  ) => {
    const lines = React.useMemo(() => code.replace(/\n$/, '').split('\n'), [code])
    const highlighted = React.useMemo(() => new Set(highlightLines), [highlightLines])
    const label = filename ?? language

    return (
      <div
        ref={ref}
        className={cn('group relative overflow-hidden rounded-lg border bg-card text-card-foreground', className)}
        {...props}
      >
        <div className="flex items-center justify-between border-b bg-muted/40 py-1 pl-4 pr-1.5">
          <span className="font-mono text-xs text-muted-foreground">{label ?? 'code'}</span>
          <CopyButton value={code} className="h-7 w-7" aria-label="Copy code" />
        </div>
        <div className="overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
          {html ? (
            <div
              className="p-4 text-[0.8125rem] leading-6 [&_pre]:!bg-transparent [&_pre]:m-0"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <pre className="m-0 p-4 font-mono text-[0.8125rem] leading-6">
              <code data-language={language}>
                {lines.map((line, i) => (
                  <span
                    key={i}
                    data-line={i + 1}
                    data-highlighted={highlighted.has(i + 1) || undefined}
                    className={cn(
                      'block',
                      highlighted.has(i + 1) && '-mx-4 border-l-2 border-primary bg-primary/10 px-4'
                    )}
                  >
                    {showLineNumbers && (
                      <span
                        aria-hidden="true"
                        className="mr-4 inline-block w-6 select-none text-right text-muted-foreground/60"
                      >
                        {i + 1}
                      </span>
                    )}
                    {line || '\u200b'}
                  </span>
                ))}
              </code>
            </pre>
          )}
        </div>
      </div>
    )
  }
)
CodeBlock.displayName = 'CodeBlock'
