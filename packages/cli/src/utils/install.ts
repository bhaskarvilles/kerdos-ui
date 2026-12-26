import { spawn } from 'node:child_process'
import type { PackageJson, PackageManager } from './project'
import { hasDependency } from './project'

/** "pkg@^1.2.0" or "@scope/pkg@^1.2.0" -> name */
export function packageNameOf(spec: string): string {
  const at = spec.lastIndexOf('@')
  return at > 0 ? spec.slice(0, at) : spec
}

export function missingDependencies(pkg: PackageJson | null, specs: string[]): string[] {
  return [...new Set(specs)].filter((spec) => !hasDependency(pkg, packageNameOf(spec)))
}

export function installCommand(pm: PackageManager, packages: string[], dev = false): [string, string[]] {
  const flag = dev ? (pm === 'bun' ? '-d' : '-D') : null
  const verb = pm === 'npm' ? 'install' : 'add'
  return [pm, [verb, ...(flag ? [flag] : []), ...packages]]
}

export function installPackages(pm: PackageManager, packages: string[], cwd: string, dev = false): Promise<void> {
  if (packages.length === 0) return Promise.resolve()
  return run(...installCommand(pm, packages, dev), cwd)
}

/** Install everything in package.json */
export function installAll(pm: PackageManager, cwd: string): Promise<void> {
  return run(pm, ['install'], cwd)
}

function run(command: string, args: string[], cwd: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
    child.on('error', reject)
    child.on('close', (code) =>
      code === 0 ? resolve() : reject(new Error(`"${command} ${args.join(' ')}" exited with code ${code}`))
    )
  })
}
