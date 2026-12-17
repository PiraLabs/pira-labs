export const dynamic = 'force-static';

import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shared/PageHeader";
import { FinalCTA } from "@/components/shared/FinalCTA";
import { MediaKit } from "@/components/shared/MediaKit";
import { ORIGINS } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schemas/breadcrumb";

const schemas = {
  breadcrumb: breadcrumbSchema([
    { name: "Home", url: "https://piralabs.com.br/" },
    { name: "Sobre", url: "https://piralabs.com.br/sobre" },
  ]),
  gabriela: {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://piralabs.com.br/sobre#gabriela",
    name: "Gabriela Aguiar",
    jobTitle: "CEO e fundadora",
    worksFor: { "@id": "https://piralabs.com.br/#organization" },
    description: "CEO e fundadora da Pira Labs. Mais de uma década em ecossistemas de inovação, parcerias estratégicas e desenvolvimento de negócios. Executiva de Inovação, Ecossistemas e Parcerias na Plug and Play Tech Center Brasil entre 2019 e 2025, conectando startups, corporações, investidores, universidades e governo. Antes, Senior Project Manager em CBRE e JLL entre 2012 e 2019, alocada junto aos times de clientes como Google, Amazon, Meta e X em projetos corporativos de expansão e workplace. Professora e mentora em inovação e empreendedorismo na FIAP e no Instituto Cidades Responsivas. Mentora de startups e empreendedoras na FGV Ventures, FINEP, German Accelerator, Unicamp e Casa B2Mommy. MIT, educação executiva em uso estratégico de IA para negócios, em andamento.",
    sameAs: [
      "https://www.linkedin.com/in/gabrielaaguiarvs/",
      "https://www.wikidata.org/wiki/Q138846653",
      "https://www.crunchbase.com/person/gabriela-aguiar-a12a",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Insper" },
      { "@type": "CollegeOrUniversity", name: "ESAMC" },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Educação executiva em uso estratégico de IA para negócios (em andamento)",
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: "MIT" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "MBA em Gerenciamento de Marketing",
        credentialCategory: "MBA",
        recognizedBy: { "@type": "EducationalOrganization", name: "Insper" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Graduação em Relações Internacionais",
        credentialCategory: "degree",
        recognizedBy: { "@type": "EducationalOrganization", name: "ESAMC" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Project Management Professional (PMP)",
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: "PMI" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "LEED Green Associate",
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: "GBC" },
      },
    ],
    knowsLanguage: [
      { "@type": "Language", name: "Português" },
      { "@type": "Language", name: "Inglês" },
    ],
    knowsAbout: [
      "Creative Business Turnaround",
      "inovação",
      "inteligência artificial aplicada a negócios",
      "diagnóstico empresarial",
      "IA aplicada à operação",
      "inovação em empresas de serviços",
      "desenvolvimento de negócios",
      "parcerias estratégicas",
      "ecossistemas de inovação",
      "futuro do trabalho",
    ],
  },
  celso: {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://piralabs.com.br/sobre#celso",
    name: "Celso Rielli",
    jobTitle: "Sócio e advogado, responsável pela frente jurídica e pela parte técnica",
    worksFor: { "@id": "https://piralabs.com.br/#organization" },
    description: "Sócio e advogado da Pira Labs, responsável pela frente jurídica e pela parte técnica. Mais de 25 anos em operações complexas. Diretor de Ativação de Marcas e Eventos na Cheil entre 2014 e 2017, liderou a operação brasileira da Samsung nos Jogos Olímpicos Rio 2016 em parceria com o time da Coreia. Advogado, formado em Direito pelo Mackenzie.",
    sameAs: [
      "https://www.linkedin.com/in/celsorielli/",
      "https://www.wikidata.org/wiki/Q138846692",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Insper" },
      { "@type": "CollegeOrUniversity", name: "ESPM" },
      { "@type": "CollegeOrUniversity", name: "FAAP" },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Applied AI Certificate Program (em andamento)",
        credentialCategory: "certificate",
        recognizedBy: { "@type": "Organization", name: "MIT" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "MBA Executivo",
        credentialCategory: "MBA",
        recognizedBy: { "@type": "EducationalOrganization", name: "Insper" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Pós-graduação em Marketing",
        credentialCategory: "postgraduate",
        recognizedBy: { "@type": "EducationalOrganization", name: "ESPM" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Publicidade e Cinema",
        credentialCategory: "degree",
        recognizedBy: { "@type": "EducationalOrganization", name: "FAAP" },
      },
    ],
    award: ["Cannes Lions", "Effie Awards", "MMA", "Wave Festival", "Profissionais do Ano"],
    knowsLanguage: [
      { "@type": "Language", name: "Português" },
      { "@type": "Language", name: "Inglês" },
      { "@type": "Language", name: "Espanhol" },
      { "@type": "Language", name: "Italiano" },
    ],
    knowsAbout: [
      "execução operacional",
      "redesenho de processos",
      "consultoria jurídica com IA",
      "governança de uso de IA",
      "Creative Business Turnaround",
      "gestão de P&L",
      "turnaround de margem",
      "governança de PMO",
    ],
  },
};

const DESC =
  "A Pira Labs prepara empresas e instituições para decidir antes da crise, com inovação, IA e estratégia. Liderada por Gabriela Aguiar, com o advogado Celso Rielli à frente da frente jurídica e da parte técnica.";

export const metadata: Metadata = {
  title: { absolute: "Sobre · Pira Labs" },
  description: DESC,
  alternates: { canonical: "https://piralabs.com.br/sobre" },
  openGraph: {
    title: "Sobre · Pira Labs",
    description: DESC,
    url: "https://piralabs.com.br/sobre",
    images: [{ url: "https://piralabs.com.br/piralabs-og-image.png", width: 1200, height: 630, alt: "Pira Labs" }],
  },
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://piralabs.com.br/sobre#webpage",
  url: "https://piralabs.com.br/sobre",
  name: "Sobre · Pira Labs",
  description: DESC,
  isPartOf: { "@id": "https://piralabs.com.br/#website" },
  about: [
    { "@id": "https://piralabs.com.br/sobre#gabriela" },
    { "@id": "https://piralabs.com.br/sobre#celso" },
  ],
  inLanguage: "pt-BR",
};

const TESES = [
  {
    titulo: "Quanto mais tarde a intervenção, menos opções e maior o custo de cada uma.",
    texto:
      "Enquanto a janela está aberta, a empresa ainda tem clientes, caixa e reputação para agir. Mudar nesse momento é processo. Depois que a crise se instala, a mudança vira contenção de dano.",
  },
  {
    titulo: "Mais do mesmo não resolve.",
    texto:
      "Vender mais não resolve a margem que encolhe. Contratar mais não resolve a entrega que não melhora. Adotar mais ferramentas não resolve o fluxo de trabalho errado, só o faz rodar mais rápido.",
  },
  {
    titulo: "IA sem governança vira risco, não vantagem.",
    texto:
      "Quando modelos e automações passam a influenciar decisão e entrega, alguém precisa definir o que a ferramenta faz, quem revisa o que ela produziu e quem responde quando ela erra.",
  },
];

const label: React.CSSProperties = { fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" };
const p18: React.CSSProperties = { fontSize: "18px", lineHeight: 1.6, fontWeight: 400 };

export default function SobrePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.gabriela) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.celso) }} />

      <div className="bg-sand">
        <PageHeader
          theme="light"
          breadcrumbs={[{ label: "Início", href: "/" }, { label: "Sobre" }]}
          eyebrow="Sobre"
          h1="Inovação, IA e estratégia antes da crise."
          subtitle="A Pira Labs trabalha com empresas e instituições que querem mudar enquanto ainda têm clientes, caixa e reputação para escolher o caminho."
        />
      </div>

      {/* Gabriela Aguiar (Teal) */}
      <section className="bg-teal w-full" aria-labelledby="sobre-gabriela" id="gabriela">
        <div className="container-site section-padding">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">
            <div className="w-full md:w-[42%] shrink-0">
              <div className="w-full overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <Image src="/fotos/gabriela-retrato.jpg" alt="Gabriela Aguiar, CEO e fundadora da Pira Labs" width={933} height={1400} sizes="(max-width: 768px) 100vw, 42vw" className="w-full h-full object-cover" style={{ objectPosition: "center 70%" }} priority />
              </div>
            </div>
            <div className="w-full md:flex-1">
              <h2 id="sobre-gabriela" className="font-display mb-3" style={{ fontWeight: 600, fontSize: "clamp(38px, 6.5vw, 72px)", lineHeight: 1.05, color: "var(--color-white)", letterSpacing: "-0.025em" }}>
                Gabriela Aguiar
              </h2>
              <p className="font-body mb-6" style={{ ...label, color: "var(--color-sand)" }}>CEO e fundadora</p>
              <p className="font-body mb-6" style={{ ...p18, color: "var(--color-white)" }}>
                Gabriela lidera a Pira Labs. São mais de dez anos em ecossistemas de inovação, parcerias estratégicas e desenvolvimento de negócios, entre corporações, startups, universidades e governo. Hoje ensina, mentora, faz curadoria de eventos e conduz os projetos de consultoria da Pira Labs.
              </p>
              <details style={{ marginTop: "1.5rem" }}>
                <summary className="font-body" style={{ ...label, color: "var(--color-sand)", cursor: "pointer", listStyle: "none" }}>Trajetória completa →</summary>
                <div style={{ marginTop: "1.5rem" }}>
                  <p className="font-body" style={{ ...p18, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    Entre 2019 e 2025, como Executiva de Inovação, Ecossistemas e Parcerias na Plug and Play Tech Center Brasil, conectou startups, corporações, investidores, universidades e governo em programas de inovação aberta. Antes disso, entre 2012 e 2019, atuou como Senior Project Manager na CBRE e na JLL, alocada junto aos times de clientes como Google, Amazon, Meta e X em projetos corporativos de expansão e workplace.
                  </p>
                  <p className="font-body" style={{ ...p18, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    É professora e mentora em inovação e empreendedorismo na FIAP e no Instituto Cidades Responsivas. Como mentora de startups e empreendedoras, passou por FGV Ventures, FINEP, German Accelerator, Unicamp e Casa B2Mommy.
                  </p>
                  <p className="font-body" style={{ ...p18, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    Palestrante, moderadora e curadora em eventos de inovação, tecnologia e ecossistemas, incluindo Web Summit, Global Summit, ClimateHack, ABES Summit e o Festival Cidade do Futuro. Foi selecionada para o 90 Day Finn, programa internacional da Helsinki Partners na edição Deep Tech.
                  </p>
                  <p className="font-body" style={{ ...p18, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    Cursa educação executiva em uso estratégico de IA para negócios no MIT, em andamento. Tem MBA em Gerenciamento de Marketing pelo Insper e graduação em Relações Internacionais pela ESAMC. É certificada PMP pelo PMI e LEED Green Associate pelo GBC. Fala português e inglês.
                  </p>
                </div>
              </details>
              <a href="https://www.linkedin.com/in/gabrielaaguiarvs/" target="_blank" rel="noopener noreferrer" className="font-body inline-flex items-center gap-2 mt-6" style={{ ...label, color: "var(--color-sand)", textDecoration: "none" }} aria-label="LinkedIn de Gabriela Aguiar">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Abordagem e como pensamos (Sand) */}
      <section className="bg-sand section-padding" id="abordagem" style={{ scrollMarginTop: "88px" }}>
        <div className="container-site">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 md:items-center mb-16">
            <div className="w-full md:flex-1">
              <p className="font-body mb-4" style={{ ...label, color: "var(--color-teal-mid)" }}>Abordagem · Creative Business Turnaround</p>
              <h2 className="font-display font-semibold mb-8" style={{ fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: 1.1, color: "var(--color-ink)", letterSpacing: "-0.02em", maxWidth: "22ch" }}>
                A inteligência do turnaround, aplicada antes da emergência.
              </h2>
              <p className="font-body" style={{ ...p18, color: "var(--color-ink)", maxWidth: "62ch" }}>
                Turnaround costuma chegar quando a empresa já está no limite. A Pira Labs faz o caminho inverso: lê os sinais enquanto ainda há opções, redesenha o que precisa mudar e acompanha a execução até o resultado aparecer.
              </p>
            </div>
            <div className="w-full md:w-[36%] shrink-0">
              <Image src="/fotos/gabriela-sentada.jpg" alt="Gabriela Aguiar sentada em um cubo branco, em um galpão de estrutura aparente" width={933} height={1400} sizes="(max-width: 768px) 100vw, 36vw" className="w-full object-cover" style={{ aspectRatio: "4/5", objectPosition: "center 75%" }} />
            </div>
          </div>
          <div id="como-pensamos" style={{ scrollMarginTop: "88px" }}>
            <p className="font-body mb-6" style={{ ...label, color: "var(--color-teal-mid)" }}>Como pensamos</p>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {TESES.map((t) => (
                <li key={t.titulo} style={{ borderTop: "1px solid rgba(5,38,46,0.2)", paddingTop: "20px" }}>
                  <h3 className="font-display" style={{ fontSize: "22px", fontWeight: 600, lineHeight: 1.25, color: "var(--color-ink)", marginBottom: "12px" }}>{t.titulo}</h3>
                  <p className="font-body" style={{ fontSize: "16px", lineHeight: 1.6, color: "var(--color-ink)", margin: 0 }}>{t.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Celso Rielli (Ink), bloco curto */}
      <section className="bg-ink w-full" aria-labelledby="sobre-celso" id="celso">
        <div className="container-site section-padding">
          <div className="flex flex-col md:flex-row gap-10 md:gap-12 items-start">
            <div className="w-full md:w-[26%] shrink-0" style={{ maxWidth: "320px" }}>
              <div className="w-full overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <Image src="/celso-gama.png" alt="Celso Rielli, sócio da Pira Labs" width={400} height={500} className="w-full h-full object-cover" style={{ objectPosition: "center top" }} />
              </div>
            </div>
            <div className="w-full md:flex-1">
              <h2 id="sobre-celso" className="font-display mb-3" style={{ fontWeight: 600, fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: 1.1, color: "var(--color-white)", letterSpacing: "-0.02em" }}>
                Celso Rielli
              </h2>
              <p className="font-body mb-6" style={{ ...label, color: "var(--color-sand)" }}>Sócio · Jurídico e técnica</p>
              <p className="font-body mb-6" style={{ ...p18, color: "var(--color-white)", maxWidth: "62ch" }}>
                Celso é advogado e responde pela consultoria jurídica da Pira Labs, com camadas de IA e operação, e pela parte técnica dos projetos. São mais de 25 anos em operações complexas. Formado em Direito pelo Mackenzie, cursa o MIT Applied AI Certificate Program.
              </p>
              <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", alignItems: "center" }}>
                <a href="/servicos#consultoria" className="btn-secondary">Ver Consultoria</a>
                <a href="https://www.linkedin.com/in/celsorielli/" target="_blank" rel="noopener noreferrer" className="font-body" style={{ ...label, color: "var(--color-sand)", textDecoration: "none" }} aria-label="LinkedIn de Celso Rielli">LinkedIn ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imprensa (Ink) */}
      <section className="bg-ink section-pb">
        <div className="container-site hr-on-dark seam-pt">
          <p className="font-body mb-6" style={{ ...label, color: "var(--color-sand)" }}>Para imprensa, palestras e parcerias</p>
          <MediaKit className="max-w-2xl" />
        </div>
      </section>

      <FinalCTA heading="Vamos conversar enquanto ainda há escolha." ctaLabel="Contato" origin={ORIGINS.SOBRE} />
    </>
  );
}
