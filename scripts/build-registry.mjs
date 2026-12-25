#!/usr/bin/env node
/**
 * Builds the component registry served at https://ui.kerdos.in/r
 *
 * Reads the library source in packages/core/src and writes one JSON file per
 * item plus an index to apps/docs/public/r. The CLI downloads these files.
 *
 * Imports are rewritten to a canonical alias form (@/components/ui/x,
 * @/lib/x, @/hooks/x). The CLI maps those aliases to the user's project.
 */
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'packages/core/src')
const outDir = process.env.REGISTRY_OUT ?? path.join(root, 'apps/docs/public/r')

const corePkg = JSON.parse(await readFile(path.join(root, 'packages/core/package.json'), 'utf8'))
const tokensPkg = JSON.parse(await readFile(path.join(root, 'packages/tokens/package.json'), 'utf8'))

/** lib files are exposed under friendlier registry names. Others keep their file name. */
const libRenames = { context: 'provider' }
const libName = (base) => libRenames[base] ?? base
const blocksDir = path.join(root, 'apps/docs/src/blocks')

function npmRange(name) {
  const range = corePkg.dependencies?.[name]
  if (!range) throw new Error(`No version for "${name}" in packages/core/package.json`)
  if (range.startsWith('workspace:')) return `${name}@^${tokensPkg.version}`
  return `${name}@${range}`
}

function stripComments(source) {
  return source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
}

function specifiers(source) {
  const code = stripComments(source)
  const found = new Set()
  for (const m of code.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)) found.add(m[1])
  for (const m of code.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm)) found.add(m[1])
  return [...found]
}

function packageName(spec) {
  const parts = spec.split('/')
  return spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]
}

/** Resolve a relative import to a registry item, or null if it is not one */
function resolveRelative(spec, kind) {
  const base = spec.split('/').pop()
  if (spec.startsWith('../lib/')) {
    return { name: libName(base), alias: `@/lib/${base}` }
  }
  if (spec.startsWith('../hooks/')) return { name: base, alias: `@/hooks/${base}` }
  if (spec.startsWith('./') && kind === 'ui') return { name: base, alias: `@/components/ui/${base}` }
  throw new Error(`Cannot map import "${spec}" in a ${kind} file`)
}

function describe(source, fallback) {
  const header = source.match(/^\/\*\*\s*\n\s*\*\s*(.+)\n\s*\*\s*(.+)\n/)
  return header ? header[2].trim() : fallback
}

async function readItem({ name, file, kind }) {
  const source = await readFile(file, 'utf8')
  const deps = new Set()
  const registryDeps = new Set()
  let content = source

  for (const spec of specifiers(source)) {
    if (spec.startsWith('.')) {
      const target = resolveRelative(spec, kind)
      registryDeps.add(target.name)
      content = content.split(`'${spec}'`).join(`'${target.alias}'`)
    } else {
      const pkg = packageName(spec)
      if (pkg !== 'react' && pkg !== 'react-dom') deps.add(npmRange(pkg))
    }
  }

  return {
    name,
    type: kind,
    description: describe(source, `${name} ${kind}`),
    dependencies: [...deps].sort(),
    registryDependencies: [...registryDeps].sort(),
    files: [{ name: path.basename(file), type: kind, content }],
  }
}

/**
 * Map every exported name in the library to the registry module that defines it,
 * so blocks written against "@kerdosui/react" can be rewritten to per-file imports.
 */
async function buildExportMap() {
  const map = new Map()
  const sources = [
    ['components', 'ui', (b) => ({ item: b, alias: `@/components/ui/${b}` })],
    ['lib', 'lib', (b) => ({ item: libName(b), alias: `@/lib/${b}` })],
    ['hooks', 'hook', (b) => ({ item: b, alias: `@/hooks/${b}` })],
  ]
  for (const [dir, , target] of sources) {
    for (const file of (await readdir(path.join(srcDir, dir))).sort()) {
      if (!/\.(tsx?|ts)$/.test(file) || file === 'index.ts') continue
      const base = file.replace(/\.tsx?$/, '')
      const code = stripComments(await readFile(path.join(srcDir, dir, file), 'utf8'))
      const names = new Set()
      for (const m of code.matchAll(/^export\s+(?:declare\s+)?(?:const|let|function|class|interface|type|enum)\s+(\w+)/gm)) names.add(m[1])
      for (const m of code.matchAll(/^export\s+(?:type\s+)?\{([^}]+)\}(?!\s*from)/gm)) {
        for (const part of m[1].split(',')) {
          const name = part.trim().split(/\s+as\s+/).pop().replace(/^type\s+/, '').trim()
          if (name) names.add(name)
        }
      }
      for (const name of names) if (!map.has(name)) map.set(name, target(base))
    }
  }
  return map
}

/** Rewrite `import { A, B } from '@kerdosui/react'` into one import per module */
function rewriteLibraryImports(source, exportMap, file) {
  const used = new Set()
  const pattern = /import\s+(type\s+)?\{([^}]*)\}\s+from\s+['"]@kerdosui\/react(?:\/server)?['"][ \t]*;?/g
  const content = source.replace(pattern, (_all, typeOnly, list) => {
    const groups = new Map()
    for (const raw of list.split(',').map((x) => x.trim()).filter(Boolean)) {
      const isType = raw.startsWith('type ')
      const spec = raw.replace(/^type\s+/, '')
      const name = spec.split(/\s+as\s+/)[0].trim()
      const target = exportMap.get(name)
      if (!target) throw new Error(`${file}: "${name}" is not exported by @kerdosui/react`)
      used.add(target.item)
      const entry = groups.get(target.alias) ?? []
      entry.push(`${isType && !typeOnly ? 'type ' : ''}${spec}`)
      groups.set(target.alias, entry)
    }
    return [...groups.entries()]
      .map(([alias, specs]) => `import ${typeOnly ?? ''}{ ${specs.join(', ')} } from '${alias}'`)
      .join('\n')
  })
  if (/from\s+['"]@kerdosui\/react/.test(content)) {
    throw new Error(`${file}: unsupported import from @kerdosui/react. Use named imports.`)
  }
  return { content, used }
}

async function readBlock(file, exportMap) {
  const name = path.basename(file).replace(/\.tsx$/, '')
  const source = await readFile(file, 'utf8')
  const { content, used } = rewriteLibraryImports(source, exportMap, `blocks/${name}`)
  const deps = new Set()
  const registryDeps = new Set(used)
  for (const spec of specifiers(content)) {
    if (spec.startsWith('@/')) continue
    if (spec.startsWith('.')) throw new Error(`blocks/${name}: relative imports are not allowed ("${spec}")`)
    const pkg = packageName(spec)
    if (pkg !== 'react' && pkg !== 'react-dom') deps.add(npmRange(pkg))
  }
  return {
    name,
    type: 'block',
    description: describe(source, `${name} block`),
    dependencies: [...deps].sort(),
    registryDependencies: [...registryDeps].sort(),
    files: [{ name: path.basename(file), type: 'block', content }],
  }
}

const items = []

for (const file of (await readdir(path.join(srcDir, 'components'))).sort()) {
  if (!file.endsWith('.tsx')) continue
  items.push(await readItem({ name: file.replace(/\.tsx$/, ''), file: path.join(srcDir, 'components', file), kind: 'ui' }))
}
for (const file of (await readdir(path.join(srcDir, 'lib'))).sort()) {
  if (!/\.tsx?$/.test(file)) continue
  items.push(await readItem({ name: libName(file.replace(/\.tsx?$/, '')), file: path.join(srcDir, 'lib', file), kind: 'lib' }))
}
for (const file of (await readdir(path.join(srcDir, 'hooks'))).sort()) {
  if (file === 'index.ts' || !file.endsWith('.ts')) continue
  items.push(await readItem({ name: file.replace(/\.ts$/, ''), file: path.join(srcDir, 'hooks', file), kind: 'hook' }))
}

if (existsSync(blocksDir)) {
  const exportMap = await buildExportMap()
  for (const file of (await readdir(blocksDir)).sort()) {
    if (file.endsWith('.tsx')) items.push(await readBlock(path.join(blocksDir, file), exportMap))
  }
}

// Every registry dependency must exist
const names = new Set(items.map((i) => i.name))
for (const item of items) {
  for (const dep of item.registryDependencies) {
    if (!names.has(dep)) throw new Error(`${item.name} depends on missing registry item "${dep}"`)
  }
}

await rm(outDir, { recursive: true, force: true })
await mkdir(outDir, { recursive: true })
for (const item of items) {
  await writeFile(path.join(outDir, `${item.name}.json`), JSON.stringify(item, null, 2) + '\n')
}
const index = {
  name: 'kerdos-ui',
  version: corePkg.version,
  items: items.map(({ name, type, description, dependencies, registryDependencies }) => ({
    name,
    type,
    description,
    dependencies,
    registryDependencies,
  })),
}
await writeFile(path.join(outDir, 'index.json'), JSON.stringify(index, null, 2) + '\n')

console.log(`Registry: ${items.length} items -> ${path.relative(root, outDir)}`)
