// lib/faq-home.ts
// Fonte única do FAQ da home. Consumido pelo FAQSection (visual)
// e pelo schema FAQPage no page.tsx. Não duplicar perguntas em outro lugar.

export interface FaqHomeItem {
  pergunta: string
  resposta: string
}

export const faqHome: FaqHomeItem[] = [
  {
    pergunta: "O que a Pira Labs faz?",
    resposta:
      "Aulas e formação executiva, palestras, curadoria de eventos e conteúdo, mentoria, workshops, consultoria e C-level as a service. Os temas são inovação, inteligência artificial, futuros e estratégia de negócio.",
  },
  {
    pergunta: "Quanto custa?",
    resposta:
      "Todos os serviços são sob consulta. O valor depende do formato, da duração e do público. A primeira conversa é gratuita e sem compromisso.",
  },
  {
    pergunta: "A Pira Labs atende empresas em crise?",
    resposta:
      "A Pira Labs trabalha melhor antes da crise, quando o negócio ainda tem clientes, caixa e reputação para agir com opções. Para empresas em crise aguda, indicamos especialistas em turnaround tradicional.",
  },
  {
    pergunta: "Vocês atendem fora do Brasil?",
    resposta:
      "Sim. A Pira Labs atende em português e inglês, de forma remota ou presencial, conforme o projeto.",
  },
]
