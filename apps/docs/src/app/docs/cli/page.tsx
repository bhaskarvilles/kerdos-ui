import type { Metadata } from 'next'
import { CodeBlock } from '@/components/docs/code-block'
import { DocsPage } from '@/components/docs/docs-page'
import { InstallTabs } from '@/components/docs/install-tabs'
import { A, Code, H2, H3, P, Steps, UL } from '@/components/docs/prose'
import { cliCommands } from '@/lib/install-commands'

export const metadata: Metadata = {
  title: 'CLI',
  description: 'Add Kerdos UI components to your project as source code.',
}

const options: [string, string][] = [
  ['-c, --cwd <path>', 'Run in a different directory.'],
  ['--registry <url>', 'Registry URL or local folder. Also read from KERDOS_REGISTRY.'],
]

function Options({ rows }: { rows: [string, string][] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <tbody className="divide-y">
          {rows.map(([flag, description]) => (
            <tr key={flag}>
              <td className="whitespace-nowrap px-4 py-3 align-top">
                <code className="font-mono text-xs">{flag}</code>
              </td>
              <td className="px-4 py-3 text-muted-foreground">{description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CliPage() {
  return (
    <DocsPage
      title="CLI"
      description="Copy components into your project as source code. You own the files and can edit them freely."
      prev={{ title: 'Installation', href: '/docs/installation' }}
      next={{ title: 'Theming', href: '/docs/theming' }}
    >
      <H2>Two ways to use Kerdos UI</H2>
      <UL>
        <li>
          <strong>Package.</strong> Install <Code>@kerdosui/react</Code> and import components. Updates arrive
          with <Code>npm update</Code>. See <A href="/docs/installation">Installation</A>.
        </li>
        <li>
          <strong>CLI.</strong> Copy the source of just the components you want. You can change anything, and{' '}
          <Code>kerdos diff</Code> shows how your copy differs from the latest version.
        </li>
      </UL>
      <P>
        The commands below use the short name <Code>kerdos</Code>. It is the same program as{' '}
        <Code>@kerdosui/cli</Code>, so <Code>npx @kerdosui/cli add button</Code> works too.
      </P>
      <P>
        The CLI needs Node 18 or newer, a project with <A href="https://v3.tailwindcss.com">Tailwind CSS 3.4</A>, and
        React 18. It works with Next.js, Vite and Remix.
      </P>

      <H2>Quick start</H2>
      <Steps>
        <H3>Initialise</H3>
        <InstallTabs commands={cliCommands('init')} />
        <P>
          This detects your framework and package manager, writes <Code>kerdos.json</Code>, adds the Kerdos preset to
          your Tailwind config, imports the theme variables in your global CSS and copies the core files{' '}
          <Code>utils</Code>, <Code>variants</Code> and <Code>provider</Code>.
        </P>
        <H3>Add components</H3>
        <InstallTabs commands={cliCommands('add button card dialog')} />
        <P>
          Components that depend on others bring them along. Adding <Code>command</Code> also adds{' '}
          <Code>dialog</Code>. The npm packages they need, such as Radix primitives, are installed for you.
        </P>
        <H3>Use them</H3>
        <CodeBlock
          code={`import { Button } from '@/components/ui/button'

export default function Page() {
  return <Button>Hello</Button>
}`}
        />
      </Steps>

      <H2>Commands</H2>

      <H3>init</H3>
      <CodeBlock lang="bash" code="kerdos init [options]" />
      <Options
        rows={[
          ['-y, --yes', 'Accept the detected settings without asking.'],
          ['-f, --force', 'Overwrite an existing kerdos.json.'],
          ['--no-install', 'Do not install npm packages.'],
          ...options,
        ]}
      />

      <H3>add</H3>
      <CodeBlock lang="bash" code="kerdos add [components...] [options]" />
      <P>
        With no names, an interactive list opens. A file that already exists and differs is never replaced without
        asking. You can also add a <A href="/blocks">block</A>, a complete layout such as{' '}
        <Code>dashboard-shell</Code>, which lands in your blocks folder together with every component it uses.
      </P>
      <Options
        rows={[
          ['-a, --all', 'Add every component (not blocks).'],
          ['-o, --overwrite', 'Replace files that already exist.'],
          ['-y, --yes', 'Do not ask questions. Existing edited files are kept.'],
          ['--no-install', 'Write files but do not install npm packages.'],
          ...options,
        ]}
      />

      <H3>list</H3>
      <CodeBlock lang="bash" code="kerdos list [options]" />
      <Options
        rows={[
          ['-t, --type <type>', 'Filter by ui, block, lib or hook.'],
          ['--json', 'Print machine-readable JSON.'],
          ...options,
        ]}
      />

      <H3>diff</H3>
      <CodeBlock lang="bash" code="kerdos diff [components...]" />
      <P>
        Compares your installed files with the registry and prints a unified diff. Without names it checks everything
        you have installed.
      </P>

      <H3>update</H3>
      <CodeBlock lang="bash" code="kerdos update [components...] [options]" />
      <P>
        Replaces installed files that differ from the registry. It asks before overwriting each file. Pass{' '}
        <Code>--yes</Code> to skip the questions.
      </P>

      <H2>Configuration</H2>
      <P>
        <Code>kerdos init</Code> writes <Code>kerdos.json</Code> at the project root:
      </P>
      <CodeBlock
        lang="json"
        title="kerdos.json"
        code={`{
  "$schema": "https://ui.kerdos.in/schema.json",
  "registry": "https://ui.kerdos.in/r",
  "tailwind": { "config": "tailwind.config.ts", "css": "src/app/globals.css" },
  "aliases": { "components": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" },
  "paths": { "components": "src/components/ui", "lib": "src/lib", "hooks": "src/hooks" }
}`}
      />
      <UL>
        <li>
          <Code>aliases</Code> are the import paths written inside copied files. They must resolve in your{' '}
          <Code>tsconfig.json</Code> or bundler config.
        </li>
        <li>
          <Code>paths</Code> are the folders the files are written to, relative to the project root.
        </li>
        <li>
          <Code>registry</Code> can be a URL or a local folder, for example to test changes or host a private copy.
        </li>
      </UL>

      <H2>The registry</H2>
      <P>
        Every component is published as JSON at <Code>https://ui.kerdos.in/r/&lt;name&gt;.json</Code>, and the list
        is at <A href="/r/index.json">/r/index.json</A>. Each item includes its source, the npm packages it needs and
        the other items it depends on.
      </P>
      <CodeBlock
        lang="json"
        code={`{
  "name": "command",
  "type": "ui",
  "description": "Fast, composable command menu built on cmdk",
  "dependencies": ["cmdk@^1.1.1", "lucide-react@^0.309.0"],
  "registryDependencies": ["dialog", "utils"],
  "files": [{ "name": "command.tsx", "type": "ui", "content": "..." }]
}`}
      />
    </DocsPage>
  )
}
