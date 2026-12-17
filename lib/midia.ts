// Fonte única da seção "Na mídia" em /midia.
// Ordem: do mais recente para o mais antigo.
// Só entram páginas públicas abertas e conferidas, que citam Gabriela Aguiar, Celso Rielli ou a Pira Labs.

export interface AparicaoMidia {
  veiculo: string
  titulo: string
  papel: string
  data: string
  href: string
}

export const APARICOES: AparicaoMidia[] = [
  {
    veiculo: 'STATE',
    titulo: 'The State of Learning #12: Inteligência Relacional',
    papel: 'Vídeo com Gabriela Aguiar, palestrante',
    data: 'Novembro de 2026',
    href: 'https://www.youtube.com/watch?v=I-HHo_FhR48',
  },
  {
    veiculo: 'STATE',
    titulo: 'Contatos não são relações',
    papel: 'Gabriela Aguiar citada como painelista do The State of Learning',
    data: 'Novembro de 2026',
    href: 'https://www.state.is/posts/contatos-nao-sao-relacoes',
  },
  {
    veiculo: 'CIMESTEAM',
    titulo: '3º Congresso Internacional de Mulheres em STEAM',
    papel: 'Gabriela Aguiar, painelista',
    data: 'Novembro de 2026',
    href: 'https://www.congressomulheresemsteam.com.br/en/',
  },
  {
    veiculo: 'CX Ponto de Virada',
    titulo: 'Encontro de 20 lideranças sobre experiência do cliente e IA',
    papel: 'Realização: ClienteSA, Hera.Build e Pira Labs',
    data: 'Outubro de 2026',
    href: 'https://www.linkedin.com/company/piralabs',
  },
  {
    veiculo: 'IA Trendcast',
    titulo: 'IA não corrige bagunça',
    papel: 'Entrevista de Gabriela Aguiar a Aline Sordili',
    data: 'Agosto de 2026',
    href: 'https://www.youtube.com/watch?v=Tren7oYO-L0',
  },
  {
    veiculo: 'Instituto Cidades Responsivas',
    titulo: 'Mapa de Iniciativas Urbanas',
    papel: 'Gabriela Aguiar, integrante do júri técnico',
    data: 'Agosto de 2026',
    href: 'https://www.responsivecities.com/editais/resultado-mapa-de-iniciativas-urbanas.pdf',
  },
  {
    veiculo: 'inovaTalks',
    titulo: 'Gerenciamento de risco é tema mandatório na agenda de liderança',
    papel: 'Artigo de Gabriela Aguiar',
    data: 'Janeiro de 2026',
    href: 'https://inovatalks.com.br/gerenciamento-de-risco-e-tema-mandatorio-na-agenda-de-lideranca/',
  },
  {
    veiculo: 'Embaixada da Finlândia no Brasil',
    titulo: 'Uma cidade que devolve tempo',
    papel: 'Texto de Gabriela Aguiar no boletim cultural',
    data: 'Programa 90 Day Finn 2025',
    href: 'https://bra-newsletter.finlandabroad.fi/archive/show/2464264',
  },
  {
    veiculo: 'Campinas Innovation Week',
    titulo: 'CIW 2025 Podcast #24',
    papel: 'Entrevista de Gabriela Aguiar sobre deep techs',
    data: 'Julho de 2025',
    href: 'https://www.youtube.com/watch?v=JdOmgJkE-CQ',
  },
  {
    veiculo: 'Portal ClienteSA',
    titulo: 'Ecossistemas estratégicos: como marcas B2B podem liderar conexões que geram valor real',
    papel: 'Artigo de Gabriela Aguiar',
    data: 'Maio de 2025',
    href: 'https://portal.clientesa.com.br/ecossistemas-estrategicos-como-marcas-b2b-podem-liderar-conexoes-que-geram-valor-real/',
  },
  {
    veiculo: 'Startupi',
    titulo: 'Brasil pode aprender com o ecossistema europeu de deep techs e por que precisamos agir agora',
    papel: 'Artigo de Gabriela Aguiar',
    data: 'Abril de 2025',
    href: 'https://startupi.com.br/brasil-pode-aprender-ecossistema-deep-techs/',
  },
  {
    veiculo: 'LinkedIn',
    titulo: 'O que o ecossistema europeu de Deep Tech pode ensinar ao Brasil',
    papel: 'Artigo de Gabriela Aguiar',
    data: 'Março de 2025',
    href: 'https://www.linkedin.com/pulse/o-que-ecossistema-europeu-de-deep-tech-pode-ensinar-ao-aguiar-yowlf/',
  },
  {
    veiculo: 'Meio & Mensagem',
    titulo: 'Cheil expande área de ativação',
    papel: 'Sobre a área liderada por Celso Rielli na Cheil',
    data: 'Julho de 2016',
    href: 'https://www.meioemensagem.com.br/gente/acontece-no-meio/cheil-expande-area-de-ativacao',
  },
]
