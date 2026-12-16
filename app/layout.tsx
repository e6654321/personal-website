import './globals.css'
import type { Metadata, Viewport } from 'next'
import { site } from '@/lib/content'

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
  knowsAbout: ['AI automation', 'Claude', 'Model Context Protocol', 'n8n', 'TypeScript', 'Next.js', 'React Native'],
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
        <script src="/js/site.js" defer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
