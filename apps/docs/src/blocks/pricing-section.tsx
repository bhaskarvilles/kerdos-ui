/**
 * Pricing Section Block
 * Three plans with a monthly and yearly billing switch
 */
'use client'

import * as React from 'react'
import { Check } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Label,
  Switch,
} from '@kerdosui/react'

const plans = [
  {
    name: 'Starter',
    description: 'For side projects and trying things out.',
    monthly: 0,
    features: ['Up to 3 projects', 'Community support', 'Basic analytics'],
    cta: 'Start free',
  },
  {
    name: 'Team',
    description: 'For teams shipping every week.',
    monthly: 24,
    features: ['Unlimited projects', 'Priority support', 'Advanced analytics', 'Custom domains'],
    cta: 'Start trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    description: 'For organizations with tighter requirements.',
    monthly: 99,
    features: ['Everything in Team', 'SSO and audit logs', 'Dedicated support', '99.99% uptime SLA'],
    cta: 'Contact sales',
  },
]

export default function PricingSection() {
  const [yearly, setYearly] = React.useState(true)

  return (
    <section className="w-full max-w-5xl">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">Simple, honest pricing</h2>
        <p className="mt-2 text-muted-foreground">Start free. Upgrade when your team needs more.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Label htmlFor="billing" className={yearly ? 'text-muted-foreground' : ''}>
            Monthly
          </Label>
          <Switch id="billing" checked={yearly} onCheckedChange={setYearly} />
          <Label htmlFor="billing" className={yearly ? '' : 'text-muted-foreground'}>
            Yearly <Badge variant="secondary">Save 20%</Badge>
          </Label>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? Math.round(plan.monthly * 0.8) : plan.monthly
          return (
            <Card key={plan.name} className={plan.featured ? 'relative border-primary shadow-lg' : ''}>
              {plan.featured && <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2">Most popular</Badge>}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <p className="pt-4">
                  <span className="text-4xl font-bold tracking-tight">${price}</span>
                  <span className="text-sm text-muted-foreground"> / user / month</span>
                </p>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.featured ? 'default' : 'outline'}>
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
