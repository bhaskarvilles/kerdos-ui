export const PRESET_MODULE = '@kerdosui/tokens/tailwind'
export const CSS_IMPORT = "@import '@kerdosui/tokens/css';"

export interface PatchResult {
  content: string
  /** Whether the file was modified */
  changed: boolean
  /** False when the file layout is not recognised and the user must edit it */
  ok: boolean
}

/** Add the Kerdos preset to a tailwind.config file. Safe to run twice. */
export function patchTailwindConfig(source: string): PatchResult {
  if (source.includes(PRESET_MODULE)) return { content: source, changed: false, ok: true }

  const isEsm = /\bexport\s+default\b/.test(source) || /^\s*import\s/m.test(source)
  const presetRef = isEsm ? 'kerdosPreset' : `require('${PRESET_MODULE}')`
  let content = source

  const existing = /presets\s*:\s*\[/.exec(content)
  if (existing) {
    const at = existing.index + existing[0].length
    content = `${content.slice(0, at)}${presetRef}, ${content.slice(at).replace(/^\s*(?=\S)/, '')}`
  } else {
    const opener =
      /(?:module\.exports\s*=\s*|export\s+default\s+|(?:const|let|var)\s+\w+(?:\s*:\s*[\w.<>]+)?\s*=\s*)\{/.exec(content)
    if (!opener) return { content: source, changed: false, ok: false }
    const at = opener.index + opener[0].length
    content = `${content.slice(0, at)}\n  presets: [${presetRef}],${content.slice(at)}`
  }

  if (isEsm) {
    const imports = [...content.matchAll(/^import\s.+$/gm)]
    const line = `import kerdosPreset from '${PRESET_MODULE}'`
    if (imports.length) {
      const last = imports[imports.length - 1]
      const at = (last.index ?? 0) + last[0].length
      content = `${content.slice(0, at)}\n${line}${content.slice(at)}`
    } else {
      content = `${line}\n${content}`
    }
  }
  return { content, changed: true, ok: true }
}

/** Add the token CSS import to the top of a stylesheet. Safe to run twice. */
export function patchCss(source: string): PatchResult {
  if (source.includes('@kerdosui/tokens/css')) return { content: source, changed: false, ok: true }
  return { content: `${CSS_IMPORT}\n${source}`, changed: true, ok: true }
}
