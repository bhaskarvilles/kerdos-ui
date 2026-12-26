import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import pc from 'picocolors'
import prompts from 'prompts'
import { CONFIG_FILE, DEFAULT_REGISTRY, writeConfig, type KerdosConfig } from '../utils/config'
import { CliError, logger } from '../utils/logger'
import {
  detectAliasPrefix,
  detectFramework,
  dependencyRange,
  findCssFile,
  frameworkLabel,
  readPackageJson,
  type Framework,
} from '../utils/project'
import { patchCss, tailwindMajor, THEME_IMPORT, TAILWIND_IMPORT } from '../utils/tailwind'
import { installItems } from './add'
import { create, isEmptyDir } from './create'

export interface InitOptions {
  cwd: string
  yes?: boolean
  registry?: string
  install?: boolean
  force?: boolean
  /** Starter to create when the folder is empty */
  template?: string
  /** Skip the "next steps" help, for callers that wire the provider themselves */
  quiet?: boolean
}

function nextSteps(framework: Framework, aliasPrefix: string): string[] {
  const provider = `import { KerdosProvider, ThemeScript } from '${aliasPrefix}/lib/context'`
  if (framework === 'next-app') {
    return [
      `In app/layout.tsx:`,
      `  ${provider}`,
      `  <html lang="en" suppressHydrationWarning>`,
      `    <head><ThemeScript /></head>`,
      `    <body><KerdosProvider>{children}</KerdosProvider></body>`,
      `  </html>`,
    ]
  }
  return [
    `Wrap your app once, near the root:`,
    `  ${provider}`,
    `  <KerdosProvider>{children}</KerdosProvider>`,
    `Render <ThemeScript /> in the document head to avoid a flash of the wrong theme.`,
  ]
}

const TAILWIND_DOCS = 'https://tailwindcss.com/docs/installation'

export async function init(options: InitOptions): Promise<KerdosConfig | undefined> {
  const { cwd } = options
  const pkg = await readPackageJson(cwd)
  if (!pkg) {
    if (existsSync(cwd) && isEmptyDir(cwd)) {
      // Nothing here yet: offer to create a project instead of failing
      let proceed = Boolean(options.yes || options.template)
      if (!proceed && process.stdin.isTTY) {
        const answer = await prompts(
          { type: 'confirm', name: 'create', message: 'This folder is empty. Create a new project here?', initial: true },
          { onCancel: () => process.exit(1) }
        )
        proceed = Boolean(answer.create)
      }
      if (proceed) {
        await create({ cwd, dir: '.', template: options.template, yes: options.yes, install: options.install, registry: options.registry })
        return undefined
      }
      throw new CliError(`No package.json found in ${cwd}.`, 'Create a project with "npx kerdos create", or run init from your project root.')
    }
    throw new CliError(`No package.json found in ${cwd}.`, 'Run this command from your project root, or start a new project with "npx kerdos create my-app".')
  }
  if (existsSync(path.join(cwd, CONFIG_FILE)) && !options.force) {
    throw new CliError(`${CONFIG_FILE} already exists.`, 'Use --force to overwrite it.')
  }

  const tailwindRange = dependencyRange(pkg, 'tailwindcss')
  if (!tailwindRange) {
    throw new CliError('Tailwind CSS was not found in package.json.', `Kerdos UI needs Tailwind CSS 4. Install it first: ${TAILWIND_DOCS}`)
  }
  const major = tailwindMajor(tailwindRange)
  if (major !== undefined && major < 4) {
    throw new CliError(
      `Tailwind CSS ${tailwindRange} is not supported.`,
      'Kerdos UI 0.10 and later need Tailwind CSS 4. Upgrade with "npx @tailwindcss/upgrade", or use "npx kerdos@0.9" for Tailwind CSS 3.'
    )
  }

  const framework = detectFramework(cwd, pkg)
  const srcDir = existsSync(path.join(cwd, 'src'))
  const detectedAlias = (await detectAliasPrefix(cwd)) ?? '@'
  const cssFile = findCssFile(cwd, framework)
  // React Router keeps app code in app/, not src/
  const base = framework === 'remix' && !srcDir ? 'app' : srcDir ? 'src' : '.'

  logger.info(`Detected ${pc.cyan(frameworkLabel[framework])} with Tailwind CSS ${tailwindRange}.`)

  let answers = { css: cssFile, alias: detectedAlias }

  if (!options.yes && process.stdin.isTTY) {
    const response = await prompts(
      [
        { type: 'text', name: 'css', message: 'Global CSS file', initial: answers.css },
        { type: 'text', name: 'alias', message: 'Import alias for your source folder', initial: answers.alias },
      ],
      { onCancel: () => process.exit(1) }
    )
    answers = { ...answers, ...response }
  }

  const alias = answers.alias.replace(/\/$/, '')
  const dir = (p: string) => path.posix.join(base, p)

  const config: KerdosConfig = {
    $schema: 'https://ui.kerdos.in/schema.json',
    registry: options.registry ?? DEFAULT_REGISTRY,
    tailwind: { css: answers.css },
    aliases: {
      components: `${alias}/components/ui`,
      lib: `${alias}/lib`,
      hooks: `${alias}/hooks`,
      blocks: `${alias}/components/blocks`,
    },
    paths: {
      components: dir('components/ui'),
      lib: dir('lib'),
      hooks: dir('hooks'),
      blocks: dir('components/blocks'),
    },
  }

  await writeConfig(cwd, config)
  logger.success(`Wrote ${CONFIG_FILE}`)

  // Global CSS: the theme goes right after @import 'tailwindcss'
  const cssPath = path.join(cwd, answers.css)
  if (existsSync(cssPath)) {
    const patched = patchCss(await readFile(cssPath, 'utf8'))
    if (patched.changed) {
      await writeFile(cssPath, patched.content)
      logger.success(`Added the Kerdos theme to ${answers.css}`)
    } else if (patched.ok) {
      logger.dim(`${answers.css} already imports the Kerdos theme.`)
    } else {
      logger.warn(`${answers.css} still uses Tailwind CSS 3 directives. Run "npx @tailwindcss/upgrade", then add:`)
      logger.info(`  ${THEME_IMPORT}`)
    }
  } else {
    logger.warn(`${answers.css} not found. Add these lines to the top of your global CSS:`)
    logger.info(`  ${TAILWIND_IMPORT}`)
    logger.info(`  ${THEME_IMPORT}`)
  }

  // Core files every component needs
  const result = await installItems(['utils', 'variants', 'provider'], { cwd, yes: true, install: options.install }, config)
  for (const file of result.written) logger.success(`Wrote ${pc.cyan(file)}`)

  if (alias === '@' && !(await detectAliasPrefix(cwd))) {
    logger.warn(`No "${alias}/*" path alias found in tsconfig.json. Add one so the copied imports resolve:`)
    logger.info(`  "paths": { "${alias}/*": ["./${base === '.' ? '' : base + '/'}*"] }`)
  }

  if (!options.quiet) {
    logger.break()
    logger.info(pc.bold('Next steps'))
    for (const line of nextSteps(framework, alias)) logger.info(`  ${line}`)
    logger.break()
    logger.info(`Then add components: ${pc.cyan('npx kerdos add button card')}`)
  }
  return config
}
