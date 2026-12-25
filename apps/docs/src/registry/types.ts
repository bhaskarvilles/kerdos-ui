export interface PropDoc {
  name: string
  type: string
  default?: string
  description: string
}

export interface ApiDoc {
  /** Component or part name, e.g. "DialogContent" */
  name: string
  description?: string
  props: PropDoc[]
}

export interface ExampleDoc {
  /** File name in src/examples without extension */
  name: string
  title?: string
  description?: string
}

export type ComponentCategory = 'Components' | 'Charts' | 'AI' | 'Effects'

export interface ComponentDoc {
  slug: string
  title: string
  description: string
  category: ComponentCategory
  /** Upstream primitive docs */
  primitive?: { name: string; href: string }
  /** First example is the hero preview; the rest render under "Examples" */
  examples: ExampleDoc[]
  usage: { import: string; code: string }
  api?: ApiDoc[]
  keyboard?: { keys: string; description: string }[]
  accessibility?: string[]
  /** Registry item names the CLI installs for this page. Defaults to [slug]. */
  registryItems?: string[]
  isNew?: boolean
}
