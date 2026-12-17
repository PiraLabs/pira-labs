import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/shared/PageHeader'
import { ClientsStrip } from '@/components/shared/ClientsStrip'
import { CTAButton } from '@/components/shared/CTAButton'

export const dynamic = 'force-static'

const DESC = 'Empresas e instituições que trabalham com a Pira Labs, e os trabalhos realizados.'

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

// Fotos (em /public/trabalhos) e escopo entram quando a Gabi enviar.
// Sem foto, o card mostra só o texto.
interface Trabalho {
  nome: string
  papel: string
  cliente?: string
  realizacao?: string
  data?: string
  escopo?: string
  foto?: { src: string; alt: string }
}

const TRABALHOS: Trabalho[] = [
  { nome: 'Festival Cidade do Futuro', papel: 'Curadoria', cliente: 'O Futuro' },
  { nome: 'SP Climate Week', papel: 'Curadoria', cliente: 'O Futuro' },
  { nome: 'German Accelerator', papel: 'Workshops e mentoria', cliente: 'Start2' },
  { nome: 'Palestra Edenred', papel: 'Palestra', cliente: 'Edenred' },
  { nome: 'CX Ponto de Virada', papel: 'Curadoria', realizacao: 'ClienteSA, Hera.Build e Pira Labs', data: 'Outubro de 2026' },
]

export default function ClientesPage() {
  return (
    <div style={{ backgroundColor: 'var(--color-sand)' }}>
      <PageHeader
        theme="light"
        breadcrumbs={[{ label: 'Início', href: '/' }, { label: 'Clientes' }]}
        eyebrow="Clientes"
        h1="Quem faz com a gente."
        subtitle="Escolas de negócio, aceleradoras, organizadores de eventos e empresas que contrataram a Pira Labs."
      />

      <ClientsStrip />

      <section aria-label="Trabalhos realizados" style={{ backgroundColor: 'var(--color-white)' }}>
        <div className="container-site section-pt section-pb">
          <p style={{ fontFamily: 'var(--font-atyp-text)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: TEALMID, marginBottom: '24px' }}>
            Trabalhos realizados
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, lineHeight: 1.12, letterSpacing: '-0.02em', color: INK, marginBottom: '40px', maxWidth: '22ch' }}>
            Onde estivemos.
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ listStyle: 'none', margin: 0, padding: 0, gap: '24px' }}>
            {TRABALHOS.map((e) => (
              <li key={e.nome} style={{ borderTop: '1px solid rgba(5,38,46,0.2)', paddingTop: '20px' }}>
                {e.foto && (
                  <div style={{ position: 'relative', aspectRatio: '4 / 3', marginBottom: '16px' }}>
                    <Image src={e.foto.src} alt={e.foto.alt} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
                  </div>
                )}
                <h3 className="font-display" style={{ fontSize: '20px', fontWeight: 600, color: INK, margin: '0 0 6px 0' }}>{e.nome}</h3>
                <p className="font-body" style={{ fontSize: '15px', color: INK, margin: '0 0 4px 0' }}>{e.papel}</p>
                {e.cliente && <p className="font-body" style={{ fontSize: '14px', color: TEALMID, margin: 0 }}>Cliente: {e.cliente}</p>}
                {e.realizacao && <p className="font-body" style={{ fontSize: '14px', color: TEALMID, margin: 0 }}>Realização: {e.realizacao}</p>}
                {e.data && <p className="font-body" style={{ fontSize: '14px', color: TEALMID, margin: '4px 0 0 0' }}>{e.data}</p>}
                {e.escopo && <p className="font-body" style={{ fontSize: '15px', lineHeight: 1.6, color: INK, margin: '12px 0 0 0' }}>{e.escopo}</p>}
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
