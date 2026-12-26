import { agents } from './agents'
import { ai } from './ai'
import { charts } from './charts'
import { core } from './core'
import { data } from './data'
import { primitives } from './primitives'
import { foundation } from './foundation'
import type { ComponentCategory, ComponentDoc } from './types'

export type { ComponentDoc } from './types'

export const components: ComponentDoc[] = [...foundation, ...core, ...data, ...primitives, ...charts, ...ai, ...agents].sort((a, b) =>
  a.title.localeCompare(b.title)
)

export function getComponent(slug: string) {
  return components.find((c) => c.slug === slug)
}

export function getComponentsByCategory(category: ComponentCategory) {
  return components.filter((c) => c.category === category)
}
