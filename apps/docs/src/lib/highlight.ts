import 'server-only'
import { createHighlighter, type Highlighter } from 'shiki'

let highlighter: Promise<Highlighter> | null = null

function getHighlighter() {
  highlighter ??= createHighlighter({
    themes: ['github-light-high-contrast', 'github-dark-high-contrast'],
    langs: ['tsx', 'ts', 'bash', 'css', 'json', 'js'],
  })
  return highlighter
}

/**
 * Highlight code at build time. Output carries both light and dark colors
 * as CSS variables; globals.css switches them with the .dark class.
 */
export async function highlight(code: string, lang = 'tsx') {
  const h = await getHighlighter()
  return h.codeToHtml(code.trimEnd(), {
    lang,
    themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
    defaultColor: false,
  })
}
