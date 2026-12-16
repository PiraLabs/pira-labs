import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { SkipLink } from "@/components/shared/SkipLink";
import { CookieBannerLoader } from "@/components/CookieBannerLoader";
import { headers } from 'next/headers'
import "./globals.css";

/* Sistema tipográfico definitivo (kit KZ — decisão D10):
   AtypDisplay → headings H1–H4, CTAs, wordmark.
   AtypText    → body, nav, UI, forms, FAQs.
   Fallback para ambos: 'Plus Jakarta Sans', sans-serif.
   AtypText-Regular ainda não disponível — Medium (500) serve como 400 até chegar. */

const atypDisplay = localFont({
  src: [
    { path: "../public/fonts/AtypDisplay-Bold.woff2",     weight: "700", style: "normal" },
    { path: "../public/fonts/AtypDisplay-Light.woff2",    weight: "300", style: "normal" },
    { path: "../public/fonts/AtypDisplay-Regular.woff2",  weight: "400", style: "normal" },
    { path: "../public/fonts/AtypDisplay-Medium.woff2",   weight: "500", style: "normal" },
    { path: "../public/fonts/AtypDisplay-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-atyp-display",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});

const atypText = localFont({
  src: [
    { path: "../public/fonts/AtypText-Light.woff2",    weight: "300", style: "normal" },
    { path: "../public/fonts/AtypText-Medium.woff2",   weight: "400", style: "normal" },
    { path: "../public/fonts/AtypText-Medium.woff2",   weight: "500", style: "normal" },
    { path: "../public/fonts/AtypText-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-atyp-text",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://piralabs.com.br"),
  title: {
    default: "Pira Labs · Inovação, IA e estratégia antes da crise",
    template: "%s · Pira Labs",
  },
  description:
    "A Pira Labs prepara empresas e instituições para decidir antes da crise, com inovação, IA e estratégia: aulas, palestras, curadoria, mentoria, workshops, consultoria e C-level as a service.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  manifest: "/manifest.json",
  openGraph: {
    siteName: "Pira Labs",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://piralabs.com.br/piralabs-og-image.png",
        width: 1200,
        height: 630,
        alt: "Pira Labs",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers()
  const isCliente = headersList.get('x-pira-cliente') === '1'

  return (
    <html
      lang="pt-BR"
      className={`${atypDisplay.variable} ${atypText.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body text-sand antialiased" style={{ backgroundColor: "var(--color-ink)" }}>
        <SkipLink />
        {!isCliente && <Header />}
        <main id="main-content">{children}</main>
        {!isCliente && <Footer />}
        <CookieBannerLoader />
      </body>
    </html>
  );
}
