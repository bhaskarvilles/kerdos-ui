/**
 * Starter projects for `kerdos create`. Each one mirrors the official starter
 * of its framework (create-next-app, create-vite, create-react-router,
 * create-astro), with Tailwind CSS 4, an `@/*` path alias and the Kerdos
 * provider already wired in. The CLI then runs `init` and adds the starter
 * components, so the CSS and component files come from the same code path as
 * an existing project.
 */

export type TemplateName = 'next' | 'vite' | 'react-router' | 'astro'

export interface TemplateContext {
  /** npm package name for the new project */
  name: string
}

export interface Template {
  name: TemplateName
  label: string
  /** Shown in the picker */
  hint: string
  files: (ctx: TemplateContext) => Record<string, string>
  /** Script that starts the dev server */
  devScript: string
}

/** Components the starter page uses. `create` adds them after `init`. */
export const STARTER_COMPONENTS = ['badge', 'button', 'card', 'input', 'label', 'theme-toggle']

/** Frameworks people ask for that Kerdos UI, a React library, cannot serve */
export const UNSUPPORTED: Record<string, string> = {
  vue: 'Vue',
  nuxt: 'Nuxt',
  svelte: 'Svelte',
  sveltekit: 'SvelteKit',
  angular: 'Angular',
  solid: 'Solid',
  qwik: 'Qwik',
}

/** Other names for a template */
export const ALIASES: Record<string, TemplateName> = {
  nextjs: 'next',
  'next.js': 'next',
  react: 'vite',
  'vite-react': 'vite',
  remix: 'react-router',
  'react-router-v7': 'react-router',
  rr: 'react-router',
}

const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n'

const tailwindCss = "@import 'tailwindcss';\n"

/** The page every template renders. `file` is its path, shown on the page. */
function starter(framework: string, file: string): string {
  return `import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Starter() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-6 py-16 text-foreground">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="flex flex-col items-center gap-3 text-center">
        <Badge variant="secondary">${framework} + Kerdos UI</Badge>
        <h1 className="text-4xl font-bold tracking-tight">Your app is ready</h1>
        <p className="max-w-md text-muted-foreground">
          Edit <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm">${file}</code> to get started,
          then add more components with <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm">npx kerdos add</code>.
        </p>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create project</CardTitle>
          <CardDescription>Deploy your new project in one click.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          <Label htmlFor="project-name">Name</Label>
          <Input id="project-name" placeholder="Name of your project" />
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </Card>
      <p className="text-sm text-muted-foreground">
        Docs:{' '}
        <a className="font-medium text-primary underline-offset-4 hover:underline" href="https://ui.kerdos.in/docs">
          ui.kerdos.in/docs
        </a>
      </p>
    </main>
  )
}
`
}

const reactTypes = {
  '@types/react': '^19.2.0',
  '@types/react-dom': '^19.2.0',
}

const next: Template = {
  name: 'next',
  label: 'Next.js',
  hint: 'App Router, server components, Turbopack',
  devScript: 'dev',
  files: ({ name }) => ({
    'package.json': json({
      name,
      version: '0.1.0',
      private: true,
      scripts: { dev: 'next dev', build: 'next build', start: 'next start', lint: 'eslint' },
      dependencies: { next: '^16.5.3', react: '^19.2.0', 'react-dom': '^19.2.0' },
      devDependencies: {
        '@tailwindcss/turbopack': '^4.3.3',
        '@types/node': '^22',
        ...reactTypes,
        eslint: '^10',
        'eslint-config-next': '^16.5.3',
        tailwindcss: '^4.3.3',
        typescript: '^5',
      },
    }),
    'next.config.ts': `import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
`,
    'tsconfig.json': json({
      compilerOptions: {
        target: 'ES2017',
        lib: ['dom', 'dom.iterable', 'esnext'],
        allowJs: true,
        skipLibCheck: true,
        strict: true,
        noEmit: true,
        esModuleInterop: true,
        module: 'esnext',
        moduleResolution: 'bundler',
        resolveJsonModule: true,
        isolatedModules: true,
        jsx: 'react-jsx',
        incremental: true,
        plugins: [{ name: 'next' }],
        paths: { '@/*': ['./src/*'] },
      },
      include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts', '.next/dev/types/**/*.ts', '**/*.mts'],
      exclude: ['node_modules'],
    }),
    'eslint.config.mjs': `import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
`,
    '.gitignore': `/node_modules
/.next/
/out/
/build
.DS_Store
*.pem
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*
.env*
.vercel
*.tsbuildinfo
next-env.d.ts
`,
    'src/app/globals.css': tailwindCss,
    'src/app/layout.tsx': `import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Geist, Geist_Mono } from 'next/font/google'
import { KerdosProvider, ThemeScript } from '@/lib/context'
import './globals.css'

// The font variables go on <html> so Tailwind's font-sans and font-mono pick them up
const sans = Geist({ subsets: ['latin'], variable: '--font-sans' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: '${name}',
  description: 'Built with Kerdos UI',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={\`\${sans.variable} \${mono.variable}\`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans antialiased">
        <KerdosProvider>{children}</KerdosProvider>
      </body>
    </html>
  )
}
`,
    'src/app/page.tsx': `import { Starter } from '@/components/starter'

export default function Home() {
  return <Starter />
}
`,
    'src/components/starter.tsx': starter('Next.js', 'src/components/starter.tsx'),
  }),
}

const vite: Template = {
  name: 'vite',
  label: 'Vite + React',
  hint: 'Single-page app with React and TypeScript',
  devScript: 'dev',
  files: ({ name }) => ({
    'package.json': json({
      name,
      private: true,
      version: '0.0.0',
      type: 'module',
      scripts: { dev: 'vite', build: 'tsc -b && vite build', preview: 'vite preview' },
      dependencies: { react: '^19.2.0', 'react-dom': '^19.2.0' },
      devDependencies: {
        '@tailwindcss/vite': '^4.3.3',
        '@types/node': '^22',
        ...reactTypes,
        '@vitejs/plugin-react': '^6.3.1',
        tailwindcss: '^4.3.3',
        typescript: '^5.9.3',
        vite: '^8.4.5',
      },
    }),
    'vite.config.ts': `import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
})
`,
    // The root config carries the alias too, for editors and \`kerdos init\`
    'tsconfig.json': json({
      files: [],
      references: [{ path: './tsconfig.app.json' }, { path: './tsconfig.node.json' }],
      compilerOptions: { paths: { '@/*': ['./src/*'] } },
    }),
    'tsconfig.app.json': json({
      compilerOptions: {
        tsBuildInfoFile: './node_modules/.tmp/tsconfig.app.tsbuildinfo',
        target: 'es2023',
        lib: ['ES2023', 'DOM', 'DOM.Iterable'],
        module: 'esnext',
        types: ['vite/client'],
        skipLibCheck: true,
        moduleResolution: 'bundler',
        allowImportingTsExtensions: true,
        verbatimModuleSyntax: true,
        moduleDetection: 'force',
        noEmit: true,
        jsx: 'react-jsx',
        strict: true,
        noFallthroughCasesInSwitch: true,
        paths: { '@/*': ['./src/*'] },
      },
      include: ['src'],
    }),
    'tsconfig.node.json': json({
      compilerOptions: {
        tsBuildInfoFile: './node_modules/.tmp/tsconfig.node.tsbuildinfo',
        target: 'es2023',
        lib: ['ES2023'],
        types: ['node'],
        skipLibCheck: true,
        module: 'nodenext',
        verbatimModuleSyntax: true,
        moduleDetection: 'force',
        noEmit: true,
        strict: true,
      },
      include: ['vite.config.ts'],
    }),
    '.gitignore': `node_modules
dist
dist-ssr
*.local
*.log
.DS_Store
`,
    'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`,
    'src/index.css': tailwindCss,
    'src/main.tsx': `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
`,
    'src/app.tsx': `import { Starter } from '@/components/starter'
import { KerdosProvider } from '@/lib/context'

export function App() {
  return (
    <KerdosProvider>
      <Starter />
    </KerdosProvider>
  )
}
`,
    'src/components/starter.tsx': starter('Vite', 'src/components/starter.tsx'),
  }),
}

const reactRouter: Template = {
  name: 'react-router',
  label: 'React Router',
  hint: 'Framework mode with server rendering (the successor to Remix)',
  devScript: 'dev',
  files: ({ name }) => ({
    'package.json': json({
      name,
      private: true,
      type: 'module',
      scripts: {
        build: 'react-router build',
        dev: 'react-router dev',
        start: 'react-router-serve ./build/server/index.js',
        typecheck: 'react-router typegen && tsc',
      },
      dependencies: {
        '@react-router/node': '^8.5.5',
        '@react-router/serve': '^8.5.5',
        isbot: '^5.1.36',
        react: '^19.2.0',
        'react-dom': '^19.2.0',
        'react-router': '^8.5.5',
      },
      devDependencies: {
        '@react-router/dev': '^8.5.5',
        '@tailwindcss/vite': '^4.3.3',
        '@types/node': '^22',
        ...reactTypes,
        tailwindcss: '^4.3.3',
        typescript: '^5.9.3',
        vite: '^8.0.3',
      },
    }),
    'vite.config.ts': `import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
})
`,
    'react-router.config.ts': `import type { Config } from '@react-router/dev/config'

export default {
  // Server-side render by default. Set to false for SPA mode.
  ssr: true,
} satisfies Config
`,
    'tsconfig.json': json({
      include: ['**/*', '**/.server/**/*', '**/.client/**/*', '.react-router/types/**/*'],
      compilerOptions: {
        lib: ['DOM', 'DOM.Iterable', 'ES2022'],
        types: ['node', 'vite/client'],
        target: 'ES2022',
        module: 'ES2022',
        moduleResolution: 'bundler',
        jsx: 'react-jsx',
        rootDirs: ['.', './.react-router/types'],
        paths: { '@/*': ['./app/*'] },
        esModuleInterop: true,
        verbatimModuleSyntax: true,
        noEmit: true,
        resolveJsonModule: true,
        skipLibCheck: true,
        strict: true,
      },
    }),
    '.gitignore': `.DS_Store
.env
/node_modules/
/.react-router/
/build/
`,
    'app/app.css': tailwindCss,
    'app/root.tsx': `import type { ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { KerdosProvider, ThemeScript } from '@/lib/context'
import type { Route } from './+types/root'
import './app.css'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ThemeScript />
        <Meta />
        <Links />
      </head>
      <body className="antialiased">
        <KerdosProvider>{children}</KerdosProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!'
  let details = 'An unexpected error occurred.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? '404' : 'Error'
    details = error.status === 404 ? 'The requested page could not be found.' : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className="container mx-auto p-4 pt-16">
      <h1 className="text-2xl font-bold">{message}</h1>
      <p className="text-muted-foreground">{details}</p>
      {stack && (
        <pre className="w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}
`,
    'app/routes.ts': `import { type RouteConfig, index } from '@react-router/dev/routes'

export default [index('routes/home.tsx')] satisfies RouteConfig
`,
    'app/routes/home.tsx': `import { Starter } from '@/components/starter'

export function meta() {
  return [{ title: '${name}' }, { name: 'description', content: 'Built with Kerdos UI' }]
}

export default function Home() {
  return <Starter />
}
`,
    'app/components/starter.tsx': starter('React Router', 'app/components/starter.tsx'),
  }),
}

const astro: Template = {
  name: 'astro',
  label: 'Astro',
  hint: 'Content sites with React islands',
  devScript: 'dev',
  files: ({ name }) => ({
    'package.json': json({
      name,
      type: 'module',
      version: '0.0.1',
      scripts: { dev: 'astro dev', build: 'astro build', preview: 'astro preview', astro: 'astro' },
      dependencies: {
        '@astrojs/react': '^7.1.11',
        astro: '^7.5.2',
        react: '^19.2.0',
        'react-dom': '^19.2.0',
      },
      devDependencies: {
        '@tailwindcss/vite': '^4.3.3',
        ...reactTypes,
        tailwindcss: '^4.3.3',
      },
    }),
    'astro.config.mjs': `// @ts-check
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
})
`,
    'tsconfig.json': json({
      extends: 'astro/tsconfigs/strict',
      include: ['.astro/types.d.ts', '**/*'],
      exclude: ['dist'],
      compilerOptions: {
        jsx: 'react-jsx',
        jsxImportSource: 'react',
        paths: { '@/*': ['./src/*'] },
      },
    }),
    '.gitignore': `dist/
.astro/
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.env
.env.production
.DS_Store
`,
    'src/styles/global.css': tailwindCss,
    'src/components/app.tsx': `import { Starter } from '@/components/starter'
import { KerdosProvider } from '@/lib/context'

/** A React island. Everything that uses the Kerdos theme context goes inside it. */
export function App() {
  return (
    <KerdosProvider>
      <Starter />
    </KerdosProvider>
  )
}
`,
    'src/components/starter.tsx': starter('Astro', 'src/components/starter.tsx'),
    'src/pages/index.astro': `---
import { App } from '@/components/app'
import { ThemeScript } from '@/lib/context'
import '@/styles/global.css'
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <meta name="generator" content={Astro.generator} />
    <title>${name}</title>
    <ThemeScript />
  </head>
  <body class="antialiased">
    <App client:load />
  </body>
</html>
`,
  }),
}

export const TEMPLATES: Template[] = [next, vite, reactRouter, astro]

export function findTemplate(name: string): Template | undefined {
  const key = name.toLowerCase()
  const resolved = ALIASES[key] ?? key
  return TEMPLATES.find((t) => t.name === resolved)
}

/** A valid npm package name from a folder name */
export function packageName(folder: string): string {
  const name = folder
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-~._]+/g, '-')
    .replace(/^[-._]+|[-._]+$/g, '')
  return name || 'kerdos-app'
}
