import { cx } from "@/lib/format";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  support,
  align = "left",
  tone = "dark",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  support?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <div className={cx("flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", align === "center" && "sm:justify-center sm:text-center")}>
      <div>
        {eyebrow && (
          <p className={cx("flex items-center gap-2 text-xs font-semibold uppercase tracking-widest", tone === "dark" ? "text-muted" : "text-champagne/80")}>
            <span className="h-px w-6 bg-current" /> {eyebrow}
          </p>
        )}
        <h2 className={cx("mt-2 font-display text-3xl sm:text-4xl", tone === "dark" ? "text-charcoal" : "text-ivory")}>
          {title} {accent && <span className="text-gradient-gold">{accent}</span>}
        </h2>
      </div>
      {support && (
        <p className={cx("max-w-xs text-sm", tone === "dark" ? "text-muted" : "text-champagne/80", align === "center" ? "mx-auto sm:text-center" : "sm:text-right")}>
          {support}
        </p>
      )}
    </div>
  );
}
