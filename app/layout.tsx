import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SHINE - Empowering people. Building futures.',
  description: 'SHINE connects people, ideas, and investment to create a more equitable future.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/shine-official-logo.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/shine-official-logo.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/shine-official-logo.png',
        type: 'image/png',
      },
    ],
    apple: '/shine-official-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
