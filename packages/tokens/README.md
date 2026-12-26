# @kerdosui/tokens

Design tokens for Kerdos UI.

## Installation

```bash
npm install @kerdosui/tokens
```

## Usage

### Tailwind CSS 4

```css
@import 'tailwindcss';
@import '@kerdosui/tokens/theme.css';
```

`theme.css` includes the token variables, maps them to Tailwind colors (`bg-primary`, `text-muted-foreground`, ...), radii and animations, and adds a `dark` variant driven by the `.dark` class. Fonts use Tailwind's `--font-sans` and `--font-mono` variables.

### Plain CSS

```css
@import '@kerdosui/tokens/css';
```

Only the variables, as bare HSL channels, for example `--primary: 243 75% 59%`. Use them as `hsl(var(--primary))`.

### JavaScript

```ts
import { colors, spacing, radii } from '@kerdosui/tokens'

console.log(colors.kerdos.primary) // '#e8c97e'
console.log(spacing[4]) // '1rem'
console.log(radii.lg) // '0.5rem'
```

## Themes

- **Kerdos** (default) - Deep slate/indigo
- **Obsidian** - Pure black, high-contrast
- **Aurelius** - Warm gold/amber
- **Helios** - Electric cyan/teal
- **Verdant** - Emerald/sage

All themes support light and dark modes.

## License

MIT
