'use client'

import * as React from 'react'
import { Button, Plan, PlanContent, PlanHeader, PlanStep, type PlanStepStatus } from '@kerdosui/react'

const steps = ['Add ThemeScript to the layout', 'Wrap the app in KerdosProvider', 'Add a ThemeToggle to the header', 'Run the tests']

export default function PlanDemo() {
  const [done, setDone] = React.useState(1)
  const status = (i: number): PlanStepStatus => (i < done ? 'done' : i === done ? 'in-progress' : 'pending')
  return (
    <div className="w-full max-w-lg space-y-3">
      <Plan defaultOpen>
        <PlanHeader title="Add dark mode" description="Three files change. No new dependencies." />
        <PlanContent>
          {steps.map((step, i) => (
            <PlanStep key={step} status={status(i)} description={i === 3 ? 'pnpm test' : undefined}>
              {step}
            </PlanStep>
          ))}
        </PlanContent>
      </Plan>
      <Button variant="outline" size="sm" onClick={() => setDone((d) => (d >= steps.length ? 0 : d + 1))}>
        {done >= steps.length ? 'Start over' : 'Next step'}
      </Button>
    </div>
  )
}
