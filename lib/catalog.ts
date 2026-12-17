import catalogJson from "@/content/catalog.json";
import type { ArchiveCard, CategoryKey, FanCard, Look, Product, Reel } from "./types";

interface RawHero {
  garment: string;
  setting: string;
  mood: string;
}
interface RawArchiveItem {
  slug: string;
  title: string;
  garment: string;
  setting: string;
}
interface RawStudioItem {
  slug: string;
  title: string;
  price: number;
  garment: string;
  accessories: string[];
}
interface RawFanCardItem {
  slug: string;
  title: string;
  price: number;
  colorHex: string;
  garment: string;
}
interface RawRailItem {
  slug: string;
  name: string;
  type: string;
  price: number;
  garment: string;
}
interface RawMuseItem {
  slug: string;
  garment: string;
}
interface RawReelItem {
  slug: string;
  title: string;
  duration: string;
  location: string;
  garment: string;
}
interface RawOccasionItem {
  slug: string;
  name: string;
  price: number;
  fabricNote: string;
  garment: string;
}
interface RawCampaignItem extends RawHero {
  slug: string;
}

type RawCategory = {
  hero: RawHero;
  archive: RawArchiveItem[];
  studio: RawStudioItem[];
  fanCards: RawFanCardItem[];
  rail: RawRailItem[];
  museLifestyle: RawMuseItem[];
  reels: RawReelItem[];
  occasion: RawOccasionItem[];
};

const catalog = catalogJson as unknown as {
  women: RawCategory;
  men: RawCategory;
  kids: RawCategory;
  homepage: { familyEdit: RawCampaignItem; brandStory: RawCampaignItem };
};

const RAIL_COLLECTION_NAME: Record<CategoryKey, string> = {
  women: "The Rack",
  men: "The Wardrobe Rail",
  kids: "The Little Wardrobe",
};

const LOOK_COLLECTION_NAME: Record<CategoryKey, string> = {
  women: "Try the Look",
  men: "Style the Look",
  kids: "Dress the Little Look",
};

const OCCASION_SUBCATEGORY: Record<CategoryKey, string> = {
  women: "Bridal",
  men: "Wedding",
  kids: "Little Wedding",
};

const OCCASION_COLLECTION_NAME: Record<CategoryKey, string> = {
  women: "The Bridal Collection",
  men: "The Wedding Collection",
  kids: "The Little Wedding Collection",
};

// "studio" (Try the Look models) and "rail" (Rack garments) are background-removed transparent
// cutouts so they float directly on the page, matching the reference design — every other
// section stays a full photographic frame.
const TRANSPARENT_CUTOUT_SECTIONS = new Set(["studio", "rail"]);

function img(category: CategoryKey, section: string, slug: string) {
  const ext = TRANSPARENT_CUTOUT_SECTIONS.has(section) ? "png" : "jpg";
  return `/generated/${category}/${section}/${slug}.${ext}`;
}

const FREE_SIZE_TYPES = new Set([
  "Silk Saree",
  "Checked Saree",
  "Half Saree",
  "Zari & Brocade",
  "Dhoti & Veshti",
  "Accessories",
  "Pick a Colour",
  "Girls",
  "Boys",
  "Ethnic Sets",
]);

function inferSizes(category: CategoryKey, type: string): string[] | undefined {
  if (FREE_SIZE_TYPES.has(type)) return undefined;
  if (category === "kids") return ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"];
  if (category === "men") return ["38", "40", "42", "44", "46"];
  return ["34", "36", "38", "40", "42"]; // women blouses / fitted pieces
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function accessoryPrice(category: CategoryKey, label: string): number {
  const base = category === "kids" ? 350 : category === "men" ? 1400 : 1800;
  const spread = category === "kids" ? 900 : category === "men" ? 4200 : 5200;
  const n = hashString(label) % spread;
  return Math.round((base + n) / 50) * 50;
}

function railProduct(category: CategoryKey, item: RawRailItem): Product {
  return {
    id: `${category}:rail:${item.slug}`,
    slug: `${category}-${item.slug}`,
    name: item.name,
    category,
    subcategory: item.type,
    collection: RAIL_COLLECTION_NAME[category],
    price: item.price,
    currency: "INR",
    image: img(category, "rail", item.slug),
    sizes: inferSizes(category, item.type),
    tags: [item.type, "the-rack"],
    isFeatured: false,
    isCutout: true,
  };
}

function fanCardProduct(category: CategoryKey, item: RawFanCardItem): Product {
  return {
    id: `${category}:fan:${item.slug}`,
    slug: `${category}-${item.slug}`,
    name: item.title,
    category,
    subcategory: "Pick a Colour",
    collection: item.title,
    price: item.price,
    currency: "INR",
    image: img(category, "fanCards", item.slug),
    colorHex: item.colorHex,
    sizes: category === "women" ? undefined : inferSizes(category, "Kurta"),
    tags: ["fan-card", "new"],
    isNew: true,
  };
}

function occasionProduct(category: CategoryKey, item: RawOccasionItem): Product {
  return {
    id: `${category}:occasion:${item.slug}`,
    slug: `${category}-${item.slug}`,
    name: item.name,
    category,
    subcategory: OCCASION_SUBCATEGORY[category],
    collection: OCCASION_COLLECTION_NAME[category],
    price: item.price,
    currency: "INR",
    image: img(category, "occasion", item.slug),
    fabricNote: item.fabricNote,
    sizes: inferSizes(category, OCCASION_SUBCATEGORY[category]),
    tags: [OCCASION_SUBCATEGORY[category].toLowerCase(), "occasion"],
    isFeatured: true,
  };
}

function studioMainProduct(category: CategoryKey, item: RawStudioItem): Product {
  return {
    id: `${category}:studio:${item.slug}`,
    slug: `${category}-${item.slug}`,
    name: item.title,
    category,
    subcategory: "Complete Look",
    collection: LOOK_COLLECTION_NAME[category],
    price: item.price,
    currency: "INR",
    image: img(category, "studio", item.slug),
    sizes: category === "women" ? undefined : inferSizes(category, "Kurta"),
    includedItems: item.accessories,
    tags: ["complete-look"],
    isFeatured: true,
    isCutout: true,
  };
}

export function getRailProducts(category: CategoryKey): Product[] {
  return catalog[category].rail.map((item) => railProduct(category, item));
}

export function getFanCards(category: CategoryKey): FanCard[] {
  return catalog[category].fanCards.map((item) => ({
    slug: item.slug,
    title: item.title,
    price: item.price,
    colorHex: item.colorHex,
    image: img(category, "fanCards", item.slug),
  }));
}

export function getFanCardProducts(category: CategoryKey): Product[] {
  return catalog[category].fanCards.map((item) => fanCardProduct(category, item));
}

export function getOccasionProducts(category: CategoryKey): Product[] {
  return catalog[category].occasion.map((item) => occasionProduct(category, item));
}

export function getArchiveCards(category: CategoryKey): ArchiveCard[] {
  return catalog[category].archive.map((item) => ({
    slug: item.slug,
    title: item.title,
    image: img(category, "archive", item.slug),
  }));
}

export function getReels(category: CategoryKey): Reel[] {
  return catalog[category].reels.map((item) => ({
    slug: item.slug,
    title: item.title,
    duration: item.duration,
    location: item.location,
    image: img(category, "reels", item.slug),
  }));
}

export function getMuseLifestyleImages(category: CategoryKey): string[] {
  return catalog[category].museLifestyle.map((item) => img(category, "museLifestyle", item.slug));
}

export function getHeroImage(category: CategoryKey): string {
  return `/generated/${category}/hero.jpg`;
}

export function getLooks(category: CategoryKey): Look[] {
  return catalog[category].studio.map((item) => {
    const mainProduct = studioMainProduct(category, item);
    const accessories: string[] = item.accessories || [];
    const items = accessories.map((label, idx) => {
      if (idx === 0) {
        return { label, product: mainProduct };
      }
      const price = accessoryPrice(category, label);
      const product: Product = {
        id: `${category}:studio:${item.slug}:${idx}`,
        slug: `${category}-${item.slug}-${idx}`,
        name: label,
        category,
        subcategory: "Accessory",
        collection: LOOK_COLLECTION_NAME[category],
        price,
        currency: "INR",
        image: "",
        tags: ["accessory"],
      };
      return { label, product };
    });

    return {
      slug: item.slug,
      title: item.title,
      image: img(category, "studio", item.slug),
      price: item.price,
      items,
    };
  });
}

export function getAllProducts(category: CategoryKey): Product[] {
  return [
    ...getFanCardProducts(category),
    ...getRailProducts(category),
    ...getOccasionProducts(category),
    ...catalog[category].studio.map((item) => studioMainProduct(category, item)),
  ];
}

export function getProductBySlug(category: CategoryKey, slug: string): Product | undefined {
  return getAllProducts(category).find((p) => p.slug === slug);
}

export function getProductBySlugAnyCategory(slug: string): Product | undefined {
  for (const category of ["women", "men", "kids"] as CategoryKey[]) {
    const found = getProductBySlug(category, slug);
    if (found) return found;
  }
  return undefined;
}

export function getHomepageImage(key: "familyEdit" | "brandStory"): string {
  const item = catalog.homepage[key];
  return `/generated/homepage/${item.slug}.jpg`;
}

export function getFeaturedProducts(category: CategoryKey, count = 8): Product[] {
  return getAllProducts(category)
    .filter((p) => p.isFeatured || p.isNew)
    .slice(0, count);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return getAllProducts(product.category)
    .filter((p) => p.id !== product.id && (p.subcategory === product.subcategory || p.collection === product.collection))
    .slice(0, limit);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs.map((slug) => getProductBySlugAnyCategory(slug)).filter((p): p is Product => Boolean(p));
}

export function getNewArrivals(limit = 8): Product[] {
  const perCategory = (["women", "men", "kids"] as CategoryKey[]).map((c) => getAllProducts(c).filter((p) => p.isNew));
  const out: Product[] = [];
  let i = 0;
  while (out.length < limit && perCategory.some((list) => list[i])) {
    for (const list of perCategory) {
      if (list[i]) out.push(list[i]);
      if (out.length >= limit) break;
    }
    i++;
  }
  return out;
}
