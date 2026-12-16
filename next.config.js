/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
      resolveAlias: {
        '@': '.',
      },
    },
  async redirects() {
    return [
      // Estrutura de dez/2026: Sobre | Serviços | Clientes | Mídia e conteúdos | Contato.
      // Produtos e páginas antigas apontam para a seção que os substitui.
      { source: "/inspira/juridico", destination: "/servicos#consultoria", permanent: true },
      { source: "/transpira/juridico", destination: "/servicos#consultoria", permanent: true },
      { source: "/faisca/juridica", destination: "/servicos#consultoria", permanent: true },
      { source: "/inspira/:path*", destination: "/servicos", permanent: true },
      { source: "/inspira", destination: "/servicos", permanent: true },
      { source: "/transpira/:path*", destination: "/servicos#consultoria", permanent: true },
      { source: "/transpira", destination: "/servicos#consultoria", permanent: true },
      { source: "/faisca/c-level-as-a-service", destination: "/servicos#c-level", permanent: true },
      { source: "/faisca/:path*", destination: "/servicos", permanent: true },
      { source: "/faisca", destination: "/servicos", permanent: true },
      { source: "/chama", destination: "/servicos#palestras", permanent: true },
      { source: "/oxigenio", destination: "/servicos", permanent: true },
      { source: "/oxigenio-ia-search", destination: "/servicos", permanent: true },
      { source: "/imersa", destination: "/servicos", permanent: true },
      { source: "/pocket", destination: "/servicos", permanent: true },
      { source: "/crescimento-sem-margem", destination: "/servicos#consultoria", permanent: true },
      { source: "/empresa-cresce-margem-some", destination: "/servicos#consultoria", permanent: true },
      { source: "/diagnostico-empresa-servicos", destination: "/servicos#consultoria", permanent: true },
      { source: "/creative-business-turnaround", destination: "/sobre#abordagem", permanent: true },
      { source: "/turnaround", destination: "/sobre#abordagem", permanent: true },
      { source: "/cbt", destination: "/sobre#abordagem", permanent: true },
      { source: "/como-pensamos", destination: "/sobre#como-pensamos", permanent: true },
      { source: "/glossario/:path*", destination: "/sobre", permanent: true },
      { source: "/glossario", destination: "/sobre", permanent: true },
      { source: "/antes-pira/:path*", destination: "/midia", permanent: true },
      { source: "/antes-pira", destination: "/midia", permanent: true },
      { source: "/antes-da-crise", destination: "/midia", permanent: true },
      { source: "/antesdacrise", destination: "/midia", permanent: true },
      { source: "/blog", destination: "/midia", permanent: true },
      { source: "/news", destination: "/midia", permanent: true },
      { source: "/newsletter", destination: "/midia", permanent: true },
      { source: "/podcast", destination: "/midia", permanent: true },
      { source: "/cases", destination: "/clientes", permanent: true },
      { source: "/services", destination: "/servicos", permanent: true },
      { source: "/about", destination: "/sobre", permanent: true },
      { source: "/contact", destination: "/contato", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/", permanent: true },
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/:path*", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://*.fillout.com https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' data:",
              "img-src 'self' data: https: blob:",
              "frame-src https://*.fillout.com https://www.youtube.com https://www.youtube-nocookie.com",
              "connect-src 'self' https://va.vercel-scripts.com https://*.fillout.com https://www.google-analytics.com",
              "form-action 'self' https://*.fillout.com",
              "base-uri 'self'",
              "object-src 'none'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
