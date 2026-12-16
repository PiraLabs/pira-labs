import { SOCIAL } from "@/lib/constants";

type Appearance = {
  label: string;
  href?: string;
};

type MediaKitProps = {
  appearances?: Appearance[];
  pressKitHref?: string;
  className?: string;
};

export function MediaKit({
  appearances = [],
  pressKitHref,
  className = "",
}: MediaKitProps) {
  return (
    <div className={className}>
      <p className="font-body text-lg leading-relaxed mb-6" style={{ color: "var(--color-sand)" }}>
        Para entrevistas, palestras, eventos ou parcerias institucionais, escrever para{" "}
        <a
          href="mailto:contato@piralabs.com.br"
          className="!text-white underline"
          style={{ color: "var(--color-white)" }}
          aria-label="Enviar email para Pira Labs"
        >
          contato@piralabs.com.br
        </a>{" "}
        com o contexto.
      </p>

      {appearances.length > 0 && (
        <div className="mb-6">
          <p className="font-body font-semibold uppercase mb-3" style={{ fontSize: "12px", letterSpacing: "0.14em", color: "var(--color-taupe)" }}>
            Aparições recentes
          </p>
          <ul className="space-y-2">
            {appearances.map((item, index) => (
              <li key={index}>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-body transition-colors"
                    style={{ color: "var(--color-taupe)" }}
                  >
                    {item.label}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                ) : (
                  <span className="text-sm font-body" style={{ color: "var(--color-taupe)" }}>{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-3 mt-6">
        {pressKitHref && (
          <a
            href={pressKitHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body"
            style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-taupe)", textDecoration: "none" }}
          >
            Download de bios e fotos em alta resolução
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        )}
        <a
          href={SOCIAL.PIRA_LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body inline-flex items-center gap-2"
          style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-taupe)", textDecoration: "none" }}
          aria-label="LinkedIn Pira Labs (abre em nova aba)"
        >
          LinkedIn Pira Labs
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href={SOCIAL.GABRIELA_LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body inline-flex items-center gap-2"
          style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-taupe)", textDecoration: "none" }}
          aria-label="LinkedIn Gabriela Aguiar (abre em nova aba)"
        >
          LinkedIn Gabriela Aguiar
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a
          href={SOCIAL.CELSO_LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body inline-flex items-center gap-2"
          style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-taupe)", textDecoration: "none" }}
          aria-label="LinkedIn Celso Rielli (abre em nova aba)"
        >
          LinkedIn Celso Rielli
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}
