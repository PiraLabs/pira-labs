const INK     = "var(--color-ink)"
const SAND    = "var(--color-sand)"
const TEALMID = "var(--color-teal-mid)"

const SIGNALS = [
  {
    main:   "A empresa vende, mas a margem não acompanha.",
    detail: "O modelo de trabalho está consumindo o que a receita produz.",
  },
  {
    main:   "A fundadora ou o fundador virou passagem obrigatória para quase tudo.",
    detail: "Quando uma pessoa é o sistema, o sistema tem limite.",
  },
  {
    main:   "A IA entrou pela ferramenta, não pelo fluxo.",
    detail: "Automatizar o processo errado só acelera o problema errado.",
  },
]

export function SignalsSection() {
  return (
    <section id="sinais" style={{ backgroundColor: SAND }}>
      {/* Fronteira de topo — marca ruptura com o Hero (ambos Sand) */}
      <div className="container-site">
        <div style={{ borderTop: "1px solid rgba(5,38,46,0.12)" }} />
      </div>

      <div className="container-site pt-20 pb-16">

        {/* Eyebrow */}
        <p
          style={{
            fontFamily: "var(--font-atyp-text)",
            fontWeight: 600,
            fontSize: "12px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: TEALMID,
            marginBottom: "24px",
          }}
        >
          QUANDO O MODELO COMEÇA A CUSTAR CARO DEMAIS
        </p>

        {/* H2 */}
        <h2
          className="font-display"
          style={{
            color: INK,
            fontSize: "clamp(30px, 4.4vw, 48px)",
            fontWeight: 600,
            lineHeight: 1.1,
            marginBottom: "20px",
            letterSpacing: "-0.02em",
            maxWidth: "16ch",
          }}
        >
          O problema não está onde você está olhando.
        </h2>

        {/* Subtítulo */}
        <p
          className="font-body"
          style={{
            fontSize: "18px",
            fontWeight: 400,
            color: TEALMID,
            lineHeight: 1.6,
            marginBottom: "40px",
            maxWidth: "640px",
          }}
        >
          E quem está dentro paga caro para tentar enxergar isso sozinho.
        </p>

        {/* Parágrafos */}
        <div style={{ maxWidth: "680px", marginBottom: "56px" }}>
          <p
            className="font-body"
            style={{
              fontSize: "18px",
              fontWeight: 400,
              color: INK,
              lineHeight: 1.6,
              marginBottom: "24px",
            }}
          >
            Empresas de serviços não param de crescer por falta de esforço. Param quando o modelo pelo qual o trabalho é feito, cobrado e entregue deixou de sustentar o crescimento. O sinal aparece nos números, mas a causa está na estrutura. E a estrutura não muda enquanto quem precisa mudá-la está operando dentro dela.
          </p>
        </div>

        {/* Lista de sintomas — estática, tudo visível, zero JS */}
        <ul style={{ margin: 0, padding: 0, borderBottom: "1px solid rgba(5,38,46,0.12)", listStyle: "none" }}>
          {SIGNALS.map((s, i) => {
            const num = String(i + 1).padStart(2, "0")
            return (
              <li
                key={i}
                style={{
                  borderTop: "1px solid rgba(5,38,46,0.12)",
                  padding: "20px 0",
                  display: "flex",
                  gap: "16px",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-atyp-text)",
                    fontWeight: 600,
                    fontSize: "15px",
                    color: TEALMID,
                    minWidth: "24px",
                    flexShrink: 0,
                  }}
                >
                  {num}
                </span>
                <div>
                  <p
                    className="font-display"
                    style={{
                      fontWeight: 500,
                      fontSize: "clamp(20px, 2vw, 26px)",
                      color: INK,
                      lineHeight: 1.25,
                      margin: 0,
                    }}
                  >
                    {s.main}
                  </p>
                  <p
                    className="font-body"
                    style={{
                      fontWeight: 400,
                      fontSize: "16px",
                      color: TEALMID,
                      lineHeight: 1.55,
                      marginTop: "8px",
                      marginBottom: 0,
                    }}
                  >
                    {s.detail}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>

      </div>
    </section>
  )
}
