import type { Metadata } from 'next'
import { CodeBlock } from '@/components/docs/code-block'
import { DocsPage } from '@/components/docs/docs-page'
import { InstallTabs } from '@/components/docs/install-tabs'
import { installCommands } from '@/lib/install-commands'
import { A, Code, H3, P, Steps } from '@/components/docs/prose'

export const metadata: Metadata = { title: 'Installation' }

export default function InstallationPage() {
  return (
    <DocsPage
      title="Installation"
      description="Add Kerdos UI to a Next.js, Vite or Remix project that uses Tailwind CSS 3."
      prev={{ title: 'Introduction', href: '/docs' }}
      next={{ title: 'Theming', href: '/docs/theming' }}
    >
      <P>
        This guide installs the <Code>@kerdosui/react</Code> package. If you would rather copy component source into
        your project and edit it, use the <A href="/docs/cli">CLI</A> instead.
      </P>
      <Steps>
        <H3>Install the package</H3>
        <InstallTabs commands={installCommands('@kerdosui/react')} />
        <P>
          Kerdos UI needs React 18 and Tailwind CSS 3.4. If your project does not have Tailwind
          yet, follow the Tailwind installation guide for your framework first.
        </P>

        <H3>Add the Tailwind preset</H3>
        <P>
          The preset registers the color tokens, border radius, fonts and animations the
          components rely on. Add it to your config and include the package in{' '}
          <Code>content</Code> so Tailwind generates the classes the components use.
        </P>
        <CodeBlock
          lang="js"
          title="tailwind.config.js"
          code={`module.exports = {
  presets: [require('@kerdosui/react/tailwind')],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@kerdosui/react/dist/**/*.{js,mjs}',
  ],
}`}
        />

        <H3>Import the theme CSS</H3>
        <P>Import the variables once, before the Tailwind directives.</P>
        <CodeBlock
          lang="css"
          title="app/globals.css"
          code={`@import '@kerdosui/react/css';
@tailwind base;
@tailwind components;
@tailwind utilities;`}
        />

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
