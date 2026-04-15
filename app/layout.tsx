import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Chinmoy Thakuria | Full-Stack Developer & AI/ML Engineer',
  description: 'Interactive 3D Portfolio - Full-Stack Dev • AI/ML Engineer • UI/UX Designer • Cinematographer',
  keywords: 'Portfolio, Developer, AI, ML, Full-Stack, 3D',
  authors: [{ name: 'Chinmoy Thakuria' }],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-darker text-white overflow-x-hidden">
        <Navigation />
        <main className="relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}