import path from 'node:path'
import { Command } from 'commander'
import pc from 'picocolors'
import { add } from './commands/add'
import { create } from './commands/create'
import { diff } from './commands/diff'
import { init } from './commands/init'
import { list } from './commands/list'
import { update } from './commands/update'
import { CliError, logger } from './utils/logger'
import type { ItemType } from './utils/config'
import type { PackageManager } from './utils/project'

declare const __CLI_VERSION__: string
const version = typeof __CLI_VERSION__ === 'string' ? __CLI_VERSION__ : '0.0.0-dev'

const program = new Command()
  .name('kerdos')
  .description('Add Kerdos UI components to your project as source code.')
  .version(version, '-v, --version')

const cwdOption = ['-c, --cwd <path>', 'run in a different directory', process.cwd()] as const
const registryOption = [
  '--registry <url>',
  'component registry URL or local directory',
  process.env.KERDOS_REGISTRY,
] as const

function resolveCwd(cwd: string) {
  return path.resolve(cwd)
}

function parsePm(value: string | undefined): PackageManager | undefined {
  if (value === undefined) return undefined
  if (value === 'npm' || value === 'pnpm' || value === 'yarn' || value === 'bun') return value
  throw new CliError(`Unknown package manager "${value}".`, 'Use npm, pnpm, yarn or bun.')
}

const templateHelp = 'next, vite (react), react-router or astro'

program
  .command('create [dir]')
  .description('create a new project with Kerdos UI set up')
  .option('-t, --template <name>', templateHelp)
  .option('-y, --yes', 'use defaults without asking (Next.js in ./kerdos-app)')
  .option('--no-install', 'write files but do not install npm packages')
  .option('--pm <manager>', 'package manager: npm, pnpm, yarn or bun')
  .option(...registryOption)
  .option(...cwdOption)
  .action(async (dir: string | undefined, opts) =>
    create({ ...opts, dir, packageManager: parsePm(opts.pm), cwd: resolveCwd(opts.cwd) })
  )

program
  .command('init')
  .description('set up Kerdos UI in your project, or create one in an empty folder')
  .option('-y, --yes', 'accept detected defaults without asking')
  .option('-t, --template <name>', `starter to create when the folder is empty: ${templateHelp}`)
  .option('-f, --force', 'overwrite an existing kerdos.json')
  .option('--no-install', 'do not install npm packages')
  .option(...registryOption)
  .option(...cwdOption)
  .action(async (opts) => {
    await init({ ...opts, cwd: resolveCwd(opts.cwd) })
  })

program
  .command('add [components...]')
  .description('add components, plus what they depend on, to your project')
  .option('-a, --all', 'add every component')
  .option('-o, --overwrite', 'replace files that already exist')
  .option('-y, --yes', 'do not ask questions')
  .option('--no-install', 'do not install npm packages')
  .option(...registryOption)
  .option(...cwdOption)
  .action(async (components: string[], opts) => add(components, { ...opts, cwd: resolveCwd(opts.cwd) }))

program
  .command('list')
  .alias('ls')
  .description('list components in the registry')
  .option('-t, --type <type>', 'filter by type: ui, block, lib or hook')
  .option('--json', 'print JSON')
  .option(...registryOption)
  .option(...cwdOption)
  .action(async (opts) => list({ ...opts, type: opts.type as ItemType | undefined, cwd: resolveCwd(opts.cwd) }))

program
  .command('diff [components...]')
  .description('show how installed components differ from the registry')
  .option(...registryOption)
  .option(...cwdOption)
  .action(async (components: string[], opts) => diff(components, { ...opts, cwd: resolveCwd(opts.cwd) }))

program
  .command('update [components...]')
  .description('replace installed components with the registry version')
  .option('-y, --yes', 'overwrite without asking')
  .option('--no-install', 'do not install npm packages')
  .option(...registryOption)
  .option(...cwdOption)
  .action(async (components: string[], opts) => update(components, { ...opts, cwd: resolveCwd(opts.cwd) }))

program.parseAsync().catch((error: unknown) => {
  if (error instanceof CliError) {
    logger.error(error.message)
    if (error.hint) console.error(pc.dim(`  ${error.hint}`))
  } else {
    logger.error((error as Error)?.message ?? String(error))
  }
  process.exit(1)
})
