import { describe, expect, it } from 'vitest'
import { isValidConfig, type KerdosConfig } from '../utils/config'
import { installCommand, missingDependencies, packageNameOf } from '../utils/install'
import { parseJsonc, detectPackageManager } from '../utils/project'
import { suggest } from '../utils/registry'
import { patchCss, patchTailwindConfig } from '../utils/tailwind'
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

describe('patchTailwindConfig', () => {
  it('patches a CommonJS config', () => {
    const result = patchTailwindConfig("module.exports = {\n  content: [],\n}\n")
    expect(result.ok && result.changed).toBe(true)
    expect(result.content).toContain("presets: [require('@kerdosui/tokens/tailwind')],")
  })

  it('patches an ESM TypeScript config and adds the import', () => {
    const source = "import type { Config } from 'tailwindcss'\n\nconst config: Config = {\n  content: [],\n}\nexport default config\n"
    const result = patchTailwindConfig(source)
    expect(result.content).toContain("import kerdosPreset from '@kerdosui/tokens/tailwind'")
    expect(result.content).toContain('presets: [kerdosPreset],')
    expect(result.content.indexOf('import kerdosPreset')).toBeGreaterThan(result.content.indexOf("import type"))
  })

  it('patches `export default {` configs', () => {
    const result = patchTailwindConfig("export default {\n  content: [],\n}\n")
    expect(result.content).toContain('presets: [kerdosPreset],')
    expect(result.content.startsWith("import kerdosPreset")).toBe(true)
  })

  it('adds to an existing presets array', () => {
    const result = patchTailwindConfig("module.exports = {\n  presets: [require('other')],\n}\n")
    expect(result.content).toContain("presets: [require('@kerdosui/tokens/tailwind'), require('other')]")
  })

  it('is idempotent', () => {
    const once = patchTailwindConfig("module.exports = {\n}\n").content
    const twice = patchTailwindConfig(once)
    expect(twice.changed).toBe(false)
    expect(twice.content).toBe(once)
  })

  it('reports files it does not understand', () => {
    expect(patchTailwindConfig('const x = buildConfig()\n').ok).toBe(false)
  })
})

describe('patchCss', () => {
  it('prepends the import once', () => {
    const once = patchCss('@tailwind base;\n')
    expect(once.content).toBe("@import '@kerdosui/tokens/css';\n@tailwind base;\n")
    expect(patchCss(once.content).changed).toBe(false)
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
