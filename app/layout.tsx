import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'No Signups, No Resume/CV Uploads Just search and apply',
  description: 'Thoughtful job opportunities from teams building what comes next.',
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1183871118912773"   crossOrigin="anonymous"></script>
      <script src="https://quge5.com/88/tag.min.js" data-zone="306243" async data-cfasync="false"></script>
      </head>
      
      <Script id="nap5k-tag" strategy="afterInteractive">{`(function(s){s.dataset.zone='12198155',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}</Script>
      
        <Script id="monetag-tag" strategy="afterInteractive" src="https://5gvci.com/act/files/tag.min.js?z=12197420" data-cfasync="false"  defer />
      
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
