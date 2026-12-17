export function Ticker({ items, tone = "dark" }: { items: string[]; tone?: "dark" | "light" }) {
  const loop = [...items, ...items];
  return (
    <div
      className={
        tone === "dark"
          ? "overflow-hidden border-t border-ivory/10 bg-maroon py-2.5"
          : "overflow-hidden border-t border-muted/15 bg-ivory py-2.5"
      }
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {loop.map((item, i) => (
          <span
            key={i}
            className={
              tone === "dark"
                ? "mx-4 text-xs font-semibold uppercase tracking-wider text-gold"
                : "mx-4 text-xs font-semibold uppercase tracking-wider text-maroon"
            }
          >
            {item} <span className="mx-4 text-ivory/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
