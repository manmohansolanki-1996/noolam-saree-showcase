export type CategoryKey = "women" | "men" | "kids";

export interface ProductVariant {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryKey;
  subcategory: string;
  collection: string;
  price: number;
  salePrice?: number;
  currency: "INR";
  image: string;
  backImage?: string;
  colorHex?: string;
  sizes?: string[];
  fabricNote?: string;
  includedItems?: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  /** Image is a background-removed transparent PNG cutout, not a full photographic frame. */
  isCutout?: boolean;
  tags: string[];
}

export interface LookItem {
  label: string;
  product: Product;
}

export interface Look {
  slug: string;
  title: string;
  image: string;
  price: number;
  items: LookItem[];
}

export interface ArchiveCard {
  slug: string;
  title: string;
  image: string;
}

export interface FanCard {
  slug: string;
  title: string;
  price: number;
  colorHex: string;
  image: string;
}

export interface Reel {
  slug: string;
  title: string;
  duration: string;
  location: string;
  image: string;
}

export interface RailFilter {
  label: string;
  value: string;
}

export interface CategoryConfig {
  key: CategoryKey;
  label: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSupport: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage: string;
  heroVideo?: string;
  heroVideoPoster?: string;
  museVideo?: string;
  museVideoPoster?: string;
  museVideoHasAudio?: boolean;
  tickerItems: string[];
  navLinks: { label: string; href: string }[];
  archiveTitle: string;
  archiveHeadlineAccent: string;
  archiveSupport: string;
  archiveShape: "temple" | "palace" | "soft";
  studioTitle: string;
  studioPanelTitle: string;
  fanTitle: string;
  fanHint: string;
  railTitle: string;
  railFilters: RailFilter[];
  filmTitle: string;
  filmCta: string;
  reelsTitle: string;
  occasionTitle: string;
  occasionSupport: string;
  accent: string;
}
