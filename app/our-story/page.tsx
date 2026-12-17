import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { getHomepageImage } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The idea behind NOOLAM — considered Indian occasionwear for Women, Men and Kids.",
  alternates: { canonical: "/our-story" },
};

export default function OurStoryPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">OUR STORY</p>
        <h1 className="mt-3 font-display text-4xl text-charcoal sm:text-5xl">Indian craftsmanship, for every generation.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-muted">
          NOOLAM began with a simple idea: that the same care Indian families bring to dressing for a wedding or a festival
          deserves to exist for women, men and children alike — under one house, with one eye for colour, proportion and
          detail.
        </p>
      </section>

      <section className="px-6 pb-16">
        <div className="relative mx-auto h-[420px] max-w-5xl overflow-hidden rounded-2xl">
          <Image src={getHomepageImage("brandStory")} alt="NOOLAM craft detail" fill sizes="1000px" className="object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20 text-sm leading-relaxed text-muted">
        <p>
          Every NOOLAM season starts at the design table, not the factory floor. We think about the woman choosing a
          Kanchipuram for her best friend&rsquo;s wedding, the man finding the right bandhgala for his own sangeet, and the
          parents dressing a toddler for their very first festival — and we try to give all three the same quality of
          imagery, storytelling and care online that they&rsquo;d expect walking into a considered store.
        </p>
        <p className="mt-4">
          This site is a design showcase: product names, prices and photography are demo content built to illustrate the
          experience, not a live store inventory. Swap in real product data, photography and policies to make it your own.
        </p>
      </section>

      <section id="visit" className="scroll-mt-24 bg-walnut px-6 py-20 text-ivory">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-champagne/80">VISIT THE STORE</p>
            <h2 className="mt-2 font-display text-3xl">NOOLAM House</h2>
            <div className="mt-6 flex flex-col gap-3 text-sm text-ivory/85">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> 12 Temple Street, Kanchipuram, Tamil Nadu — 631502
                <span className="block text-xs text-ivory/50">(demo address)</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0" /> Tuesday – Sunday, 11am – 8pm (demo hours)
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" /> +91 00000 00000 (demo number)
              </p>
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" /> hello@noolam.example
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-ivory/15 bg-ivory/5 p-6 text-center text-sm text-ivory/60">
            Map and live directions connect here once a real store address and maps integration are configured.
          </div>
        </div>
      </section>
    </div>
  );
}
