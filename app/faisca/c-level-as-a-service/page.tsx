export const dynamic = 'force-static';

import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { FinalCTA } from "@/components/shared/FinalCTA";
import { ORIGINS } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schemas/breadcrumb";

const bcSchema = breadcrumbSchema([
  { name: "Home", url: "https://piralabs.com.br/" },
  { name: "Faísca", url: "https://piralabs.com.br/faisca" },
  { name: "C-level as a Service", url: "https://piralabs.com.br/faisca/c-level-as-a-service" },
]);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://piralabs.com.br/faisca/c-level-as-a-service#service",
  name: "C-level as a Service",
  description:
    "Gabriela Aguiar atua como C-level fracionado com presença ativa no processo de decisão do cliente, por período e carga definidos. Não é orientação de longe. É presença dentro do processo.",
  provider: { "@id": "https://piralabs.com.br/#organization" },
  url: "https://piralabs.com.br/faisca/c-level-as-a-service",
  areaServed: "BR",
  inLanguage: "pt-BR",
};

export const metadata: Metadata = {
  title: {
    absolute: "C-level as a Service · Faísca · Pira Labs",
  },
  description:
    "Gabriela Aguiar atua como C-level fracionado com presença ativa no processo de decisão do cliente, por período e carga definidos. Não é mentoria. É presença dentro do processo.",
  alternates: {
    canonical: "https://piralabs.com.br/faisca/c-level-as-a-service",
  },
  openGraph: {
    title: "C-level as a Service · Faísca · Pira Labs",
    description:
      "C-level fracionado com presença ativa.",
    url: "https://piralabs.com.br/faisca/c-level-as-a-service",
    images: [{ url: "https://piralabs.com.br/piralabs-og-image.png", width: 1200, height: 630, alt: "Pira Labs" }],
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Faísca", href: "/faisca" },
  { label: "C-level as a Service" },
];

const INK   = "var(--color-ink)"
const TEAL  = "var(--color-teal)"
const SAND  = "var(--color-sand)"
const WHITE = "var(--color-white)"

export default function CLevelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* C1 · Header (Ink) */}
      <div style={{ backgroundColor: INK }}>
        <PageHeader
          breadcrumbs={breadcrumbs}
          h1="C-level as a Service"
          subtitle="Gabriela Aguiar atua como C-level fracionado com presença ativa no processo de decisão do cliente, por período e carga definidos. Não é orientação de longe. É presença dentro do processo."
        />
      </div>

      {/* C2 · O que é + o que não é (Teal) */}
      <section style={{ backgroundColor: TEAL }}>
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-20 py-16 md:py-24">
          <h2 className="type-h1" style={{ color: WHITE, marginBottom: "40px" }}>
            C-level fracionado com{" "}
            <span style={{ color: "var(--color-ember)" }}>presença</span>{" "}
            no processo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12" style={{ maxWidth: "960px" }}>
            <div>
              <p className="font-body" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: SAND, marginBottom: "16px" }}>
                O que é
              </p>
              <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, fontWeight: 300, color: WHITE }}>
                Gabriela Aguiar atua como C-level fracionado com presença ativa no processo de decisão do cliente por período definido. Pacote de horas e dedicação acordados antes do início. Extensão pode ser pactuada quando o projeto exige continuidade.
              </p>
            </div>
            <div>
              <p className="font-body" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: SAND, marginBottom: "16px" }}>
                O que não é
              </p>
              <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, fontWeight: 300, color: WHITE }}>
                Não é mentoria pontual. Não é orientação externa de quem acompanha de longe e devolve recomendação por reunião. A diferença está em presença: Gabriela está dentro do processo, lendo o que está acontecendo em tempo real, não recebendo um resumo para opinar depois.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C4 · Para quem é (Ink) */}
      <section style={{ backgroundColor: INK }}>
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-20 py-16 md:py-24">
          <h2 className="type-h1" style={{ color: WHITE, marginBottom: "40px" }}>
            Para quem é este produto
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12" style={{ maxWidth: "960px" }}>
            <div>
              <p className="font-body" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: SAND, marginBottom: "16px" }}>
                Para quem é
              </p>
              <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, fontWeight: 300, color: WHITE }}>
                Fundadoras e fundadores que precisam de um par executivo por período determinado: uma decisão estratégica que exige presença, um período de transição com múltiplas variáveis ou um projeto específico que não espera o tempo de uma contratação permanente.
              </p>
            </div>
            <div>
              <p className="font-body" style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: SAND, marginBottom: "16px" }}>
                Para quem não é
              </p>
              <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, fontWeight: 300, color: WHITE }}>
                Quem quer uma reunião mensal de orientação, quem precisa de relatório mais do que de presença, ou quem ainda não tem clareza do que precisa mudar. Nesse último caso, o pocket do INSPIRA ou o INSPIRA completo vem antes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C5 · Formato e dedicação (Teal) */}
      <section style={{ backgroundColor: TEAL }}>
        <div className="mx-auto w-full max-w-[1280px] px-6 md:px-20 py-16 md:py-24">
          <h2 className="type-h1" style={{ color: WHITE, marginBottom: "32px" }}>
            Formato e dedicação
          </h2>
          <div style={{ maxWidth: "680px" }}>
            <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, fontWeight: 300, color: WHITE, marginBottom: "16px" }}>
              O engajamento é desenhado por <span style={{ color: "var(--color-ember)" }}>resultado</span>, com período, carga e critérios de verificação acordados antes do início. Sessões semanais até o primeiro marco acordado, quinzenais para acompanhamento e ajuste de rota.
            </p>
            <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, fontWeight: 300, color: WHITE, marginBottom: "32px" }}>
              Quando o escopo exige continuidade, a extensão é pactuada antes do encerramento.
            </p>
            <p className="font-body" style={{ fontSize: "0.875rem", fontWeight: 400, color: SAND }}>
              Escopo, carga e investimento: sob consulta e disponibilidade.
            </p>
          </div>
        </div>
      </section>

      {/* C6 · CTA final (Sand) */}
      <FinalCTA
        heading="Se o que você leu aqui descreve o que você precisa, o próximo passo é uma conversa, não um compromisso."
        ctaLabel="RESPIRE"
        origin={ORIGINS.FAISCA_CLEVEL}
        theme="dark"
      />
    </>
  );
}
