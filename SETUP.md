# Kerdos UI Setup Guide

This guide will help you get Kerdos UI up and running locally.

## Prerequisites

- **Node.js** 18+ 
- **pnpm** 8+ (install with `npm install -g pnpm`)
- **Git**

## Initial Setup

### 1. Install Dependencies

```bash
pnpm install
```

This will install all dependencies for all packages in the monorepo.

### 2. Build Packages

```bash
pnpm build
```

This builds:
- `@kerdosui/tokens` - Design tokens
- `@kerdosui/react` - Component library
- `docs` - Documentation site

### 3. Start Development

```bash
# Start all packages in watch mode
pnpm dev
```

This will:
- Watch and rebuild `@kerdosui/tokens` on changes
- Watch and rebuild `@kerdosui/react` on changes
- Start Next.js dev server for docs at http://localhost:3000

## Project Structure

```
kerdos-ui/
├── packages/
│   ├── core/              # @kerdosui/react
│   │   ├── src/
│   │   │   ├── components/  # All React components
│   │   │   ├── hooks/       # Custom React hooks
│   │   │   ├── lib/         # Utilities and context
│   │   │   └── index.ts     # Main export
│   │   ├── package.json
│   │   └── tsup.config.ts
│   │
│   └── tokens/            # @kerdosui/tokens
│       ├── src/
│       │   ├── tokens.css   # CSS custom properties
│       │   └── index.ts     # Token exports
│       └── package.json
│
├── apps/
│   └── docs/              # Documentation site
│       ├── src/
│       │   └── app/
│       │       ├── page.tsx      # Homepage
│       │       ├── layout.tsx    # Root layout
│       │       └── globals.css   # Global styles
│       ├── next.config.js
│       └── package.json
│
├── assets/
│   └── brand/             # Logo and brand assets
│
└── .github/
    └── workflows/         # CI/CD pipelines
```

## Development Workflow

### Adding a New Component

1. Create component file in `packages/core/src/components/`:

```tsx
// packages/core/src/components/my-component.tsx
'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

export interface MyComponentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline'
}

export const MyComponent = React.forwardRef<HTMLDivElement, MyComponentProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('base-classes', className)}
        {...props}
      />
    )
  }
)

MyComponent.displayName = 'MyComponent'
```

2. Export from `packages/core/src/components/index.ts`:

```ts
export * from './my-component'
```

3. The component is now available:

```tsx
import { MyComponent } from '@kerdosui/react'
```

### Testing Components in Docs

The docs site imports from `@kerdosui/react` via workspace protocol, so changes to components are reflected immediately (with hot reload).

Edit `apps/docs/src/app/page.tsx` to showcase your component.

### Building for Production

```bash
# Build all packages
pnpm build

# Build specific package
pnpm build --filter=@kerdosui/react
```

## Deployment

### GitHub Pages (Documentation)

1. Push to `main` branch
2. GitHub Actions automatically builds and deploys to GitHub Pages
3. Site available at: `https://yourusername.github.io/kerdos-ui`

**Setup Required:**
- Enable GitHub Pages in repo settings
- Set source to "GitHub Actions"

### npm (Package Publishing)

1. Create a release on GitHub with tag `v0.1.0`
2. GitHub Actions automatically publishes to npm

**Setup Required:**
- Add `NPM_TOKEN` secret to GitHub repo
- Get token from https://www.npmjs.com/settings/tokens

## Common Commands

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Start development mode
pnpm dev

# Lint code
pnpm lint

# Format code
pnpm format

# Type check
pnpm type-check

# Run tests (when added)
pnpm test

# Create a changeset (for versioning)
pnpm changeset

# Version packages
pnpm version-packages

# Publish to npm
pnpm release
```

## Troubleshooting

### Build Errors

If you get build errors:

```bash
# Clean all build artifacts
rm -rf packages/*/dist apps/*/out apps/*/.next

# Reinstall dependencies
rm -rf node_modules packages/*/node_modules apps/*/node_modules
pnpm install

# Rebuild
pnpm build
```

### Type Errors

Make sure you've built the packages first:

```bash
pnpm build --filter=@kerdosui/tokens --filter=@kerdosui/react
```

### Hot Reload Not Working

Restart the dev server:

```bash
# Kill all processes
# Then restart
pnpm dev
```

## Next Steps

1. **Add More Components** - See `kerdos-ui.md` for the full component list
2. **Improve Documentation** - Add component pages to docs site
3. **Add Tests** - Set up Vitest and Testing Library
4. **Build CLI** - Create the `kerdos` CLI tool in `packages/cli/`

## Resources

- [Radix UI Documentation](https://www.radix-ui.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [CVA Documentation](https://cva.style/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)

## Getting Help

- Open an issue on GitHub
- Check existing issues and discussions
- Read the contributing guide in `CONTRIBUTING.md`
