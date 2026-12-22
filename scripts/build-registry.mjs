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
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'packages/core/src')
const outDir = process.env.REGISTRY_OUT ?? path.join(root, 'apps/docs/public/r')

const corePkg = JSON.parse(await readFile(path.join(root, 'packages/core/package.json'), 'utf8'))
const tokensPkg = JSON.parse(await readFile(path.join(root, 'packages/tokens/package.json'), 'utf8'))

/** lib files are exposed under friendlier registry names */
const libNames = { utils: 'utils', variants: 'variants', context: 'provider' }
const libFiles = { utils: 'utils.ts', variants: 'variants.ts', context: 'context.tsx' }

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
    const name = libNames[base]
    if (!name) throw new Error(`Unknown lib import "${spec}"`)
    return { name, alias: `@/lib/${base}` }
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

const items = []

for (const file of (await readdir(path.join(srcDir, 'components'))).sort()) {
  if (!file.endsWith('.tsx')) continue
  items.push(await readItem({ name: file.replace(/\.tsx$/, ''), file: path.join(srcDir, 'components', file), kind: 'ui' }))
}
for (const [key, file] of Object.entries(libFiles)) {
  items.push(await readItem({ name: libNames[key], file: path.join(srcDir, 'lib', file), kind: 'lib' }))
}
for (const file of (await readdir(path.join(srcDir, 'hooks'))).sort()) {
  if (file === 'index.ts' || !file.endsWith('.ts')) continue
  items.push(await readItem({ name: file.replace(/\.ts$/, ''), file: path.join(srcDir, 'hooks', file), kind: 'hook' }))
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
