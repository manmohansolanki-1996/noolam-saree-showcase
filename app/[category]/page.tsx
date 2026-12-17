import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryLanding } from "@/components/shared/CategoryLanding";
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
    title: config.tagline,
    description: config.heroSupport,
    alternates: { canonical: `/${config.key}` },
    openGraph: { title: `NOOLAM ${config.label} — ${config.tagline}`, description: config.heroSupport },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category } = await params;
  if (!isCategoryKey(category)) notFound();
  return <CategoryLanding category={category} />;
}
