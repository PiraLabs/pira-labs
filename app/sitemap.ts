import type { MetadataRoute } from "next";

// Rotas indexáveis do site Pira Labs (estrutura de dez/2026).
// Páginas de produto antigas, glossário, CBT, Antes Pira, podcast e EN redirecionam no next.config.js.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://piralabs.com.br";
  return [
    { url: `${base}/`,                     changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/servicos`,             changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/sobre`,                changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/clientes`,             changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/midia`,                changeFrequency: "weekly",  priority: 0.7 },
    { url: `${base}/contato`,              changeFrequency: "yearly",  priority: 0.6 },
    { url: `${base}/cookies`,              changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/politica-privacidade`, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/termos`,               changeFrequency: "yearly",  priority: 0.3 },
  ];
}
