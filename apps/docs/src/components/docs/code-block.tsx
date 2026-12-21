import { CopyButton } from '@kerdosui/react'
import { cn } from '@/lib/utils'
import { highlight } from '@/lib/highlight'

export interface CodeBlockProps {
  code: string
  lang?: string
  title?: string
  className?: string
  /** Max height before the block scrolls */
  maxHeight?: string
}

/** Syntax-highlighted code with a copy button. Highlighting runs at build time. */
export async function CodeBlock({ code, lang = 'tsx', title, className, maxHeight }: CodeBlockProps) {
  const html = await highlight(code, lang)
  return (
    <figure className={cn('group relative my-4 overflow-hidden rounded-lg border bg-card', className)}>
      {title && (
        <figcaption className="border-b bg-muted/40 px-4 py-2 font-mono text-xs text-muted-foreground">
          {title}
        </figcaption>
      )}
      <div
        className="overflow-auto p-4 [&_pre]:!bg-transparent"
        style={maxHeight ? { maxHeight } : undefined}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <CopyButton
        value={code.trimEnd()}
        size="icon"
        variant="ghost"
        className={cn(
          'absolute right-2 h-8 w-8 opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100',
          title ? 'top-11' : 'top-2'
        )}
      />
    </figure>
  )
}
