import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mahjong CardCraft',
  description: 'Generate original American Mahjong winning hand cards instantly, for free.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}
