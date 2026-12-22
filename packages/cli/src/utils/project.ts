import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'
export type Framework = 'next-app' | 'next-pages' | 'vite' | 'remix' | 'unknown'

export interface PackageJson {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
  [key: string]: unknown
}

export async function readPackageJson(cwd: string): Promise<PackageJson | null> {
  const file = path.join(cwd, 'package.json')
  if (!existsSync(file)) return null
  try {
    return JSON.parse(await readFile(file, 'utf8')) as PackageJson
  } catch {
    return null
  }
}

export function detectPackageManager(cwd: string, userAgent = process.env.npm_config_user_agent): PackageManager {
  if (existsSync(path.join(cwd, 'pnpm-lock.yaml'))) return 'pnpm'
  if (existsSync(path.join(cwd, 'bun.lockb')) || existsSync(path.join(cwd, 'bun.lock'))) return 'bun'
  if (existsSync(path.join(cwd, 'yarn.lock'))) return 'yarn'
  if (existsSync(path.join(cwd, 'package-lock.json'))) return 'npm'
  if (userAgent?.startsWith('pnpm')) return 'pnpm'
  if (userAgent?.startsWith('yarn')) return 'yarn'
  if (userAgent?.startsWith('bun')) return 'bun'
  return 'npm'
}

export function hasDependency(pkg: PackageJson | null, name: string): boolean {
  return !!pkg && (name in (pkg.dependencies ?? {}) || name in (pkg.devDependencies ?? {}))
}

export function dependencyRange(pkg: PackageJson | null, name: string): string | undefined {
  return pkg?.dependencies?.[name] ?? pkg?.devDependencies?.[name]
}

export function detectFramework(cwd: string, pkg: PackageJson | null): Framework {
  if (hasDependency(pkg, 'next')) {
    const hasApp = existsSync(path.join(cwd, 'app')) || existsSync(path.join(cwd, 'src/app'))
    return hasApp ? 'next-app' : 'next-pages'
  }
  if (hasDependency(pkg, '@remix-run/react') || hasDependency(pkg, 'react-router')) return 'remix'
  if (hasDependency(pkg, 'vite')) return 'vite'
  return 'unknown'
}

export const frameworkLabel: Record<Framework, string> = {
  'next-app': 'Next.js (App Router)',
  'next-pages': 'Next.js (Pages Router)',
  vite: 'Vite',
  remix: 'Remix / React Router',
  unknown: 'an unknown framework',
}

export function findTailwindConfig(cwd: string): string | undefined {
  return ['tailwind.config.ts', 'tailwind.config.js', 'tailwind.config.mjs', 'tailwind.config.cjs'].find((f) =>
    existsSync(path.join(cwd, f))
  )
}

export function findCssFile(cwd: string, framework: Framework): string {
  const candidates: Record<Framework, string[]> = {
    'next-app': ['src/app/globals.css', 'app/globals.css', 'src/styles/globals.css', 'styles/globals.css'],
    'next-pages': ['src/styles/globals.css', 'styles/globals.css', 'src/globals.css'],
    vite: ['src/index.css', 'src/main.css', 'src/styles.css', 'src/App.css'],
    remix: ['app/tailwind.css', 'app/globals.css', 'app/styles/tailwind.css', 'app/root.css'],
    unknown: ['src/index.css', 'src/globals.css', 'app/globals.css', 'styles/globals.css'],
  }
  const found = candidates[framework].find((f) => existsSync(path.join(cwd, f)))
  return found ?? candidates[framework][0]
}

/** Strip comments and trailing commas so tsconfig files parse as JSON */
export function parseJsonc(text: string): unknown {
  let out = ''
  let inString = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    const next = text[i + 1]
    if (inString) {
      out += c
      if (c === '\\') out += text[++i]
      else if (c === '"') inString = false
    } else if (c === '"') {
      inString = true
      out += c
    } else if (c === '/' && next === '/') {
      while (i < text.length && text[i] !== '\n') i++
      out += '\n'
    } else if (c === '/' && next === '*') {
      i += 2
      while (i < text.length && !(text[i] === '*' && text[i + 1] === '/')) i++
      i++
    } else {
      out += c
    }
  }
  return JSON.parse(out.replace(/,(\s*[}\]])/g, '$1'))
}

/**
 * Find the import alias that maps to the source root, such as "@" for
 * `"@/*": ["./src/*"]`. Returns undefined when none is configured.
 */
export async function detectAliasPrefix(cwd: string): Promise<string | undefined> {
  for (const name of ['tsconfig.json', 'jsconfig.json']) {
    const file = path.join(cwd, name)
    if (!existsSync(file)) continue
    try {
      const config = parseJsonc(await readFile(file, 'utf8')) as {
        compilerOptions?: { paths?: Record<string, string[]> }
      }
      const paths = config.compilerOptions?.paths ?? {}
      const key = Object.keys(paths).find((k) => k.endsWith('/*') && !k.startsWith('.'))
      if (key) return key.slice(0, -2)
    } catch {
      // unreadable config, fall through to the default
    }
  }
  return undefined
}
