import { readFile } from 'node:fs/promises'
import { createTwoFilesPatch } from 'diff'
import pc from 'picocolors'
import { readConfig } from '../utils/config'
import { CliError, logger } from '../utils/logger'
import { fetchIndex, fetchItem, resolveTree, type RegistryItem } from '../utils/registry'
import { normalize } from '../utils/transform'
import { planFiles, type PlannedFile } from './add'

export interface DiffOptions {
  cwd: string
  registry?: string
}

function colorize(patch: string): string {
  return patch
    .split('\n')
    .map((line) => {
      if (line.startsWith('+++') || line.startsWith('---')) return pc.bold(line)
      if (line.startsWith('+')) return pc.green(line)
      if (line.startsWith('-')) return pc.red(line)
      if (line.startsWith('@@')) return pc.cyan(line)
      return line
    })
    .join('\n')
}

/** Files that exist locally, grouped for reporting */
export async function diffFiles(options: DiffOptions, names: string[]) {
  const config = await readConfig(options.cwd)
  const registry = options.registry ?? config.registry
  const index = await fetchIndex(registry)

  let items: RegistryItem[]
  if (names.length > 0) {
    const known = new Set(index.items.map((i) => i.name))
    const unknown = names.find((n) => !known.has(n))
    if (unknown) throw new CliError(`"${unknown}" is not in the registry.`, 'Run "kerdos list" to see everything.')
    // Only the requested items themselves, not their dependencies
    items = (await resolveTree(registry, names, index)).filter((i) => names.includes(i.name))
  } else {
    // Everything in the registry. Files that are not installed are skipped below.
    items = await Promise.all(index.items.map((i) => fetchItem(registry, i.name)))
  }

  const plan = await planFiles(options.cwd, config, items)
  const installed = plan.filter((f) => f.status !== 'new')
  return { installed, missing: plan.filter((f) => f.status === 'new') }
}

export async function diff(names: string[], options: DiffOptions) {
  const { installed, missing } = await diffFiles(options, names)

  if (names.length > 0) {
    for (const file of missing) logger.warn(`${file.relative} is not installed. Run "kerdos add ${file.item}".`)
  }

  const changed: PlannedFile[] = installed.filter((f) => f.status === 'changed')
  for (const file of changed) {
    const local = normalize(await readFile(file.absolute, 'utf8'))
    const patch = createTwoFilesPatch(`${file.relative} (yours)`, `${file.relative} (registry)`, local, normalize(file.content), '', '', {
      context: 3,
    })
    console.log(colorize(patch))
  }

  if (changed.length === 0) {
    logger.success(
      installed.length === 0
        ? 'No installed components to compare.'
        : `${installed.length} installed file${installed.length === 1 ? ' is' : 's are'} up to date.`
    )
  } else {
    logger.info(
      `${changed.length} file${changed.length === 1 ? ' differs' : 's differ'} from the registry. ` +
        `Run ${pc.cyan('kerdos update <name>')} to take the registry version.`
    )
  }
}
