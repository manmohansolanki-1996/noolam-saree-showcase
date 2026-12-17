import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Policies",
  description: "Shipping, returns & exchanges, privacy and terms for NOOLAM.",
  alternates: { canonical: "/policies" },
};

const SECTIONS = [
  {
    id: "shipping",
    title: "Shipping",
    body: [
      "Shipping estimates are shown at checkout once a live shipping provider is connected. This demo site does not calculate real shipping rates or delivery dates.",
      "In a live store, orders would typically be dispatched within 2–3 business days of confirmation.",
    ],
  },
  {
    id: "returns",
    title: "Returns & Exchanges",
    body: [
      "Unworn pieces with tags intact can be exchanged within 7 days of delivery, subject to the final store's policy.",
      "Bridal and made-to-order pieces are typically final sale — this would be confirmed on each live product page.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    body: [
      "This is a demo showcase site. No real customer data is collected, sold or shared with third parties.",
      "Wishlist, cart and recently-viewed data are stored only in your browser's local storage and never leave your device.",
    ],
  },
  {
    id: "terms",
    title: "Terms",
    body: [
      "All product names, prices, photography and availability on this site are demo content for design showcase purposes only.",
      "No real transactions, payments or deliveries occur through this site.",
    ],
  },
];

export default function PoliciesPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-4xl text-charcoal">Policies</h1>
      <p className="mt-3 text-sm text-muted">
        This page outlines demo policy content. Replace each section with your store&rsquo;s real, verified policies before
        launch.
      </p>

      <div className="mt-10 flex flex-col gap-12">
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="font-display text-2xl text-charcoal">{section.title}</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-muted">
              {section.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
