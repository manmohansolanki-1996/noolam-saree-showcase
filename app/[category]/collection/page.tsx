import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CollectionBrowser } from "@/components/shared/CollectionBrowser";
import { CATEGORY_CONFIG, CATEGORY_KEYS, isCategoryKey } from "@/lib/categoryConfig";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return CATEGORY_KEYS.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params;
  if (!isCategoryKey(category)) return {};
  const config = CATEGORY_CONFIG[category];
  return {
    title: `${config.label} Collection`,
    description: config.heroSupport,
    alternates: { canonical: `/${config.key}/collection` },
  };
}

export default async function CollectionPage({ params }: { params: Params }) {
  const { category } = await params;
  if (!isCategoryKey(category)) notFound();
  const config = CATEGORY_CONFIG[category];
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-24 text-center text-muted">Loading collection…</div>}>
      <CollectionBrowser config={config} />
    </Suspense>
  );
}
