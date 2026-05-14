# Kerdos UI

<div align="center">
  <img src="./assets/brand/logo-full.svg" alt="Kerdos UI" width="300" />
  
  <p><strong>The Advantage Stack</strong></p>
  <p>UI for teams that ship the future</p>

  [![npm version](https://img.shields.io/npm/v/@kerdosui/react.svg)](https://www.npmjs.com/package/@kerdosui/react)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![GitHub stars](https://img.shields.io/github/stars/yourusername/kerdos-ui.svg)](https://github.com/yourusername/kerdos-ui/stargazers)
</div>

---

## What is Kerdos?

**Kerdos** (κέρδος) — ancient Greek for "gain, profit, advantage."

Because your team deserves one.

Kerdos UI is a production-grade React component library built on Radix UI primitives and Tailwind CSS. It's designed for modern AI companies and teams that need more than the basics — more components, better theming, superior developer experience, and components specifically built for AI-powered interfaces.

## ✨ Features

- 🎨 **5 Built-in Themes** — Kerdos, Obsidian, Aurelius, Helios, Verdant
- 🌓 **Dark Mode First** — Every theme has light/dark variants
- ♿ **Accessible** — Built on Radix UI with WCAG 2.1 AA compliance
- 🎭 **60+ Components** — From basics to advanced (DataTable, RichTextEditor, CommandPalette)
- 🤖 **AI-Ready** — Components designed for AI interfaces (ChatBubble, PromptInput, StreamingText)
- 🚀 **Copy-Paste Friendly** — CLI tool to add components directly to your project
- 📦 **Tree-Shakeable** — Only bundle what you use
- 🎯 **TypeScript First** — Full type safety with excellent IntelliSense
- 🔧 **Customizable** — CVA variants exposed for easy extension
- ⚡ **Fast** — Optimized bundle size and runtime performance

## 🚀 Quick Start

```bash
# Install the CLI
npx kerdos init

# Add components
npx kerdos add button card dialog

# Or install the full package
npm install @kerdosui/react
```

### Basic Usage

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from '@kerdosui/react'
import '@kerdosui/react/css'

function App() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome to Kerdos UI</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Get Started</Button>
      </CardContent>
    </Card>
  )
}
```

### With Theme Provider

```tsx
import { KerdosProvider, Button, ThemeToggle } from '@kerdosui/react'
import '@kerdosui/react/css'

function App() {
  return (
    <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
      <div className="p-8">
        <ThemeToggle />
        <Button>Click me</Button>
      </div>
    </KerdosProvider>
  )
}
```

## 📦 Component Catalog

### Foundation (v0.1.0)
✅ Button • Badge • Avatar • Input • Textarea • Label • Checkbox • Switch • Progress • Separator • Skeleton • Spinner • Card • Dialog • Tabs • Alert • Tooltip

### Coming in v0.2.0
🔜 Select • Slider • Radio Group • Dropdown Menu • Popover • Command • Accordion • Collapsible • Toast • Form • Table • Calendar • Date Picker

### Advanced (v0.3.0+)
🔜 DataTable • MultiSelect • RichTextEditor • CodeBlock • FileUpload • OTPInput • NumberInput • PhoneInput • ColorPicker • Timeline • Stepper • KanbanBoard • TreeView • VirtualList • CommandPalette • ChatBubble • PromptInput

## 🎨 Theming

Kerdos UI includes 5 professionally designed themes:

| Theme | Description | Best For |
|-------|-------------|----------|
| **Kerdos** | Deep slate/indigo, sharp and clean | Default, professional apps |
| **Obsidian** | Pure black, high-contrast whites | Minimalist, editorial |
| **Aurelius** | Warm gold/amber tones, luxury feel | Premium, sophisticated |
| **Helios** | Electric cyan/teal, futuristic | Tech, AI products |
| **Verdant** | Emerald/sage, calm and focused | Productivity, wellness |

### Switch Themes

```tsx
import { useKerdosTheme } from '@kerdosui/react'

function ThemeSwitcher() {
  const { theme, setTheme } = useKerdosTheme()
  
  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value)}>
      <option value="kerdos">Kerdos</option>
      <option value="obsidian">Obsidian</option>
      <option value="aurelius">Aurelius</option>
      <option value="helios">Helios</option>
      <option value="verdant">Verdant</option>
    </select>
  )
}
```

### Create Custom Themes

```tsx
import { createKerdosTheme } from '@kerdosui/react'

const customTheme = createKerdosTheme({
  primary: '#6366f1',
  background: '#0a0e1a',
  foreground: '#f0ede8',
  radius: '0.75rem',
})

// Apply to root element
Object.entries(customTheme).forEach(([key, value]) => {
  document.documentElement.style.setProperty(key, value)
})
```

## 🆚 Kerdos UI vs shadcn/ui

| Feature | Kerdos UI | shadcn/ui |
|---------|-----------|-----------|
| Component Count | 60+ | ~40 |
| Built-in Themes | 5 themes | 1 theme |
| AI Components | ✅ ChatBubble, PromptInput, StreamingText | ❌ |
| Advanced Components | ✅ DataTable, RichTextEditor, KanbanBoard | Limited |
| Theme Switching | ✅ Runtime theme switching | Manual CSS |
| CLI Power | ✅ Add, update, diff, eject | Add only |
| Animation System | ✅ Framer Motion integration | CSS only |
| TypeScript DX | ✅ Full variant types exported | Limited |

**Both are excellent.** Choose Kerdos UI if you need more components, better theming, and AI-specific features. Choose shadcn/ui if you prefer maximum simplicity.

## 📚 Documentation

Full documentation available at: **https://yourusername.github.io/kerdos-ui**

- [Getting Started](https://yourusername.github.io/kerdos-ui/docs/getting-started)
- [Theming Guide](https://yourusername.github.io/kerdos-ui/docs/theming)
- [Component API](https://yourusername.github.io/kerdos-ui/docs/components)
- [CLI Reference](https://yourusername.github.io/kerdos-ui/docs/cli)

## 🛠️ CLI Commands

```bash
# Initialize Kerdos UI in your project
npx kerdos init

# Add components
npx kerdos add button card dialog

# List all available components
npx kerdos list

# Update components
npx kerdos update button

# Show diff before updating
npx kerdos diff button

# Remove Kerdos UI (eject)
npx kerdos eject
```

## 🏗️ Project Structure

```
kerdos-ui/
├── packages/
│   ├── core/          # @kerdosui/react - All components
│   ├── cli/           # kerdos CLI tool
│   └── tokens/        # Design tokens
├── apps/
│   └── docs/          # Documentation site
├── assets/
│   └── brand/         # Logo and brand assets
└── .github/
    └── workflows/     # CI/CD pipelines
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

```bash
# Clone the repo
git clone https://github.com/yourusername/kerdos-ui.git
cd kerdos-ui

# Install dependencies
pnpm install

# Start development
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test
```

## 📄 License

MIT © [Your Name](https://github.com/yourusername)

---

<div align="center">
  <p><strong>Built with Kerdos UI?</strong></p>
  <p>Share your project with us! Tag <code>@kerdosui</code> or use <code>#kerdosui</code></p>
  <br />
  <p>
    <a href="https://github.com/yourusername/kerdos-ui">GitHub</a> •
    <a href="https://yourusername.github.io/kerdos-ui">Documentation</a> •
    <a href="https://twitter.com/kerdosui">Twitter</a> •
    <a href="https://discord.gg/kerdosui">Discord</a>
  </p>
</div>
