import 'server-only'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

const EXAMPLES_DIR = path.join(process.cwd(), 'src', 'examples')

/**
 * Read an example's source and rewrite it to the form users copy:
 * strips the 'use client' directive used by the docs app.
 */
export async function getExampleSource(name: string) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Invalid example: ${name}`)
  const raw = await readFile(path.join(EXAMPLES_DIR, `${name}.tsx`), 'utf8')
  return raw.replace(/^'use client'\n+/, '')
}
