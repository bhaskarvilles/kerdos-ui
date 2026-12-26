import type { Metadata } from 'next'
import { CodeBlock } from '@/components/docs/code-block'
import { DocsPage } from '@/components/docs/docs-page'
import { InstallTabs } from '@/components/docs/install-tabs'
import { cliCommands, installCommands } from '@/lib/install-commands'
import { A, Code, H3, P, Steps } from '@/components/docs/prose'

export const metadata: Metadata = { title: 'Installation' }

export default function InstallationPage() {
  return (
    <DocsPage
      title="Installation"
      description="Start a new project with Kerdos UI, or add it to a React project that uses Tailwind CSS 4."
      prev={{ title: 'Introduction', href: '/docs' }}
      next={{ title: 'Theming', href: '/docs/theming' }}
    >
      <H3>Start a new project</H3>
      <P>
        <Code>kerdos create</Code> writes a starter for Next.js, Vite, React Router or Astro with Tailwind CSS 4 and the
        theme already set up, installs it, and adds a few components. Pick the framework with{' '}
        <Code>--template</Code>, or leave it out to choose from a list.
      </P>
      <InstallTabs commands={cliCommands('create my-app')} />
      <P>
        Running <Code>kerdos init</Code> in an empty folder offers the same thing. Kerdos UI is a React library, so Vue,
        Svelte and Angular are not supported.
      </P>

      <H3>Add to an existing project</H3>
      <P>
        This guide installs the <Code>@kerdosui/react</Code> package. If you would rather copy component source into
        your project and edit it, use the <A href="/docs/cli">CLI</A> instead.
      </P>
      <Steps>
        <H3>Install the package</H3>
        <InstallTabs commands={installCommands('@kerdosui/react')} />
        <P>
          Kerdos UI needs React 18 or 19 and Tailwind CSS 4. If your project does not have Tailwind yet, follow the{' '}
          <A href="https://tailwindcss.com/docs/installation">Tailwind installation guide</A> for your framework first.
        </P>

        <H3>Import the styles</H3>
        <P>
          Add one import after Tailwind. It brings in the theme variables, maps them to Tailwind colors, radii and
          animations, adds the <Code>dark</Code> variant, and tells Tailwind to scan the package for the classes the
          components use. There is no <Code>tailwind.config.js</Code> to edit.
        </P>
        <CodeBlock
          lang="css"
          title="app/globals.css"
          code={`@import 'tailwindcss';
@import '@kerdosui/react/css';`}
        />
        <P>
          Still on Tailwind CSS 3? Version 0.9 supports it: install <Code>@kerdosui/react@0.9</Code> and follow the
          setup in its README, or upgrade your project with <Code>npx @tailwindcss/upgrade</Code>.
        </P>

        <H3>Wrap your app</H3>
        <P>
          <Code>KerdosProvider</Code> manages the theme and color mode.{' '}
          <Code>ThemeScript</Code> applies the saved choice before the first paint, so there is no
          flash of the wrong theme.
        </P>
        <CodeBlock
          title="app/layout.tsx"
          code={`import { KerdosProvider, ThemeScript } from '@kerdosui/react'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <KerdosProvider>{children}</KerdosProvider>
      </body>
    </html>
  )
}`}
        />

        <H3>Use a component</H3>
        <CodeBlock
          title="app/page.tsx"
          code={`import { Button } from '@kerdosui/react'

export default function Page() {
  return <Button>Hello, Kerdos</Button>
}`}
        />
      </Steps>
    </DocsPage>
  )
}
