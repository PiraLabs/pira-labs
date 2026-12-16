// Clientes 2026 exibidos no site (decisão da Gabriela em 16/12/2026).
// Ordem do cartão "Feliz 2027". Logos monocromáticos em Ink.
// Clientes sem logo em alta ficam por último, só com o nome, até chegarem os arquivos.

export interface Cliente {
  nome: string
  logo?: string // caminho em /public
  altura?: number // altura visual em px para equilibrar o peso entre logos
}

export const CLIENTES: Cliente[] = [
  { nome: 'FIAP', logo: '/clientes/fiap.svg', altura: 20 },
  { nome: 'LEC', logo: '/clientes/lec.svg', altura: 30 },
  { nome: 'Sebrae', logo: '/clientes/sebrae.svg', altura: 30 },
  { nome: 'Edenred', logo: '/clientes/edenred.svg', altura: 46 },
  { nome: 'O Futuro', logo: '/clientes/ofuturo.svg', altura: 20 },
  { nome: 'Start2', logo: '/clientes/start2.svg', altura: 32 },
  { nome: 'Instituto Cidades Responsivas' },
  { nome: 'Concordia DPS' },
  { nome: 'KZ' },
  { nome: 'Trilha Carreiras' },
  { nome: 'Sordilli' },
]
