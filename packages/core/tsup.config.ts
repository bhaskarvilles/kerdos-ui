import { copyFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { defineConfig } from 'tsup'

const require = createRequire(import.meta.url)

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  // Inline tokens so the bundle has only named exports. Next.js rejects
  // `export *` re-exports inside a 'use client' module.
  noExternal: ['@kerdosui/tokens'],
  minify: false,
  // The bundle is a single file, so per-file directives are dropped.
  // Mark the whole bundle as client code for Next.js App Router.
  banner: { js: "'use client'" },
  // Ship the theme CSS with the package as @kerdosui/react/css
  async onSuccess() {
    copyFileSync(require.resolve('@kerdosui/tokens/css'), 'dist/tokens.css')
  },
})
