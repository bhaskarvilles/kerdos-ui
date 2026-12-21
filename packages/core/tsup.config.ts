import { copyFileSync } from 'node:fs'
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
    // Ship the theme CSS with the package as @kerdosui/react/css
    async onSuccess() {
      copyFileSync(require.resolve('@kerdosui/tokens/css'), 'dist/tokens.css')
    },
  },
  {
    ...shared,
    // No directive: callable from server components
    entry: { server: 'src/server.ts' },
  },
])
