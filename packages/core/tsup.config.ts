import { copyFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { defineConfig } from 'tsup'

const require = createRequire(import.meta.url)

const shared = {
  format: ['cjs', 'esm'] as ('cjs' | 'esm')[],
  dts: true,
  splitting: false,
  sourcemap: true,
  // `pnpm build` removes dist first; two configs share the folder
  clean: false,
  external: ['react', 'react-dom'],
  // Inline tokens so the bundle has only named exports. Next.js rejects
  // `export *` re-exports inside a 'use client' module.
  noExternal: ['@kerdosui/tokens'],
  minify: false,
}

export default defineConfig([
  {
    ...shared,
    entry: { index: 'src/index.ts' },
    // The bundle is a single file, so per-file directives are dropped.
    // Mark the whole bundle as client code for Next.js App Router.
    banner: { js: "'use client'" },
    // Ship the Tailwind 4 theme with the package. @kerdosui/react/css is the
    // theme plus an @source for the bundle, so Tailwind generates every class
    // the components use.
    async onSuccess() {
      const tokensDir = path.dirname(require.resolve('@kerdosui/tokens/css'))
      copyFileSync(path.join(tokensDir, 'tokens.css'), 'dist/tokens.css')
      copyFileSync(path.join(tokensDir, 'theme.css'), 'dist/theme.css')
      writeFileSync(
        'dist/styles.css',
        "/* Kerdos UI for Tailwind CSS 4. Import after 'tailwindcss'. */\n@import './theme.css';\n@source './index.mjs';\n@source './server.mjs';\n"
      )
    },
  },
  {
    ...shared,
    // No directive: callable from server components
    entry: { server: 'src/server.ts' },
  },
])
