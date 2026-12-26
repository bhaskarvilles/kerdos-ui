import type { Metadata } from 'next'
import { CodeBlock } from '@/components/docs/code-block'
import { DocsPage } from '@/components/docs/docs-page'
import { Code, H2, H3, P } from '@/components/docs/prose'
import { colors } from '@kerdosui/tokens'

export const metadata: Metadata = { title: 'Theming' }

const variables: [string, string][] = [
  ['--background / --foreground', 'Page background and default text.'],
  ['--card / --card-foreground', 'Cards and raised surfaces.'],
  ['--popover / --popover-foreground', 'Popovers, menus and the command palette.'],
  ['--primary / --primary-foreground', 'Main actions and emphasis.'],
  ['--secondary / --secondary-foreground', 'Secondary actions.'],
  ['--muted / --muted-foreground', 'Subdued backgrounds and helper text.'],
  ['--accent / --accent-foreground', 'Hover and selected states.'],
  ['--destructive / --destructive-foreground', 'Errors and destructive actions.'],
  ['--border, --input, --ring', 'Borders, input borders and focus rings.'],
  ['--radius', 'Base corner radius. Components derive smaller radii from it.'],
]

const themeNames = Object.keys(colors) as (keyof typeof colors)[]

export default function ThemingPage() {
  return (
    <DocsPage
      title="Theming"
      description="Kerdos UI uses CSS variables for color and radius. Switch between five built-in themes or define your own."
      prev={{ title: 'Installation', href: '/docs/installation' }}
      next={{ title: 'Dark Mode', href: '/docs/dark-mode' }}
    >
      <H2>How it works</H2>
      <P>
        Colors are stored as bare HSL channels, for example <Code>--primary: 239 84% 67%</Code>.
        The theme maps them to Tailwind colors as <Code>--color-primary: hsl(var(--primary))</Code>, so utilities
        such as <Code>bg-primary/50</Code> work. Setting a variable on any element
        re-themes everything inside it.
      </P>

      <H2>Built-in themes</H2>
      <P>
        Each theme has a light and a dark palette. <Code>KerdosProvider</Code> adds a{' '}
        <Code>theme-name</Code> class and a <Code>light</Code> or <Code>dark</Code> class to the{' '}
        <Code>html</Code> element. The default Kerdos theme needs no theme class.
      </P>
      <div className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {themeNames.map((name) => (
          <div key={name} className="overflow-hidden rounded-lg border">
            <div className="flex h-16" aria-hidden>
              {(['background', 'card', 'primary', 'secondary', 'accent'] as const).map((token) => (
                <div key={token} className="flex-1" style={{ background: colors[name][token] }} />
              ))}
            </div>
            <div className="px-3 py-2 text-sm font-medium capitalize">{name}</div>
          </div>
        ))}
      </div>
      <CodeBlock
        code={`import { useKerdosTheme } from '@kerdosui/react'

function ThemePicker() {
  const { theme, setTheme } = useKerdosTheme()
  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value as ThemeName)}>
      <option value="kerdos">Kerdos</option>
      <option value="obsidian">Obsidian</option>
      <option value="aurelius">Aurelius</option>
      <option value="helios">Helios</option>
      <option value="verdant">Verdant</option>
    </select>
  )
}`}
      />

      <H2>Variables</H2>
      <div className="my-4 overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <tbody className="divide-y">
            {variables.map(([name, description]) => (
              <tr key={name}>
                <td className="whitespace-nowrap px-4 py-3">
                  <code className="font-mono text-xs">{name}</code>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>Create a custom theme</H2>
      <H3>With createKerdosTheme</H3>
      <P>
        Pass hex colors and get CSS variables back. Hex values are converted to HSL channels.
      </P>
      <CodeBlock
        code={`import { createKerdosTheme } from '@kerdosui/react'

const vars = createKerdosTheme({ primary: '#6366f1', radius: '0.75rem' })
// { '--primary': '239 84% 67%', '--radius': '0.75rem' }

<div style={vars as React.CSSProperties}>...</div>`}
      />
      <H3>With CSS</H3>
      <CodeBlock
        lang="css"
        code={`.theme-ocean {
  --primary: 199 89% 48%;
  --primary-foreground: 0 0% 100%;
  --ring: 199 89% 48%;
  --radius: 0.75rem;
}`}
      />
    </DocsPage>
  )
}
