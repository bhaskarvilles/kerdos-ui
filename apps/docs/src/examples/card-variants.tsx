'use client'
import { Card, CardDescription, CardHeader, CardTitle } from '@kerdosui/react'

const variants = ['default', 'glass', 'elevated', 'outline'] as const

export default function CardVariants() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      {variants.map((variant) => (
        <Card key={variant} variant={variant}>
          <CardHeader>
            <CardTitle className="capitalize">{variant}</CardTitle>
            <CardDescription>variant=&quot;{variant}&quot;</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}
