/* HOME · Abordagem · fundo Sand. Creative Business Turnaround fica como nome da abordagem,
   explicado em poucas linhas (decisão de 14/12). Sem reivindicação de categoria. */

import Image from 'next/image'

const INK = 'var(--color-ink)'
const TEALMID = 'var(--color-teal-mid)'

export function CBTSection() {
  return (
    <section aria-label="Abordagem" style={{ backgroundColor: 'var(--color-white)' }}>
      <div className="container-site section-pt section-pb flex flex-col md:flex-row gap-10 md:gap-16 md:items-center">
        <div className="w-full md:flex-1">
          <p
            style={{
              fontFamily: 'var(--font-atyp-text)',
              fontWeight: 600,
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: TEALMID,
              marginBottom: '24px',
            }}
          >
            Abordagem · Creative Business Turnaround
          </p>
          <h2
            className="font-display"
            style={{
              fontWeight: 600,
              fontSize: 'clamp(28px, 4vw, 44px)',
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: INK,
              maxWidth: '22ch',
              marginBottom: '28px',
            }}
          >
            Mudar quando ainda é um processo, e não uma crise.
          </h2>
          <div style={{ maxWidth: '680px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p className="font-body" style={{ fontSize: '18px', lineHeight: 1.6, color: INK, margin: 0 }}>
              Turnaround tradicional chega quando a crise já tomou conta e cada decisão custa caro. A Pira Labs trabalha antes:
              quando a empresa ainda tem clientes, caixa e reputação, mas o modelo de trabalho começou a pesar.
            </p>
            <p className="font-body" style={{ fontSize: '18px', lineHeight: 1.6, color: INK, margin: 0 }}>
              Chamamos essa abordagem de Creative Business Turnaround. O &ldquo;creative&rdquo; é estrutural: em empresas de
              serviços, o problema costuma estar em como o valor é criado, entregue e percebido.
            </p>
          </div>
        </div>
        <div className="w-full md:w-[34%] shrink-0">
          <Image
            src="/fotos/gabriela-roxo-sorriso.jpg"
            alt="Gabriela Aguiar sorrindo, sentada em uma poltrona preta"
            width={933}
            height={1400}
            sizes="(max-width: 768px) 100vw, 34vw"
            className="w-full object-cover"
            style={{ aspectRatio: '4 / 5', objectPosition: 'center 70%' }}
          />
        </div>
      </div>
    </section>
  )
}
