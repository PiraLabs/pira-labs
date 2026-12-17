import type { Metadata } from "next";
import Image from "next/image";
import { Section } from "@/components/shared/Section";
import { PageHeader } from "@/components/shared/PageHeader";
import { SOCIAL } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schemas/breadcrumb";

export const dynamic = 'force-static'

const breadcrumb = breadcrumbSchema([
  { name: "Home", url: "https://piralabs.com.br/" },
  { name: "Contato", url: "https://piralabs.com.br/contato" },
]);

export const metadata: Metadata = {
  title: {
    absolute: "Contato · Pira Labs",
  },
  description:
    "Fale com a Pira Labs sobre aulas, palestras, curadoria, mentoria, workshops, consultoria ou C-level as a service. A primeira conversa é gratuita. Respondemos em até dois dias úteis.",
  alternates: {
    canonical: "https://piralabs.com.br/contato",
  },
  openGraph: {
    title: "Contato · Pira Labs",
    description: "Falar com a Pira Labs. Respondemos em até dois dias úteis.",
    url: "https://piralabs.com.br/contato",
    images: [{ url: "/piralabs-og-image.png", width: 1200, height: 630, alt: "Pira Labs" }],
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Contato" },
];

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://piralabs.com.br/contato#webpage",
  url: "https://piralabs.com.br/contato",
  name: "Contato · Pira Labs",
  description:
    "Fale com a Pira Labs sobre aulas, palestras, curadoria, mentoria, workshops, consultoria ou C-level as a service. A primeira conversa é gratuita. Respondemos em até dois dias úteis.",
  isPartOf: { "@id": "https://piralabs.com.br/#website" },
  inLanguage: "pt-BR",
};

export default function ContatoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />

      {/* CONTATO-1 · Header da página */}
      <div className="bg-ink">
        <PageHeader
          breadcrumbs={breadcrumbs}
          h1="Falar com a Pira Labs"
          subtitle="Conte o contexto. A primeira conversa é gratuita e respondemos em até dois dias úteis."
        />
      </div>

      {/* CONTATO-2 · Contato direto por e-mail */}
      <Section variant="ink" paddingY="lg">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 md:justify-between items-start">
          <div className="w-full md:flex-1">
            <h2 className="type-h3" style={{ color: 'var(--color-white)', marginBottom: '2rem' }}>
              Escreva para a Pira Labs
            </h2>
            <p className="font-body mb-8 max-w-xl" style={{ color: 'var(--color-sand)' }}>
              Quanto mais contexto você compartilhar agora, mais útil é a resposta.
            </p>
            <a
              href={`mailto:${SOCIAL.EMAIL}`}
              className="btn-primary"
              style={{ marginBottom: '3.5rem' }}
            >
              Escrever para {SOCIAL.EMAIL}
            </a>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl">
              {/* Localização */}
              <div>
                <p className="font-body font-semibold uppercase tracking-widest mb-2" style={{ fontSize: '12px', letterSpacing: '0.14em', color: 'var(--color-taupe)' }}>
                  Localização
                </p>
                <p className="font-body" style={{ color: 'var(--color-white)' }}>São Paulo, Brasil</p>
              </div>

              {/* LinkedIn */}
              <div>
                <p className="font-body font-semibold uppercase tracking-widest mb-2" style={{ fontSize: '12px', letterSpacing: '0.14em', color: 'var(--color-taupe)' }}>
                  LinkedIn
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href={SOCIAL.PIRA_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-body transition-colors"
                      style={{ color: 'var(--color-sand)' }}
                      aria-label="LinkedIn da Pira Labs (abre em nova aba)"
                    >
                      Pira Labs
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL.GABRIELA_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-body transition-colors"
                      style={{ color: 'var(--color-sand)' }}
                      aria-label="LinkedIn de Gabriela Aguiar (abre em nova aba)"
                    >
                      Gabriela Aguiar
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SOCIAL.CELSO_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-body transition-colors"
                      style={{ color: 'var(--color-sand)' }}
                      aria-label="LinkedIn de Celso Rielli (abre em nova aba)"
                    >
                      Celso Rielli
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Imprensa */}
              <div>
                <p className="font-body font-semibold uppercase tracking-widest mb-2" style={{ fontSize: '12px', letterSpacing: '0.14em', color: 'var(--color-taupe)' }}>
                  Imprensa e parcerias
                </p>
                <p className="font-body leading-relaxed" style={{ fontSize: '14px', color: 'var(--color-taupe)' }}>
                  Para imprensa e parcerias institucionais, o e-mail acima é o canal
                  principal.
                </p>
              </div>
            </div>
          </div>
          <Image
            src="/fotos/gabriela-sorriso.jpg"
            alt="Gabriela Aguiar sorrindo, apoiada em uma grade"
            width={933}
            height={1400}
            sizes="320px"
            className="w-full shrink-0 object-cover"
            style={{ maxWidth: "320px", aspectRatio: "4/5", objectPosition: "center 15%" }}
          />
        </div>
      </Section>
    </>
  );
}
