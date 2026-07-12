import { CTAButton } from "./CTAButton";
import type { Origin } from "@/lib/constants";

type FinalCTAProps = {
  heading: string;
  origin: Origin;
  ctaLabel?: string;
  showAsterisk?: boolean;
  className?: string;
  theme?: "dark" | "light";
};

export function FinalCTA({
  heading,
  origin,
  ctaLabel = "Falar com a Pira Labs",
  showAsterisk = false,
  className = "",
  theme = "dark",
}: FinalCTAProps) {
  const bg      = theme === "light" ? "var(--color-sand)" : "var(--color-ink)"
  const headingColor = theme === "light" ? "var(--color-ink)" : "var(--color-white)"
  const microColor   = theme === "light" ? "var(--color-teal-mid)" : "var(--color-sand)"
  const ctaVariant   = "primary" as const
  const ctaTheme     = theme === "light" ? "light" : "dark" as const

  return (
    <section className={`section-padding ${className}`} style={{ backgroundColor: bg }}>
      <div className="container-site text-center">
        <h2
          className="type-h2 mb-8 mx-auto"
          style={{ fontWeight: 300, color: headingColor, fontStyle: "normal", maxWidth: '680px' }}
        >
          {heading}
        </h2>
        <CTAButton
          variant={ctaVariant}
          href="/contato"
          origin={origin}
          withAsterisk={showAsterisk}
          theme={ctaTheme}
        >
          {ctaLabel}
        </CTAButton>
        <p className="mt-4 font-body" style={{ fontSize: "14px", color: microColor }}>
          Respondemos em até dois dias úteis.
        </p>
      </div>
    </section>
  );
}
