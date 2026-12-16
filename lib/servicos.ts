// Fonte única dos serviços da Pira Labs (dez/2026).
// Sem nomes de produto. Cada serviço diz o problema, para quem é e o formato.
// Preços: sob consulta (decisão de 16/12/2026).

export interface Servico {
  id: string
  nome: string
  resumo: string
  problema: string
  paraQuem: string
  formato: string
  prova?: string
}

export const SERVICOS: Servico[] = [
  {
    id: 'aulas',
    nome: 'Aulas e formação executiva',
    resumo: 'IA, inovação e futuros ensinados para quem decide.',
    problema:
      'Lideranças precisam entender o que IA e inovação mudam no negócio sem trocar estratégia por modismo.',
    paraQuem: 'Escolas de negócio, programas de educação executiva e universidades corporativas.',
    formato: 'Aulas, módulos e disciplinas em pós-graduação, MBA, nanodegree e trilhas corporativas.',
    prova: 'FIAP, LEC, Instituto Cidades Responsivas',
  },
  {
    id: 'palestras',
    nome: 'Palestras',
    resumo: 'Temas de inovação, IA e futuros com conteúdo aplicável.',
    problema: 'Eventos e encontros de liderança que precisam de conteúdo que sobreviva ao dia seguinte.',
    paraQuem: 'Empresas, associações, instituições e organizadores de eventos.',
    formato: 'Palestra presencial ou online, com tema e duração ajustados ao público.',
    prova: 'Edenred',
  },
  {
    id: 'curadoria',
    nome: 'Curadoria de eventos e conteúdo',
    resumo: 'Programação, palestrantes e conversas desenhados com intenção.',
    problema: 'Agendas genéricas, painéis que repetem o óbvio e públicos que saem sem nada para levar.',
    paraQuem: 'Festivais, conferências, programas de ecossistema e eventos corporativos.',
    formato: 'Curadoria de trilhas e palestrantes, desenho de mesas redondas e moderação de painéis.',
    prova: 'O Futuro (Festival Cidade do Futuro e SP Climate Week)',
  },
  {
    id: 'mentoria',
    nome: 'Mentoria',
    resumo: 'Fundadoras, fundadores e times com alguém de fora olhando junto.',
    problema: 'Decisões de produto, mercado e crescimento tomadas sem uma leitura externa experiente.',
    paraQuem: 'Startups, empreendedoras e programas de aceleração.',
    formato: 'Sessões individuais ou em grupo, avulsas ou dentro de programas.',
    prova: 'Start2 (German Accelerator)',
  },
  {
    id: 'workshops',
    nome: 'Workshops',
    resumo: 'Método e IA aplicados ao trabalho real do time.',
    problema: 'Times que testam ferramentas de IA sem mudar o fluxo de trabalho que importa.',
    paraQuem: 'Times de empresas e participantes de programas de aceleração.',
    formato: 'Workshop prático, presencial ou online, com exercícios sobre casos do próprio time.',
    prova: 'Start2 (German Accelerator)',
  },
  {
    id: 'consultoria',
    nome: 'Consultoria',
    resumo: 'Diagnóstico, estratégia e execução antes que o problema vire crise.',
    problema:
      'A empresa ainda tem clientes, caixa e reputação, mas o modelo de trabalho começou a custar caro demais.',
    paraQuem: 'Empresas de serviços e times de liderança que precisam decidir com opções.',
    formato:
      'Diagnóstico empresarial com entregáveis definidos, desenho e acompanhamento da execução da estratégia. Inclui a frente de consultoria jurídica com camadas de IA e operação, conduzida pelo advogado Celso Rielli, para empresas, departamentos jurídicos e escritórios.',
    prova: 'Operação jurídica de alto volume: de 400 h para 36 h por mês',
  },
  {
    id: 'c-level',
    nome: 'C-level as a service',
    resumo: 'Liderança executiva sênior em dedicação parcial.',
    problema: 'A empresa precisa de liderança sênior em estratégia e crescimento, mas não de uma contratação em tempo integral.',
    paraQuem: 'Empresas em fase de estruturação ou de virada.',
    formato: 'Atuação executiva fracionada, com escopo e período definidos em conjunto.',
  },
]
