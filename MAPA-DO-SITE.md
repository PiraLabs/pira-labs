# Mapa do site Pira Labs

Guia de orientação para quem assume a gestão do site (Gabriela e o Claude dela).
Leia este arquivo primeiro. As regras detalhadas de código, marca e voz estão em `CLAUDE.md`, na mesma pasta.

Atualizado em 14/12/2026.

---

## 1. O que é

Site institucional da Pira Labs em piralabs.com.br.
Feito em Next.js 16 + React 19 + TypeScript + Tailwind CSS, hospedado na Vercel.
Repositório: github.com/PiraLabs/pira-labs, branch `rebuild-v2`.

Todo o texto do site está escrito dentro dos arquivos `.tsx`. Não existe painel ou CMS.
Mudar texto = editar o arquivo da página correspondente.

## 2. Primeira vez na máquina

```bash
npm install      # baixa as bibliotecas (recria a pasta node_modules)
npm run dev      # abre o site local em http://localhost:3000
```

Para o formulário, a newsletter e a área de cliente funcionarem localmente, é preciso um arquivo `.env.local` com as variáveis da seção 7. Peça ao Celso. Esse arquivo nunca vai para o Drive nem para o GitHub.

## 3. Pastas

| Pasta / arquivo | O que tem |
|---|---|
| `app/` | Uma pasta por página do site. O arquivo `page.tsx` de cada pasta é a página. |
| `components/home/` | As seções da página inicial (hero, provas, fundadores, FAQ etc.) |
| `components/shared/` | Peças usadas em várias páginas: menu, rodapé, botões, FAQ, formulário |
| `lib/` | Dados centrais: links, URLs do formulário, perguntas do FAQ da home, schemas de SEO |
| `public/` | Imagens, fontes, logos e arquivos lidos por buscadores e IAs |
| `app/globals.css` | Cores, tipografia e estilos globais |
| `next.config.js` | Redirecionamentos e regras de segurança (CSP) |
| `deploy.sh` | Script que publica o site |
| `CLAUDE.md` | Regras completas para o Claude: marca, grafia, vocabulário proibido, padrões de código |

## 4. Onde mexer para cada tipo de ajuste

| Quero mudar... | Arquivo |
|---|---|
| Texto da página inicial | `components/home/[Seção]Section.tsx` (ex: `HeroSection.tsx`, `ProofsSection.tsx`) |
| Ordem das seções da home | `app/page.tsx` |
| Perguntas do FAQ da home | `lib/faq-home.ts` |
| Itens do menu | `components/shared/Header.tsx` e `components/shared/MobileMenu.tsx` |
| Rodapé | `components/shared/Footer.tsx` |
| Links de LinkedIn, e-mail, Substack | `lib/constants.ts` (bloco `SOCIAL`) |
| Texto de uma página interna | `app/[nome-da-página]/page.tsx` |
| Título e descrição para o Google | bloco `metadata` no topo do `page.tsx` da página |
| Fotos | colocar em `public/` e trocar o caminho no componente |
| Cores e fontes | `app/globals.css` e `tailwind.config.ts` (seguir o Manual de Marca) |
| Criar redirecionamento | `next.config.js`, bloco `redirects` |
| Página nova | nova pasta em `app/` + incluir no `app/sitemap.ts` |
| Texto para IAs (ChatGPT, Perplexity etc.) | `public/llms.txt` e `public/llms-full.txt` |

## 5. Páginas e arquivos

| Endereço | Arquivo |
|---|---|
| `/` | `app/page.tsx` + `components/home/` |
| `/sobre` | `app/sobre/page.tsx` |
| `/contato` | `app/contato/page.tsx` (formulário Fillout) |
| `/inspira` · `/inspira/juridico` | `app/inspira/...` |
| `/transpira` · `/transpira/juridico` | `app/transpira/...` |
| `/faisca` | `app/faisca/page.tsx` |
| `/faisca/oxigenio-ia-search` | `app/faisca/oxigenio-ia-search/page.tsx` |
| `/faisca/imersao-em-ia` | `app/faisca/imersao-em-ia/page.tsx` |
| `/faisca/pocket` | `app/faisca/pocket/page.tsx` |
| `/faisca/c-level-as-a-service` | `app/faisca/c-level-as-a-service/page.tsx` |
| `/faisca/juridica` | `app/faisca/juridica/page.tsx` |
| `/creative-business-turnaround` | `app/creative-business-turnaround/page.tsx` |
| `/crescimento-sem-margem` | `app/crescimento-sem-margem/page.tsx` |
| `/diagnostico-empresa-servicos` | `app/diagnostico-empresa-servicos/page.tsx` |
| `/chama` (palestras e workshops) | `app/chama/page.tsx` |
| `/antes-pira` (publicação, puxa posts do Substack) | `app/antes-pira/page.tsx` |
| `/glossario` + 3 termos | `app/glossario/...` |
| `/newsletter` · `/newsletter/confirmado` | `app/newsletter/...` |
| `/como-pensamos` · `/podcast` · `/antes-pira/arquivo` | placeholders "Em breve" |
| `/en` · `/en/creative-business-turnaround` | `app/en/...` (versão em inglês, parcial) |
| `/cookies` · `/politica-privacidade` · `/termos` | páginas legais |
| `/cliente/entrar` · `/cliente/trilha` | área de cliente com senha (ver seção 6) |

## 6. Partes que não são só texto

- **Área de cliente** (`app/cliente/`, `middleware.ts`, `app/api/cliente/`): login por senha e o charter da Trilha, salvo no Upstash Redis. Mexer aqui só com cuidado; erro quebra o acesso dos clientes.
- **Newsletter** (`app/api/newsletter/route.ts`): envia o cadastro para o EmailOctopus.
- **Antes, Pira** (`lib/substack-rss.ts`, `app/api/feed/`): lê os posts do Substack automaticamente. Post novo aparece sozinho em até 1 hora.
- **IndexNow** (`app/api/indexnow/`) e os dois `.txt` com nome de código em `public/`: verificação com buscadores. Não apagar.
- **Animações** da home usam GSAP. Ajustes de animação seguem os padrões do `CLAUDE.md`.

## 7. Variáveis de ambiente (configuradas no painel da Vercel)

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_FILLOUT_URL` | Formulário de contato |
| `EMAILOCTOPUS_API_KEY` | Newsletter |
| `PIRA_ACESSO_SENHA` · `PIRA_ACESSO_TOKEN` | Login da área de cliente |
| `UPSTASH_REDIS_REST_URL` · `UPSTASH_REDIS_REST_TOKEN` | Banco do charter da Trilha |
| `NEXT_PUBLIC_FLAG_D1` · `NEXT_PUBLIC_FLAG_D4` · `NEXT_PUBLIC_FLAG_PULSO` | Ligam produtos escondidos (valor `"true"`) |
| `NEXT_PUBLIC_VAGAS_OXIGENIO` | Número de vagas exibido no Oxigênio (padrão 5) |

Os valores são secretos. Ficam na Vercel e no `.env.local` de quem desenvolve, nunca em documento compartilhado.

## 8. Como publicar uma mudança

0. Antes de editar, rodar `git pull` para trazer o que o outro publicou.
1. Testar localmente com `npm run dev` e conferir a página no navegador.
2. Rodar `npm run lint` para pegar erros.
3. Publicar: `./deploy.sh "descrição curta da mudança"`
   O script salva no git, traz o que o outro publicou, envia ao GitHub e publica na Vercel. Se houver conflito, ele para antes de publicar.
   Avisar o outro antes de publicar. Não editar a mesma página ao mesmo tempo.
4. Conferir o site no ar. Se o build falhar, o erro aparece no painel da Vercel e o site antigo continua no ar.

O build local (`npm run build`) tem um bug conhecido do Next 16. O critério de pronto é o build da Vercel.

## 9. Regras de marca que o Claude precisa seguir

Fonte de verdade, em ordem: Manual de Marca v3 > Documento Mestre v15 > Design System v2 > `CLAUDE.md`.
Os dois primeiros não estão nesta pasta (ficam em `brand/` no acervo da Pira Labs). Peça cópia se o Claude for criar texto novo.

Resumo do essencial (detalhes no `CLAUDE.md`):
- Grafia: "Pira Labs" no texto, sem "Consulting". O Manual v3.2 e o Mestre v15 ainda pedem "Pira Labs Consulting", mas essa regra foi revogada pelos fundadores em dez/2026 (v4) e o site segue "Pira Labs". Nome legal "Pira Labs Consultoria Ltda." só no schema.
- Demais grafias: INSPIRA, TRANSPIRA, RESPIRA em caixa alta, Faísca e Oxigênio em Title Case, "Antes, Pira" com vírgula.
- Sem travessão e sem a lista de expressões proibidas do `CLAUDE.md`.
- Cor ember (laranja) aparece uma vez por tela, nunca como fundo.
- Preços só mudam com decisão explícita: Oxigênio Fast R$3.500 / Full R$5.300, pocket R$3.900, Imersão em IA R$7.100.
- Nomes de clientes: seguir as restrições do `CLAUDE.md` antes de citar qualquer empresa.

## 10. O que não fazer

- Não colocar a pasta no Drive com `.git` dentro (corrompe o histórico). Use o GitHub para versionar.
- Não apagar arquivos de `public/` sem checar se alguma página ou buscador usa.
- Não incluir serviço externo novo (vídeo, script, formulário) sem atualizar a CSP em `next.config.js`, senão ele some no navegador sem aviso.
- Não editar direto na Vercel ou no GitHub pelo navegador sem testar antes.
