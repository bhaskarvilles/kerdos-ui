import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { KerdosProvider } from '@kerdosui/react'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Kerdos UI — The Advantage Stack',
  description: 'UI for teams that ship the future',
  icons: {
    icon: '/kerdos-ui/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
          {children}
        </KerdosProvider>
      </body>
    </html>
  )
}
