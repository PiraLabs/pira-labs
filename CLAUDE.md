# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Versão:** Dezembro 2026
**Branch ativo:** rebuild-v2

---

## Estrutura de dez/2026 (vale sobre tudo o que vem abaixo)

Decisões da Gabriela Aguiar em 16/12/2026. Todas as decisões do site são dela.

- Manual de Marca **v4** é a referência visual. Paleta: Ink #05262E, Teal #004757, Ember #EB5C2E (só acento; CTA Ember com texto Ink, botão pílula), Sand #E8E0D6, Teal Mid #1A5568, White #F5F5F2.
- Nome público: **Pira Labs**, sem "Consulting". Textos em nome da Pira Labs, sem primeira pessoa.
- Menu: Sobre | Serviços | Clientes | Mídia e conteúdos | botão Contato. Sem PT/EN.
- Serviços (fonte única: `lib/servicos.ts`): Aulas e formação executiva, Palestras, Curadoria de eventos e conteúdo, Mentoria, Workshops, Consultoria (inclui consultoria jurídica com IA e operação, com o advogado Celso Rielli), C-level as a service. Preços sempre sob consulta.
- Clientes (fonte única: `lib/clientes.ts`), logos monocromáticos em Ink em `public/clientes/`.
- Submarcas descontinuadas: INSPIRA, TRANSPIRA, RESPIRA, Faísca, Chama, Oxigênio, pocket. As rotas antigas redirecionam no `next.config.js`.
- Gabriela no centro do site. Celso é sócio e advogado (OAB), responsável pela frente jurídica e parte técnica. Números de resultado do Celso saem, exceto 400 h para 36 h. Diageo e Pipa não aparecem.
- E-mail público: contato@piralabs.com.br.
- Contato sem formulário (17/12/2026): o Fillout saiu do site; `/contato` usa e-mail direto (`mailto:`). As menções ao Fillout abaixo são históricas.

Os documentos abaixo (Manual v3, Documento Mestre v15) são históricos. Onde contradizem esta seção, esta seção prevalece.

## Hierarquia de fontes antiga (histórica)

Antes de qualquer tarefa, ler `MAPA-DO-SITE.md` (mapa de onde mexer para cada ajuste).

1. `PiraLabs_ManualDeMarca_v3.md` — visual, grafia, paleta, tipografia, logo, sistema de nós, voz pública
2. `PiraLabs_Documento_Mestre_v15.md` — estratégia, portfólio, ICP, fundadores, evidências, limites
3. `design-system-pira-labs-v2.md` — tokens, componentes, eixos de design (o wireframe v5 foi removido do KB e não é mais fonte de nada)
4. Este CLAUDE.md — regras de execução desta sessão

Em conflito entre qualquer arquivo e o Manual v3, o Manual v3 prevalece.

**Exceção: o nome da empresa.** O Manual v3.2 e o Documento Mestre v15 adotam "Pira Labs Consulting" e proíbem "Pira Labs". Essa regra foi revogada pelos fundadores em dez/2026 (decisão da v4): no site, o nome público em texto corrido é **Pira Labs**, sem "Consulting". O nome legal "Pira Labs Consultoria Ltda." continua em `lib/schemas/organization.ts` (`legalName`).

---

## Ambiente de desenvolvimento

**Shell Bash:** ambiente primario, Ubuntu via WSL2. Comandos shell operam normalmente. O Code pode usar shell para leitura, grep e diagnostico.
**Repositorio:** `~/projects/piralabs/site` (branch `rebuild-v2`).
**Ferramentas do Code:** Read, Write, Edit, Glob, Grep nativas, mais shell quando ajudar a inspecionar.
**Deploy:** via `./deploy.sh "mensagem de commit"`, executado pelo Celso ou pela Gabriela, nunca pelo Code, executa em sequencia:
1. `git add -A` e `git commit -m "$1"` (pula o commit se não houver mudança)
2. `git pull --rebase origin rebuild-v2` (traz o que o outro fundador publicou)
3. `git push origin rebuild-v2`
4. `npx vercel --prod --yes`
5. POST em `/api/indexnow`

O script usa `set -e`: se qualquer etapa falhar (conflito no pull, push recusado), ele para e nada vai ao ar. O argumento `$1` é obrigatório; sem ele o script recusa. Exemplo: `./deploy.sh "fix: ajuste hero mobile"`.

Até dez/2026 o script não fazia push, e o GitHub ficou 21 commits atrás do site no ar. Com duas pessoas editando, o GitHub é a fonte única: rodar `git pull` antes de começar qualquer edição.

Scripts npm de referencia:
- `npm run dev` — servidor local (porta 3000), Turbopack desabilitado
- `npm run build` — build de producao Next.js (quebrado localmente pelo bug do Next 16 — usar só para diagnóstico; o Vercel CI é o critério de pronto)
- `npm run lint` — ESLint com Next.js config; **rodar antes de commitar** para verificar erros de tipo e import
- Testes: Playwright instalado como devDep (`^1.61.0`), mas sem testes escritos até dez/2026, não há comando de teste disponível
- `node_modules` não fica versionado nem na pasta compartilhada: rodar `npm install` antes do primeiro `npm run dev`

---

## Arquitetura técnica

**Stack:** Next.js 16.2.6 App Router · React 19 · TypeScript · Tailwind CSS 3 · Vercel
**Animações:** GSAP 3.15 (produção) — ScrollTrigger e float no home; importar de `gsap/ScrollTrigger`

### Padrões GSAP obrigatórios

**Registro de plugins:** `gsap.registerPlugin(ScrollTrigger)` no topo do módulo (fora do componente), não dentro de `useEffect`.

**Padrão de inicialização segura (SSR):** todo `useEffect` com GSAP usa double-RAF para garantir que o DOM está pintado antes de animar:
```tsx
useEffect(() => {
  let raf1: number, raf2: number
  raf1 = requestAnimationFrame(() => {
    raf2 = requestAnimationFrame(() => {
      // animações aqui
    })
  })
  return () => {
    cancelAnimationFrame(raf1)
    cancelAnimationFrame(raf2)
    tweensRef.current.forEach((t) => t.kill())
    tweensRef.current = []
  }
}, [])
```

**`prefers-reduced-motion`:** verificar via `window.matchMedia("(prefers-reduced-motion: reduce)").matches` antes de criar qualquer tween. Para ScrollTrigger, usar `gsap.set()` para estado estático final e retornar early.

**Cleanup de ScrollTrigger:** matar via `ScrollTrigger.getAll().forEach(t => t.kill())` no return do useEffect quando a seção cria triggers próprios.

**Float (nós animados):** duração lida de `node.dataset.dur`, distância Y 14–18px, X 4–6px, `yoyo: true`, `repeat: -1`, `ease: "sine.inOut"`. Refs via `querySelectorAll(".hero-node")` no SVG.
**Conteúdo em .tsx** (não .mdx — decisão deliberada)
**Renderização:** todas as páginas usam `export const dynamic = 'force-static'` (SSG puro)

### Estrutura de rotas

Português é o locale primário (sem prefixo `/pt`). Inglês usa subdiretório `/en`.

```
app/
├── layout.tsx              # root layout: fonts, GA, Header, Footer, schemas globais
├── page.tsx                # home PT
├── robots.ts               # 21 crawlers de IA permitidos explicitamente
├── sitemap.ts              # 31 rotas indexáveis com prioridades
├── not-found.tsx           # página 404
├── api/
│   ├── indexnow/route.ts   # POST endpoint para reindexação rápida
│   ├── feed/route.ts       # proxy do RSS Substack → application/rss+xml, revalidate 1h
│   ├── newsletter/route.ts # cadastro na lista do EmailOctopus
│   └── cliente/            # charter/ (Upstash Redis) · sair/ (logout)
├── cliente/                # área de cliente protegida por senha via middleware.ts
│   ├── layout.tsx          # bare layout (sem Header/Footer) via header x-pira-cliente
│   ├── entrar/             # login (compara com PIRA_ACESSO_SENHA)
│   └── trilha/             # charter da Trilha, persistido no Upstash
├── newsletter/             # página de cadastro + confirmado/
├── crescimento-sem-margem/
├── diagnostico-empresa-servicos/
├── en/
│   ├── layout.tsx          # define document.lang="en" via LangSetter
│   ├── page.tsx            # home EN
│   └── creative-business-turnaround/
├── sobre/                  # fundadores (Gabriela + Celso)
├── contato/                # formulário Fillout embed
├── inspira/
│   ├── page.tsx
│   └── juridico/
├── transpira/
│   ├── page.tsx
│   └── juridico/
├── faisca/
│   ├── layout.tsx          # layout específico do Faisca
│   ├── page.tsx
│   ├── oxigenio-ia-search/
│   ├── imersao-em-ia/
│   ├── pocket/
│   ├── c-level-as-a-service/  # no ar, indexado (consta no sitemap, decisão tomada jun 2026)
│   └── juridica/
├── creative-business-turnaround/
├── chama/                  # palestras, workshops, aulas e mentorias (Gabriela + Celso)
├── antes-pira/             # blog/conteúdo (URL canônica: /antes-pira, não /blog)
│   └── arquivo/            # placeholder — "Em breve"
├── como-pensamos/          # placeholder — "Em breve"
├── podcast/                # placeholder — "Em breve"
├── glossario/              # ativo — 3 termos: creative-business-turnaround, janela-de-oportunidade, antes-da-crise
│   ├── creative-business-turnaround/
│   ├── janela-de-oportunidade/
│   └── antes-da-crise/
└── cookies/ · politica-privacidade/ · termos/
```

### Componentes compartilhados (`/components/shared/`)

| Componente | Função |
|---|---|
| `Header.tsx` | Nav com mega-menu desktop + accordion mobile + toggle de idioma |
| `Footer.tsx` | Colunas com accordion mobile + `LegalNotice` |
| `Section.tsx` | Wrapper com variants: `dark` \| `default` \| `highlighted` + padding presets |
| `NodeSystem.tsx` | Canvas animado com nós (ver seção abaixo) |
| `CTAButton.tsx` | Link com prop `origin` para rastreamento (20 origens em `lib/constants.ts`); variants: `primary` \| `secondary` \| `tertiary`; prop `theme: "dark"\|"light"` |
| `FinalCTA.tsx` | Bloco de encerramento de página com CTA |
| `FAQ.tsx` | `<details>`/`<summary>` nativos + JSON-LD FAQPage inline |
| `FilloutEmbed.tsx` | iframe do formulário Fillout |
| `Breadcrumbs.tsx` | Trilha de navegação + JSON-LD BreadcrumbList |
| `PageHeader.tsx` | Cabeçalho de página interna (título + subtítulo) |
| `MediaKit.tsx` | Bloco de kit de mídia |
| `LogoVideo.tsx` | Exibição de vídeo do logo |
| `LegalNotice.tsx` | Aviso jurídico (variant: `"short"` \| `"inspira_juridico"` \| `"transpira_juridico"` \| `"faisca_juridica"`) |
| `SkipLink.tsx` | Link de acessibilidade "pular para conteúdo" |
| `LangSetter.tsx` | Client component que seta `document.documentElement.lang` |
| `CookieBanner.tsx` | Banner LGPD/GDPR |
| `CookieBannerLoader.tsx` | Lazy loader do CookieBanner (importado no root layout). **Fica em `components/` (raiz), não em `shared/`.** |
| `MobileMenu.tsx` | Menu mobile full-screen (drawer), invocado pelo Header |
| `ClientBenefits.tsx` | Bloco de benefícios ao cliente (usado em /inspira e /transpira) |
| `NewsletterForm.tsx` | Formulário de newsletter, posta em `/api/newsletter` |

Home-specific (`/components/home/`): componentes de seção com animações GSAP, todos com `'use client'`. Seções existentes: Hero (+ `HeroSVGClient.tsx`) · System · Signals · CBT · Faisca · Proofs · Founders · Editorial · FAQ · FinalCTA · Manifesto (`ManifestoSection.tsx`). `CountUp.tsx` é componente auxiliar de contador animado.

Header e Footer ativos: `components/shared/Header.tsx` e `components/shared/Footer.tsx`. Os antigos `components/Nav.tsx` e `components/Footer.tsx` já foram removidos.

### Onde colocar novos componentes

| Situação | Pasta |
|---|---|
| Componente reutilizável entre páginas | `components/shared/` |
| Seção específica da home com GSAP | `components/home/` |
| Componente one-off de uma única página | dentro da própria pasta da rota (`app/[rota]/`) |

Não criar componente em `components/shared/` para uso exclusivo de uma página. Não criar abstração genérica para padrão que ocorre menos de 3 vezes.

### Padrões de implementação

**Nova página:**
```tsx
export const dynamic = 'force-static'
export const metadata: Metadata = {
  title: '...',
  alternates: { canonical: 'https://piralabs.com.br/rota' },
}
```

**Section variants** (prop `variant`):
- `dark` → `bg-ink` (#05262e)
- `highlighted` → `bg-teal` (#004757)
- `default` → `bg-deep-teal` (#05262E — mesmo hex que ink; alias legado)

**Section paddingY** (prop `paddingY`, default `"lg"`):
- `sm` → py-8 / md:py-8
- `md` → py-10 / md:py-16
- `lg` → py-16 / md:py-24
- `xl` → py-20 / md:py-32

**CTA com rastreamento:**
```tsx
<CTAButton origin="home-hero" />  // origens em lib/constants.ts
```

**FAQ com schema:**
```tsx
<FAQ items={faqItems} />  // gera details/summary + JSON-LD automaticamente
```

**CSS utilities customizadas (globals.css — não recriar via Tailwind):**
- `.emphasis-italic` — AtypDisplay italic weight 500 (frases canônicas, citações, números de destaque)
- `.container-site` — max-width 1280px com padding fluid via clamp
- `.section-padding` — padding-top/bottom 80px mobile / 120px desktop
- `.btn-primary` (BTN-1) — ember bg, texto off-white, uppercase, tracking 0.14em; contraste 3.4:1 (AA large)
- `.btn-secondary` (BTN-2) — outline off-white, fundo transparente; para fundos escuros (ink, teal)
- `.btn-secondary-light` (BTN-2-light) — outline ink; para fundos claros (sand, white)
- `.btn-tertiary` (BTN-3) — link de texto com seta, sem fundo nem borda
- `.hr-on-dark` / `.hr-on-dark-b` — borda 1px com `var(--hairline-on-dark)`, divisor sobre fundo escuro (top / bottom)
- `.hr-on-light` / `.hr-on-light-b` — borda 1px com `var(--hairline-on-light)`, divisor sobre fundo claro (top / bottom)
- `.seam-pt` / `.seam-pb` — padding com `var(--seam-gap)`, costura entre seções de mesmo fundo (top / bottom)
- `.section-pt` / `.section-pb` — padding `clamp(5rem, 10vw, 7.5rem)`, ritmo de seção unilateral (top / bottom)
- `.details-clean` — `<details>` sem o triângulo nativo de disclosure

Variáveis CSS (globals.css): `--hairline-on-dark` = White da paleta a 12% · `--hairline-on-light` = Ink a 12% · `--seam-gap` = `clamp(3.5rem, 7vw, 5rem)`. Conformes ao Eixo 6 do design system v2.

### Schemas SEO (`/lib/schemas/`)

- `organization.ts` — Organization + LocalBusiness com fundadores, credentials MIT, sameAs links
- `website.ts` — WebSite com sitelinks search box
- `service.ts` — helpers para INSPIRA/TRANSPIRA/etc.; também exporta `faqPageSchema()` usado na home
- `breadcrumb.ts` — helper BreadcrumbList

`lib/substack-rss.ts` — busca e parseia RSS do Substack (`piralabs.substack.com/feed`) via `fetch` com revalidação de 1h. Exporta `buscarPostsSubstack(limite)` e tipo `SubstackPost`. Usado pela página `/antes-pira` como Server Component.

`lib/faq-home.ts` — itens do FAQ da home, consumidos junto de `faqPageSchema()` de `service.ts`.

Todos injetados via `<script type="application/ld+json">` no corpo dos componentes. A home injeta Organization + WebSite + WebPage + FAQPage simultaneamente.

### i18n

O padrão atual é conteúdo duplicado em componentes PT e EN separados (não dicionário dinâmico).
Rotas EN: arquivos existentes são apenas `app/en/page.tsx` e `app/en/creative-business-turnaround/`. O sitemap referencia `/en/about` e `/en/contact` mas esses arquivos de rota não existem — causam 404 se acessados diretamente.

### NodeSystem (canvas animado)

Props: `density: "sparse"(5) | "medium"(10) | "dense"(19)` · `variant: "dark" | "light"`

4 estados de nó com easing de 800ms cada. Respeita `prefers-reduced-motion`. Conexões entre nós a menos de 200px com opacidade proporcional à distância.

### Variáveis de ambiente

| Var | Status na Vercel | Uso |
|---|---|---|
| `NEXT_PUBLIC_FILLOUT_URL` | **configurada** (Production + Preview, Sensitive) | URL do iframe Fillout — formulário ativo em produção |
| `NEXT_PUBLIC_FLAG_D1` | ausente (default `false`) | Feature flag produto D1 |
| `NEXT_PUBLIC_FLAG_D4` | ausente (default `false`) | Feature flag produto D4 |
| `NEXT_PUBLIC_FLAG_PULSO` | ausente (default `false`) | Feature flag produto Pulso |
| `NEXT_PUBLIC_VAGAS_OXIGENIO` | ausente (default `"5"`) | Vagas exibidas em `/faisca/oxigenio-ia-search` |
| `EMAILOCTOPUS_API_KEY` | [VERIFICAR] | Newsletter (`app/api/newsletter/route.ts`) |
| `PIRA_ACESSO_SENHA` | [VERIFICAR] | Senha de login da área de cliente |
| `PIRA_ACESSO_TOKEN` | [VERIFICAR] | Valor do cookie `pira_sessao` checado em `middleware.ts` |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | [VERIFICAR] | Banco do charter da Trilha (`app/api/cliente/charter`) |

Flags ausentes na Vercel resultam em produto oculto (comportamento esperado). Não adicionar valor `"false"` explícito — ausência já desativa. Para ativar um produto, adicionar a var com valor `"true"` no painel da Vercel em Environment Variables → Production.

### Imports

Alias `@/` → raiz do projeto (configurado em `next.config.js` via `turbopack.resolveAlias`).
O bundler em uso é o webpack (padrão Next.js); o bloco `turbopack` no config existe apenas para manter o alias funcionando nos dois modos.

### Headers de segurança e CSP

`next.config.js` aplica headers globais em `/:path*`: HSTS, X-Frame-Options (`SAMEORIGIN`), X-Content-Type-Options, Referrer-Policy e Content-Security-Policy.

**Domínios permitidos na CSP atual:** `va.vercel-scripts.com`, `*.fillout.com`, `googletagmanager.com`, `google-analytics.com`, `youtube.com`, `youtube-nocookie.com`.

Ao adicionar qualquer novo embed, analytics ou fonte externa, atualizar o array CSP em `next.config.js` nas diretivas relevantes (`script-src`, `frame-src`, `connect-src`, etc.) antes de fazer deploy. CSP restritiva quebra embeds silenciosamente no browser sem erro de build.

### Redirects em next.config.js

Atalhos de campanha: `/oxigenio` · `/oxigenio-ia-search` · `/faisca/ia-search` · `/inspira/oxigenio` → `/faisca/oxigenio-ia-search` · `/turnaround` e `/cbt` → `/creative-business-turnaround` · `/imersa` → `/faisca/imersao-em-ia` · `/pocket` → `/faisca/pocket`.

Resíduos do site provisório: `/servicos` → `/inspira` · `/cases` → `/#provas` · `/blog` e `/news` e `/antes-da-crise` e `/antesdacrise` → `/antes-pira` · `/index.html` e `/home` → `/` · rotas `/en/*` e `/es/*` antigas · `/about`, `/services`, `/contact` sem prefixo → equivalentes PT.

Migração editorial: `/glossario/janela-de-decisao` → `/glossario/janela-de-oportunidade` · `/empresa-cresce-margem-some` → `/crescimento-sem-margem`.

Não adicionar redirect para `/sobre` nem `/contato` (essas rotas existem com o mesmo URL e retornam 200).

### `lib/constants.ts` — exports relevantes

- `ORIGINS` — 20 origens do sistema de rastreamento de CTAs; usar via `shared/CTAButton.tsx`
- `FILL_OUT_FORM_URL` / `FILLOUT_URL_HEADER` / `FILLOUT_URL_CONTATO` — URLs Fillout com UTMs embutidos
- `SOCIAL` — links LinkedIn (empresa + Gabriela + Celso), email, Substack
- `FLAGS` — feature flags D1 / D4 / PULSO (controle via env vars)
- `VAGAS_OXIGENIO` — vagas exibidas em `/faisca/oxigenio-ia-search` (default 5)

---

## Regras de execução

- Etapa por etapa. Nunca avançar sem OK explícito do Celso ou da Gabriela.
- Não inventar copy. Bloco sem copy aprovada → `<!-- COPY PENDENTE: [bloco-id] -->`.
- Não alterar pricing sem confirmação. Preços canônicos: Oxigênio Fast R$3.500 / Full R$5.300 · pocket R$3.900 · Imersão em IA R$7.100.
- Não nomear Diageo nem Johnnie Walker em nenhum texto público.
- Samsung: pode ser nomeada exclusivamente no contexto factual e histórico da operação dos Jogos Olímpicos Rio 2016 (registro público). Fora desse contexto, não nomear.
- Cheil: pode ser nomeada.
- Antes de editar arquivo existente, mostrar o diff e aguardar confirmação.
- Nunca deletar arquivo sem confirmação explícita.
- Após cada fase concluída, commitar com mensagem descritiva.
- O Code nunca roda git nem deploy. Quem executa `./deploy.sh` é o Celso ou a Gabriela.

---

## Grafia canônica — obrigatória em todo texto público

| Contexto | Grafia |
|---|---|
| Logotipo | PiraLabs |
| Texto corrido | Pira Labs (nunca "Pira Labs Consulting", decisão dez/2026) |
| Nunca usar | PIRA LABS · PIRALABS · piralabs |
| Publicação | Antes, Pira (com vírgula) |
| URL da publicação | /antes-pira |

---

## Design tokens canônicos

| Conceito | Hex | Classe Tailwind |
|---|---|---|
| ink | `#05262e` | `bg-ink` / `text-ink` |
| teal | `#004757` | `bg-teal` / `text-teal` |
| ember | `#EB5C2E` | `bg-orange` / `text-orange` |
| sand / off-white | `#E8E0D6` | `bg-off-white` / `text-off-white` |
| tealMid | `#1A5568` | — (uso inline) |
| deep-teal | `#05262E` | `bg-deep-teal` / `text-deep-teal` (alias legado de ink — preferir `ink`) |
| emberDeep | `#C4421A` | — (uso inline) |
| white | `#F5F5F2` | — (uso inline) |
| taupe | `#B0A596` | `bg-taupe` / `text-taupe` (metadados, texto secundário sobre fundo claro) |

> O Tailwind usa `orange` para ember e `off-white` para sand — nomes distintos do manual de marca. Usar as classes Tailwind no código, os nomes do manual no copy e documentação.

Tokens extintos — nunca usar: `#0C0F16` · `#05262D` · `#EA6335` · `#F2A85E`

Regra do Ember: uma ocorrência singular por contexto visual. Nunca fundo de seção, CTA preenchido ou label.

Nota: `bg-ember` e `bg-orange` são aliases no Tailwind — apontam para o mesmo `#EB5C2E`. Usar `bg-orange` / `text-orange` por convenção; `bg-ember` existe mas não é o padrão.

---

## Tipografia

Fontes exclusivas: AtypDisplay (títulos, CTAs) + AtypText (corpo, nav, UI) — arquivos em `public/fonts/`
Fallback: `'Plus Jakarta Sans', sans-serif` (configurado em `tailwind.config.ts` e `layout.tsx`)
Space Grotesk e Cormorant Garamond estão extintos neste projeto.

CSS vars: `--font-atyp-display` · `--font-atyp-text`
Classes Tailwind: `font-display` / `font-body` (aliases para as vars acima; `font-atypDisplay` e `font-atypText` também disponíveis)

Nota: `AtypText-Regular` ainda não disponível — `AtypText-Medium (500)` serve como 400 até chegar.

### Escala tipográfica canônica (Design System v1)

Classes utilitárias em `globals.css` — usar em vez de compor manualmente font-size + line-height:

| Classe | Tamanho (clamp) | Peso | Uso |
|---|---|---|---|
| `.type-display-xl` | 54px → 120px | 700 | Hero home principal |
| `.type-display` | 52px → 112px | 700 | Hero de página (PageHeader) |
| `.type-h1` | 38px → 72px | 600 | Título principal de seção |
| `.type-h2` | 30px → 48px | 600 | Subtítulo de seção |
| `.type-h3` | 23px → 32px | 600 | Títulos de cards/blocos |
| `.type-h4` | 18px → 22px | 400 | Títulos menores, rótulos |
| `.type-body` | 18px fixo | 400 | Corpo de texto |
| `.type-support` | 14px fixo | 400 | Texto de suporte, legendas |
| `.type-micro` | 12px fixo, uppercase, tracking 0.14em | 600 | Eyebrows, labels de categoria |

Nos commits o `.type-display` é chamado de "DISPLAY" e `.type-micro` de "MICRO".

---

## Grafia das submarcas

| Elemento | Grafia correta |
|---|---|
| Faísca | Title Case |
| INSPIRA | ALL CAPS |
| TRANSPIRA | ALL CAPS |
| RESPIRA | ALL CAPS · peso Light 300 |
| Oxigênio | Title Case |
| pocket do INSPIRA | p minúsculo + INSPIRA em caps |
| Faísca Jurídica | Title Case |

---

## Vocabulário proibido em todo texto público

Travessão (—) · "em paralelo" · "neste contexto" · "além disso" · "por fim" · "o objetivo é" · "é importante destacar" · "vale ressaltar" · "certamente" · "com certeza" · "fundador no teto" · "Mentorias" como produto

---

## Assets de marca (`/public/brand/`)

Nomenclatura atual (pós-redesign jun/2026):

| Arquivo | Uso |
|---|---|
| `COMPLETA_OFFWHITE.svg` | Logo completo fundo escuro (footer, header dark) |
| `COMPLETA_BRANCA.svg` | Logo completo branco puro |
| `COMPLETA_INK.svg` | Logo completo ink (fundo claro) |
| `ICONE_INK.svg` / `ICONE_BRANCO.svg` / `ICONE_SAND.svg` | Ícone standalone KZ, formato paisagem viewBox 831x293 (ink / branco #F5F5F2 / sand #E8E0D6) |
| `FAISCA_Ink_transp.svg` / `FAISCA_Sand_transp.svg` | Símbolo Faísca (PNG e SVG disponíveis) |
| `INSPIRA_Ink_Sand.svg` / `INSPIRA_Sand_Ink.svg` / `INSPIRA_Teal_Sand.svg` / `TRANSPIRA_Ink_Sand.svg` / `TRANSPIRA_Sand_Ink.svg` / `TRANSPIRA_Teal_Sand.svg` / `RESPIRA_Ink_Sand.svg` / `RESPIRA_Sand_Ink.svg` / `RESPIRA_Teal_Sand.svg` | Wordmarks de submarcas |

Arquivos antigos `logo-completo-*.svg` e `logo-icone-*.svg` foram deletados. Não referenciar.

---

## Estado atual do repositório

- Build: passando
- Rotas no ar: 31 URLs no sitemap (estado dez 2026)
- Rotas: /faisca/c-level-as-a-service indexado (consta no sitemap, decisão tomada jun 2026). EN suspenso: /en/about e /en/contact removidos do sitemap (a reconstrução do EN do zero entra na FASE 2)
- Branch ativo: rebuild-v2
- Formulário Fillout: NEXT_PUBLIC_FILLOUT_URL está CONFIGURADA na Vercel (projeto pira-labs, ambientes Production and Preview, marcada Sensitive, confirmado por Celso no painel da Vercel, jun 2026). O iframe real do Fillout renderiza em produção em /contato. O bloco placeholder do FilloutEmbed (estado de env ausente, linhas ~16-22) é código que NÃO renderiza no estado atual; foi conformado ao v2 mesmo assim (hairline 12%, cantos retos, texto Sand) por higiene.
- Foto home: /nos.png (aprovada, não substituir)
- Fotos /sobre: placeholder intencional — não gerar nem substituir sem instrução do Celso ou da Gabriela
- Playwright (`^1.61.0`): instalado como devDep, sem testes escritos até dez/2026
- Pasta limpa em dez/2026 para entrega à Gabriela: imagens órfãs, scripts Windows (`deploy.bat`, `code.bat`, `run-capture.bat`, `node-run.sh`) e scripts D5 removidos

---

## Dados canônicos

```
CNPJ:    46.954.891/0001-16
Email:   contato@piralabs.com.br
Site:    piralabs.com.br
```

---

## TypeScript e configuração de path

`tsconfig.json` usa `"strict": true` com target ES2017. O alias `@/` é resolvido via `paths: { "@/*": ["./*"] }` no tsconfig e espelhado em `next.config.js` → `turbopack.resolveAlias`. Ao criar novos arquivos, importar sempre com `@/` e nunca com caminhos relativos além de um nível.

---

## Padrão `'use client'` no projeto

Componentes com GSAP ou estado de browser são sempre `'use client'`.

Componentes shared que precisam de estado (ex: `CookieBanner.tsx`, `MobileMenu.tsx`, `LangSetter.tsx`) declaram `'use client'` no próprio arquivo.

---

## Armadilhas conhecidas

- **Build local quebrado:** o Next 16 tem um bug conhecido que impede o build local de concluir. `npm run build` existe mas não é critério de pronto — o Vercel CI é. Para capturar o output mesmo assim: `npm run build 2>&1 | tee build.log`.
- **CSP quebra embeds silenciosamente:** ao adicionar qualquer iframe/script externo novo, atualizar `next.config.js` antes do deploy. Não há erro de build — só falha no browser.
- **`ScrollTrigger` no SSR:** nunca importar `gsap/ScrollTrigger` em componente sem `'use client'` e sem o double-RAF. O plugin acessa `window` e quebra o build estático.
- **Fontes Atyp:** `AtypText-Regular` (400) não está disponível — usar `AtypText-Medium` (500) como substituto. Não criar fallback para peso 400 no CSS.
