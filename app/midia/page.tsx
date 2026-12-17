import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/shared/PageHeader'
import { buscarPostsSubstack } from '@/lib/substack-rss'
import { SOCIAL } from '@/lib/constants'
import { APARICOES } from '@/lib/midia'

export const revalidate = 3600

const DESC =
  'Antes, Pira: a publicação da Pira Labs sobre inovação, IA e estratégia antes da crise. Edições recentes e assinatura gratuita no Substack.'

export const metadata: Metadata = {
  title: 'Mídia e conteúdos',
  description: DESC,
  alternates: { canonical: 'https://piralabs.com.br/midia' },
  openGraph: {
    title: 'Mídia e conteúdos · Pira Labs',
    description: DESC,
    url: 'https://piralabs.com.br/midia',
    images: [{ url: 'https://piralabs.com.br/piralabs-og-image.png', width: 1200, height: 630, alt: 'Pira Labs' }],
  },
}

const INK = 'var(--color-ink)'
const TEALMID = 'var(--color-teal-mid)'
const label: React.CSSProperties = {
  fontFamily: 'var(--font-atyp-text)', fontSize: '12px', fontWeight: 600,
  letterSpacing: '0.14em', textTransform: 'uppercase', color: TEALMID, marginBottom: '24px',
}

export default async function MidiaPage() {
  const posts = await buscarPostsSubstack(6)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://piralabs.com.br/midia',
        url: 'https://piralabs.com.br/midia',
        name: 'Mídia e conteúdos · Pira Labs',
        description: DESC,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': 'https://piralabs.com.br' },
      },
      {
        '@type': 'Blog',
        name: 'Antes, Pira',
        url: SOCIAL.SUBSTACK,
        publisher: { '@id': 'https://piralabs.com.br/#organization' },
        inLanguage: 'pt-BR',
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ backgroundColor: 'var(--color-sand)' }}>
        <PageHeader
          theme="light"
          breadcrumbs={[{ label: 'Início', href: '/' }, { label: 'Mídia e conteúdos' }]}
          eyebrow="Mídia e conteúdos"
          h1="Antes, Pira."
          subtitle="A publicação da Pira Labs sobre inovação, IA e estratégia, escrita para quem prefere decidir antes da crise."
        />

        <section aria-label="Assinar" style={{ backgroundColor: INK }}>
          <div className="container-site grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center" style={{ paddingTop: 'clamp(48px, 7vw, 80px)', paddingBottom: 'clamp(48px, 7vw, 80px)' }}>
            <Image
              src="/fotos/gabriela-roxo-conversa.jpg"
              alt="Gabriela Aguiar sorrindo e gesticulando durante uma conversa"
              width={933}
              height={1400}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full object-cover"
              style={{ aspectRatio: '1 / 1', objectPosition: 'center 60%' }}
            />
            <div>
              <p className="font-display" style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 600, lineHeight: 1.2, color: 'var(--color-white)', margin: '0 0 32px 0', maxWidth: '26ch' }}>
                Uma assinatura, gratuita, direto no seu e-mail.
              </p>
              <a href={`${SOCIAL.SUBSTACK}/subscribe`} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Assinar no Substack
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Edições recentes">
          <div className="container-site section-pt section-pb">
            <p style={label}>Edições recentes</p>
            {posts.length > 0 ? (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid rgba(5,38,46,0.15)' }}>
                {posts.map((p) => (
                  <li key={p.href} style={{ borderBottom: '1px solid rgba(5,38,46,0.15)' }}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block', padding: '28px 0', textDecoration: 'none', color: INK }}>
                      <p className="font-body" style={{ fontSize: '13px', color: TEALMID, margin: '0 0 8px 0' }}>{p.data}</p>
                      <h2 className="font-display" style={{ fontSize: 'clamp(20px, 2.4vw, 26px)', fontWeight: 600, lineHeight: 1.2, margin: '0 0 8px 0' }}>{p.titulo}</h2>
                      {p.previa && <p className="font-body" style={{ fontSize: '16px', lineHeight: 1.6, margin: 0, maxWidth: '70ch' }}>{p.previa}</p>}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-body" style={{ fontSize: '17px', color: INK }}>
                As edições estão em <a href={SOCIAL.SUBSTACK} target="_blank" rel="noopener noreferrer" style={{ color: INK }}>piralabs.substack.com</a>.
              </p>
            )}
            <p style={{ marginTop: '32px' }}>
              <a href={SOCIAL.SUBSTACK} target="_blank" rel="noopener noreferrer" className="font-body" style={{ fontSize: '15px', fontWeight: 600, color: TEALMID }}>
                Ver todas as edições
              </a>
            </p>
          </div>
        </section>

        <section aria-label="Na mídia" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container-site section-pt section-pb">
            <p style={label}>Na mídia</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid rgba(5,38,46,0.15)' }}>
              {APARICOES.map((a) => (
                <li key={a.href} style={{ borderBottom: '1px solid rgba(5,38,46,0.15)' }}>
                  <a href={a.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block', padding: '28px 0', textDecoration: 'none', color: INK }}>
                    <p className="font-body" style={{ fontSize: '13px', color: TEALMID, margin: '0 0 8px 0' }}>{a.veiculo} · {a.data}</p>
                    <h2 className="font-display" style={{ fontSize: 'clamp(20px, 2.4vw, 26px)', fontWeight: 600, lineHeight: 1.2, margin: '0 0 8px 0', maxWidth: '40ch' }}>{a.titulo}</h2>
                    <p className="font-body" style={{ fontSize: '16px', lineHeight: 1.6, margin: 0 }}>{a.papel}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  )
}
