import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jobtown | Remote Jobs & AI Marketplace',
  description: 'Find remote job opportunities and explore curated AI tools from the Jobtown affiliate marketplace.',
  generator: 'v0.app',
  other: {
    monetag: '9eee621ee055897115ae84f50142a872',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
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
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="m_0SiD1kaOgGVNMX5RiVPGtu10jQ19Rfiuzcs9XoYYs" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1183871118912773"   crossOrigin="anonymous"></script>
      <script src="https://quge5.com/88/tag.min.js" data-zone="306243" async data-cfasync="false"></script>
      </head>
      
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
