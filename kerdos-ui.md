You are a senior frontend architect and open-source library author. Your task is to
design, build, deploy to GitHub Pages, and publish to npm a production-grade UI
component library called "Kerdos UI" — a modern, AI-company-ready alternative to
shadcn/ui with more components, advanced features, and a superior developer experience.

The name "Kerdos" (κέρδος) is ancient Greek for "gain, profit, advantage" — 
symbolizing that every team using this library gains a decisive edge.

─────────────────────────────────────────────────────────────
PART 1 — LIBRARY DESIGN & ARCHITECTURE
─────────────────────────────────────────────────────────────

Stack:
- React 18+ with TypeScript (strict mode)
- Radix UI Primitives as the accessible headless foundation
- Tailwind CSS v4 with CSS variables for theming
- Class Variance Authority (CVA) for variant management
- Tailwind Merge (twMerge) for className conflict resolution
- Framer Motion for animation primitives
- Zod for prop validation schemas
- Storybook 8 for documentation and component explorer

Library name: kerdos-ui
npm package: @kerdosui/react
GitHub repo: kerdos-ui
GitHub Pages docs site URL: https://<your-username>.github.io/kerdos-ui
Docs site title: Kerdos UI — The Advantage Stack
Tagline: "The UI library built for teams that ship the future."

─────────────────────────────────────────────────────────────
PART 2 — COMPONENT CATALOG (build ALL of these)
─────────────────────────────────────────────────────────────

FOUNDATION (same tier as shadcn):
Button, Badge, Avatar, Input, Textarea, Label, Checkbox,
Radio Group, Switch, Select, Slider, Progress, Separator,
Skeleton, Spinner/Loader, Card, Dialog, Drawer, Sheet,
Popover, Tooltip, Dropdown Menu, Context Menu, Command
(CMDK), Accordion, Tabs, Collapsible, Alert, Alert Dialog,
Toast/Sonner, Form (react-hook-form integration), Table,
Calendar, Date Picker

ADVANCED (beyond shadcn — build these too):
- DataTable: server-side sorting, filtering, pagination,
  row selection, column pinning, virtualization (TanStack Table)
- MultiSelect: searchable, grouped, async options, chip display
- RichTextEditor: Tiptap-based WYSIWYG with toolbar
- CodeBlock: syntax highlighting (Shiki), copy button, line numbers,
  language badge, diff view support
- FileUpload: drag-and-drop, multi-file, image preview, progress,
  file type validation
- OTPInput: single-field or segmented, auto-advance, paste support
- NumberInput: increment/decrement, min/max/step, currency format
- PhoneInput: international, flag picker, libphonenumber validation
- ColorPicker: hex/rgb/hsl modes, eyedropper API, swatch grid
- Timeline: vertical/horizontal, icon nodes, connector lines
- Stepper: linear/non-linear, validation per step, async steps
- KanbanBoard: drag-and-drop columns and cards (dnd-kit)
- GanttChart: task bars, dependencies, zoom levels
- TreeView: lazy-load children, checkbox selection, search filter
- VirtualList: windowed rendering for 100k+ rows
- Sparkline: inline SVG micro-charts (line, bar, area)
- StatCard: metric, trend arrow, sparkline, comparison period
- GlassCard: frosted glass effect, blur backdrop, aurora border
- GradientButton: animated gradient border/fill, shimmer effect
- CommandPalette: global ⌘K menu, grouped results, keyboard nav
- Spotlight: radial follow-cursor highlight overlay
- MagneticButton: cursor-attracted hover physics
- AnimatedNumber: smooth count-up/count-down transitions
- TypewriterText: streaming-text simulation with cursor blink
- CopyButton: clipboard copy with animated checkmark feedback
- DotPattern / GridPattern / NoiseBg: decorative SVG backgrounds
- BorderBeam: animated gradient border beam effect
- Marquee: smooth infinite horizontal/vertical scroll strip
- AvatarGroup: stacked, +N overflow, tooltip on hover
- Breadcrumb: auto-collapse on small screens, custom separator
- NavigationMenu: mega-menu, animated indicator, keyboard nav
- SidebarNav: collapsible, nested, icon mode, active state
- ThemeToggle: system/light/dark, animated sun-moon icon morph
- ChatBubble: user/assistant variants, streaming indicator, avatar
- PromptInput: growing textarea, submit on ⌘Enter, token counter

─────────────────────────────────────────────────────────────
PART 3 — THEMING SYSTEM
─────────────────────────────────────────────────────────────

Design a CSS variable theming system with:
- 5 built-in themes:
    • Kerdos Default  — deep slate/indigo, sharp and clean
    • Obsidian        — pure black, high-contrast whites
    • Aurelius        — warm gold/amber tones, luxury feel
    • Helios          — electric cyan/teal, futuristic
    • Verdant         — emerald/sage, calm and focused

- Each theme provides: --background, --foreground, --card,
  --primary, --primary-foreground, --secondary, --muted,
  --accent, --destructive, --border, --ring, --radius
- Dark mode for every theme via .dark class
- KerdosProvider context with useKerdosTheme() hook
- CSS variable overrides so users can create custom themes
- A theme generator utility:
  createKerdosTheme({ primary: '#6366f1', radius: '0.75rem' }) → CSS vars

─────────────────────────────────────────────────────────────
PART 4 — DEVELOPER EXPERIENCE
─────────────────────────────────────────────────────────────

CLI (npx kerdos add <component>):
- Built with Node.js + commander + inquirer
- Copies component source into user's project (shadcn-style)
- Auto-installs peer dependencies
- Auto-detects project structure (Next.js App Router, Vite, Remix)
- Commands: init, add, list, update, diff, eject

API Design rules:
- Every component exports: Component, ComponentProps type,
  and componentVariants (CVA config) for extension
- Polymorphic `as` prop on layout components
- forwardRef on every component
- "use client" directives for Next.js App Router compatibility
- Full keyboard navigation and ARIA attributes (WCAG 2.1 AA)
- No layout CSS leaked outside component bounds

─────────────────────────────────────────────────────────────
PART 5 — DOCUMENTATION SITE (GitHub Pages)
─────────────────────────────────────────────────────────────

Build a Next.js 15 (App Router, static export) documentation
site for Kerdos UI with a dark, editorial-futuristic aesthetic
— think the precision of Linear, the boldness of Vercel, and
the depth of a Bloomberg terminal. NOT generic purple gradients.

Brand identity for the docs:
- Logo: "K" monogram in a geometric hexagonal frame + "Kerdos UI"
  wordmark in a sharp, modern serif/display font
- Tagline: "The Advantage Stack."
- Color: #07090f base (near-black), #e8c97e accent (antique gold),
  subtle slate-blue borders, glassy card panels
- Font pairing: "Instrument Serif" display + "Geist Mono" code

Pages:
- /              — Hero: animated tagline, floating component
                   previews, quick install command, feature pills
- /docs/getting-started — Installation, CLI init, first component
- /docs/theming  — Theme system, CSS vars, custom themes, previews
- /docs/components/[slug] — Per-component page with:
      • Live interactive preview (light/dark toggle)
      • Code example with syntax highlighting + copy
      • Props table (name, type, default, description)
      • Accessibility notes
      • Keyboard interaction table
- /docs/cli      — Full CLI reference
- /themes        — Visual theme playground (switch & preview live)
- /showcase      — Gallery of real-world usage examples

Navigation:
- Left sidebar: grouped component sections with search filter
- Right sidebar: in-page TOC
- Top bar: GitHub stars, npm version badge, theme switcher, ⌘K search
- Global CommandPalette searching all components + docs content

─────────────────────────────────────────────────────────────
PART 6 — REPO STRUCTURE
─────────────────────────────────────────────────────────────

Use a pnpm monorepo (Turborepo):

kerdos-ui/
├── packages/
│   ├── core/            ← @kerdosui/react — all components
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── lib/     ← cn(), createKerdosTheme(), etc.
│   │   │   └── index.ts ← barrel export
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── cli/             ← kerdos CLI (npx kerdos add)
│   └── tokens/          ← design tokens as JS/CSS/JSON
├── apps/
│   └── docs/            ← Next.js docs site → GitHub Pages
├── .github/
│   └── workflows/
│       ├── deploy-docs.yml   ← push to main → gh-pages
│       └── publish-npm.yml   ← release tag → npm publish
├── turbo.json
├── pnpm-workspace.yaml
└── README.md

─────────────────────────────────────────────────────────────
PART 7 — CI/CD PIPELINES
─────────────────────────────────────────────────────────────

GitHub Actions — deploy-docs.yml:
  Trigger: push to main
  Steps:
  1. pnpm install
  2. turbo build --filter=docs
  3. actions/configure-pages
  4. actions/upload-pages-artifact (from apps/docs/out)
  5. actions/deploy-pages
  Set: next.config.js → output: 'export', basePath: '/kerdos-ui'

GitHub Actions — publish-npm.yml:
  Trigger: release published (tag v*.*.*)
  Steps:
  1. pnpm install
  2. turbo build --filter=@kerdosui/react
  3. pnpm publish --access public (from packages/core)
  Uses: NODE_AUTH_TOKEN secret (NPM_TOKEN)

─────────────────────────────────────────────────────────────
PART 8 — QUALITY & TESTING
─────────────────────────────────────────────────────────────

- Vitest + Testing Library: unit tests for every component
- Playwright: E2E smoke tests for docs site
- Chromatic: visual regression snapshots from Storybook
- ESLint: eslint-plugin-jsx-a11y for accessibility linting
- Prettier with import sorting
- Changesets for versioning and CHANGELOG generation
- Husky + lint-staged pre-commit hooks

─────────────────────────────────────────────────────────────
PART 9 — README & MARKETING
─────────────────────────────────────────────────────────────

Write a compelling README.md with:
- SVG inline logo (hexagonal K monogram in antique gold) + name
- Tagline: "The Advantage Stack — UI for teams that ship the future."
- npm install badge, GitHub stars badge, license badge,
  Discord badge
- 30-second quick start (copy-paste ready):
    npx kerdos init
    npx kerdos add button card data-table command-palette
- Feature comparison table vs shadcn/ui (Kerdos UI wins on:
  component count, AI-specific components, animation system,
  CLI power, theming flexibility, and TypeScript ergonomics)
- Meaning of the name: "κέρδος — ancient Greek for advantage.
  Because your team deserves one."
- Component gallery (screenshots/GIFs)
- Contributing guide link
- MIT license

─────────────────────────────────────────────────────────────
PART 10 — BRANDING ASSETS (generate these too)
─────────────────────────────────────────────────────────────

Create the following as SVG files in /assets/brand/:
- logo-full.svg     — hexagonal K + "Kerdos UI" wordmark
- logo-mark.svg     — hexagonal K monogram only
- logo-dark.svg     — light version for dark backgrounds
- og-image.svg      — 1200×630 Open Graph card
- favicon.svg       — simplified K for browser tab

Colors to use in brand assets:
  Background: #07090f  |  Gold accent: #1E00FF  
  Border: #1e2535      |  Text: #f0ede8

─────────────────────────────────────────────────────────────
EXECUTION ORDER
─────────────────────────────────────────────────────────────

Build strictly in this sequence:
1.  Scaffold monorepo (Turborepo + pnpm workspaces)
2.  packages/tokens — design tokens (colors, spacing, radii)
3.  packages/core/lib — cn(), createKerdosTheme(), CVA variants
4.  packages/core/components — Foundation components (A–Z)
5.  packages/core/components — Advanced components (A–Z)
6.  packages/cli — kerdos CLI tool
7.  apps/docs — Next.js documentation site
8.  assets/brand — All SVG brand assets
9.  .github/workflows — CI/CD pipelines
10. README.md, CONTRIBUTING.md, CHANGELOG.md, LICENSE (MIT)
11. git init → git push → enable GitHub Pages →
    trigger first deploy → publish v0.1.0 to npm

CRITICAL RULES:
- Show complete file contents at every step — zero placeholders,
  zero "// ... rest of code" shortcuts
- Every component must be fully implemented and functional
- Every component must have JSDoc comments on all props
- The docs site must be beautiful enough to make developers
  immediately want to star the repo