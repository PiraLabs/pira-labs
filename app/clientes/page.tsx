import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/PageHeader'
import { ClientsStrip } from '@/components/shared/ClientsStrip'
import { CTAButton } from '@/components/shared/CTAButton'

export const dynamic = 'force-static'

const DESC = 'Empresas e instituições que trabalharam com a Pira Labs em 2026, e os eventos em que atuamos.'

export const metadata: Metadata = {
  title: 'Clientes',
  description: DESC,
  alternates: { canonical: 'https://piralabs.com.br/clientes' },
  openGraph: {
    title: 'Clientes · Pira Labs',
    description: DESC,
    url: 'https://piralabs.com.br/clientes',
    images: [{ url: 'https://piralabs.com.br/piralabs-og-image.png', width: 1200, height: 630, alt: 'Pira Labs' }],
  },
}

const INK = 'var(--color-ink)'
const TEALMID = 'var(--color-teal-mid)'

// Eventos de 2026 tirados das provas registradas em lib/servicos.ts.
// Fotos entram quando a Gabi enviar arquivos com direito de uso.
const EVENTOS = [
  { nome: 'Festival Cidade do Futuro', papel: 'Curadoria', cliente: 'O Futuro' },
  { nome: 'SP Climate Week', papel: 'Curadoria', cliente: 'O Futuro' },
  { nome: 'German Accelerator', papel: 'Workshops e mentoria', cliente: 'Start2' },
  { nome: 'Palestra Edenred', papel: 'Palestra', cliente: 'Edenred' },
]

export default function ClientesPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-sand)' }}>
      <PageHeader
        theme="light"
        breadcrumbs={[{ label: 'Início', href: '/' }, { label: 'Clientes' }]}
        eyebrow="Clientes"
        h1="Quem fez 2026 com a gente."
        subtitle="Escolas de negócio, aceleradoras, organizadores de eventos e empresas que contrataram a Pira Labs em 2026."
      />

      <ClientsStrip label="Clientes 2026" />

      <section aria-label="Eventos" style={{ backgroundColor: 'var(--color-white)' }}>
        <div className="container-site section-pt section-pb">
          <p style={{ fontFamily: 'var(--font-atyp-text)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: TEALMID, marginBottom: '24px' }}>
            Eventos
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.02em', color: INK, marginBottom: '40px', maxWidth: '22ch' }}>
            Onde estivemos em 2026.
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ listStyle: 'none', margin: 0, padding: 0, gap: '24px' }}>
            {EVENTOS.map((e) => (
              <li key={e.nome} style={{ borderTop: '1px solid rgba(5,38,46,0.2)', paddingTop: '20px' }}>
                {/* Espaço reservado para a foto do evento */}
                <div aria-hidden="true" style={{ aspectRatio: '4 / 3', backgroundColor: 'var(--color-sand)', marginBottom: '16px' }} />
                <h3 className="font-display" style={{ fontSize: '20px', fontWeight: 600, color: INK, margin: '0 0 6px 0' }}>{e.nome}</h3>
                <p className="font-body" style={{ fontSize: '15px', color: INK, margin: '0 0 4px 0' }}>{e.papel}</p>
                <p className="font-body" style={{ fontSize: '14px', color: TEALMID, margin: 0 }}>Cliente: {e.cliente}</p>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: '48px' }}>
            <CTAButton href="/contato" variant="primary" theme="light" origin="clientes">Contato</CTAButton>
          </div>
        </div>
      </section>
    </div>
  )
}
