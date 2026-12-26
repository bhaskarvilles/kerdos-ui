import { describe, expect, it } from 'vitest'
import { isValidConfig, type KerdosConfig } from '../utils/config'
import { installCommand, missingDependencies, packageNameOf } from '../utils/install'
import { parseJsonc, detectPackageManager } from '../utils/project'
import { suggest } from '../utils/registry'
import { withDependencies } from '../commands/create'
import { findTemplate, packageName, STARTER_COMPONENTS, TEMPLATES } from '../templates'
import { patchCss, tailwindMajor } from '../utils/tailwind'
import { normalize, transformImports } from '../utils/transform'
import { makeProject, write, tempDir } from './helpers'

const config: KerdosConfig = {
  registry: 'x',
  tailwind: { css: 'a.css' },
  aliases: { components: '~/ui', lib: '~/lib/', hooks: '~/hooks' },
  paths: { components: 'ui', lib: 'lib', hooks: 'hooks' },
}

describe('transformImports', () => {
  it('maps canonical aliases to the configured ones', () => {
    const input = [
      "import { cn } from '@/lib/utils'",
      "import { Button } from '@/components/ui/button'",
      'import { useX } from "@/hooks/use-x"',
      "import React from 'react'",
    ].join('\n')
    expect(transformImports(input, config)).toBe(
      [
        "import { cn } from '~/lib/utils'",
        "import { Button } from '~/ui/button'",
        'import { useX } from "~/hooks/use-x"',
        "import React from 'react'",
      ].join('\n')
    )
  })

  it('leaves unrelated strings alone', () => {
    expect(transformImports("const a = '@/other/thing'", config)).toBe("const a = '@/other/thing'")
  })

  it('normalizes line endings', () => {
    expect(normalize('a\r\nb')).toBe('a\nb')
  })
})

describe('patchCss', () => {
  it('adds the theme right after the Tailwind import, once', () => {
    const once = patchCss('@import "tailwindcss";\n\nbody { margin: 0; }\n')
    expect(once.content).toBe('@import "tailwindcss";\n' + "@import '@kerdosui/tokens/theme.css';" + '\n\nbody { margin: 0; }\n')
    expect(patchCss(once.content).changed).toBe(false)
  })

  it('handles imports with options such as a prefix or layer', () => {
    const result = patchCss("@import 'tailwindcss' prefix(tw);\n")
    expect(result.content).toBe("@import 'tailwindcss' prefix(tw);\n@import '@kerdosui/tokens/theme.css';\n")
  })

  it('adds the Tailwind import too when the file has none', () => {
    expect(patchCss('body {}\n').content).toBe("@import 'tailwindcss';\n@import '@kerdosui/tokens/theme.css';\nbody {}\n")
  })

  it('replaces the pre-0.10 token import', () => {
    const result = patchCss("@import '@kerdosui/tokens/css';\n@import 'tailwindcss';\n")
    expect(result.content).toBe("@import 'tailwindcss';\n@import '@kerdosui/tokens/theme.css';\n")
  })

  it('leaves files that import the packaged styles alone', () => {
    expect(patchCss("@import 'tailwindcss';\n@import '@kerdosui/react/css';\n").changed).toBe(false)
  })

  it('refuses Tailwind 3 stylesheets', () => {
    const result = patchCss('@tailwind base;\n@tailwind utilities;\n')
    expect(result.ok).toBe(false)
    expect(result.changed).toBe(false)
  })
})

describe('tailwindMajor', () => {
  it('reads the major version from a range', () => {
    expect(tailwindMajor('^4.1.0')).toBe(4)
    expect(tailwindMajor('~3.4.1')).toBe(3)
    expect(tailwindMajor('>=4')).toBe(4)
    expect(tailwindMajor('4.3.5')).toBe(4)
    expect(tailwindMajor('latest')).toBeUndefined()
    expect(tailwindMajor('workspace:*')).toBeUndefined()
    expect(tailwindMajor(undefined)).toBeUndefined()
  })
})

describe('templates', () => {
  it('resolves names and aliases', () => {
    expect(findTemplate('next')?.name).toBe('next')
    expect(findTemplate('Next.js')?.name).toBe('next')
    expect(findTemplate('react')?.name).toBe('vite')
    expect(findTemplate('remix')?.name).toBe('react-router')
    expect(findTemplate('astro')?.name).toBe('astro')
    expect(findTemplate('vue')).toBeUndefined()
  })

  it('makes valid package names from folder names', () => {
    expect(packageName('My App')).toBe('my-app')
    expect(packageName('--weird__')).toBe('weird')
    expect(packageName('...')).toBe('kerdos-app')
  })

  it.each(TEMPLATES.map((t) => [t.name, t] as const))('%s has Tailwind 4, an @/* alias and the starter page', (_, template) => {
    const files = template.files({ name: 'demo' })
    const pkg = JSON.parse(files['package.json'])
    expect(pkg.name).toBe('demo')
    const deps = { ...pkg.dependencies, ...pkg.devDependencies }
    expect(tailwindMajor(deps.tailwindcss)).toBe(4)
    expect(deps.react).toMatch(/\^19/)
    expect(deps[template.name === 'next' ? '@tailwindcss/turbopack' : '@tailwindcss/vite']).toBeTruthy()
    expect(pkg.scripts[template.devScript]).toBeTruthy()

    const tsconfig = JSON.parse(files['tsconfig.json'])
    expect(Object.keys(tsconfig.compilerOptions.paths)).toEqual(['@/*'])

    const css = Object.keys(files).filter((f) => f.endsWith('.css'))
    expect(css).toHaveLength(1)
    expect(files[css[0]]).toContain("@import 'tailwindcss'")

    const starter = Object.keys(files).find((f) => f.endsWith('components/starter.tsx'))!
    expect(starter).toBeTruthy()
    for (const name of STARTER_COMPONENTS) expect(files[starter]).toContain(`@/components/ui/${name}`)
    // The provider is wired in somewhere
    expect(Object.values(files).some((c) => c.includes('<KerdosProvider>'))).toBe(true)
  })

  it('adds registry dependencies to package.json without replacing pinned ones', () => {
    const result = JSON.parse(withDependencies('{"dependencies":{"react":"^19.0.0","clsx":"2.0.0"}}', ['clsx@^2.1.0', '@radix-ui/react-slot@^1.0.2', 'lucide-react']))
    expect(result.dependencies).toEqual({ '@radix-ui/react-slot': '^1.0.2', clsx: '2.0.0', 'lucide-react': 'latest', react: '^19.0.0' })
  })
})

describe('install helpers', () => {
  it('extracts package names from specs', () => {
    expect(packageNameOf('clsx@^2.1.0')).toBe('clsx')
    expect(packageNameOf('@radix-ui/react-slot@^1.0.2')).toBe('@radix-ui/react-slot')
    expect(packageNameOf('lodash')).toBe('lodash')
  })

  it('finds missing dependencies and de-duplicates', () => {
    const pkg = { dependencies: { clsx: '^2.0.0' }, devDependencies: { zod: '^3' } }
    expect(missingDependencies(pkg, ['clsx@^2.1.0', 'zod@^3', 'cmdk@^1', 'cmdk@^1'])).toEqual(['cmdk@^1'])
  })

  it('builds the right command per package manager', () => {
    expect(installCommand('npm', ['a'])).toEqual(['npm', ['install', 'a']])
    expect(installCommand('pnpm', ['a'])).toEqual(['pnpm', ['add', 'a']])
    expect(installCommand('yarn', ['a'], true)).toEqual(['yarn', ['add', '-D', 'a']])
    expect(installCommand('bun', ['a'], true)).toEqual(['bun', ['add', '-d', 'a']])
  })
})

describe('project detection', () => {
  it('parses tsconfig with comments and trailing commas', () => {
    expect(parseJsonc('{ // c\n "a": [1, 2,], /* x */ "b": "//not a comment", }')).toEqual({
      a: [1, 2],
      b: '//not a comment',
    })
  })

  it('detects the package manager from lockfiles, then the user agent', () => {
    const dir = tempDir()
    expect(detectPackageManager(dir, '')).toBe('npm')
    expect(detectPackageManager(dir, 'pnpm/8.0.0 npm/?')).toBe('pnpm')
    write(dir, 'yarn.lock', '')
    expect(detectPackageManager(dir, 'pnpm/8.0.0')).toBe('yarn')
    write(dir, 'pnpm-lock.yaml', '')
    expect(detectPackageManager(dir)).toBe('pnpm')
  })
})

describe('config validation', () => {
  it('accepts a complete config and rejects partial ones', () => {
    expect(isValidConfig(config)).toBe(true)
    expect(isValidConfig({ ...config, paths: { components: 'x' } })).toBe(false)
    expect(isValidConfig(null)).toBe(false)
    expect(isValidConfig({})).toBe(false)
  })
})

describe('suggest', () => {
  it('suggests close names only', () => {
    const names = ['button', 'badge', 'dialog']
    expect(suggest('buton', names)).toBe('button')
    expect(suggest('dailog', names)).toBe('dialog')
    expect(suggest('zzzzzzzz', names)).toBeUndefined()
  })
})

describe('fixtures', () => {
  it('makes a project', () => {
    expect(makeProject()).toMatch(/kerdos-cli-/)
  })
})
