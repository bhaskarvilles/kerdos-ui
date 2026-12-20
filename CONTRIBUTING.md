# Contributing to Kerdos UI

Thank you for your interest in contributing to Kerdos UI! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, inclusive, and professional. We're building something great together.

## Getting Started

1. **Fork the repository**
   ```bash
   gh repo fork bhaskarvilles/kerdos-ui
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/kerdos-ui.git
   cd kerdos-ui
   ```

3. **Install dependencies**
   ```bash
   pnpm install
   ```

4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the project

```bash
# Start all packages in dev mode
pnpm dev

# Build all packages
pnpm build

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format
```

### Project Structure

- `packages/core/` - React components
- `packages/tokens/` - Design tokens
- `packages/cli/` - CLI tool
- `apps/docs/` - Documentation site

### Adding a New Component

1. Create component file in `packages/core/src/components/`
2. Export from `packages/core/src/components/index.ts`
3. Add CVA variants to `packages/core/src/lib/variants.ts` if needed
4. Write JSDoc comments for all props
5. Add examples in documentation

### Component Template

```tsx
/**
 * ComponentName Component
 * Brief description
 */

'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

export interface ComponentNameProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Prop description
   * @default defaultValue
   */
  propName?: string
}

/**
 * Component description with usage example
 *
 * @example
 * ```tsx
 * <ComponentName propName="value">
 *   Content
 * </ComponentName>
 * ```
 */
export const ComponentName = React.forwardRef<
  HTMLDivElement,
  ComponentNameProps
>(({ className, propName, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn('base-classes', className)}
      {...props}
    />
  )
})

ComponentName.displayName = 'ComponentName'
```

## Commit Guidelines

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new Button variant
fix: resolve Dialog close issue
docs: update theming guide
chore: update dependencies
```

## Pull Request Process

1. **Update documentation** if you're adding/changing features
2. **Add tests** for new functionality
3. **Run linting and tests** before submitting
4. **Write a clear PR description** explaining what and why
5. **Link related issues** using keywords (Fixes #123)

### PR Title Format

```
feat(button): add loading state
fix(dialog): prevent body scroll
docs(readme): update installation steps
```

## Testing

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

## Documentation

When adding or modifying components:

1. Update component JSDoc comments
2. Add usage examples
3. Document all props with types and defaults
4. Update the docs site if needed

## Questions?

- Open a [Discussion](https://github.com/bhaskarvilles/kerdos-ui/discussions)
- Join our [Discord](https://discord.gg/kerdosui)
- Check existing [Issues](https://github.com/bhaskarvilles/kerdos-ui/issues)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
