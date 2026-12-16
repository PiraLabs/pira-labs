import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

type PageHeaderProps = {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  h1: React.ReactNode;
  lead?: React.ReactNode;
  subtitle?: React.ReactNode;
  theme?: "light" | "dark";
};

export function PageHeader({ breadcrumbs, eyebrow, h1, lead, subtitle, theme = "dark" }: PageHeaderProps) {
  const isLight = theme === "light";

  return (
    <div className="pt-20 md:pt-24 pb-10 md:pb-16">
      <div className="container-site">
        <Breadcrumbs items={breadcrumbs} theme={theme} />
        {eyebrow && (
          <p
            className="font-body font-semibold uppercase"
            style={{
              fontSize: "12px",
              letterSpacing: "0.14em",
              color: isLight ? "var(--color-teal-mid)" : "var(--color-taupe)",
              marginBottom: "1rem",
            }}
          >
            {eyebrow}
          </p>
        )}
        <h1
          className="type-display mb-6 md:mb-8"
          style={{ color: isLight ? "var(--color-ink)" : "var(--color-white)" }}
        >
          {h1}
        </h1>
        {lead && (
          <p
            className="font-display max-w-3xl mb-4"
            style={{
              fontSize: "clamp(1.875rem, 4.4vw, 3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontWeight: 600,
              color: isLight ? "var(--color-ink)" : "var(--color-white)",
            }}
          >
            {lead}
          </p>
        )}
        {subtitle && (
          <p
            className="type-body max-w-2xl"
            style={{ color: isLight ? "var(--color-teal-mid)" : "var(--color-sand)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
