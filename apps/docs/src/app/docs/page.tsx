import type { Metadata } from 'next'
import { DocsPage } from '@/components/docs/docs-page'
import { A, Code, H2, P, UL } from '@/components/docs/prose'

export const metadata: Metadata = { title: 'Introduction' }

export default function IntroductionPage() {
  return (
    <DocsPage
      title="Introduction"
      description="Kerdos UI is a set of accessible, themeable React components you can use in any Tailwind project."
      next={{ title: 'Installation', href: '/docs/installation' }}
    >
      <P>
        <strong>Kerdos</strong> (κέρδος) is ancient Greek for &ldquo;gain&rdquo; or
        &ldquo;advantage&rdquo;. The library is built on{' '}
        <A href="https://www.radix-ui.com/primitives">Radix UI</A> primitives and{' '}
        <A href="https://tailwindcss.com">Tailwind CSS</A>, and ships as a normal npm package:{' '}
        <Code>@kerdosui/react</Code>.
      </P>

      <H2>Principles</H2>
      <UL>
        <li>
          <strong>Accessible by default.</strong> Focus handling, keyboard navigation and ARIA
          attributes come from Radix primitives.
        </li>
        <li>
          <strong>Theming through CSS variables.</strong> Five built-in themes, each with light and
          dark palettes. Create your own with a few variables.
        </li>
        <li>
          <strong>Composable.</strong> Components expose their parts (<Code>CardHeader</Code>,{' '}
          <Code>DialogFooter</Code>) so you assemble them the way you need.
        </li>
        <li>
          <strong>Typed.</strong> Every component forwards its ref, accepts the native element
          props and exports its prop types.
        </li>
        <li>
          <strong>Server Components friendly.</strong> The bundle is marked{' '}
          <Code>&apos;use client&apos;</Code>, so you can import components straight into the Next.js
          App Router.
        </li>
      </UL>

      <H2>Packages</H2>
      <UL>
        <li>
          <Code>@kerdosui/react</Code>: the components, hooks, <Code>KerdosProvider</Code> and the
          Tailwind CSS 4 theme (<Code>@kerdosui/react/css</Code>).
        </li>
        <li>
          <Code>@kerdosui/tokens</Code>: the design tokens as TypeScript and CSS, plus{' '}
          <Code>createKerdosTheme</Code>.
        </li>
      </UL>

      <H2>Next steps</H2>
      <P>
        Follow the <A href="/docs/installation">installation guide</A>, learn how{' '}
        <A href="/docs/theming">theming</A> works, or go straight to the{' '}
        <A href="/docs/components">components</A>.
      </P>
    </DocsPage>
  )
}
