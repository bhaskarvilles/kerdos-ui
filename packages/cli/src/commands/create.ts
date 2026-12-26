import { existsSync, readdirSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import pc from 'picocolors'
import prompts from 'prompts'
import { STARTER_COMPONENTS, TEMPLATES, UNSUPPORTED, findTemplate, packageName, type Template } from '../templates'
import { DEFAULT_REGISTRY } from '../utils/config'
import { installAll, packageNameOf } from '../utils/install'
import { CliError, logger } from '../utils/logger'
import { detectPackageManager, type PackageManager } from '../utils/project'
import { fetchIndex, resolveTree } from '../utils/registry'
import { installItems } from './add'
import { init } from './init'

export interface CreateOptions {
  cwd: string
  /** Folder for the project, relative to cwd. "." uses cwd itself. */
  dir?: string
  template?: string
  yes?: boolean
  /** Install npm packages (default true) */
  install?: boolean
  registry?: string
  packageManager?: PackageManager
}

/** Files that may already sit in a folder we are allowed to create a project in */
const IGNORED = new Set(['.git', '.DS_Store', 'Thumbs.db', '.idea', '.vscode', 'LICENSE', '.gitkeep'])

export function isEmptyDir(dir: string): boolean {
  if (!existsSync(dir)) return true
  return readdirSync(dir).every((entry) => IGNORED.has(entry))
}

function templateList() {
  return TEMPLATES.map((t) => t.name).join(', ')
}

async function pickTemplate(options: CreateOptions): Promise<Template> {
  if (options.template) {
    const key = options.template.toLowerCase()
    if (UNSUPPORTED[key]) {
      throw new CliError(
        `Kerdos UI is a React library, so ${UNSUPPORTED[key]} is not supported.`,
        `Pick a React framework: ${templateList()}.`
      )
    }
    const template = findTemplate(key)
    if (!template) throw new CliError(`Unknown template "${options.template}".`, `Available templates: ${templateList()}.`)
    return template
  }
  if (options.yes || !process.stdin.isTTY) return TEMPLATES[0]
  const { name } = await prompts(
    {
      type: 'select',
      name: 'name',
      message: 'Which framework?',
      choices: TEMPLATES.map((t) => ({ title: t.label, description: t.hint, value: t.name })),
      initial: 0,
    },
    { onCancel: () => process.exit(1) }
  )
  return findTemplate(name)!
}

async function pickDir(options: CreateOptions): Promise<string> {
  if (options.dir) return options.dir
  if (options.yes || !process.stdin.isTTY) return 'kerdos-app'
  const { dir } = await prompts(
    { type: 'text', name: 'dir', message: 'Project folder', initial: 'kerdos-app' },
    { onCancel: () => process.exit(1) }
  )
  return String(dir || 'kerdos-app')
}

/** Add "name@range" specs to a package.json's dependencies, keeping versions already there */
export function withDependencies(packageJson: string, specs: string[]): string {
  const pkg = JSON.parse(packageJson) as { dependencies?: Record<string, string> }
  const deps = { ...pkg.dependencies }
  for (const spec of new Set(specs)) {
    const name = packageNameOf(spec)
    if (!(name in deps)) deps[name] = spec.slice(name.length + 1) || 'latest'
  }
  pkg.dependencies = Object.fromEntries(Object.entries(deps).sort(([a], [b]) => a.localeCompare(b)))
  return JSON.stringify(pkg, null, 2) + '\n'
}

function runCommand(pm: PackageManager, script: string) {
  return pm === 'npm' ? `npm run ${script}` : `${pm} ${script}`
}

/** Write a starter project, install it, set up Kerdos UI and add the starter components */
export async function create(options: CreateOptions) {
  const dir = await pickDir(options)
  const target = path.resolve(options.cwd, dir)
  if (!isEmptyDir(target)) {
    throw new CliError(`${target} is not empty.`, 'Pick a new folder name, or run "npx kerdos init" inside an existing project.')
  }
  const template = await pickTemplate(options)
  const install = options.install !== false
  const pm = options.packageManager ?? detectPackageManager(target)

  // Resolve the registry first so a network problem fails before any file is written
  const registry = options.registry ?? DEFAULT_REGISTRY
  const items = await resolveTree(registry, ['utils', 'variants', 'provider', ...STARTER_COMPONENTS], await fetchIndex(registry))

  logger.info(`Creating a ${pc.cyan(template.label)} project in ${pc.cyan(target)}`)
  const files = template.files({ name: packageName(path.basename(target)) })
  // Every package Kerdos needs goes into package.json now, so one install covers all of it
  files['package.json'] = withDependencies(files['package.json'], items.flatMap((i) => i.dependencies))
  for (const [file, content] of Object.entries(files)) {
    const absolute = path.join(target, file)
    await mkdir(path.dirname(absolute), { recursive: true })
    await writeFile(absolute, content)
  }
  logger.success(`Wrote ${Object.keys(files).length} project files`)

  if (install) {
    logger.info(`Installing dependencies with ${pm}...`)
    await installAll(pm, target)
  }

  const config = await init({ cwd: target, yes: true, install, registry: options.registry, quiet: true })
  const result = await installItems(STARTER_COMPONENTS, { cwd: target, yes: true, install, registry: options.registry }, config)
  logger.success(`Added ${STARTER_COMPONENTS.join(', ')} (${result.written.length} files)`)

  logger.break()
  logger.success(pc.bold('Your project is ready.'))
  const relative = path.relative(options.cwd, target)
  if (relative) logger.info(`  cd ${relative.includes(' ') ? JSON.stringify(relative) : relative}`)
  if (!install) logger.info(`  ${pm} install`)
  logger.info(`  ${runCommand(pm, template.devScript)}`)
  logger.break()
  logger.info(`Add more components with ${pc.cyan('npx kerdos add')}.`)
}
