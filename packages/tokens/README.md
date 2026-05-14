# @kerdosui/tokens

Design tokens for Kerdos UI.

## Installation

```bash
npm install @kerdosui/tokens
```

## Usage

### CSS

```css
@import '@kerdosui/tokens/css';
```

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
