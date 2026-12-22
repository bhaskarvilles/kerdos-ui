import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { CliError } from './logger'
import type { ItemType } from './config'

export interface RegistryFile {
  name: string
  type: ItemType
  content: string
}

export interface RegistryItem {
  name: string
  type: ItemType
  description: string
  dependencies: string[]
  registryDependencies: string[]
  files: RegistryFile[]
}

export type RegistryIndexItem = Omit<RegistryItem, 'files'>

export interface RegistryIndex {
  name: string
  version: string
  items: RegistryIndexItem[]
}

const isUrl = (registry: string) => /^https?:\/\//i.test(registry)

async function readJson<T>(registry: string, file: string): Promise<T> {
  if (isUrl(registry)) {
    const url = `${registry.replace(/\/$/, '')}/${file}`
    let response: Response
    try {
      response = await fetch(url)
    } catch (error) {
      throw new CliError(`Could not reach the registry at ${url}.`, (error as Error).message)
    }
    if (response.status === 404) throw new CliError(`Not found in the registry: ${file}`)
    if (!response.ok) throw new CliError(`Registry request failed (${response.status}) for ${url}.`)
    return (await response.json()) as T
  }
  try {
    return JSON.parse(await readFile(path.join(registry, file), 'utf8')) as T
  } catch {
    throw new CliError(`Could not read ${file} from the local registry at ${registry}.`)
  }
}

export async function fetchIndex(registry: string): Promise<RegistryIndex> {
  return readJson<RegistryIndex>(registry, 'index.json')
}

export async function fetchItem(registry: string, name: string): Promise<RegistryItem> {
  if (!/^[a-z0-9-]+$/.test(name)) throw new CliError(`Invalid component name: "${name}".`)
  return readJson<RegistryItem>(registry, `${name}.json`)
}

/** Levenshtein distance, for "did you mean" suggestions */
function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 0; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
  }
  return dp[a.length][b.length]
}

export function suggest(name: string, available: string[]): string | undefined {
  const best = available
    .map((candidate) => ({ candidate, d: distance(name, candidate) }))
    .sort((x, y) => x.d - y.d)[0]
  return best && best.d <= Math.max(2, Math.floor(name.length / 3)) ? best.candidate : undefined
}

/**
 * Resolve the requested items and everything they depend on.
 * Dependencies come before the items that need them.
 */
export async function resolveTree(registry: string, names: string[], index: RegistryIndex): Promise<RegistryItem[]> {
  const available = index.items.map((i) => i.name)
  for (const name of names) {
    if (!available.includes(name)) {
      const hint = suggest(name, available)
      throw new CliError(
        `"${name}" is not in the registry.`,
        hint ? `Did you mean "${hint}"? Run "kerdos list" to see everything.` : 'Run "kerdos list" to see everything.'
      )
    }
  }

  const resolved = new Map<string, RegistryItem>()
  const visiting = new Set<string>()

  async function visit(name: string) {
    if (resolved.has(name)) return
    if (visiting.has(name)) throw new CliError(`Circular registry dependency at "${name}".`)
    visiting.add(name)
    const item = await fetchItem(registry, name)
    for (const dep of item.registryDependencies) await visit(dep)
    visiting.delete(name)
    resolved.set(name, item)
  }

  for (const name of names) await visit(name)
  return [...resolved.values()]
}
