import type { Metadata } from 'next'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Podcast · Em breve | Pira Labs',
  description: 'O podcast da Pira Labs está em breve.',
  alternates: {
    canonical: 'https://piralabs.com.br/podcast',
  },
  openGraph: {
    title: 'Podcast · Em breve | Pira Labs',
    description: 'O podcast da Pira Labs está em breve.',
    url: 'https://piralabs.com.br/podcast',
    images: [{ url: 'https://piralabs.com.br/piralabs-og-image.png', width: 1200, height: 630, alt: 'Pira Labs' }],
  },
}

export default function Podcast() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://piralabs.com.br/podcast',
        url: 'https://piralabs.com.br/podcast',
        name: 'Podcast · Pira Labs',
        description: 'O podcast da Pira Labs está em breve.',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': 'https://piralabs.com.br' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://piralabs.com.br' },
          { '@type': 'ListItem', position: 2, name: 'Podcast', item: 'https://piralabs.com.br/podcast' },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main style={{ padding: '120px 80px', backgroundColor: 'var(--color-ink)', minHeight: '100vh', color: 'var(--color-white)' }}><p>Em breve.</p></main>
    </>
  )
}
