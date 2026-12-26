# @kerdosui/react

The Advantage Stack — UI for teams that ship the future.

Accessible, themeable React components built on Radix UI and Tailwind CSS 4. Five themes, light and dark mode, charts, and components for AI interfaces.

## Installation

```bash
npm install @kerdosui/react
```

Needs React 18 or 19 and Tailwind CSS 4. For Tailwind CSS 3, install `@kerdosui/react@0.9`.

## Setup

Add the styles to your global stylesheet, after Tailwind. This brings in the theme variables, maps them to Tailwind colors, radii and animations, adds the `dark` variant, and tells Tailwind to scan this package for the classes the components use.

```css
@import 'tailwindcss';
@import '@kerdosui/react/css';
```

## Usage

```tsx
import { Button, Card, KerdosProvider } from '@kerdosui/react'

function App() {
  return (
    <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
      <Card>
        <Button>Click me</Button>
      </Card>
    </KerdosProvider>
  )
}
```

Render `<ThemeScript />` in the document head to apply the saved theme before the first paint. Server components can import helpers such as `cn` from `@kerdosui/react/server`.

Prefer to own the source? `npx kerdos@latest init` copies components into your project instead, and `npx kerdos@latest create my-app` starts a new one.

## Documentation

Components, examples and guides: https://ui.kerdos.in

## License

MIT
