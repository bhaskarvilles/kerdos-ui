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
  findTailwindConfig,
  frameworkLabel,
  readPackageJson,
  type Framework,
} from '../utils/project'
import { patchCss, patchTailwindConfig } from '../utils/tailwind'
import { installItems } from './add'

export interface InitOptions {
  cwd: string
  yes?: boolean
  registry?: string
  install?: boolean
  force?: boolean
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

export async function init(options: InitOptions) {
  const { cwd } = options
  const pkg = await readPackageJson(cwd)
  if (!pkg) throw new CliError(`No package.json found in ${cwd}.`, 'Run this command from your project root.')

  if (existsSync(path.join(cwd, CONFIG_FILE)) && !options.force) {
    throw new CliError(`${CONFIG_FILE} already exists.`, 'Use --force to overwrite it.')
  }

  const tailwindRange = dependencyRange(pkg, 'tailwindcss')
  if (!tailwindRange) {
    throw new CliError(
      'Tailwind CSS was not found in package.json.',
      'Kerdos UI needs Tailwind CSS 3. Install it first: https://v3.tailwindcss.com/docs/installation'
    )
  }
  const major = Number(/\d+/.exec(tailwindRange)?.[0])
  if (major >= 4) {
    throw new CliError(
      `Tailwind CSS ${tailwindRange} is not supported yet.`,
      'Kerdos UI works with Tailwind CSS 3.4. Install tailwindcss@^3.4 to continue.'
    )
  }

  const framework = detectFramework(cwd, pkg)
  const srcDir = existsSync(path.join(cwd, 'src'))
  const detectedAlias = (await detectAliasPrefix(cwd)) ?? '@'
  const tailwindConfig = findTailwindConfig(cwd)
  const cssFile = findCssFile(cwd, framework)

  logger.info(`Detected ${pc.cyan(frameworkLabel[framework])}.`)

  let answers = {
    css: cssFile,
    tailwindConfig: tailwindConfig ?? 'tailwind.config.js',
    alias: detectedAlias,
    base: srcDir ? 'src' : '.',
  }

  if (!options.yes && process.stdin.isTTY) {
    const response = await prompts(
      [
        { type: 'text', name: 'css', message: 'Global CSS file', initial: answers.css },
        { type: 'text', name: 'tailwindConfig', message: 'Tailwind config file', initial: answers.tailwindConfig },
        { type: 'text', name: 'alias', message: 'Import alias for your source folder', initial: answers.alias },
      ],
      { onCancel: () => process.exit(1) }
    )
    answers = { ...answers, ...response }
  }

  const alias = answers.alias.replace(/\/$/, '')
  const dir = (p: string) => path.posix.join(answers.base, p)
  const config: KerdosConfig = {
    $schema: 'https://ui.kerdos.in/schema.json',
    registry: options.registry ?? DEFAULT_REGISTRY,
    tailwind: { config: answers.tailwindConfig, css: answers.css },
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

  // Tailwind config
  const configPath = path.join(cwd, answers.tailwindConfig)
  if (existsSync(configPath)) {
    const patched = patchTailwindConfig(await readFile(configPath, 'utf8'))
    if (patched.changed) {
      await writeFile(configPath, patched.content)
      logger.success(`Added the Kerdos preset to ${answers.tailwindConfig}`)
    } else if (patched.ok) {
      logger.dim(`${answers.tailwindConfig} already uses the Kerdos preset.`)
    } else {
      logger.warn(`Could not edit ${answers.tailwindConfig}. Add this yourself:`)
      logger.info(`  presets: [require('@kerdosui/tokens/tailwind')],`)
    }
  } else {
    logger.warn(`${answers.tailwindConfig} not found. Add presets: [require('@kerdosui/tokens/tailwind')] to your Tailwind config.`)
  }

  // Global CSS
  const cssPath = path.join(cwd, answers.css)
  if (existsSync(cssPath)) {
    const patched = patchCss(await readFile(cssPath, 'utf8'))
    if (patched.changed) {
      await writeFile(cssPath, patched.content)
      logger.success(`Added the theme variables import to ${answers.css}`)
    } else {
      logger.dim(`${answers.css} already imports the theme variables.`)
    }
  } else {
    logger.warn(`${answers.css} not found. Add this at the top of your global CSS: @import '@kerdosui/tokens/css';`)
  }

  // Core files every component needs
  const result = await installItems(['utils', 'variants', 'provider'], { cwd, yes: true, install: options.install }, config)
  for (const file of result.written) logger.success(`Wrote ${pc.cyan(file)}`)

  if (alias === '@' && !(await detectAliasPrefix(cwd))) {
    logger.warn(`No "${alias}/*" path alias found in tsconfig.json. Add one so the copied imports resolve:`)
    logger.info(`  "paths": { "${alias}/*": ["./${answers.base === '.' ? '' : answers.base + '/'}*"] }`)
  }

  logger.break()
  logger.info(pc.bold('Next steps'))
  for (const line of nextSteps(framework, alias)) logger.info(`  ${line}`)
  logger.break()
  logger.info(`Then add components: ${pc.cyan('npx @kerdosui/cli add button card')}`)
}
