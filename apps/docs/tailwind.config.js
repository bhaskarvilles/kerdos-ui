/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('@kerdosui/react/tailwind')],
  content: [
    './src/**/*.{ts,tsx,mdx}',
    // Scan library source so every component class is generated
    '../../packages/core/src/**/*.{ts,tsx}',
  ],
}
