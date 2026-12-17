// Clientes 2026 exibidos no site (decisão da Gabriela em 16/12/2026).
// Ordem do cartão "Feliz 2027". Logos monocromáticos em Ink.
// Cliente sem logo aparece só com o nome em texto.

export interface Cliente {
  nome: string
  logo?: string // caminho em /public
  altura?: number // altura visual em px para equilibrar o peso entre logos
  comNome?: boolean // logo é só símbolo: mostra o nome em texto ao lado
}

export const CLIENTES: Cliente[] = [
  { nome: 'FIAP', logo: '/clientes/fiap.svg', altura: 20 },
  { nome: 'LEC', logo: '/clientes/lec.svg', altura: 30 },
  { nome: 'Sebrae', logo: '/clientes/sebrae.svg', altura: 30 },
  { nome: 'Edenred', logo: '/clientes/edenred.svg', altura: 46 },
  { nome: 'O Futuro', logo: '/clientes/ofuturo.svg', altura: 20 },
  { nome: 'Start2', logo: '/clientes/start2.svg', altura: 32 },
  { nome: 'Instituto Cidades Responsivas', logo: '/clientes/icr.svg', altura: 46 },
  { nome: 'Concordia DPS', logo: '/clientes/concordia.png', altura: 72 },
  { nome: 'KZ', logo: '/clientes/kz.png', altura: 46 },
  { nome: 'Trilha Carreiras', logo: '/clientes/trilha-carreiras.png', altura: 38, comNome: true },
  { nome: 'Sordili', logo: '/clientes/sordili.png', altura: 30 },
]
