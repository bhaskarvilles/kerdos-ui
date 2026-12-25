import 'server-only'
import { readFileSync } from 'node:fs'
import path from 'node:path'

export interface BlockMeta {
  /** Registry item name and file name in src/blocks */
  slug: string
  title: string
  description: string
  /** Layout hint for the preview frame */
  align?: 'center' | 'start'
}

export const blocks: BlockMeta[] = [
  {
    slug: 'dashboard-shell',
    title: 'Dashboard',
    description: 'Sidebar, header with a user menu, stat cards, an area chart and a recent orders table.',
    align: 'start',
  },
  {
    slug: 'ai-chat',
    title: 'AI chat',
    description: 'A chat interface with streaming replies, reasoning, code blocks, suggestions and a stop button.',
  },
  {
    slug: 'settings-page',
    title: 'Settings',
    description: 'Profile, notification and appearance settings in tabs. The appearance tab changes the live theme.',
    align: 'start',
  },
  {
    slug: 'pricing-section',
    title: 'Pricing',
    description: 'Three plans with a monthly and yearly billing switch.',
  },
  {
    slug: 'login-form',
    title: 'Login',
    description: 'Email and password sign in with validation, a loading state and a social option.',
  },
]

interface RegistryFile {
  files: { content: string }[]
}

/** The source exactly as `kerdos add` writes it, from the generated registry */
export function getBlockSource(slug: string): string {
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid block: ${slug}`)
  const file = path.join(process.cwd(), 'public', 'r', `${slug}.json`)
  const item = JSON.parse(readFileSync(file, 'utf8')) as RegistryFile
  return item.files[0].content.replace(/^'use client'\n+/m, "'use client'\n\n")
}
