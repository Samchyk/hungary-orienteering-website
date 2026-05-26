import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Hungarytajfutas - Sport Orienteering',
  description: 'Fedezd fel a tájfutást, az orientációs futást. Tanulj meg térképet olvasni, navigálni az erdőben és fejleszteni a versenyképességed.',
  keywords: 'tájfutás, orienteering, orientációs futás, térkép, navigáció, sport',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hu" className="scroll-smooth">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
