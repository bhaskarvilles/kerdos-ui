import { act, render, screen, fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import {
  KerdosProvider,
  ThemeScript,
  ThemeToggle,
  createKerdosTheme,
  generateThemeCSS,
  hexToHsl,
  useKerdosTheme,
} from '../index'

const root = () => document.documentElement

describe('hexToHsl', () => {
  it('converts 6- and 3-digit hex to HSL channels', () => {
    expect(hexToHsl('#6366f1')).toBe('239 84% 67%')
    expect(hexToHsl('#fff')).toBe('0 0% 100%')
    expect(hexToHsl('#000000')).toBe('0 0% 0%')
  })

  it('passes non-hex values through', () => {
    expect(hexToHsl('239 84% 67%')).toBe('239 84% 67%')
  })
})

describe('createKerdosTheme', () => {
  it('returns CSS variables with colors as HSL channels', () => {
    expect(createKerdosTheme({ primary: '#6366f1', radius: '0.75rem' })).toEqual(
      { '--primary': '239 84% 67%', '--radius': '0.75rem' }
    )
  })

  it('skips undefined values', () => {
    expect(createKerdosTheme({ primary: undefined })).toEqual({})
  })
})

describe('generateThemeCSS', () => {
  it('uses .dark for the default theme', () => {
    expect(generateThemeCSS('kerdos')).toMatch(/^\.dark \{/)
  })

  it('uses the theme class for other themes', () => {
    const css = generateThemeCSS('helios')
    expect(css).toMatch(/^\.theme-helios\.dark \{/)
    expect(css).toContain('--primary: 189 94% 43%;')
  })
})

function ThemeControls() {
  const { theme, mode, setTheme } = useKerdosTheme()
  return (
    <>
      <span data-testid="state">{`${theme}/${mode}`}</span>
      <button onClick={() => setTheme('verdant')}>verdant</button>
    </>
  )
}

describe('KerdosProvider', () => {
  it('applies the default mode class', () => {
    render(
      <KerdosProvider defaultMode="light">
        <ThemeControls />
      </KerdosProvider>
    )
    expect(root()).toHaveClass('light')
    expect(root()).not.toHaveClass('dark')
  })

  it('resolves system mode with matchMedia', () => {
    render(
      <KerdosProvider defaultMode="system">
        <ThemeControls />
      </KerdosProvider>
    )
    expect(root()).toHaveClass('dark')
  })

  it.each([
    ['dark', 'light'],
    ['light', 'dark'],
  ])('toggles from system mode on a %s system to %s on the first click', (system, expected) => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: query === '(prefers-color-scheme: dark)' && system === 'dark',
    })) as typeof window.matchMedia
    try {
      render(
        <KerdosProvider defaultMode="system">
          <ThemeToggle />
        </KerdosProvider>
      )
      expect(root()).toHaveClass(system)
      fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }))
      expect(root()).toHaveClass(expected)
      expect(root()).not.toHaveClass(system)
    } finally {
      window.matchMedia = original
    }
  })

  it('restores stored preferences', () => {
    localStorage.setItem(
      'kerdos-theme',
      JSON.stringify({ theme: 'aurelius', mode: 'light' })
    )
    render(
      <KerdosProvider defaultMode="dark">
        <ThemeControls />
      </KerdosProvider>
    )
    expect(screen.getByTestId('state')).toHaveTextContent('aurelius/light')
    expect(root()).toHaveClass('theme-aurelius', 'light')
  })

  it('ignores invalid stored values', () => {
    localStorage.setItem(
      'kerdos-theme',
      JSON.stringify({ theme: 'bogus', mode: 'sepia' })
    )
    render(
      <KerdosProvider defaultMode="dark">
        <ThemeControls />
      </KerdosProvider>
    )
    expect(screen.getByTestId('state')).toHaveTextContent('kerdos/dark')
  })

  it('switches theme classes and persists them', () => {
    render(
      <KerdosProvider defaultMode="dark">
        <ThemeControls />
      </KerdosProvider>
    )
    act(() => {
      fireEvent.click(screen.getByText('verdant'))
    })
    expect(root()).toHaveClass('theme-verdant', 'dark')
    expect(JSON.parse(localStorage.getItem('kerdos-theme')!)).toEqual({
      theme: 'verdant',
      mode: 'dark',
    })
  })

  it('toggles mode with ThemeToggle', () => {
    render(
      <KerdosProvider defaultMode="dark">
        <ThemeToggle />
      </KerdosProvider>
    )
    fireEvent.click(screen.getByRole('button', { name: 'Toggle theme' }))
    expect(root()).toHaveClass('light')
  })

  it('throws when the hook is used outside the provider', () => {
    // React and jsdom report the thrown error; keep test output clean
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const silence = (e: ErrorEvent) => e.preventDefault()
    window.addEventListener('error', silence)
    expect(() => render(<ThemeControls />)).toThrow(/KerdosProvider/)
    window.removeEventListener('error', silence)
    spy.mockRestore()
  })
})

describe('ThemeScript', () => {
  it('applies the stored theme when executed', () => {
    localStorage.setItem(
      'kerdos-theme',
      JSON.stringify({ theme: 'obsidian', mode: 'light' })
    )
    const { container } = render(<ThemeScript defaultMode="dark" />)
    // eslint-disable-next-line no-new-func
    new Function(container.querySelector('script')!.innerHTML)()
    expect(root()).toHaveClass('theme-obsidian', 'light')
  })

  it('falls back to defaults without storage', () => {
    const { container } = render(<ThemeScript defaultMode="dark" />)
    // eslint-disable-next-line no-new-func
    new Function(container.querySelector('script')!.innerHTML)()
    expect(root()).toHaveClass('dark')
    expect(root().className).not.toMatch(/theme-/)
  })

  it('escapes "<" in the embedded config', () => {
    const { container } = render(
      <ThemeScript storageKey="</script><b>" />
    )
    expect(container.querySelector('script')!.innerHTML).not.toContain(
      '</script>'
    )
  })
})
