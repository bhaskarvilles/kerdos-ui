'use client'
import * as React from 'react'
import { RotateCcw } from 'lucide-react'
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Chart,
  Checkbox,
  CopyButton,
  Input,
  Label,
  Message,
  MessageAvatar,
  MessageContent,
  Progress,
  Slider,
  StatCard,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ToggleGroup,
  ToggleGroupItem,
  colors,
  createKerdosTheme,
  hexToHsl,
  type ThemeName,
} from '@kerdosui/react'
import { cn } from '@/lib/utils'

type Mode = 'light' | 'dark'
type Token = 'primary' | 'background' | 'foreground' | 'accent'

const themeNames = Object.keys(colors) as ThemeName[]
const tokens: { key: Token; label: string }[] = [
  { key: 'primary', label: 'Primary' },
  { key: 'background', label: 'Background' },
  { key: 'foreground', label: 'Foreground' },
  { key: 'accent', label: 'Accent' },
]

/** "239 84% 67%" -> "#6366f1" */
function hslToHex(value: string): string | null {
  const m = /(-?[\d.]+)\s+([\d.]+)%\s+([\d.]+)%/.exec(value)
  if (!m) return null
  const h = Number(m[1])
  const s = Number(m[2]) / 100
  const l = Number(m[3]) / 100
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return l - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)))
  }
  const hex = (x: number) =>
    Math.round(255 * x)
      .toString(16)
      .padStart(2, '0')
  return `#${hex(f(0))}${hex(f(8))}${hex(f(4))}`
}

const chartData = [
  { m: 'Jan', a: 40, b: 24 },
  { m: 'Feb', a: 52, b: 30 },
  { m: 'Mar', a: 47, b: 38 },
  { m: 'Apr', a: 66, b: 41 },
  { m: 'May', a: 72, b: 52 },
]

export function ThemePlayground() {
  const [theme, setTheme] = React.useState<ThemeName>('kerdos')
  const [mode, setMode] = React.useState<Mode>('dark')
  const [radius, setRadius] = React.useState(0.5)
  const [overrides, setOverrides] = React.useState<Partial<Record<Token, string>>>({})
  const [computed, setComputed] = React.useState<Partial<Record<Token, string>>>({})
  const [tab, setTab] = React.useState<'css' | 'ts'>('css')
  const preview = React.useRef<HTMLDivElement>(null)

  // Read the colors the preview actually resolved to, to seed the pickers
  React.useLayoutEffect(() => {
    const el = preview.current
    if (!el) return
    const style = getComputedStyle(el)
    const next: Partial<Record<Token, string>> = {}
    for (const { key } of tokens) {
      const hex = hslToHex(style.getPropertyValue(`--${key}`))
      if (hex) next[key] = hex
    }
    setComputed(next)
  }, [theme, mode, overrides])

  const customized = Object.keys(overrides).length > 0 || radius !== 0.5
  const vars = React.useMemo(
    () => createKerdosTheme({ ...overrides, radius: `${radius}rem` }),
    [overrides, radius]
  )

  const cssText = React.useMemo(() => {
    const selector = [
      theme !== 'kerdos' ? `.theme-${theme}` : '',
      mode === 'dark' ? '.dark' : '',
    ].join('') || ':root'
    const lines = Object.entries(createKerdosTheme({ ...overrides, ...(radius !== 0.5 ? { radius: `${radius}rem` } : {}) }))
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n')
    return lines ? `${selector} {\n${lines}\n}` : `/* No changes yet. ${theme} ${mode} uses the built-in values. */`
  }, [theme, mode, overrides, radius])

  const tsText = React.useMemo(() => {
    const entries = [
      ...Object.entries(overrides).map(([k, v]) => `  ${k}: '${v}',`),
      ...(radius !== 0.5 ? [`  radius: '${radius}rem',`] : []),
    ]
    return `import { createKerdosTheme } from '@kerdosui/react'\n\nconst vars = createKerdosTheme({\n${entries.join('\n')}\n})\n\n<div style={vars as React.CSSProperties}>...</div>`
  }, [overrides, radius])

  const reset = () => {
    setOverrides({})
    setRadius(0.5)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-6">
        <section aria-labelledby="pg-theme" className="space-y-3">
          <h2 id="pg-theme" className="text-sm font-semibold">
            Theme
          </h2>
          <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Theme">
            {themeNames.map((name) => (
              <button
                key={name}
                role="radio"
                aria-checked={theme === name}
                onClick={() => setTheme(name)}
                className={cn(
                  'flex items-center gap-3 rounded-lg border p-2.5 text-left text-sm transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
                  theme === name && 'border-primary bg-accent'
                )}
              >
                <span className="flex overflow-hidden rounded-md border" aria-hidden="true">
                  {(['background', 'card', 'primary', 'accent'] as const).map((t) => (
                    <span key={t} className="h-6 w-5" style={{ background: colors[name][t] }} />
                  ))}
                </span>
                <span className="font-medium capitalize">{name}</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="pg-mode" className="space-y-3">
          <h2 id="pg-mode" className="text-sm font-semibold">
            Mode
          </h2>
          <ToggleGroup
            type="single"
            variant="outline"
            value={mode}
            onValueChange={(v) => v && setMode(v as Mode)}
            className="justify-start"
            aria-label="Mode"
          >
            <ToggleGroupItem value="light">Light</ToggleGroupItem>
            <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
          </ToggleGroup>
        </section>

        <section aria-labelledby="pg-colors" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 id="pg-colors" className="text-sm font-semibold">
              Colors
            </h2>
            <Button variant="ghost" size="sm" onClick={reset} disabled={!customized} className="h-7 gap-1 px-2 text-xs">
              <RotateCcw className="h-3 w-3" /> Reset
            </Button>
          </div>
          <div className="grid gap-3">
            {tokens.map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between gap-3">
                <Label htmlFor={`pg-${key}`} className="font-normal">
                  {label}
                </Label>
                <div className="flex items-center gap-2">
                  <code className="font-mono text-xs text-muted-foreground">{overrides[key] ?? computed[key] ?? ''}</code>
                  <input
                    id={`pg-${key}`}
                    type="color"
                    value={overrides[key] ?? computed[key] ?? '#000000'}
                    onChange={(e) => setOverrides((prev) => ({ ...prev, [key]: e.target.value }))}
                    className="h-8 w-10 cursor-pointer rounded-md border bg-transparent p-0.5"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="pg-radius" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 id="pg-radius" className="text-sm font-semibold">
              Radius
            </h2>
            <span className="font-mono text-xs text-muted-foreground">{radius}rem</span>
          </div>
          <Slider min={0} max={1.5} step={0.125} value={[radius]} onValueChange={([v]) => setRadius(v)} aria-label="Radius" />
        </section>
      </div>

      <div className="min-w-0 space-y-6">
        <div
          ref={preview}
          data-testid="theme-preview"
          className={cn('rounded-xl border bg-background p-4 text-foreground md:p-6', mode, theme !== 'kerdos' && `theme-${theme}`)}
          style={vars as React.CSSProperties}
        >
          <div className="grid gap-4 xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Create project</CardTitle>
                <CardDescription>Deploy your new project in one click.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="pg-name">Name</Label>
                  <Input id="pg-name" placeholder="Name of your project" />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox id="pg-check" defaultChecked />
                  <Label htmlFor="pg-check" className="font-normal">
                    Enable analytics
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="pg-switch" defaultChecked />
                  <Label htmlFor="pg-switch" className="font-normal">
                    Public
                  </Label>
                </div>
              </CardContent>
              <CardFooter className="justify-between">
                <Button variant="outline">Cancel</Button>
                <Button>Deploy</Button>
              </CardFooter>
            </Card>

            <div className="space-y-4">
              <StatCard title="Revenue" value="$45,231" change={20.1} changeLabel="vs last month" sparkline={[12, 14, 13, 18, 20, 24, 26]} />
              <div className="flex flex-wrap gap-2">
                <Button size="sm">Primary</Button>
                <Button size="sm" variant="secondary">
                  Secondary
                </Button>
                <Button size="sm" variant="outline">
                  Outline
                </Button>
                <Button size="sm" variant="ghost">
                  Ghost
                </Button>
                <Button size="sm" variant="destructive">
                  Delete
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Error</Badge>
              </div>
              <Progress value={64} aria-label="Progress" />
            </div>

            <Alert className="xl:col-span-2">
              <AlertTitle>Heads up</AlertTitle>
              <AlertDescription>Every color here comes from CSS variables, so the whole page follows your choices.</AlertDescription>
            </Alert>

            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle>Traffic</CardTitle>
              </CardHeader>
              <CardContent>
                <Chart
                  type="area"
                  height={180}
                  data={chartData}
                  xKey="m"
                  label="Traffic by month"
                  series={[
                    { key: 'a', label: 'Visits' },
                    { key: 'b', label: 'Signups' },
                  ]}
                />
              </CardContent>
            </Card>

            <Tabs defaultValue="chat" className="xl:col-span-2">
              <TabsList>
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="people">People</TabsTrigger>
              </TabsList>
              <TabsContent value="chat">
                <Message from="user">
                  <MessageContent>Can I customize the theme?</MessageContent>
                </Message>
                <Message from="assistant">
                  <MessageAvatar name="Kerdos" />
                  <MessageContent>Yes. Change any token and the whole interface updates.</MessageContent>
                </Message>
              </TabsContent>
              <TabsContent value="people">
                <div className="flex gap-2 pt-2">
                  {['AL', 'GH', 'KU'].map((n) => (
                    <Avatar key={n}>
                      <AvatarFallback>{n}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <section aria-labelledby="pg-export" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="pg-export" className="text-sm font-semibold">
              Export
            </h2>
            <ToggleGroup type="single" variant="outline" size="sm" value={tab} onValueChange={(v) => v && setTab(v as 'css' | 'ts')} aria-label="Format">
              <ToggleGroupItem value="css">CSS</ToggleGroupItem>
              <ToggleGroupItem value="ts">TypeScript</ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-card">
            <pre className="overflow-x-auto p-4 pr-12 font-mono text-[0.8125rem] leading-6" aria-label={tab === 'css' ? 'CSS' : 'TypeScript'}>
              <code>{tab === 'css' ? cssText : tsText}</code>
            </pre>
            <CopyButton value={tab === 'css' ? cssText : tsText} className="absolute right-2 top-2 h-8 w-8" />
          </div>
          <p className="text-sm text-muted-foreground">
            Colors are stored as HSL channels, for example <code className="font-mono text-xs">{hexToHsl('#6366f1')}</code>, so
            opacity utilities like <code className="font-mono text-xs">bg-primary/50</code> keep working. Paste the CSS into your
            global stylesheet, or apply the TypeScript result as inline style.
          </p>
        </section>
      </div>
    </div>
  )
}
