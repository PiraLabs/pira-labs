/* Faixa de clientes no padrão do cartão "Feliz 2027":
   logos monocromáticos em Ink, uma linha, fio fino acima, rótulo em caixa alta espaçada.
   Cliente sem logo, ou com logo só de símbolo, mostra o nome em texto. */
import { CLIENTES } from '@/lib/clientes'

const INK = 'var(--color-ink)'

export function ClientsStrip({
  label = 'Clientes',
  background = 'var(--color-sand)',
}: {
  label?: string
  background?: string
}) {
  return (
    <section aria-label="Clientes" style={{ backgroundColor: background }}>
      <div className="container-site" style={{ paddingTop: 'clamp(3.5rem, 7vw, 5.5rem)', paddingBottom: 'clamp(3.5rem, 7vw, 5.5rem)' }}>
        <p
          style={{
            fontFamily: 'var(--font-atyp-text)',
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: INK,
            textAlign: 'center',
            margin: '0 0 28px 0',
          }}
        >
          {label}
        </p>
        <div style={{ borderTop: '1px solid rgba(5,38,46,0.35)', marginBottom: '36px' }} />
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            columnGap: 'clamp(28px, 4vw, 56px)',
            rowGap: '32px',
          }}
        >
          {CLIENTES.map((c) => (
            <li key={c.nome} style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '48px' }}>
              {c.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.logo} alt={c.comNome ? '' : c.nome} style={{ height: `${c.altura ?? 28}px`, width: 'auto' }} />
              )}
              {(!c.logo || c.comNome) && (
                <span
                  style={{
                    fontFamily: 'var(--font-atyp-display)',
                    fontWeight: 600,
                    fontSize: '15px',
                    letterSpacing: '0.01em',
                    color: INK,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {c.nome}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
