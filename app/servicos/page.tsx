import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/PageHeader'
import { CTAButton } from '@/components/shared/CTAButton'
import { SERVICOS } from '@/lib/servicos'
import { ClientsStrip } from '@/components/shared/ClientsStrip'

export const dynamic = 'force-static'

const DESC =
  'Aulas e formação executiva, palestras, curadoria de eventos e conteúdo, mentoria, workshops, consultoria e C-level as a service. Todos sob consulta.'

export const metadata: Metadata = {
  title: 'Serviços',
  description: DESC,
  alternates: { canonical: 'https://piralabs.com.br/servicos' },
  openGraph: {
    title: 'Serviços · Pira Labs',
    description: DESC,
    url: 'https://piralabs.com.br/servicos',
    images: [{ url: 'https://piralabs.com.br/piralabs-og-image.png', width: 1200, height: 630, alt: 'Pira Labs' }],
  },
}

const INK = 'var(--color-ink)'
const TEALMID = 'var(--color-teal-mid)'

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-atyp-text)',
  fontSize: '12px',
  fontWeight: 600,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: TEALMID,
  margin: '0 0 6px 0',
}
const bodyStyle: React.CSSProperties = { fontSize: '17px', lineHeight: 1.6, color: INK, margin: 0 }

export default function ServicosPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Serviços da Pira Labs',
    itemListElement: SERVICOS.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.nome,
        description: `${s.problema} ${s.formato}`,
        provider: { '@id': 'https://piralabs.com.br/#organization' },
        url: `https://piralabs.com.br/servicos#${s.id}`,
      },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ backgroundColor: 'var(--color-sand)' }}>
        <PageHeader
          theme="light"
          breadcrumbs={[{ label: 'Início', href: '/' }, { label: 'Serviços' }]}
          eyebrow="Serviços"
          h1="O que a Pira Labs faz."
          subtitle="Sete formatos para empresas e instituições que querem decidir antes da crise. Todos sob consulta."
        />

        <div className="container-site pb-20 md:pb-28">
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid rgba(5,38,46,0.15)' }}>
            {SERVICOS.map((s, i) => (
              <li
                key={s.id}
                id={s.id}
                style={{ borderBottom: '1px solid rgba(5,38,46,0.15)', padding: 'clamp(32px, 5vw, 56px) 0', scrollMarginTop: '88px' }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
              >
                <div className="md:col-span-4">
                  <p style={{ ...labelStyle, color: 'var(--color-taupe)' }}>{String(i + 1).padStart(2, '0')}</p>
                  <h2 className="font-display" style={{ fontSize: 'clamp(26px, 3vw, 34px)', fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.015em', color: INK, margin: 0 }}>
                    {s.nome}
                  </h2>
                </div>
                <div className="md:col-span-8" style={{ display: 'grid', gap: '20px' }}>
                  <div>
                    <p style={labelStyle}>O problema</p>
                    <p className="font-body" style={bodyStyle}>{s.problema}</p>
                  </div>
                  <div>
                    <p style={labelStyle}>Para quem</p>
                    <p className="font-body" style={bodyStyle}>{s.paraQuem}</p>
                  </div>
                  <div>
                    <p style={labelStyle}>Formato</p>
                    <p className="font-body" style={bodyStyle}>{s.formato}</p>
                  </div>
                  {s.prova && (
                    <div>
                      <p style={labelStyle}>Em 2026</p>
                      <p className="font-body" style={bodyStyle}>{s.prova}</p>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div style={{ marginTop: '48px', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center' }}>
            <CTAButton href="/contato" variant="primary" theme="light" origin="servicos">Contato</CTAButton>
            <p className="font-body" style={{ fontSize: '15px', color: TEALMID, margin: 0 }}>
              A primeira conversa é gratuita e sem compromisso.
            </p>
          </div>
        </div>

        <ClientsStrip background="var(--color-white)" />
      </div>
    </>
  )
}
