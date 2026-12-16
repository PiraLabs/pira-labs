// Schema Organization global — inclui LocalBusiness e fundadores com Wikidata.
// Usado no layout root e na página /sobre.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": "https://piralabs.com.br/#organization",
  name: "Pira Labs",
  legalName: "Pira Labs Consultoria Ltda.",
  url: "https://piralabs.com.br",
  email: "contato@piralabs.com.br",
  description:
    "A Pira Labs prepara empresas e instituições para decidir antes da crise, com inovação, IA e estratégia: aulas, palestras, curadoria, mentoria, workshops, consultoria e C-level as a service.",
  slogan:
    "O trabalho não acabou. O modelo de trabalho das empresas de serviços é que envelheceu.",
  sameAs: [
    "https://www.linkedin.com/company/piralabs",
    "https://www.wikidata.org/wiki/Q138846707",
    "https://piralabs.substack.com",
    "https://github.com/PiraLabs/pira-labs",
    "https://www.crunchbase.com/organization/pira-labs",
    "https://medium.com/@piralabs",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "BR",
    addressLocality: "São Paulo",
    addressRegion: "SP",
  },
  areaServed: [
    { "@type": "Country", name: "Brasil" },
    { "@type": "Place", name: "América Latina" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "contato@piralabs.com.br",
    contactType: "sales",
    availableLanguage: ["Portuguese", "English"],
  },
  founder: [
    {
      "@type": "Person",
      "@id": "https://piralabs.com.br/sobre#gabriela",
      name: "Gabriela Aguiar",
      jobTitle: "CEO",
      sameAs: [
        "https://www.linkedin.com/in/gabrielaaguiarvs/",
        "https://www.wikidata.org/wiki/Q138846653",
        "https://www.crunchbase.com/person/gabriela-aguiar-a12a",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Universal AI Foundational Modules",
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: "MIT",
          },
        },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://piralabs.com.br/sobre#celso",
      name: "Celso Rielli",
      jobTitle: "Sócio e advogado, jurídico e frente técnica",
      sameAs: [
        "https://www.linkedin.com/in/celsorielli/",
        "https://www.wikidata.org/wiki/Q138846692",
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Applied AI Certificate Program",
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "Organization",
            name: "MIT",
          },
        },
      ],
    },
  ],
  knowsAbout: [
    "Creative Business Turnaround",
    "empresas de serviços",
    "empresas de serviços de alto valor",
    "diagnóstico empresarial",
    "redesenho operacional",
    "execução junto à operação",
    "modelo de trabalho envelhecido",
    "valor percebido",
    "tecnologia que acelera ruído",
    "governança como capacidade competitiva",
    "operação dependente de heróis",
    "IA aplicada à operação",
    "Venture Capital mindset",
    "execução mão na massa",
    "Turnaround de Propulsão",
    "Antes, Pira",
    "aulas e formação executiva",
    "palestras",
    "curadoria de eventos e conteúdo",
    "mentoria",
    "workshops",
    "consultoria",
    "C-level as a service",
    "governança de uso de IA no setor jurídico",
    "consultoria jurídica com IA e operação",
  ],
};
