import { blocksAlias, type KerdosConfig } from './config'

/**
 * Registry files use canonical imports (@/components/ui/x, @/lib/x, @/hooks/x).
 * Rewrite them to the aliases configured in the user's project.
 */
export function transformImports(content: string, config: KerdosConfig): string {
  const { aliases } = config
  const alias = (kind: 'components/ui' | 'components/blocks' | 'lib' | 'hooks') => {
    const value =
      kind === 'components/ui'
        ? aliases.components
        : kind === 'components/blocks'
          ? blocksAlias(config)
          : aliases[kind]
    return value.replace(/\/$/, '')
  }
  return content.replace(
    /(['"])@\/(components\/ui|components\/blocks|lib|hooks)\//g,
    (_match, quote: string, kind: 'components/ui' | 'components/blocks' | 'lib' | 'hooks') =>
      `${quote}${alias(kind)}/`
  )
}

/** Normalise line endings so files compare equal across platforms */
export function normalize(content: string): string {
  return content.replace(/\r\n/g, '\n')
}
