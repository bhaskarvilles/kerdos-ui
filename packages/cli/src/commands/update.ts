import pc from 'picocolors'
import { readConfig } from '../utils/config'
import { logger } from '../utils/logger'
import { installItems } from './add'
import { diffFiles } from './diff'

export interface UpdateOptions {
  cwd: string
  registry?: string
  yes?: boolean
  install?: boolean
}

/**
 * Replace installed components with the registry version. Asks before
 * overwriting a file, because installed files are yours to edit.
 */
export async function update(names: string[], options: UpdateOptions) {
  const config = await readConfig(options.cwd)
  const { installed } = await diffFiles(options, names)
  const changedItems = [...new Set(installed.filter((f) => f.status === 'changed').map((f) => f.item))]

  if (changedItems.length === 0) {
    logger.success('Everything installed is already up to date.')
    return
  }

  logger.info(`Updating: ${changedItems.map((n) => pc.cyan(n)).join(', ')}`)
  const result = await installItems(
    changedItems,
    { cwd: options.cwd, registry: options.registry, install: options.install, overwrite: options.yes },
    config
  )
  for (const file of result.written) logger.success(`Updated ${pc.cyan(file)}`)
  for (const file of result.kept) logger.warn(`Kept ${file}`)
}
