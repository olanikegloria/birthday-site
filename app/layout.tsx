import React from "react"
import type { Metadata } from 'next'
import { Playfair_Display, Dancing_Script } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const _dancing = Dancing_Script({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: 'Happy Birthday Bestie!',
  description: 'A special birthday celebration for my amazing best friend',
  generator: 'olanike',
  icons: {
    icon: [
      {
        url: '/hallie.jpeg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/hallie.jpeg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/hallie.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
