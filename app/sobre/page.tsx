export const dynamic = 'force-static';

import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/shared/PageHeader";
import { FinalCTA } from "@/components/shared/FinalCTA";
import { MediaKit } from "@/components/shared/MediaKit";
import { ORIGINS, SOCIAL } from "@/lib/constants";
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
    jobTitle: "CEO and Co-founder",
    worksFor: { "@id": "https://piralabs.com.br/#organization" },
    description: "CEO e cofundadora da Pira Labs, conduz o INSPIRA, o diagnóstico que lê seis camadas do negócio antes de nomear qualquer problema. Mais de uma década em ecossistemas de inovação, parcerias estratégicas e desenvolvimento de negócios. Executiva de Inovação, Ecossistemas e Parcerias na Plug and Play Tech Center Brasil entre 2019 e 2025, conectando startups, corporações, investidores, universidades e governo. Antes, Senior Project Manager em CBRE e JLL entre 2012 e 2019, alocada junto aos times de clientes como Google, Amazon, Meta e X em projetos corporativos de expansão e workplace. Professora e mentora em inovação e empreendedorismo na FIAP e no Instituto Cidades Responsivas. Mentora de startups e empreendedoras na FGV Ventures, FINEP, German Accelerator, Unicamp e Casa B2Mommy. MIT, educação executiva em uso estratégico de IA para negócios, em andamento.",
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
    jobTitle: "COO and Co-founder",
    worksFor: { "@id": "https://piralabs.com.br/#organization" },
    description: "COO e cofundador da Pira Labs, conduz o TRANSPIRA, o braço de execução que entra na operação do cliente e sai quando os resultados acordados são verificados. Mais de 25 anos em operações complexas. Diretor de Ativação de Marcas e Eventos na Cheil entre 2014 e 2017, liderou a operação brasileira da Samsung nos Jogos Olímpicos Rio 2016 em parceria com o time da Coreia, com 622 profissionais e mais de 100 fornecedores, e escalou a receita da unidade de R$ 16 milhões para R$ 163 milhões em 24 meses. Bacharelando em Direito (Mackenzie).",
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
      "legal ops com IA",
      "governança de uso de IA",
      "Creative Business Turnaround",
      "gestão de P&L",
      "turnaround de margem",
      "governança de PMO",
    ],
  },
};

export const metadata: Metadata = {
  title: {
    absolute: "Sobre · Pira Labs · Gabriela Aguiar e Celso Rielli",
  },
  description:
    "A Pira Labs é uma consultoria boutique de Creative Business Turnaround para empresas de serviços que precisam transformar sinais fracos em decisão, proteger reputação e voltar a crescer com margem, antes que a janela se feche. Conheça Gabriela Aguiar e Celso Rielli, os fundadores.",
  alternates: {
    canonical: "https://piralabs.com.br/sobre",
  },
  openGraph: {
    title: "Sobre · Pira Labs · Gabriela Aguiar e Celso Rielli",
    description:
      "Consultoria boutique de Creative Business Turnaround. Gabriela e Celso em cada projeto, do diagnóstico à entrega.",
    url: "https://piralabs.com.br/sobre",
    images: [{ url: "https://piralabs.com.br/piralabs-og-image.png", width: 1200, height: 630, alt: "Pira Labs" }],
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Sobre" },
];

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://piralabs.com.br/sobre#webpage",
  url: "https://piralabs.com.br/sobre",
  name: "Sobre · Pira Labs · Gabriela Aguiar e Celso Rielli",
  description:
    "A Pira Labs é uma consultoria boutique de Creative Business Turnaround para empresas de serviços que precisam transformar sinais fracos em decisão, proteger reputação e voltar a crescer com margem, antes que a janela se feche. Conheça Gabriela Aguiar e Celso Rielli, os fundadores.",
  isPartOf: { "@id": "https://piralabs.com.br/#website" },
  about: [
    { "@id": "https://piralabs.com.br/sobre#gabriela" },
    { "@id": "https://piralabs.com.br/sobre#celso" },
  ],
  inLanguage: "pt-BR",
};

export default function SobrePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.gabriela) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.celso) }} />

      {/* SOBRE-1 · Header (Sand) */}
      <div className="bg-sand">
        <PageHeader
          theme="light"
          breadcrumbs={breadcrumbs}
          h1="Duas lentes. Uma só operação."
          subtitle="Consultoria boutique de Creative Business Turnaround para empresas de serviços que precisam transformar sinais fracos em decisão, proteger reputação e voltar a crescer com margem, antes que a janela se feche."
        />
      </div>

      {/* SOBRE-2 · Por que a Pira Labs existe (Sand) · divisor 1px na fronteira Sand→Sand com o hero */}
      <section className="bg-sand section-pb">
        <div className="container-site hr-on-light seam-pt">
          <div className="max-w-3xl space-y-5">
            <p className="font-body leading-relaxed text-lg" style={{ color: "var(--color-ink)" }}>
              A Pira Labs existe para o momento em que o fundador percebe que o modelo de trabalho começou a custar mais do que entrega, e que mudar enquanto a empresa ainda tem clientes, caixa e reputação é diferente de mudar quando não há mais escolha.
            </p>
            <p className="font-body leading-relaxed text-lg" style={{ color: "var(--color-ink)" }}>
              Boutique não é eufemismo para pequeno. É{" "}
              <span style={{ color: "var(--color-ember-deep)" }}>escolha</span>{" "}
              deliberada. Cada projeto tem Gabriela e Celso do diagnóstico à entrega. Sem camada intermediária entre quem entende o problema e quem resolve.
            </p>
          </div>
        </div>
      </section>

      {/* SOBRE-3 · Gabriela Aguiar (Teal) */}
      <section className="bg-teal w-full" aria-labelledby="sobre-gabriela">
        <div className="container-site section-padding">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">

            {/* COLUNA ESQUERDA — FOTO */}
            <div className="w-full md:w-[42%] shrink-0">
              <div className="w-full overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: "0" }}>
                <Image
                  src="/gabriela-aguiar.png"
                  alt="Gabriela Aguiar, CEO e cofundadora da Pira Labs"
                  width={640}
                  height={800}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 10%" }}
                  priority
                />
              </div>
            </div>

            {/* COLUNA DIREITA — TEXTO */}
            <div className="w-full md:flex-1">

              {/* NOME */}
              <h2 id="sobre-gabriela" className="font-display mb-3" style={{ fontWeight: 600, fontSize: "clamp(38px, 6.5vw, 72px)", lineHeight: 1.05, color: "var(--color-white)", letterSpacing: "-0.025em" }}>
                Gabriela Aguiar
              </h2>

              {/* PAPEL */}
              <p className="font-body mb-6" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                <span style={{ color: "var(--color-sand)" }}>CEO e cofundadora</span>
                <a href="/inspira" style={{ color: "var(--color-sand)", textDecoration: "none" }}> · Conduz o INSPIRA</a>
              </p>

              {/* BIO CURTA */}
              <div className="space-y-4 mb-8">
                <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)" }}>
                  Gabriela conduz o INSPIRA na Pira Labs: o diagnóstico que lê seis camadas do negócio antes de nomear qualquer problema. Com mais de uma década em ecossistemas globais de inovação e formação em andamento no MIT Universal AI Foundational Modules, ela chega antes de o mapa existir. A trajetória completa explica por quê.
                </p>
              </div>

              {/* QUOTE */}
              <blockquote className="font-display" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 400, lineHeight: 1.6, color: "var(--color-white)", fontStyle: "normal", marginTop: "2rem", marginBottom: "2rem", padding: 0 }}>
                &ldquo;O diagnóstico não inventa o problema. <span style={{ color: "var(--color-ember)" }}>Revela</span>{" "}o que a fundadora ou o fundador já sentia mas ainda não havia encontrado palavras para nomear.&rdquo;
              </blockquote>

              {/* TRAJETÓRIA COMPLETA */}
              <details className="details-clean" style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
                <summary className="font-body" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-sand)", cursor: "pointer", listStyle: "none" }}>
                  Trajetória completa →
                </summary>
                <div style={{ marginTop: "1.5rem" }}>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    São mais de dez anos em ecossistemas de inovação, parcerias estratégicas e desenvolvimento de negócios. Entre 2019 e 2025, como Executiva de Inovação, Ecossistemas e Parcerias na Plug and Play Tech Center Brasil, conectou startups, corporações, investidores, universidades e governo em programas de inovação aberta. Antes disso, entre 2012 e 2019, atuou como Senior Project Manager na CBRE e na JLL, alocada junto aos times de clientes como Google, Amazon, Meta e X em projetos corporativos de expansão e workplace.
                  </p>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    É professora e mentora em inovação e empreendedorismo na FIAP e no Instituto Cidades Responsivas, e atua em programas de aceleração de empreendedorismo e tecnologia ligados ao ITA e à USP. Como mentora de startups e empreendedoras, passou por FGV Ventures, FINEP, German Accelerator, Unicamp e Casa B2Mommy.
                  </p>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    Palestrante, moderadora e curadora em eventos de inovação, tecnologia e ecossistemas, incluindo Web Summit, Global Summit, ClimateHack, ABES Summit e o Festival Cidade do Futuro. Foi selecionada para o 90 Day Finn, programa internacional da Helsinki Partners na edição Deep Tech.
                  </p>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    Cursa educação executiva em uso estratégico de IA para negócios no MIT, em andamento. Tem MBA em Gerenciamento de Marketing pelo Insper e graduação em Relações Internacionais pela ESAMC. É certificada PMP pelo PMI e LEED Green Associate pelo GBC. Fala português e inglês.
                  </p>
                </div>
              </details>

              {/* LINKEDIN */}
              <a href="https://www.linkedin.com/in/gabrielaaguiarvs/" target="_blank" rel="noopener noreferrer" className="font-body inline-flex items-center gap-2 mt-6 mb-4" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-sand)", textDecoration: "none" }} aria-label="LinkedIn de Gabriela Aguiar">
                LinkedIn
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              {/* MICRO-CTA (BTN-3) */}
              <div style={{ marginTop: "2rem" }}>
                <a href="/inspira" className="btn-tertiary" style={{ color: "var(--color-sand)" }}>
                  Ver o INSPIRA
                  <span aria-hidden="true">→</span>
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SOBRE-4 · Celso Rielli (Ink) */}
      <section className="bg-ink w-full" aria-labelledby="sobre-celso">
        <div className="container-site section-padding">
          <div className="flex flex-col md:flex-row-reverse gap-10 md:gap-16 items-start">

            {/* COLUNA DIREITA — FOTO (primeiro no DOM para mobile em cima) */}
            <div className="w-full md:w-[42%] shrink-0">
              <div className="w-full overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: "0" }}>
                <Image
                  src="/celso-gama.png"
                  alt="Celso Rielli, COO e cofundador da Pira Labs"
                  width={640}
                  height={800}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center top" }}
                />
              </div>
            </div>

            {/* COLUNA ESQUERDA — TEXTO */}
            <div className="w-full md:flex-1">

              {/* NOME */}
              <h2 id="sobre-celso" className="font-display mb-3" style={{ fontWeight: 600, fontSize: "clamp(38px, 6.5vw, 72px)", lineHeight: 1.05, color: "var(--color-white)", letterSpacing: "-0.025em" }}>
                Celso Rielli
              </h2>

              {/* PAPEL */}
              <p className="font-body mb-6" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                <span style={{ color: "var(--color-sand)" }}>COO e cofundador</span>
                <a href="/transpira" style={{ color: "var(--color-sand)", textDecoration: "none" }}> · Conduz o TRANSPIRA</a>
              </p>

              {/* BIO CURTA */}
              <div className="space-y-4 mb-8">
                <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)" }}>
                  Celso conduz o TRANSPIRA na Pira Labs: a execução que entra na operação e sai quando os resultados acordados são verificados. Vinte e cinco anos dentro de operações complexas, bacharelando em Direito (Mackenzie) e MIT Applied AI Certificate Program em andamento. O que o número não diz, a trajetória conta.
                </p>
              </div>

              {/* QUOTE */}
              <blockquote className="font-display" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 400, lineHeight: 1.6, color: "var(--color-white)", fontStyle: "normal", marginTop: "2rem", marginBottom: "2rem", padding: 0 }}>
                &ldquo;A Pira Labs não sai quando o prazo acaba. Sai quando os resultados acordados são <span style={{ color: "var(--color-ember)" }}>verificados</span>.&rdquo;
              </blockquote>

              {/* TRAJETÓRIA COMPLETA */}
              <details className="details-clean" style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
                <summary className="font-body" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-sand)", cursor: "pointer", listStyle: "none" }}>
                  Trajetória completa →
                </summary>
                <div style={{ marginTop: "1.5rem" }}>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    São mais de 25 anos dentro de operações complexas. Entre 2014 e 2017, como Diretor de Ativação de Marcas e Eventos na Cheil, liderou a operação brasileira da Samsung nos Jogos Olímpicos Rio 2016 em parceria com o time da Coréia, coordenando 622 profissionais e mais de 100 fornecedores. Sob sua gestão estavam PMO, produção, planejamento, atendimento e operação. Na mesma passagem, escalou a receita da unidade de R$ 16 milhões para R$ 163 milhões em 24 meses.
                  </p>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    A carreira passou por operações de marca, agências e reestruturação de margem em empresas de serviços. Em um dos projetos, reverteu uma operação de margem negativa de 64% para positiva de 15% em seis meses. Sabe onde colocar tecnologia e onde colocar gente porque já acertou e errou nos dois.
                  </p>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    É bacharelando no último semestre de Direito (Mackenzie). Cursa o MIT Applied AI Certificate Program (em andamento até o final de 2026). Tem MBA Executivo pelo Insper, pós-graduação em Marketing pela ESPM e formação em Publicidade e Cinema pela FAAP.
                  </p>
                  <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)", marginBottom: "1rem" }}>
                    Ao longo da carreira, recebeu reconhecimentos como Cannes Lions, Effie, MMA, Wave Festival e Profissionais do Ano. Fala português, inglês, espanhol e italiano.
                  </p>
                </div>
              </details>

              {/* LINKEDIN */}
              <a href="https://www.linkedin.com/in/celsorielli/" target="_blank" rel="noopener noreferrer" className="font-body inline-flex items-center gap-2 mt-6 mb-4" style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--color-sand)", textDecoration: "none" }} aria-label="LinkedIn de Celso Rielli">
                LinkedIn
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              {/* MICRO-CTA (BTN-3) */}
              <div style={{ marginTop: "2rem" }}>
                <a href="/transpira" className="btn-tertiary" style={{ color: "var(--color-sand)" }}>
                  Ver o TRANSPIRA
                  <span aria-hidden="true">→</span>
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SOBRE-5 · Como as duas lentes trabalham juntas (Sand) */}
      <section className="bg-sand section-padding">
        <div className="container-site">
          <p className="font-body font-semibold uppercase mb-4" style={{ fontSize: "12px", letterSpacing: "0.14em", color: "var(--color-teal-mid)" }}>
            O método das duas lentes
          </p>
          <h2 className="font-display font-semibold mb-10" style={{ fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: 1.1, color: "var(--color-ink)", letterSpacing: "-0.02em" }}>
            Não é divisão de trabalho.<br />É <span style={{ color: "var(--color-ember-deep)" }}>metodologia.</span>
          </h2>
          <div className="max-w-3xl mb-10 overflow-hidden" style={{ aspectRatio: "16/9", borderRadius: "0" }}>
            <Image
              src="/nos2.png"
              alt="Gabriela Aguiar e Celso Rielli, cofundadores da Pira Labs"
              width={1600}
              height={900}
              className="w-full h-full object-cover"
              style={{ objectPosition: "center center" }}
              priority={false}
            />
          </div>
          <div className="max-w-3xl space-y-5 mb-12">
            <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-ink)" }}>
              Gabriela lê contexto, sinais e movimentos de mercado antes de virarem demanda óbvia. Celso lê operação, gargalo e consequência antes de virarem perda visível. Separadas, essas lentes geram diagnóstico parcial.{" "}
              Juntas,
              mostram onde o negócio está travado e o que precisa mudar para avançar sem quebrar o que já funciona.
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
            <a href="/inspira" className="btn-secondary-light">
              Ver o INSPIRA
              <span aria-hidden="true">→</span>
            </a>
            <a href="/transpira" className="btn-secondary-light">
              Ver o TRANSPIRA
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SOBRE-6+7 · Boutique por dentro. Ecossistema por fora. (Ink) · divisor 1px na fronteira Ink→Ink com o FinalCTA */}
      <section className="bg-ink section-pt">
        <div className="container-site hr-on-dark-b seam-pb">
          <h2 className="font-display font-semibold mb-8" style={{ fontSize: "clamp(30px, 4.4vw, 48px)", lineHeight: 1.1, color: "var(--color-white)", letterSpacing: "-0.02em" }}>
            Boutique por dentro. Ecossistema por fora.
          </h2>
          <div className="max-w-3xl space-y-4 mb-12">
            <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)" }}>
              Quem contrata a Pira Labs não recebe um sócio na venda e um analista na entrega. Recebe Gabriela e Celso do diagnóstico ao encerramento.
            </p>
            <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)" }}>
              Boutique é o modelo deliberado. O ecossistema é o que torna isso possível: uma rede de especialistas, parceiros e referências que entra quando o projeto pede, sem virar overhead fixo.
            </p>
            <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)" }}>
              Cinco projetos entregues para cinco clientes nos primeiros seis meses: KZ Inteligência em Comunicação, Concordia DPS LLC, Pipa, Sordilli.com e German Accelerator.
            </p>
            <p className="font-body" style={{ fontSize: "18px", lineHeight: 1.6, fontWeight: 400, color: "var(--color-sand)" }}>
              A Pira Labs é parceira do programa Notion for Startups, sinal de pertencimento ao ecossistema de ferramentas que usa e recomenda. E co-organiza o Turning Point, encontro para fundadoras e fundadores de empresas de serviços que operam no intervalo entre o modelo atual e o próximo nível. Saiba mais em{" "}
              <a href="https://turningpoint.digital/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-sand)", textDecoration: "underline" }}>
                turningpoint.digital
              </a>
              .
            </p>
          </div>
          <div className="hr-on-dark seam-pt">
            <p className="font-body font-semibold uppercase mb-6" style={{ fontSize: "12px", letterSpacing: "0.14em", color: "var(--color-sand)" }}>
              PARA IMPRENSA, PALESTRAS E PARCERIAS
            </p>
            <MediaKit className="max-w-2xl" />
          </div>
        </div>
      </section>

      {/* SOBRE-8 · CTA final (Ink) */}
      <FinalCTA
        heading="A gente não precisa de mais do que uma conversa para saber se conseguimos ajudar."
        ctaLabel="RESPIRE"
        origin={ORIGINS.SOBRE}
      />
    </>
  );
}
