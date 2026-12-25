'use client'
import * as React from 'react'
import { Button, Stepper } from '@kerdosui/react'

const steps = [
  { title: 'Account', description: 'Create your login' },
  { title: 'Profile', description: 'Tell us about you' },
  { title: 'Review', description: 'Check and confirm' },
]

export default function StepperDemo() {
  const [current, setCurrent] = React.useState(1)

  return (
    <div className="w-full max-w-xl space-y-8">
      <Stepper steps={steps} current={current} onStepClick={setCurrent} />
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setCurrent((c) => Math.max(c - 1, 0))} disabled={current === 0}>
          Back
        </Button>
        <Button onClick={() => setCurrent((c) => Math.min(c + 1, steps.length))} disabled={current === steps.length}>
          {current >= steps.length - 1 ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  )
}
