// 25 origens oficiais do sistema de rastreamento de CTAs (v8).
// Todos os CTAs que apontam para /contato incluem ?origem=[valor].
export const ORIGINS = {
  HOME:                         "home",
  HOME_EN:                      "home_en",
  SOBRE:                        "sobre",
  INSPIRA:                      "inspira",
  INSPIRA_JURIDICO:             "inspira_juridico",
  OXIGENIO:                     "oxigenio",
  OXIGENIO_IA_SEARCH:           "oxigenio-ia-search",
  TRANSPIRA:                    "transpira",
  TRANSPIRA_JURIDICO:           "transpira_juridico",
  TRANSPIRA_UNIFICADO:          "transpira_unificado",
  FAISCA:                       "faisca",
  FAISCA_JURIDICA:              "faisca_juridica",
  FAISCA_IMERSA:                "faisca_imersao",
  FAISCA_POCKET:                "faisca_pocket",
  FAISCA_PALESTRAS:             "faisca_palestras",
  FAISCA_WORKSHOPS:             "faisca_workshops",
  FAISCA_CLEVEL:                "faisca_clevel",
  CHAMA:                        "chama",
  COMO_PENSAMOS:                "como_pensamos",
  CREATIVE_BUSINESS_TURNAROUND:    "creative_business_turnaround",
  CREATIVE_BUSINESS_TURNAROUND_EN: "creative_business_turnaround_en",
  CRESCIMENTO_SEM_MARGEM:          "crescimento_sem_margem",
  DIAGNOSTICO_EMPRESA_SERVICOS: "diagnostico_empresa_servicos",
  HEADER_GLOBAL:                "header_global",
  NOT_FOUND:                    "404",
} as const;

export type Origin = (typeof ORIGINS)[keyof typeof ORIGINS];

export const SOCIAL = {
  PIRA_LINKEDIN: "https://www.linkedin.com/company/piralabs",
  GABRIELA_LINKEDIN: "https://www.linkedin.com/in/gabrielaaguiarvs/",
  CELSO_LINKEDIN: "https://www.linkedin.com/in/celsorielli/",
  EMAIL: "contato@piralabs.com.br",
  SUBSTACK: "https://piralabs.substack.com",
} as const;

// Feature flags — controlados via variáveis de ambiente.
// D1: achados da auto-aplicação do Celso (bloco OXIGENIO-8). Default false até 10/mai.
// D4: vídeo de método da Gabriela (bloco OXIGENIO-4). Default false até 10/mai.
// PULSO: bloco Pulso Pocket no Oxigênio (OXIGENIO-10). Default false.
export const FLAGS = {
  D1_ATIVO: process.env.NEXT_PUBLIC_FLAG_D1 === "true",
  D4_ATIVO: process.env.NEXT_PUBLIC_FLAG_D4 === "true",
  PULSO_ATIVO: process.env.NEXT_PUBLIC_FLAG_PULSO === "true",
} as const;

// Vagas disponíveis na primeira rodada do Oxigênio IA Search.
// Controla o número exibido na página /faisca/oxigenio-ia-search.
export const VAGAS_OXIGENIO = parseInt(
  process.env.NEXT_PUBLIC_VAGAS_OXIGENIO || "5",
  10
);
