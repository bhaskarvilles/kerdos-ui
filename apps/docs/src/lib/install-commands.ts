export const packageManagers = ['pnpm', 'npm', 'yarn', 'bun'] as const
export type PackageManager = (typeof packageManagers)[number]
export type InstallCommands = Record<PackageManager, string>

/** Build commands for installing packages with each package manager. */
export function installCommands(packages: string, dev = false): InstallCommands {
  return {
    pnpm: `pnpm add ${dev ? '-D ' : ''}${packages}`,
    npm: `npm install ${dev ? '-D ' : ''}${packages}`,
    yarn: `yarn add ${dev ? '-D ' : ''}${packages}`,
    bun: `bun add ${dev ? '-d ' : ''}${packages}`,
  }
}

/** Build commands that run the CLI with each package manager's runner */
export function cliCommands(args: string): InstallCommands {
  return {
    pnpm: `pnpm dlx @kerdosui/cli@latest ${args}`,
    npm: `npx @kerdosui/cli@latest ${args}`,
    yarn: `yarn dlx @kerdosui/cli@latest ${args}`,
    bun: `bunx --bun @kerdosui/cli@latest ${args}`,
  }
}
