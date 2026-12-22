import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { JetBrains_Mono } from 'next/font/google'
import { site } from '@/lib/site-data'
import './globals.css'

const pretendard = localFont({
  src: '../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2',
  variable: '--font-pretendard',
  weight: '45 920',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
  generator: 'v0.app',
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    type: 'website',
    locale: 'ko_KR',
    images: [{ url: '/profile.jpg', width: 800, height: 800, alt: site.hero.photo.alt }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F7F8FA',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} ${mono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
