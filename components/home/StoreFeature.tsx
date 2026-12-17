import Link from "next/link";
import { MapPin, Clock } from "lucide-react";

export function StoreFeature() {
  return (
    <section className="bg-walnut px-6 py-16 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-champagne/80 sm:justify-start">
            <MapPin className="h-3.5 w-3.5" /> VISIT THE STORE
          </p>
          <p className="mt-2 font-display text-2xl">See and feel the silk, in person.</p>
          <p className="mt-1 flex items-center justify-center gap-2 text-sm text-ivory/75 sm:justify-start">
            <Clock className="h-3.5 w-3.5" /> Tue–Sun, 11am – 8pm (demo hours)
          </p>
        </div>
        <Link href="/our-story#visit" className="shrink-0 rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-charcoal hover:bg-champagne">
          Store details & directions
        </Link>
      </div>
    </section>
  );
}
