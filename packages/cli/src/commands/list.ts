import { existsSync } from 'node:fs'
import path from 'node:path'
import pc from 'picocolors'
import { DEFAULT_REGISTRY, readConfig, targetDir, type ItemType, type KerdosConfig } from '../utils/config'
import { fetchIndex } from '../utils/registry'

export interface ListOptions {
  cwd: string
  registry?: string
  type?: ItemType
  json?: boolean
}

export async function list(options: ListOptions) {
  let config: KerdosConfig | undefined
  try {
    config = await readConfig(options.cwd)
  } catch {
    config = undefined
  }
  const registry = options.registry ?? config?.registry ?? DEFAULT_REGISTRY
  const index = await fetchIndex(registry)
  const items = index.items.filter((i) => !options.type || i.type === options.type)

  const isInstalled = (type: ItemType, name: string, fileName: string) =>
    !!config && existsSync(path.join(options.cwd, targetDir(config, type), fileName))

  if (options.json) {
    console.log(JSON.stringify(items.map((i) => ({ name: i.name, type: i.type, description: i.description })), null, 2))
    return
  }

  const width = Math.max(...items.map((i) => i.name.length))
  console.log(pc.dim(`${items.length} items in ${registry} (v${index.version})`))
  console.log('')
  for (const item of items) {
    const fileName = item.type === 'ui' ? `${item.name}.tsx` : item.name
    const mark = config && item.type === 'ui' && isInstalled(item.type, item.name, fileName) ? pc.green('●') : ' '
    console.log(`${mark} ${pc.cyan(item.name.padEnd(width))}  ${pc.dim(item.description)}`)
  }
  if (config) console.log(`\n${pc.green('●')} installed in this project`)
}
