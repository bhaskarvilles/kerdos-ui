# Kerdos UI

<div align="center">
  <img src="./assets/brand/logo-full.svg" alt="Kerdos UI" width="300" />
  
  <p><strong>The Advantage Stack</strong></p>
  <p>UI for teams that ship the future</p>

  [![npm version](https://img.shields.io/npm/v/@kerdosui/react.svg)](https://www.npmjs.com/package/@kerdosui/react)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![GitHub stars](https://img.shields.io/github/stars/bhaskarvilles/kerdos-ui.svg)](https://github.com/bhaskarvilles/kerdos-ui/stargazers)
</div>

---

## What is Kerdos?

**Kerdos** (κέρδος) — ancient Greek for "gain, profit, advantage."

Because your team deserves one.

Kerdos UI is a production-grade React component library built on Radix UI primitives and Tailwind CSS. It's designed for modern AI companies and teams that need more than the basics — more components, better theming, superior developer experience, and components specifically built for AI-powered interfaces.

## ✨ Features

- 🎨 **5 Built-in Themes** — Kerdos, Obsidian, Aurelius, Helios, Verdant, switchable at runtime
- 🌓 **Light and Dark** — Every theme has both, with no flash on load (`ThemeScript`)
- ♿ **Accessible** — Built on Radix UI. Token contrast is unit-tested against WCAG AA, and the docs run axe checks in CI
- 🎭 **70+ Components** — From Button to DataTable, Calendar, Combobox, Carousel, Menubar, FileUpload and MultiSelect
- 🤖 **AI Components** — Conversation, Message, PromptInput, Reasoning, CodeBlock, Suggestion, TypewriterText
- 📊 **Charts and Blocks** — Recharts-based charts and full page layouts you can copy
- 🚀 **CLI** — Create a project, or copy components into an existing one as editable source
- 🌬️ **Tailwind CSS 4** — One CSS import, no config file

## 🚀 Quick Start

### New project

```bash
npx kerdos@latest create my-app
```

Pick Next.js, Vite, React Router or Astro. The CLI writes the project with Tailwind CSS 4 and the theme set up, installs it, and adds a few components to a starter page. Kerdos UI is a React library, so Vue, Svelte and Angular are not supported.

### Existing project: copy the source

```bash
npx kerdos@latest init
npx kerdos@latest add button card dialog
```

### Existing project: use the package

```bash
npm install @kerdosui/react
```

Add the styles to your global stylesheet, after Tailwind:

```css
@import 'tailwindcss';
@import '@kerdosui/react/css';
```

Then wrap your app and use the components:

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle, KerdosProvider, ThemeToggle } from '@kerdosui/react'

export function App() {
  return (
    <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
      <ThemeToggle />
      <Card>
        <CardHeader>
          <CardTitle>Welcome to Kerdos UI</CardTitle>
        </CardHeader>
        <CardContent>
          <Button>Get Started</Button>
        </CardContent>
      </Card>
    </KerdosProvider>
  )
}
```

Kerdos UI 0.10 and later need Tailwind CSS 4 and React 18 or 19. For Tailwind CSS 3, use version 0.9.

## 📦 Components

See the full list with live examples at **https://ui.kerdos.in/docs/components**.

## 🎨 Theming

Kerdos UI includes 5 themes:

| Theme | Description | Best For |
|-------|-------------|----------|
| **Kerdos** | Deep slate/indigo, sharp and clean | Default, professional apps |
| **Obsidian** | Pure black, high-contrast whites | Minimalist, editorial |
| **Aurelius** | Warm gold/amber tones, luxury feel | Premium, sophisticated |
| **Helios** | Electric cyan/teal, futuristic | Tech, AI products |
| **Verdant** | Emerald/sage, calm and focused | Productivity, wellness |

### Switch Themes

```tsx
import { useKerdosTheme, type ThemeName } from '@kerdosui/react'

function ThemeSwitcher() {
  const { theme, setTheme } = useKerdosTheme()
  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value as ThemeName)}>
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

// Apply to the root element
Object.entries(customTheme).forEach(([key, value]) => {
  document.documentElement.style.setProperty(key, value)
})
```

Or build one visually at https://ui.kerdos.in/themes.

## 📚 Documentation

Full documentation: **https://ui.kerdos.in**

- [Installation](https://ui.kerdos.in/docs/installation)
- [Theming](https://ui.kerdos.in/docs/theming)
- [Components](https://ui.kerdos.in/docs/components)
- [CLI](https://ui.kerdos.in/docs/cli)

## 🛠 CLI Commands

```bash
npx kerdos create my-app        # New project (next, vite, react-router or astro)
npx kerdos init                 # Set up Kerdos UI in an existing project
npx kerdos add button card      # Copy components and what they depend on
npx kerdos list                 # List everything in the registry
npx kerdos diff button          # Show how your copy differs from the registry
npx kerdos update button        # Replace your copy with the registry version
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
git clone https://github.com/bhaskarvilles/kerdos-ui.git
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

MIT © [Bhaskar Ram Alllam](https://github.com/bhaskarvilles)

---

<div align="center">
  <p><strong>Built with Kerdos UI?</strong></p>
  <p>Share your project with us! Tag <code>@kerdosui</code> or use <code>#kerdosui</code></p>
  <br />
  <p>
    <a href="https://github.com/bhaskarvilles/kerdos-ui">GitHub</a> •
    <a href="https://ui.kerdos.in">Documentation</a> •
    <a href="https://twitter.com/kerdosui">Twitter</a> •
    <a href="https://discord.gg/kerdosui">Discord</a>
  </p>
</div>
