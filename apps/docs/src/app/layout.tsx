import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { KerdosProvider, ThemeScript, Toaster } from '@kerdosui/react'
import { SiteHeader } from '@/components/docs/site-header'
import { SiteFooter } from '@/components/docs/site-footer'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-sans' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Kerdos UI - The Advantage Stack',
    template: '%s - Kerdos UI',
  },
  description: siteConfig.description,
  keywords: ['react', 'ui', 'components', 'tailwind', 'radix ui', 'design system', 'kerdos'],
  authors: [{ name: 'Bhaskar Ram Alllam', url: 'https://github.com/bhaskarvilles' }],
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'Kerdos UI - The Advantage Stack',
    description: siteConfig.description,
  },
  twitter: { card: 'summary_large_image', title: 'Kerdos UI', description: siteConfig.description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0e1a' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <ThemeScript defaultMode="dark" />
      </head>
      <body className={cn(sans.variable, mono.variable, 'min-h-screen font-sans')}>
        <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <Toaster />
          </div>
        </KerdosProvider>
      </body>
    </html>
  )
}
