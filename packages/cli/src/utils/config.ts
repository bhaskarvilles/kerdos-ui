import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { CliError } from './logger'

export const CONFIG_FILE = 'kerdos.json'
export const DEFAULT_REGISTRY = 'https://ui.kerdos.in/r'

export type ItemType = 'ui' | 'lib' | 'hook' | 'block'

export interface KerdosConfig {
  $schema?: string
  /** Base URL (or local directory) of the component registry */
  registry: string
  tailwind: {
    config?: string
    css: string
  }
  /** Import specifiers used inside the copied files */
  aliases: { components: string; lib: string; hooks: string; blocks?: string }
  /** Directories, relative to the project root, where files are written */
  paths: { components: string; lib: string; hooks: string; blocks?: string }
}

const typeToKey: Record<Exclude<ItemType, 'block'>, 'components' | 'lib' | 'hooks'> = {
  ui: 'components',
  lib: 'lib',
  hook: 'hooks',
}

/** Blocks default to a "blocks" folder next to the components folder */
export function blocksPath(config: KerdosConfig): string {
  return config.paths.blocks ?? path.posix.join(path.posix.dirname(config.paths.components), 'blocks')
}

export function blocksAlias(config: KerdosConfig): string {
  return config.aliases.blocks ?? path.posix.join(path.posix.dirname(config.aliases.components), 'blocks')
}

export function targetDir(config: KerdosConfig, type: ItemType): string {
  return type === 'block' ? blocksPath(config) : config.paths[typeToKey[type]]
}

export function isValidConfig(value: unknown): value is KerdosConfig {
  if (!value || typeof value !== 'object') return false
  const c = value as Partial<KerdosConfig>
  const strings = (o: unknown, keys: string[]) =>
    !!o && typeof o === 'object' && keys.every((k) => typeof (o as Record<string, unknown>)[k] === 'string')
  return (
    typeof c.registry === 'string' &&
    strings(c.tailwind, ['css']) &&
    strings(c.aliases, ['components', 'lib', 'hooks']) &&
    strings(c.paths, ['components', 'lib', 'hooks'])
  )
}

export async function readConfig(cwd: string): Promise<KerdosConfig> {
  const file = path.join(cwd, CONFIG_FILE)
  if (!existsSync(file)) {
    throw new CliError(`${CONFIG_FILE} not found in ${cwd}.`, 'Run "npx @kerdosui/cli init" first.')
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(await readFile(file, 'utf8'))
  } catch {
    throw new CliError(`${CONFIG_FILE} is not valid JSON.`)
  }
  if (!isValidConfig(parsed)) {
    throw new CliError(
      `${CONFIG_FILE} is missing required fields (registry, tailwind.css, aliases, paths).`,
      'Fix the file or delete it and run "npx @kerdosui/cli init" again.'
    )
  }
  return parsed
}

export async function writeConfig(cwd: string, config: KerdosConfig): Promise<void> {
  await writeFile(path.join(cwd, CONFIG_FILE), JSON.stringify(config, null, 2) + '\n')
}
