# Changelog

All notable changes to Kerdos UI will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.11.0] - 2026-12-26
### Added
- AI elements: `Tool` (tool calls with status, arguments and result), `Plan` (a checklist with "2 of 5" progress), `ChainOfThought`, `Sources` and `InlineCitation`, `Confirmation` (approve or reject an agent action), `TokenUsage` (context window ring, breakdown and cost), `ModelSelector` (searchable, grouped by provider), `Terminal` (ANSI colors, auto-scroll, copy, clear), `Attachment`, `Checkpoint` and `Shimmer`
- `TreeView`: the WAI-ARIA tree pattern with roving focus, arrow keys, Home/End, `*`, type-ahead, and none, single or multiple selection (Space, Shift ranges, Ctrl+A), controlled or uncontrolled
- `FileTree`: a file explorer on `TreeView` with path ids, folders first and file-type icons
- Helpers: `parseAnsi`, `stripAnsi`, `formatToolValue`, `formatTokens`, `sourceHost`, `flattenTree`, `toTreeNodes`, `fileIcon`
- Docs pages, examples and registry items for all 14, 29 unit tests, 6 Playwright flows, and axe checks on every new page in light and dark
### Notes
- `InlineCitation` uses a popover rather than a hover card, so citations open from the keyboard and on touch screens.
- `Confirmation` keeps its status message in the page and moves focus to it after a decision, because the buttons it replaces are removed.
- `TreeView` renders one flat list with `aria-level`, `aria-posinset` and `aria-setsize`, so each item's accessible name is only its own label.
## [0.10.0] - 2026-12-26
### Breaking
- Kerdos UI now targets Tailwind CSS 4. The Tailwind preset (`@kerdosui/tokens/tailwind`, `@kerdosui/react/tailwind`) is gone, along with `tailwind.config.js` setup. Projects on Tailwind CSS 3 can stay on 0.9.
- Package users: replace the preset and `@tailwind` directives with two imports in your global CSS: `@import 'tailwindcss';` then `@import '@kerdosui/react/css';`. `@kerdosui/react/css` is now the full Tailwind 4 theme plus an `@source` for the bundle, not just the variables.
- CLI users: run `npx @tailwindcss/upgrade`, change `@import '@kerdosui/tokens/css'` to `@import '@kerdosui/tokens/theme.css'` after `@import 'tailwindcss'` (or rerun `kerdos init --force`), then `kerdos update` to get the Tailwind 4 class names.
- Component classes use Tailwind 4 names: `shadow-xs`/`shadow-sm` for the old `shadow-sm`/`shadow`, `outline-hidden` for `outline-none`, and `rounded-sm` for bare `rounded`. Rendering matches 0.9: screenshots of all 79 docs pages in light and dark were compared pixel by pixel.
- `tailwind-merge` 3 and `lucide-react` 1.x replace `tailwind-merge` 2 and `lucide-react` 0.309.
### Added
- `kerdos create [dir]`: writes a starter project for Next.js, Vite, React Router or Astro with Tailwind CSS 4, the `@/*` alias and `KerdosProvider` wired in, installs it in one step, and adds a starter page built from Kerdos components. `--template`, `--pm`, `--yes` and `--no-install` are supported. Vue, Svelte, Angular and other non-React frameworks get a clear error.
- `kerdos init` in an empty folder offers to create a project (`--template` picks one).
- `@kerdosui/tokens/theme.css`: the Tailwind 4 theme on its own, for CLI projects.
- React 19 support: peer ranges now allow React 18 and 19, and every starter builds and type-checks with React 19.
- `kerdos add` warns when the project still uses Tailwind CSS 3.
- The CLI detects Astro and React Router framework mode, and puts React Router files in `app/`.
### Fixed
- `ThemeToggle` and `toggleMode()` did nothing on the first click in `system` mode on a light system; the toggle now flips the mode you see.
- Nested `.dark` or `.light` regions use their own border color.
- Docs: the mono font in code samples was the system font instead of Geist Mono.
## [0.9.0] - 2026-12-26
### Added
- 12 new components: `ButtonGroup`, `InputGroup`, `InputOTP`, `Field`, `Empty`, `Item`, `NativeSelect`, `Combobox`, `Carousel` (with `CarouselDots`), `Resizable`, `Menubar` and `NavigationMenu`
- New dependencies in `@kerdosui/react`: `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `embla-carousel-react`, `react-resizable-panels` (v2)
- Docs pages, examples, registry items, unit tests and Playwright/axe checks for all 12
### Notes
- `Item` and `ItemGroup` carry no ARIA roles by default. Pass `role="list"` / `role="listitem"` when you need list semantics.
## [0.8.0] - 2026-12-25

### Added
- `MultiSelect`: searchable, grouped, chip display, `maxCount` collapse, clear button, and async search through `onSearchChange` (chip labels survive changing results)
- `FileUpload`: drag and drop, picker, `accept`/`maxSize`/`maxFiles` validation with reasons, image previews, per-file progress through an `upload` callback with abort and retry; `matchesAccept` and `validateFile` helpers
- `DataTable` server mode: pass `server={{ state, onStateChange, rowCount, loading }}` to do paging, sorting and filtering on your server, with a debounced filter box
- Playwright smoke tests (every component page, search, theming, blocks, registry) and axe accessibility checks on 12 pages in light and dark, run in CI
- A unit test that checks WCAG AA contrast for 15 token pairs in all five themes, in light and dark

### Fixed
- `Progress` never passed `value` to its root, so screen readers announced every progress bar as indeterminate
- `Slider` thumbs had no accessible name; `aria-label` now reaches each thumb ("minimum" and "maximum" for ranges)
- `Chart`'s hidden data table could create a phantom scroll area; it is now clipped by a `div`
- `CommandSeparator` no longer puts `role="separator"` inside the listbox, which is invalid ARIA
- `Calendar` day labels contain the visible day number ("March 14, 2026"), and days from neighbouring months are readable
- `FileUpload` drop zone is named by its full content
- Alert, StatCard and Timeline status text meets 4.5:1 contrast in light and dark
- Light-theme primaries (indigo, bronze, teal, emerald), `destructive` in all themes, and `muted-foreground` in several themes now meet AA contrast. Primary and destructive colors change slightly.
- Menu shortcuts use the highlighted item's text color

## [0.7.1] - 2026-12-25

### Added
- `kerdos` on npm, the short name for `@kerdosui/cli`. `npx kerdos add button` runs the same CLI. Both packages are released together at the same version.

## [0.7.0] - 2026-12-25

### Added
- `Form` parts for react-hook-form (`Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `useFormField`) with linked labels, descriptions and `role="alert"` errors
- `DataTable` built on TanStack Table v8: sorting, column filter, pagination, row selection, column visibility, plus `DataTableColumnHeader` and `createSelectColumn`
- `Calendar` (react-day-picker v9) and `DatePicker`
- `Stepper` (horizontal and vertical, optional click to jump) and `Timeline`
- Docs pages and examples for all of them, including a Form example that validates with Zod
- A `type-check` script for the docs app, so examples are type-checked in CI

### Fixed
- `DatePicker` now honours `calendarProps.defaultMonth`

## [0.6.0] - 2026-12-22

### Added
- Chart components: `Chart` (line, area and bar, stacked or grouped, with tooltip, legend and a data table for screen readers), `Sparkline` and `StatCard`, plus the `chart-utils` helpers (`niceTicks`, `smoothPath`, `formatCompact` and more)
- Chart palette variables `--chart-2` to `--chart-5` in `@kerdosui/tokens`
- Blocks: Dashboard, AI chat, Settings, Pricing and Login, at https://ui.kerdos.in/blocks. Install one with `kerdos add <block>`; the CLI writes it to a `blocks` folder with every component it uses
- Theme playground at https://ui.kerdos.in/themes: pick a theme and mode, edit colors and radius live, export CSS or TypeScript
- `ThemeName` is re-exported from `@kerdosui/react`'s theme module for copy-in projects

### Fixed
- A light region now works inside a dark page: the light palette also matches `.light`

## [0.5.0] - 2026-12-22

### Added
- `@kerdosui/cli`: `kerdos init`, `add`, `list`, `diff` and `update` copy components into a project as source, install their npm packages and keep track of local edits
- Component registry served at https://ui.kerdos.in/r, generated from the library source
- CLI reference page and a CLI install tab on every component page
- Tailwind preset in `@kerdosui/tokens/tailwind` (still available as `@kerdosui/react/tailwind`)

## [0.4.0] - 2026-12-22

### Added
- AI components: `Message`, `MessageAvatar`, `TypingIndicator`, `Conversation` (sticks to the latest message, with a scroll button), `PromptInput` (auto-growing textarea, Enter to send, stop button, token counter), `TypewriterText` and the `useTypewriter` hook, `CodeBlock` (language or filename header, line numbers, highlighted lines, copy button, optional pre-highlighted HTML), `Reasoning`, `Suggestion`
- A composed Chat example in the docs
- 27 tests for the AI components

## [0.3.0] - 2026-12-22

### Added
- 21 components: Accordion, Alert Dialog, Aspect Ratio, Breadcrumb, Collapsible, Context Menu, Drawer, Dropdown Menu, Hover Card, Kbd, Pagination, Popover, Radio Group, Scroll Area, Select, Sheet, Slider, Sonner (`Toaster`, `toast`), Table, Toggle, Toggle Group
- `@kerdosui/react/server` entry with `cn`, variants and token helpers that server components can call
- Tests for the new components

### Changed
- Docs search matches substrings and ranks prefix matches first
- The docs theme picker uses the Select component

## [0.2.0] - 2026-12-22

### Added
- `Command` and `CommandDialog` (cmdk) components
- Tailwind preset at `@kerdosui/react/tailwind`
- `popover` and `popover-foreground` color tokens
- `ThemeScript` to apply the saved theme before first paint
- `hexToHsl` and a corrected `createKerdosTheme` in `@kerdosui/tokens`
- Documentation site at https://ui.kerdos.in with live previews for every component

### Fixed
- Theme colors are stored as HSL channels so opacity utilities work
- `Button` with `asChild` no longer throws
- `forwardRef` on Badge, Skeleton, Spinner, CopyButton and ThemeToggle
- Theme CSS is exported from `@kerdosui/react/css`

## [Unreleased]

## [0.1.0] - 2026-05-14

### Added

#### Foundation Components
- **Button** - Versatile button with 6 variants (default, secondary, outline, ghost, destructive, link) and 4 sizes
- **Badge** - Status indicators with 4 variants
- **Card** - Container component with Header, Title, Description, Content, and Footer sub-components
- **Input** - Text input with ghost variant
- **Textarea** - Multi-line text input
- **Label** - Form label with accessibility support
- **Checkbox** - Checkbox with indeterminate state
- **Switch** - Toggle switch for boolean states
- **Progress** - Progress bar with success, warning, and destructive variants
- **Separator** - Visual divider (horizontal/vertical)
- **Skeleton** - Loading placeholder with pulse animation
- **Spinner** - Loading spinner with 4 sizes
- **Alert** - Contextual feedback with Title and Description sub-components
- **Avatar** - User profile image with Image and Fallback sub-components
- **Dialog** - Modal dialog with Header, Title, Description, Content, and Footer
- **Tabs** - Tabbed interface with List, Trigger, and Content
- **Tooltip** - Contextual information on hover

#### Advanced Components
- **ThemeToggle** - Animated light/dark mode toggle button
- **CopyButton** - Clipboard copy with visual feedback

#### Theming System
- **KerdosProvider** - Global theme context provider
- **useKerdosTheme** - Hook for theme access and control
- **5 Built-in Themes**:
  - Kerdos (default) - Deep slate/indigo
  - Obsidian - Pure black, high-contrast
  - Aurelius - Warm gold/amber
  - Helios - Electric cyan/teal
  - Verdant - Emerald/sage
- **Dark Mode** - All themes support light/dark modes
- **createKerdosTheme** - Utility for custom theme creation

#### Utilities & Hooks
- **cn()** - Tailwind class merger with conflict resolution
- **useClipboard** - Clipboard operations with timeout
- **useDebounce** - Value debouncing
- **useMediaQuery** - Responsive media query matching
- **useMounted** - Component mount state
- **useToggle** - Boolean state management
- 20+ utility functions (formatBytes, formatNumber, clamp, etc.)

#### Design Tokens
- Complete CSS custom properties system
- Color tokens for all themes
- Spacing, radius, font size, shadow, and z-index scales
- TypeScript types for all tokens

#### Documentation
- Next.js documentation site with component showcase
- Interactive theme switcher
- Component examples and variants
- Responsive design

#### Infrastructure
- Turborepo monorepo setup
- pnpm workspace configuration
- GitHub Actions CI/CD
- Automated GitHub Pages deployment
- Automated npm publishing
- Changesets for version management
- ESLint and Prettier configuration

#### Brand Assets
- Hexagonal K logo mark
- Full logo with wordmark
- Dark mode logo variant
- Favicon
- Open Graph image

### Documentation
- Comprehensive README with feature comparison
- Setup guide (SETUP.md)
- Contributing guidelines (CONTRIBUTING.md)
- MIT License

[unreleased]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.8.0...HEAD
[0.11.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.7.1...v0.8.0
[0.7.1]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/bhaskarvilles/kerdos-ui/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/bhaskarvilles/kerdos-ui/releases/tag/v0.1.0
