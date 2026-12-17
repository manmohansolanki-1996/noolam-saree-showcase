import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/shared/ProductDetail";
import { getAllProducts, getProductBySlug } from "@/lib/catalog";
import { isCategoryKey, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { formatInr } from "@/lib/format";

type Params = Promise<{ category: string; slug: string }>;

export function generateStaticParams() {
  return CATEGORY_KEYS.flatMap((category) => getAllProducts(category).map((p) => ({ category, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, slug } = await params;
  if (!isCategoryKey(category)) return {};
  const product = getProductBySlug(category, slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name} from the ${product.collection} edit — ${formatInr(product.price)}. NOOLAM ${category}.`,
    alternates: { canonical: `/${category}/product/${slug}` },
    openGraph: { title: product.name, images: product.image ? [{ url: product.image }] : [] },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { category, slug } = await params;
  if (!isCategoryKey(category)) notFound();
  const product = getProductBySlug(category, slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.image ? [product.image] : undefined,
    sku: product.id,
    category: `${product.category} / ${product.subcategory}`,
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency,
      price: product.salePrice ?? product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail product={product} />
    </>
  );
}
