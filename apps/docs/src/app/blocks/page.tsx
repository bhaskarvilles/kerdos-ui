import type { Metadata } from 'next'
import Link from 'next/link'
import { BlockPreview } from '@/components/docs/block-preview'
import { blocks } from '@/lib/blocks'
import { assertRegistryItems } from '@/lib/registry-check'

export const metadata: Metadata = {
  title: 'Blocks',
  description: 'Complete layouts built from Kerdos UI components. Copy them into your project with the CLI.',
}

export default function BlocksPage() {
  assertRegistryItems(blocks.map((b) => b.slug))
  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-20 pt-10 md:px-6">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Blocks</h1>
        <p className="text-lg text-muted-foreground">
          Complete layouts built from Kerdos UI components. Preview them here, then copy one into your project with the{' '}
          <Link href="/docs/cli" className="underline underline-offset-4">
            CLI
          </Link>
          . The code is yours to change.
        </p>
      </div>

      <nav aria-label="Blocks" className="mt-8 flex flex-wrap gap-2">
        {blocks.map((block) => (
          <a
            key={block.slug}
            href={`#${block.slug}`}
            className="rounded-full border px-3 py-1 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            {block.title}
          </a>
        ))}
      </nav>

      <div className="mt-8 space-y-12">
        {blocks.map((block) => (
          <div key={block.slug} id={block.slug} className="scroll-mt-20">
            <BlockPreview block={block} />
          </div>
        ))}
      </div>
    </div>
  )
}
