'use client'

import { TokenUsage } from '@kerdosui/react'

export default function TokenUsageDemo() {
  return (
    <div className="flex items-center gap-4">
      <TokenUsage used={42_800} max={200_000} breakdown={{ input: 36_100, output: 4_900, cached: 1_800 }} cost={0.1832} model="Claude Sonnet" />
      <TokenUsage used={161_000} max={200_000} model="Nearly full" />
      <TokenUsage used={188_500} max={200_000} model="Almost out" />
    </div>
  )
}
