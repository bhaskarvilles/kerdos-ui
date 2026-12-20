'use client'

import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  ThemeToggle,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Alert,
  AlertTitle,
  AlertDescription,
  Progress,
  Separator,
} from '@kerdosui/react'
import { Github, Sparkles, Zap, Palette, Code2, Package } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-primary">K</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">Kerdos UI</h1>
              <p className="text-xs text-muted-foreground">The Advantage Stack</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" asChild>
              <a href="https://github.com/bhaskarvilles/kerdos-ui" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-2" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <Badge className="mb-4">v0.1.0 — Now Available</Badge>
        <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          The Advantage Stack
        </h2>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          UI for teams that ship the future. Built on Radix UI and Tailwind CSS.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <Button size="lg">
            <Code2 className="mr-2 h-5 w-5" />
            Get Started
          </Button>
          <Button size="lg" variant="outline">
            <Package className="mr-2 h-5 w-5" />
            Browse Components
          </Button>
        </div>
        
        {/* Install Command */}
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-6">
            <code className="text-sm">npm install @kerdosui/react</code>
          </CardContent>
        </Card>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Why Kerdos UI?</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <Sparkles className="h-8 w-8 text-primary mb-2" />
              <CardTitle>60+ Components</CardTitle>
              <CardDescription>
                From basics to advanced. DataTable, RichTextEditor, CommandPalette, and more.
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <Palette className="h-8 w-8 text-primary mb-2" />
              <CardTitle>5 Built-in Themes</CardTitle>
              <CardDescription>
                Kerdos, Obsidian, Aurelius, Helios, Verdant. All with dark mode.
              </CardDescription>
            </CardHeader>
          </Card>
          
          <Card>
            <CardHeader>
              <Zap className="h-8 w-8 text-primary mb-2" />
              <CardTitle>AI-Ready</CardTitle>
              <CardDescription>
                Components designed for AI interfaces. ChatBubble, PromptInput, StreamingText.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Component Showcase */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Component Showcase</h3>
        
        <Tabs defaultValue="buttons" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>
          
          <TabsContent value="buttons" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Button Variants</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="cards" className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Default Card</CardTitle>
                  <CardDescription>Standard card with shadow</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This is a default card component with header and content.
                  </p>
                </CardContent>
              </Card>
              
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>Glass Card</CardTitle>
                  <CardDescription>Frosted glass effect</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This card has a glassmorphism effect with backdrop blur.
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="alerts" className="space-y-4">
            <Alert>
              <AlertTitle>Default Alert</AlertTitle>
              <AlertDescription>
                This is a default alert with informational content.
              </AlertDescription>
            </Alert>
            
            <Alert variant="destructive">
              <AlertTitle>Error Alert</AlertTitle>
              <AlertDescription>
                Something went wrong. Please try again.
              </AlertDescription>
            </Alert>
          </TabsContent>
          
          <TabsContent value="progress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Progress Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm mb-2">Default Progress</p>
                  <Progress value={60} />
                </div>
                <div>
                  <p className="text-sm mb-2">Success Progress</p>
                  <Progress value={80} variant="success" />
                </div>
                <div>
                  <p className="text-sm mb-2">Warning Progress</p>
                  <Progress value={40} variant="warning" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      <Separator className="my-16" />

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 text-center text-muted-foreground">
        <p className="mb-4">
          <strong>Kerdos</strong> (κέρδος) — ancient Greek for &ldquo;gain, profit, advantage&rdquo;
        </p>
        <p className="text-sm">
          Built with ❤️ by the Kerdos UI team • MIT License
        </p>
      </footer>
    </div>
  )
}
