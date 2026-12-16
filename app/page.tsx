

import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SignalsSection } from "@/components/home/SignalsSection";
import { CBTSection } from "@/components/home/CBTSection";
import { ProofsSection } from "@/components/home/ProofsSection"
import { ClientsStrip } from "@/components/shared/ClientsStrip"
import { EditorialSection } from "@/components/home/EditorialSection"
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTASection } from "@/components/home/FinalCTASection";
import { organizationSchema } from "@/lib/schemas/organization";
import { websiteSchema } from "@/lib/schemas/website";
import { faqPageSchema } from "@/lib/schemas/service";
import { faqHome } from "@/lib/faq-home";

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: { absolute: "Pira Labs · Inovação, IA e estratégia antes da crise" },
  description:
    "A Pira Labs prepara empresas e instituições para decidir antes da crise: aulas e formação executiva, palestras, curadoria, mentoria, workshops e consultoria em inovação, IA e estratégia.",
  alternates: { canonical: "https://piralabs.com.br/" },
  openGraph: {
    title: "Pira Labs · Inovação, IA e estratégia antes da crise",
    description:
      "Aulas, palestras, curadoria, mentoria, workshops e consultoria em inovação, IA e estratégia. Liderada por Gabriela Aguiar.",
    url: "https://piralabs.com.br/",
    images: [{ url: "https://piralabs.com.br/piralabs-og-image.png", width: 1200, height: 630, alt: "Pira Labs" }],
  },
};

const faqItems = faqHome.map((item) => ({
  question: item.pergunta,
  answer: item.resposta,
}));

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://piralabs.com.br/#webpage",
  url: "https://piralabs.com.br/",
  name: "Pira Labs · Inovação, IA e estratégia antes da crise",
  description:
    "A Pira Labs prepara empresas e instituições para decidir antes da crise, com aulas, palestras, curadoria, mentoria, workshops e consultoria.",
  isPartOf: { "@id": "https://piralabs.com.br/#website" },
  inLanguage: "pt-BR",
};

const faqSchema = faqPageSchema(faqItems);

export default function HomePage() {
  return (
    <>
      {/* Schemas globais — Organization + WebSite + WebPage + FAQPage na home */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HOME-1 · HERO */}
      <HeroSection />

      {/* HOME-2 · SERVIÇOS */}
      <ServicesSection />

      {/* HOME-3 · SINAIS */}
      <SignalsSection />

      {/* HOME-4 · PROVA */}
      <ProofsSection />

      {/* HOME-5 · CLIENTES */}
      <ClientsStrip />

      {/* HOME-6 · ABORDAGEM */}
      <CBTSection />

      {/* HOME-7 · CONTEÚDO */}
      <EditorialSection />

      {/* HOME-8 · FAQ */}
      <FAQSection />

      {/* HOME-9 · CTA FINAL */}
      <FinalCTASection />

    </>
  );
}
