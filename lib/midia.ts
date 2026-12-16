// Fonte única da seção "Na mídia" em /midia.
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
    veiculo: 'Instituto Cidades Responsivas',
    titulo: 'Mapa de Iniciativas Urbanas',
    papel: 'Gabriela Aguiar, integrante do júri técnico',
    data: 'Agosto de 2026',
    href: 'https://www.responsivecities.com/editais/resultado-mapa-de-iniciativas-urbanas.pdf',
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
    veiculo: 'Meio & Mensagem',
    titulo: 'Cheil expande área de ativação',
    papel: 'Sobre a área liderada por Celso Rielli na Cheil',
    data: 'Julho de 2016',
    href: 'https://www.meioemensagem.com.br/gente/acontece-no-meio/cheil-expande-area-de-ativacao',
  },
]
