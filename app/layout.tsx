import './globals.css'
import type { Metadata, Viewport } from 'next'
import { site } from '@/lib/content'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'

// Version the motion script by content so browsers never pair new markup with a cached old script.
const jsVersion = createHash('md5').update(readFileSync(path.join(process.cwd(), 'public', 'js', 'site.js'))).digest('hex').slice(0, 10)

const title = `${site.name} · AI engineer & full-stack developer`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site.url,
    title,
    description: site.description,
    siteName: site.name,
    locale: 'en_AU',
  },
  twitter: { card: 'summary_large_image', title, description: site.description },
}

export const viewport: Viewport = {
  themeColor: [
    { color: '#0a0a0a' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'AI Engineer and Full-Stack Developer',
  url: site.url,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Cebu City', addressCountry: 'PH' },
  sameAs: [site.linkedin, site.github],
  knowsAbout: ['AI assistants', 'Automation', 'Web development', 'Mobile apps'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>
        {children}
        <script src={`/js/site.js?v=${jsVersion}`} defer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
