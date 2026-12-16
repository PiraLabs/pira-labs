import Link from 'next/link'
import { SERVICOS } from '@/lib/servicos'
import { CTAButton } from '@/components/shared/CTAButton'

const INK = 'var(--color-ink)'
const WHITE = 'var(--color-white)'
const SAND = 'var(--color-sand)'

export function ServicesSection() {
  return (
    <section id="servicos" aria-label="Serviços" style={{ backgroundColor: INK }}>
      <div className="container-site section-pt section-pb">
        <p
          style={{
            fontFamily: 'var(--font-atyp-text)',
            fontWeight: 600,
            fontSize: '12px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: SAND,
            marginBottom: '24px',
          }}
        >
          Serviços
        </p>
        <h2
          className="font-display"
          style={{
            fontWeight: 600,
            fontSize: 'clamp(30px, 4.4vw, 48px)',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: WHITE,
            maxWidth: '20ch',
            marginBottom: '48px',
          }}
        >
          O que a Pira Labs faz.
        </h2>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ listStyle: 'none', margin: 0, padding: 0, gap: '1px', backgroundColor: 'rgba(245,245,242,0.12)', border: '1px solid rgba(245,245,242,0.12)' }}>
          {SERVICOS.map((s) => (
            <li key={s.id} style={{ backgroundColor: INK }}>
              <Link
                href={`/servicos#${s.id}`}
                className="block h-full"
                style={{ padding: '28px', textDecoration: 'none', display: 'block' }}
              >
                <h3 className="font-display" style={{ color: WHITE, fontSize: '22px', fontWeight: 600, lineHeight: 1.2, marginBottom: '10px' }}>
                  {s.nome}
                </h3>
                <p className="font-body" style={{ color: SAND, fontSize: '16px', lineHeight: 1.55, margin: 0 }}>
                  {s.resumo}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '40px' }}>
          <CTAButton variant="tertiary" href="/servicos" theme="dark">Ver como cada serviço funciona</CTAButton>
        </div>
      </div>
    </section>
  )
}
