import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CodeBlock } from '@/components/docs/code-block'
import { ComponentPreview } from '@/components/docs/component-preview'
import { DocsPage } from '@/components/docs/docs-page'
import { InstallTabs } from '@/components/docs/install-tabs'
import { installCommands } from '@/lib/install-commands'
import { H2, P, UL } from '@/components/docs/prose'
import { KeyboardTable, PropsTable } from '@/components/docs/props-table'
import { components, getComponent } from '@/registry'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const doc = getComponent(slug)
  if (!doc) return {}
  return { title: doc.title, description: doc.description }
}

export default async function ComponentPage({ params }: PageProps) {
  const { slug } = await params
  const doc = getComponent(slug)
  if (!doc) notFound()

  const index = components.findIndex((c) => c.slug === slug)
  const prev = components[index - 1]
  const next = components[index + 1]
  const [hero, ...rest] = doc.examples

  return (
    <DocsPage
      title={doc.title}
      description={doc.description}
      isNew={doc.isNew}
      links={doc.primitive ? [{ label: doc.primitive.name, href: doc.primitive.href }] : undefined}
      prev={prev && { title: prev.title, href: `/docs/components/${prev.slug}` }}
      next={next && { title: next.title, href: `/docs/components/${next.slug}` }}
    >
      <ComponentPreview name={hero.name} />

      <H2>Installation</H2>
      <InstallTabs commands={installCommands('@kerdosui/react')} />

      <H2>Usage</H2>
      <CodeBlock lang="tsx" code={doc.usage.import} />
      <CodeBlock lang="tsx" code={doc.usage.code} />

      {rest.length > 0 && (
        <>
          <H2>Examples</H2>
          {rest.map((example) => (
            <ComponentPreview
              key={example.name}
              name={example.name}
              title={example.title}
              description={example.description}
            />
          ))}
        </>
      )}

      {doc.api && doc.api.length > 0 && (
        <>
          <H2>API Reference</H2>
          {doc.api.map((api) => (
            <PropsTable key={api.name} api={api} />
          ))}
        </>
      )}

      {doc.keyboard && (
        <>
          <H2>Keyboard Interaction</H2>
          <KeyboardTable rows={doc.keyboard} />
        </>
      )}

      {doc.accessibility && (
        <>
          <H2>Accessibility</H2>
          <UL>
            {doc.accessibility.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </UL>
        </>
      )}
    </DocsPage>
  )
}
