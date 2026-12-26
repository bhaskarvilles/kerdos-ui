export const THEME_IMPORT = "@import '@kerdosui/tokens/theme.css';"
export const TAILWIND_IMPORT = "@import 'tailwindcss';"

export interface PatchResult {
  content: string
  /** Whether the file was modified */
  changed: boolean
  /** False when the file layout is not recognised and the user must edit it */
  ok: boolean
}

const tailwindImport = /^[ \t]*@import\s+(?:url\(\s*)?["']tailwindcss(?:\/[^"']*)?["'][^;\n]*;?[ \t]*$/m
const tailwindV3Directive = /^[ \t]*@tailwind\s+(base|components|utilities)\b/m
// The pre-0.10 import of the bare token variables, which the theme now includes
const legacyTokensImport = /^[ \t]*@import\s+["']@kerdosui\/tokens\/css["'];?[ \t]*\n?/m
// Either of these already brings in the full theme
const themeImport = /["']@kerdosui\/(?:tokens\/theme\.css|react\/css)["']/

/**
 * Add the Kerdos theme to a Tailwind CSS 4 stylesheet, right after
 * `@import 'tailwindcss'`. Adds that import too when the file has none.
 * Replaces the pre-0.10 `@kerdosui/tokens/css` import. Safe to run twice.
 */
export function patchCss(source: string): PatchResult {
  if (themeImport.test(source)) return { content: source, changed: false, ok: true }
  if (tailwindV3Directive.test(source)) return { content: source, changed: false, ok: false }

  const content = source.replace(legacyTokensImport, '')
  const match = tailwindImport.exec(content)
  if (match) {
    const at = match.index + match[0].length
    return { content: `${content.slice(0, at)}\n${THEME_IMPORT}${content.slice(at)}`, changed: true, ok: true }
  }
  return { content: `${TAILWIND_IMPORT}\n${THEME_IMPORT}\n${content}`, changed: true, ok: true }
}

/** The major version in a dependency range such as "^4.1.0", or undefined for tags like "latest" */
export function tailwindMajor(range: string | undefined): number | undefined {
  if (!range) return undefined
  const match = /\d+/.exec(range.replace(/^npm:tailwindcss@/, ''))
  return match ? Number(match[0]) : undefined
}
