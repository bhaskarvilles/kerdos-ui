'use client'
import { Stepper } from '@kerdosui/react'

export default function StepperVertical() {
  return (
    <Stepper
      orientation="vertical"
      current={2}
      steps={[
        { title: 'Order placed', description: 'We received your order' },
        { title: 'Payment', description: 'Card ending 4242' },
        { title: 'Packing', description: 'Your items are being packed' },
        { title: 'Shipped' },
      ]}
    />
  )
}
