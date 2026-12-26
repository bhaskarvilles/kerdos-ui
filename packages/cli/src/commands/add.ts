import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import pc from 'picocolors'
import prompts from 'prompts'
import { readConfig, targetDir, type KerdosConfig } from '../utils/config'
import { installPackages, missingDependencies } from '../utils/install'
import { CliError, logger } from '../utils/logger'
import { dependencyRange, detectPackageManager, readPackageJson } from '../utils/project'
import { tailwindMajor } from '../utils/tailwind'
import { fetchIndex, resolveTree, type RegistryItem } from '../utils/registry'
import { normalize, transformImports } from '../utils/transform'

export interface AddOptions {
  cwd: string
  /** Replace files that already exist and differ */
  overwrite?: boolean
  /** Do not prompt. Existing files are kept unless `overwrite` is set. */
  yes?: boolean
  /** Add every UI component */
  all?: boolean
  /** Write files but do not install npm packages */
  install?: boolean
  registry?: string
}

export interface PlannedFile {
  item: string
  file: string
  absolute: string
  relative: string
  content: string
  status: 'new' | 'unchanged' | 'changed'
}

/** Work out which files an install would write and how they compare to what exists */
export async function planFiles(cwd: string, config: KerdosConfig, items: RegistryItem[]): Promise<PlannedFile[]> {
  const planned: PlannedFile[] = []
  for (const item of items) {
    for (const file of item.files) {
      const relative = path.join(targetDir(config, file.type), file.name)
      const absolute = path.join(cwd, relative)
      const content = transformImports(file.content, config)
      let status: PlannedFile['status'] = 'new'
      if (existsSync(absolute)) {
        const current = await readFile(absolute, 'utf8')
        status = normalize(current) === normalize(content) ? 'unchanged' : 'changed'
      }
      planned.push({ item: item.name, file: file.name, absolute, relative, content, status })
    }
  }
  return planned
}

async function confirmOverwrite(relative: string): Promise<boolean> {
  if (!process.stdin.isTTY) return false
  const { overwrite } = await prompts({
    type: 'confirm',
    name: 'overwrite',
    message: `${relative} already exists and differs. Overwrite it?`,
    initial: false,
  })
  return Boolean(overwrite)
}

export async function installItems(names: string[], options: AddOptions, config?: KerdosConfig) {
  const cwd = options.cwd
  const cfg = config ?? (await readConfig(cwd))
  const registry = options.registry ?? cfg.registry

  const index = await fetchIndex(registry)
  const items = await resolveTree(registry, names, index)
  const plan = await planFiles(cwd, cfg, items)

  const written: string[] = []
  const kept: string[] = []
  const unchanged: string[] = []

  for (const file of plan) {
    if (file.status === 'unchanged') {
      unchanged.push(file.relative)
      continue
    }
    if (file.status === 'changed') {
      const ok = options.overwrite ? true : options.yes ? false : await confirmOverwrite(file.relative)
      if (!ok) {
        kept.push(file.relative)
        continue
      }
    }
    await mkdir(path.dirname(file.absolute), { recursive: true })
    await writeFile(file.absolute, file.content)
    written.push(file.relative)
  }

  // npm packages needed by everything that was requested, written or not
  const pkg = await readPackageJson(cwd)
  const missing = missingDependencies(pkg, items.flatMap((i) => i.dependencies))
  if (missing.length > 0) {
    if (options.install === false) {
      logger.warn(`Install these packages yourself: ${missing.join(' ')}`)
    } else {
      const pm = detectPackageManager(cwd)
      logger.dim(`Installing ${missing.join(', ')} with ${pm}...`)
      await installPackages(pm, missing, cwd)
    }
  }

  return { written, kept, unchanged, items }
}

export async function add(names: string[], options: AddOptions) {
  const config = await readConfig(options.cwd)
  const registry = options.registry ?? config.registry

  const major = tailwindMajor(dependencyRange(await readPackageJson(options.cwd), 'tailwindcss'))
  if (major !== undefined && major < 4) {
    logger.warn('Components from the registry are written for Tailwind CSS 4, and this project uses Tailwind CSS 3.')
    logger.warn('Upgrade with "npx @tailwindcss/upgrade", or use "npx kerdos@0.9" to keep Tailwind CSS 3.')
  }

  let requested = names
  if (options.all) {
    const index = await fetchIndex(registry)
    requested = index.items.filter((i) => i.type === 'ui').map((i) => i.name)
  } else if (requested.length === 0) {
    if (!process.stdin.isTTY) {
      throw new CliError('No components given.', 'Pass names, for example "kerdos add button card", or use --all.')
    }
    const index = await fetchIndex(registry)
    const choices = index.items
      .filter((i) => i.type === 'ui')
      .map((i) => ({ title: i.name, description: i.description, value: i.name }))
    const { selected } = await prompts({
      type: 'multiselect',
      name: 'selected',
      message: 'Which components would you like to add?',
      choices,
      hint: '- Space to select. Return to submit',
      instructions: false,
    })
    requested = selected ?? []
    if (requested.length === 0) {
      logger.info('Nothing selected.')
      return
    }
  }

  const result = await installItems(requested, options, config)

  for (const file of result.written) logger.success(`Wrote ${pc.cyan(file)}`)
  for (const file of result.kept) logger.warn(`Kept existing ${file} (use --overwrite to replace it)`)
  if (result.written.length === 0 && result.kept.length === 0) logger.info('Everything is already up to date.')
  else if (result.written.length > 0) {
    logger.break()
    logger.info(`Added ${result.written.length} file${result.written.length === 1 ? '' : 's'}.`)
  }
}
