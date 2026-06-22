import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Magnahill Dental Clinic - Expert Dental Care',
  description: 'Professional dental services including implants, zirconia crowns, porcelain veneers, smile design, and root canal treatments. Trust our experienced team for your dental health.',
  generator: 'v0.app',
  icons: {
    icon: '/YAZISIZ_LOGO.png',
    shortcut: '/YAZISIZ_LOGO.png',
    apple: '/YAZISIZ_LOGO.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
