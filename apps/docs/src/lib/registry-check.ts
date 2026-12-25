import 'server-only'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import type { ComponentDoc } from '@/registry/types'

let names: Set<string> | null = null

function registryNames() {
  if (!names) {
    const file = path.join(process.cwd(), 'public', 'r', 'index.json')
    const index = JSON.parse(readFileSync(file, 'utf8')) as { items: { name: string }[] }
    names = new Set(index.items.map((i) => i.name))
  }
  return names
}

/**
 * The registry items the CLI installs for a docs page. Fails the build when a
 * page points at an item that does not exist, so docs cannot drift from the registry.
 */
export function getRegistryItems(doc: ComponentDoc): string[] {
  const items = doc.registryItems ?? [doc.slug]
  const known = registryNames()
  for (const item of items) {
    if (!known.has(item)) {
      throw new Error(`Docs page "${doc.slug}" references registry item "${item}", which does not exist.`)
    }
  }
  return items
}

/** Fails the build when a block page points at a missing registry item */
export function assertRegistryItems(names: string[]) {
  const known = registryNames()
  for (const name of names) {
    if (!known.has(name)) throw new Error(`Registry item "${name}" does not exist. Did the registry build run?`)
  }
}
