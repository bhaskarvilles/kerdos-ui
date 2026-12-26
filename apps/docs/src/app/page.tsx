import Link from 'next/link'
import { ArrowRight, Bot, Moon, Palette, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { Badge, Button } from '@kerdosui/react'
import { InstallTabs } from '@/components/docs/install-tabs'
import { installCommands } from '@/lib/install-commands'
import { components } from '@/registry'
import CardDemo from '@/examples/card-demo'
import TabsDemo from '@/examples/tabs-demo'
import AlertVariants from '@/examples/alert-variants'
import ButtonVariants from '@/examples/button-variants'
import BadgeDemo from '@/examples/badge-demo'
import SwitchDemo from '@/examples/switch-demo'
import ProgressVariants from '@/examples/progress-variants'
import CommandDemo from '@/examples/command-demo'

const features = [
  { icon: Palette, title: 'Five themes', body: 'Kerdos, Obsidian, Aurelius, Helios and Verdant. Each has light and dark variants driven by CSS variables.' },
  { icon: Moon, title: 'Dark mode first', body: 'A provider, a toggle and a pre-paint script. No flash of the wrong theme on server-rendered pages.' },
  { icon: ShieldCheck, title: 'Accessible', body: 'Radix UI primitives give you focus management, keyboard navigation and ARIA out of the box.' },
  { icon: Zap, title: 'Tailwind native', body: 'Plain utility classes and CVA variants. Override anything with className; conflicts resolve with tailwind-merge.' },
  { icon: Bot, title: 'Built for AI products', body: 'Chat, prompt input, streaming text and code blocks for the interfaces teams ship today.' },
  { icon: Sparkles, title: 'Typed end to end', body: 'Strict TypeScript, forwardRef on every component and exported variant helpers for extension.' },
]

export default function Home() {
  return (
    <div>
      <section className="mx-auto flex max-w-[980px] flex-col items-center gap-6 px-4 pb-10 pt-16 text-center md:pt-24">
        <Link href="/docs/components" className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm hover:bg-muted">
          <Badge className="px-1.5 py-0">New</Badge>
          {components.length} components and growing
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-7xl">
          The Advantage Stack
        </h1>
        <p className="max-w-[640px] text-balance text-lg text-muted-foreground md:text-xl">
          Accessible, themeable React components built on Radix UI and Tailwind CSS. UI for teams
          that ship the future.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button size="lg" asChild>
            <Link href="/docs">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/docs/components">Browse components</Link>
          </Button>
        </div>
        <div className="w-full max-w-md text-left">
          <InstallTabs commands={installCommands('@kerdosui/react')} />
        </div>
      </section>

      <section aria-label="Component previews" className="mx-auto max-w-[1400px] px-4 pb-16 md:px-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border bg-card/50 p-6">
            <CardDemo />
          </div>
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border bg-card/50 p-6">
            <div className="w-full max-w-xs space-y-6">
              <BadgeDemo />
              <SwitchDemo />
              <ProgressVariants />
            </div>
          </div>
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border bg-card/50 p-6 md:col-span-2 lg:col-span-1">
            <CommandDemo />
          </div>
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border bg-card/50 p-6">
            <TabsDemo />
          </div>
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border bg-card/50 p-6">
            <AlertVariants />
          </div>
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border bg-card/50 p-6">
            <ButtonVariants />
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-16 sm:grid-cols-2 md:px-6 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="space-y-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-[980px] flex-col items-center gap-4 px-4 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Start building</h2>
        <p className="text-muted-foreground">Start a new app with <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm">npx kerdos create</code>, or add one CSS import to an existing Tailwind CSS 4 project.</p>
        <Button size="lg" asChild>
          <Link href="/docs/installation">Read the installation guide</Link>
        </Button>
      </section>
    </div>
  )
}
