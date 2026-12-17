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

// Fotos em /public/trabalhos. Sem foto, o card mostra só o texto.
interface Trabalho {
  nome: string
  papel: string
  cliente?: string
  realizacao?: string
  data?: string
  escopo?: string
  foto?: { src: string; alt: string; posicao?: string }
}

const TRABALHOS: Trabalho[] = [
  {
    nome: '13º Congresso Internacional de Compliance',
    papel: 'Painel: O novo perfil do profissional de GRC na era da IA',
    realizacao: 'LEC',
    data: '2026',
    escopo:
      'Gabriela Aguiar com Matheus Cunha (LEC, moderador), Alexandre Moysés Nascimento (B3) e Camilla Marques Teixeira (Cargill).',
    foto: { src: '/trabalhos/congresso-compliance.jpg', alt: 'Gabriela Aguiar fala ao microfone no 13º Congresso Internacional de Compliance' },
  },
  {
    nome: 'São Paulo Innovation Week',
    papel: 'Painel: Foresight energético, como inovação, gestão de portfólio e inteligência estratégica moldam o futuro',
    data: '2026',
    escopo: 'Gabriela Aguiar com Julia Rodrigues (CTG Brasil), Jennifer Mauri (Vibra) e Mateus Aguiar (Auren Energia), na conferência Energy Hub.',
    foto: { src: '/trabalhos/sp-innovation-week.jpg', alt: 'Gabriela Aguiar sorri com o microfone na mão no palco da São Paulo Innovation Week', posicao: 'center 28%' },
  },
  {
    nome: 'Festival Cidade do Futuro',
    papel: 'Curadoria do palco principal',
    cliente: 'O Futuro',
    data: '2026',
    escopo: 'Fórum Cidades Inovadoras.',
    foto: { src: '/trabalhos/cidade-do-futuro.jpg', alt: 'Gabriela Aguiar conduz conversa com dois convidados no palco do Festival Cidade do Futuro' },
  },
  {
    nome: 'The State of Learning #12: Inteligência Relacional',
    papel: 'Painel',
    realizacao: 'STATE',
    data: '2026',
    escopo: 'Gabriela Aguiar com Nohoa Arcanjo (Creators) e Laís Macedo Ribeiro (Future Is Now).',
    foto: { src: '/trabalhos/state-of-learning.jpg', alt: 'Gabriela Aguiar fala ao microfone no The State of Learning #12' },
  },
  {
    nome: 'Empreendedoras Tech',
    papel: 'Aulas, moderação e banca de avaliação',
    data: '2026',
    foto: { src: '/trabalhos/empreendedoras-tech.jpg', alt: 'Gabriela Aguiar sentada no palco, com microfone e fichas, em evento da Empreendedoras Tech', posicao: 'center 12%' },
  },
  {
    nome: 'German Accelerator',
    papel: 'Workshops e mentoria',
    cliente: 'Start2',
    foto: { src: '/trabalhos/german-accelerator.jpg', alt: 'Gabriela Aguiar conduz workshop do German Accelerator', posicao: 'center 22%' },
  },
  {
    nome: '90 Day Finn',
    papel: 'Imersão no ecossistema de inovação finlandês',
    data: '2025',
    escopo: 'A convite da Helsinki Partners, agência de desenvolvimento econômico de Helsinque.',
    foto: { src: '/trabalhos/90-day-finn.jpg', alt: 'Gabriela Aguiar com o grupo do programa 90 Day Finn em Helsinque' },
  },
  {
    nome: 'Runway to Web Summit Rio',
    papel: 'Gabriela Aguiar, painelista',
    data: '2024',
    escopo: 'Painel com Beatriz Mello (Web Summit), Wagner Foschini (weme) e Silvia Bassi (The Shift).',
    foto: { src: '/trabalhos/web-summit-runway.jpg', alt: 'Gabriela Aguiar fala ao microfone em painel com três convidados no Runway to Web Summit Rio' },
  },
  { nome: 'CX Ponto de Virada', papel: 'Correalização', data: '2026', escopo: 'Evento correalizado pela Pira Labs com a Hera.Build e a ClienteSA.' },
  { nome: 'SP Climate Week', papel: 'Curadoria', cliente: 'O Futuro' },
  // Sem foto: não há autorização para usar as fotos da Edenred.
  { nome: 'Palestra Edenred', papel: 'Palestra', cliente: 'Edenred' },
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
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ listStyle: 'none', margin: 0, padding: 0, gap: '40px 24px' }}>
            {TRABALHOS.map((e) => (
              <li key={e.nome} style={{ borderTop: '1px solid rgba(5,38,46,0.2)', paddingTop: '20px' }}>
                {e.foto && (
                  <div style={{ position: 'relative', aspectRatio: '4 / 3', marginBottom: '16px' }}>
                    <Image src={e.foto.src} alt={e.foto.alt} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover', objectPosition: e.foto.posicao ?? 'center' }} />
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
