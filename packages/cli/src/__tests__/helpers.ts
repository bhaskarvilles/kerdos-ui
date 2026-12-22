import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..')

export function tempDir(prefix = 'kerdos-cli-') {
  return mkdtempSync(path.join(tmpdir(), prefix))
}

export function write(root: string, file: string, content: string) {
  const full = path.join(root, file)
  mkdirSync(path.dirname(full), { recursive: true })
  writeFileSync(full, content)
}

/** Build the real registry into a temp directory */
export function buildRegistry(): string {
  const out = tempDir('kerdos-registry-')
  execFileSync('node', [path.join(repoRoot, 'scripts/build-registry.mjs')], {
    env: { ...process.env, REGISTRY_OUT: out },
    stdio: 'pipe',
  })
  return out
}

/** A minimal Next.js App Router project */
export function makeProject(options: { tailwind?: string; src?: boolean } = {}) {
  const dir = tempDir()
  write(
    dir,
    'package.json',
    JSON.stringify({
      name: 'fixture',
      dependencies: { next: '15.0.0', react: '^18.2.0', tailwindcss: options.tailwind ?? '^3.4.1', 'lucide-react': '^0.309.0' },
    })
  )
  write(dir, 'tsconfig.json', '{\n // comment\n "compilerOptions": { "paths": { "@/*": ["./src/*"], }, },\n}')
  write(dir, 'tailwind.config.js', "module.exports = {\n  content: ['./src/**/*.{ts,tsx}'],\n}\n")
  write(dir, 'src/app/globals.css', '@tailwind base;\n@tailwind utilities;\n')
  return dir
}
