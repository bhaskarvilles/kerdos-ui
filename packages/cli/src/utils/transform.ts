import type { KerdosConfig } from './config'

/**
 * Registry files use canonical imports (@/components/ui/x, @/lib/x, @/hooks/x).
 * Rewrite them to the aliases configured in the user's project.
 */
export function transformImports(content: string, config: KerdosConfig): string {
  const { aliases } = config
  return content.replace(
    /(['"])@\/(components\/ui|lib|hooks)\//g,
    (_match, quote: string, kind: 'components/ui' | 'lib' | 'hooks') => {
      const alias = kind === 'components/ui' ? aliases.components : aliases[kind]
      return `${quote}${alias.replace(/\/$/, '')}/`
    }
  )
}

/** Normalise line endings so files compare equal across platforms */
export function normalize(content: string): string {
  return content.replace(/\r\n/g, '\n')
}
