import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { add } from '../commands/add'
import { create } from '../commands/create'
import { diff } from '../commands/diff'
import { init } from '../commands/init'
import { list } from '../commands/list'
import { update } from '../commands/update'
import { readConfig } from '../utils/config'
import { CliError } from '../utils/logger'
import { fetchIndex, fetchItem, resolveTree } from '../utils/registry'
import { TEMPLATES } from '../templates'
import { buildRegistry, makeProject, tempDir, write } from './helpers'

let registry: string

beforeAll(() => {
  registry = buildRegistry()
})

const read = (dir: string, file: string) => readFileSync(path.join(dir, file), 'utf8')

describe('built registry', () => {
  it('has an index whose entries all resolve', async () => {
    const index = await fetchIndex(registry)
    expect(index.items.length).toBeGreaterThan(50)
    const names = new Set(index.items.map((i) => i.name))
    for (const item of index.items) {
      for (const dep of item.registryDependencies) expect(names.has(dep), `${item.name} -> ${dep}`).toBe(true)
    }
  })

  it('stores canonical imports only, with no relative paths left', async () => {
    const index = await fetchIndex(registry)
    for (const entry of index.items) {
      const item = await fetchItem(registry, entry.name)
      for (const file of item.files) {
        const code = file.content.replace(/\/\*[\s\S]*?\*\//g, '')
        expect(code, `${item.name}/${file.name}`).not.toMatch(/from\s+['"]\.{1,2}\//)
      }
    }
  })

  it('lists npm dependencies with versions and never react itself', async () => {
    const button = await fetchItem(registry, 'button')
    expect(button.dependencies).toContain('@radix-ui/react-slot@^1.0.2')
    expect(button.registryDependencies.sort()).toEqual(['utils', 'variants'])
    const index = await fetchIndex(registry)
    for (const entry of index.items) {
      expect(entry.dependencies.some((d) => /^react(-dom)?@/.test(d))).toBe(false)
    }
  })

  it('orders dependencies before dependents', async () => {
    const index = await fetchIndex(registry)
    const tree = await resolveTree(registry, ['command'], index)
    const order = tree.map((i) => i.name)
    expect(order.indexOf('dialog')).toBeLessThan(order.indexOf('command'))
    expect(order.indexOf('utils')).toBeLessThan(order.indexOf('dialog'))
    expect(new Set(order).size).toBe(order.length)
  })

  it('rejects unknown items with a suggestion', async () => {
    const index = await fetchIndex(registry)
    await expect(resolveTree(registry, ['buton'], index)).rejects.toThrow(/not in the registry/)
    await expect(fetchItem(registry, '../etc/passwd')).rejects.toThrow(/Invalid component name/)
  })
})

describe('init', () => {
  it('writes config, adds the theme to the css, and installs core files', async () => {
    const dir = makeProject()
    await init({ cwd: dir, yes: true, install: false, registry })

    const config = await readConfig(dir)
    expect(config.aliases.components).toBe('@/components/ui')
    expect(config.paths.components).toBe('src/components/ui')
    expect(config.tailwind).toEqual({ css: 'src/app/globals.css' })
    expect(read(dir, 'src/app/globals.css')).toBe("@import 'tailwindcss';\n@import '@kerdosui/tokens/theme.css';\n")
    for (const f of ['src/lib/utils.ts', 'src/lib/variants.ts', 'src/lib/context.tsx']) {
      expect(existsSync(path.join(dir, f)), f).toBe(true)
    }
  })

  it('refuses to run twice without --force', async () => {
    const dir = makeProject()
    await init({ cwd: dir, yes: true, install: false, registry })
    await expect(init({ cwd: dir, yes: true, install: false, registry })).rejects.toThrow(/already exists/)
    await expect(init({ cwd: dir, yes: true, install: false, registry, force: true })).resolves.toBeDefined()
  })

  it('requires Tailwind 4', async () => {
    await expect(init({ cwd: makeProject({ tailwind: '^3.4.1' }), yes: true, install: false, registry })).rejects.toThrow(
      /not supported[\s\S]*/
    )
    await expect(init({ cwd: makeProject({ tailwind: 'latest' }), yes: true, install: false, registry })).resolves.toBeDefined()
    const dir = makeProject()
    write(dir, 'package.json', JSON.stringify({ name: 'x', dependencies: { react: '18' } }))
    await expect(init({ cwd: dir, yes: true, install: false, registry })).rejects.toThrow(/Tailwind CSS was not found/)
  })

  it('fails outside a project', async () => {
    const dir = makeProject()
    write(dir, 'package.json', '')
    await expect(init({ cwd: path.join(dir, 'nope'), yes: true, registry })).rejects.toBeInstanceOf(CliError)
  })
})

describe('add', () => {
  async function project() {
    const dir = makeProject()
    await init({ cwd: dir, yes: true, install: false, registry })
    return dir
  }

  it('copies a component with its dependencies and rewrites imports', async () => {
    const dir = await project()
    await add(['command'], { cwd: dir, yes: true, install: false })
    expect(existsSync(path.join(dir, 'src/components/ui/command.tsx'))).toBe(true)
    expect(existsSync(path.join(dir, 'src/components/ui/dialog.tsx'))).toBe(true)
    const code = read(dir, 'src/components/ui/command.tsx')
    expect(code).toContain("from '@/lib/utils'")
    expect(code).toContain("from '@/components/ui/dialog'")
    expect(code).not.toContain("'./dialog'")
  })

  it('honours custom aliases and directories', async () => {
    const dir = await project()
    const cfgPath = path.join(dir, 'kerdos.json')
    const cfg = JSON.parse(read(dir, 'kerdos.json'))
    cfg.aliases = { components: '~/ui', lib: '~/shared', hooks: '~/hooks' }
    cfg.paths = { components: 'app/ui', lib: 'app/shared', hooks: 'app/hooks' }
    write(dir, 'kerdos.json', JSON.stringify(cfg))
    await add(['alert-dialog'], { cwd: dir, yes: true, install: false })
    const code = read(dir, 'app/ui/alert-dialog.tsx')
    expect(code).toContain("from '~/shared/utils'")
    expect(code).toContain("from '~/shared/variants'")
    expect(existsSync(cfgPath)).toBe(true)
  })

  it('keeps edited files unless overwrite is set', async () => {
    const dir = await project()
    await add(['badge'], { cwd: dir, yes: true, install: false })
    const file = 'src/components/ui/badge.tsx'
    write(dir, file, read(dir, file) + '\n// my edit\n')

    await add(['badge'], { cwd: dir, yes: true, install: false })
    expect(read(dir, file)).toContain('// my edit')

    await add(['badge'], { cwd: dir, yes: true, overwrite: true, install: false })
    expect(read(dir, file)).not.toContain('// my edit')
  })

  it('does nothing for files that are already identical', async () => {
    const dir = await project()
    await add(['label'], { cwd: dir, yes: true, install: false })
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {})
    await add(['label'], { cwd: dir, yes: true, install: false })
    expect(spy.mock.calls.flat().join('\n')).toContain('already up to date')
    spy.mockRestore()
  })

  it('adds every UI component with --all', async () => {
    const dir = await project()
    await add([], { cwd: dir, yes: true, all: true, install: false })
    const index = await fetchIndex(registry)
    for (const item of index.items.filter((i) => i.type === 'ui')) {
      expect(existsSync(path.join(dir, 'src/components/ui', `${item.name}.tsx`)), item.name).toBe(true)
    }
  })

  it('needs kerdos.json and component names', async () => {
    const bare = makeProject()
    await expect(add(['button'], { cwd: bare, yes: true, install: false })).rejects.toThrow(/kerdos.json not found/)
    const dir = await project()
    await expect(add([], { cwd: dir, yes: true, install: false })).rejects.toThrow(/No components given/)
  })

  it('fails clearly for an unknown component', async () => {
    const dir = await project()
    await expect(add(['buton'], { cwd: dir, yes: true, install: false })).rejects.toThrow(/not in the registry/)
  })
})

describe('blocks', () => {
  it('rewrites library imports into per-file imports with dependencies', async () => {
    const item = await fetchItem(registry, 'dashboard-shell')
    expect(item.type).toBe('block')
    const code = item.files[0].content
    expect(code).not.toContain('@kerdosui/react')
    expect(code).toMatch(/import \{[^}]*StatCard[^}]*\} from '@\/components\/ui\/stat-card'/)
    expect(code).toMatch(/import \{[^}]*\bChart\b[^}]*\} from '@\/components\/ui\/chart'/)
    expect(item.registryDependencies).toEqual(expect.arrayContaining(['chart', 'stat-card', 'table', 'dropdown-menu']))
    expect(item.dependencies).toContain('lucide-react@^1.96.0')
  })

  it('keeps every statement on its own line after rewriting imports', async () => {
    const index = await fetchIndex(registry)
    const blocks = index.items.filter((i) => i.type === 'block')
    expect(blocks.length).toBeGreaterThanOrEqual(5)
    for (const entry of blocks) {
      const code = (await fetchItem(registry, entry.name)).files[0].content
      expect(code, entry.name).not.toMatch(/from '[^']+'[^\s;]/)
      expect(code, entry.name).not.toMatch(/from '[^']+'[ \t]*(?:const|let|function|export|interface|type)\b/)
      for (const line of code.split('\n')) {
        if (line.startsWith('import ')) expect(line, `${entry.name}: ${line}`).toMatch(/^import .+ from '[^']+'$|^import \* as \w+ from '[^']+'$|^import \{$/)
      }
    }
  })

  it('maps hooks and types to the right modules', async () => {
    const item = await fetchItem(registry, 'settings-page')
    const code = item.files[0].content
    expect(code).toMatch(/useKerdosTheme[^}]*\} from '@\/lib\/context'/)
    expect(code).toMatch(/type ThemeName/)
    expect(item.registryDependencies).toContain('provider')
  })

  async function project() {
    const dir = makeProject()
    await init({ cwd: dir, yes: true, install: false, registry })
    return dir
  }

  it('installs a block with everything it needs into the blocks folder', async () => {
    const dir = await project()
    await add(['login-form'], { cwd: dir, yes: true, install: false })
    const code = read(dir, 'src/components/blocks/login-form.tsx')
    expect(code).toContain("from '@/components/ui/card'")
    for (const f of ['card', 'input', 'label', 'checkbox', 'button', 'alert', 'separator']) {
      expect(existsSync(path.join(dir, `src/components/ui/${f}.tsx`)), f).toBe(true)
    }
  })

  it('falls back to a blocks folder next to components when the config has none', async () => {
    const dir = await project()
    const cfg = JSON.parse(read(dir, 'kerdos.json'))
    delete cfg.paths.blocks
    delete cfg.aliases.blocks
    cfg.paths.components = 'app/ui'
    write(dir, 'kerdos.json', JSON.stringify(cfg))
    await add(['pricing-section'], { cwd: dir, yes: true, install: false })
    expect(existsSync(path.join(dir, 'app/blocks/pricing-section.tsx'))).toBe(true)
  })

  it('is not included in --all', async () => {
    const dir = await project()
    await add([], { cwd: dir, yes: true, all: true, install: false })
    expect(existsSync(path.join(dir, 'src/components/blocks'))).toBe(false)
  })

  it('shows up in list and diff', async () => {
    const dir = await project()
    await add(['pricing-section'], { cwd: dir, yes: true, install: false })
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    await list({ cwd: dir, registry, json: true, type: 'block' })
    const printed = JSON.parse(log.mock.calls[0][0] as string) as { name: string }[]
    expect(printed.map((i) => i.name)).toContain('pricing-section')
    log.mockClear()
    await diff(['pricing-section'], { cwd: dir })
    expect(log.mock.calls.flat().join('\n')).toContain('up to date')
    log.mockRestore()
  })
})

describe('list, diff and update', () => {
  it('lists registry items as JSON', async () => {
    const dir = makeProject()
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {})
    await list({ cwd: dir, registry, json: true, type: 'hook' })
    const printed = JSON.parse(spy.mock.calls[0][0] as string) as { name: string; type: string }[]
    spy.mockRestore()
    expect(printed.length).toBeGreaterThan(0)
    expect(printed.every((i) => i.type === 'hook')).toBe(true)
  })

  it('detects local edits and update restores the registry version', async () => {
    const dir = makeProject()
    await init({ cwd: dir, yes: true, install: false, registry })
    await add(['button'], { cwd: dir, yes: true, install: false })

    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    await diff([], { cwd: dir })
    expect(log.mock.calls.flat().join('\n')).toContain('up to date')

    const file = 'src/components/ui/button.tsx'
    write(dir, file, read(dir, file).replace('export const Button', 'export const MyButton'))
    log.mockClear()
    await diff(['button'], { cwd: dir })
    const output = log.mock.calls.flat().join('\n')
    expect(output).toContain('MyButton')
    expect(output).toContain('differs from the registry')

    await update(['button'], { cwd: dir, yes: true, install: false })
    expect(read(dir, file)).toContain('export const Button')
    expect(read(dir, file)).not.toContain('MyButton')
    log.mockRestore()
  })

  it('leaves edits alone when update is not confirmed', async () => {
    const dir = makeProject()
    await init({ cwd: dir, yes: true, install: false, registry })
    await add(['button'], { cwd: dir, yes: true, install: false })
    const file = 'src/components/ui/button.tsx'
    write(dir, file, read(dir, file) + '\n// keep me\n')
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    await update(['button'], { cwd: dir, install: false })
    log.mockRestore()
    expect(read(dir, file)).toContain('// keep me')
  })
})

describe('create', () => {
  const quiet = () => vi.spyOn(console, 'log').mockImplementation(() => {})

  it.each(TEMPLATES.map((t) => [t.name] as const))('writes a %s project with Kerdos set up', async (name) => {
    const log = quiet()
    const cwd = tempDir()
    await create({ cwd, dir: 'my app', template: name, install: false, registry })
    log.mockRestore()
    const dir = path.join(cwd, 'my app')

    const config = await readConfig(dir)
    const base = name === 'react-router' ? 'app' : 'src'
    expect(config.paths.components).toBe(`${base}/components/ui`)
    expect(config.aliases.components).toBe('@/components/ui')
    for (const f of ['components/ui/button.tsx', 'components/ui/theme-toggle.tsx', 'lib/utils.ts', 'lib/context.tsx']) {
      expect(existsSync(path.join(dir, base, f)), f).toBe(true)
    }
    expect(read(dir, config.tailwind.css)).toBe("@import 'tailwindcss';\n@import '@kerdosui/tokens/theme.css';\n")

    // Registry packages are in package.json, so a plain install brings in everything
    const pkg = JSON.parse(read(dir, 'package.json'))
    expect(pkg.name).toBe('my-app')
    for (const dep of ['@kerdosui/tokens', '@radix-ui/react-slot', 'class-variance-authority', 'clsx', 'lucide-react', 'tailwind-merge']) {
      expect(pkg.dependencies[dep], dep).toBeTruthy()
    }
  })

  it('refuses a folder that is not empty', async () => {
    const cwd = tempDir()
    write(cwd, 'app/index.js', '')
    await expect(create({ cwd, dir: 'app', template: 'next', install: false, registry })).rejects.toThrow(/not empty/)
  })

  it('explains that non-React frameworks are not supported', async () => {
    await expect(create({ cwd: tempDir(), dir: 'x', template: 'vue', install: false, registry })).rejects.toThrow(
      /React library, so Vue is not supported/
    )
    await expect(create({ cwd: tempDir(), dir: 'x', template: 'ember', install: false, registry })).rejects.toThrow(
      /Unknown template/
    )
  })

  it('runs from init in an empty folder', async () => {
    const log = quiet()
    const cwd = tempDir()
    write(cwd, '.git/HEAD', '')
    await init({ cwd, yes: true, template: 'vite', install: false, registry })
    log.mockRestore()
    expect(existsSync(path.join(cwd, 'vite.config.ts'))).toBe(true)
    expect((await readConfig(cwd)).tailwind.css).toBe('src/index.css')
  })
})
