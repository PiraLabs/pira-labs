import Image from 'next/image'
import { CTAButton } from '@/components/shared/CTAButton'
import { ORIGINS } from '@/lib/constants'

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Pira Labs"
      style={{ backgroundColor: 'var(--color-sand)', position: 'relative', overflow: 'hidden' }}
    >
      {/* Arte da marca: fundo Sand igual ao da seção, sangra até a borda direita no desktop */}
      <div className="hidden md:block" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '50%' }}>
        <Image
          src="/hero-pira-labs.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          style={{ objectFit: 'cover', objectPosition: '70% bottom' }}
        />
      </div>

      <div className="container-site pt-16 pb-12 md:pt-24 md:pb-24" style={{ position: 'relative' }}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center">
          <div className="md:col-span-6">
            <p
              className="font-body"
              style={{
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-teal-mid)',
                marginBottom: '24px',
              }}
            >
              Pira Labs
            </p>

            <h1
              className="font-display"
              style={{
                color: 'var(--color-ink)',
                fontSize: 'clamp(42px, 5.4vw, 76px)',
                lineHeight: 1.02,
                letterSpacing: '-0.035em',
                fontWeight: 700,
                marginBottom: '28px',
                textWrap: 'balance',
              }}
            >
              Preparamos a empresa para que ela não entre em crise.
            </h1>

            <p
              className="font-body"
              style={{ color: 'var(--color-ink)', fontSize: '18px', lineHeight: 1.6, marginBottom: '16px', maxWidth: '600px' }}
            >
              Aulas, palestras, curadoria, mentoria e consultoria em inovação, IA e estratégia, para empresas e
              instituições que querem decidir enquanto ainda têm opções.
            </p>

            <p
              className="font-body"
              style={{ color: 'var(--color-teal-mid)', fontSize: '16px', lineHeight: 1.6, marginBottom: '36px', maxWidth: '600px' }}
            >
              Liderada por Gabriela Aguiar.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
              <CTAButton href="/contato" variant="primary" theme="light" origin={ORIGINS.HOME}>
                Contato
              </CTAButton>
              <CTAButton variant="tertiary" href="/servicos" theme="light">Ver serviços</CTAButton>
            </div>
          </div>

        </div>
      </div>

      <div className="md:hidden">
        <Image
          src="/hero-pira-labs.jpg"
          alt=""
          width={1800}
          height={1625}
          sizes="100vw"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>
    </section>
  )
}
