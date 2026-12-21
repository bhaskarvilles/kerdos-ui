import type { Metadata } from 'next'
import { ComponentPreview } from '@/components/docs/component-preview'
import { CodeBlock } from '@/components/docs/code-block'
import { DocsPage } from '@/components/docs/docs-page'
import { Code, H2, P } from '@/components/docs/prose'

export const metadata: Metadata = { title: 'Dark Mode' }

export default function DarkModePage() {
  return (
    <DocsPage
      title="Dark Mode"
      description="Light, dark or follow the system. The choice is saved and applied before the page paints."
      prev={{ title: 'Theming', href: '/docs/theming' }}
      next={{ title: 'Alert', href: '/docs/components/alert' }}
    >
      <H2>Provider</H2>
      <P>
        <Code>KerdosProvider</Code> accepts <Code>defaultMode</Code> (<Code>&quot;light&quot;</Code>,{' '}
        <Code>&quot;dark&quot;</Code> or <Code>&quot;system&quot;</Code>), <Code>defaultTheme</Code>,{' '}
        <Code>storageKey</Code> and <Code>disableStorage</Code>.
      </P>
      <CodeBlock code={`<KerdosProvider defaultMode="system" defaultTheme="kerdos">{children}</KerdosProvider>`} />

      <H2>Avoid the flash</H2>
      <P>
        Render <Code>ThemeScript</Code> in the document head with the same options as the provider.
        It runs before first paint and sets the correct classes from the saved preference.
      </P>
      <CodeBlock code={`<ThemeScript defaultMode="system" />`} />

      <H2>Toggle</H2>
      <ComponentPreview name="theme-toggle-demo" />

      <H2>Read and set the mode</H2>
      <CodeBlock
        code={`const { mode, resolvedMode, setMode, toggleMode } = useKerdosTheme()

// mode: 'light' | 'dark' | 'system'
// resolvedMode: 'light' | 'dark', with 'system' resolved
setMode('system')`}
      />
    </DocsPage>
  )
}
