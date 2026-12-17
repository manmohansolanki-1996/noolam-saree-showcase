import { CategoryHero } from "./CategoryHero";
import { ArchCardGrid } from "./ArchCardGrid";
import { StylingStudio } from "./StylingStudio";
import { FanCardDiscovery } from "./FanCardDiscovery";
import { WardrobeRail } from "./WardrobeRail";
import { MuseFilm } from "./MuseFilm";
import { MuseReels } from "./MuseReels";
import { OccasionCarousel } from "./OccasionCarousel";
import { CrossLinks } from "./CrossLinks";
import { getCategoryConfig } from "@/lib/categoryConfig";
import {
  getArchiveCards,
  getFanCards,
  getLooks,
  getMuseLifestyleImages,
  getOccasionProducts,
  getRailProducts,
  getReels,
} from "@/lib/catalog";
import type { CategoryKey } from "@/lib/types";

export function CategoryLanding({ category }: { category: CategoryKey }) {
  const config = getCategoryConfig(category);
  const archiveCards = getArchiveCards(category);
  const looks = getLooks(category);
  const fanCards = getFanCards(category);
  const railProducts = getRailProducts(category);
  const museLifestyle = getMuseLifestyleImages(category);
  const reels = getReels(category);
  const occasionProducts = getOccasionProducts(category);

  return (
    <div>
      <CategoryHero config={config} />
      <ArchCardGrid config={config} cards={archiveCards} />
      <StylingStudio config={config} looks={looks} />
      <FanCardDiscovery config={config} cards={fanCards} />
      <WardrobeRail config={config} products={railProducts} />
      <MuseFilm config={config} poster={archiveCards[0]?.image ?? config.heroImage} lifestyle={museLifestyle} />
      <MuseReels config={config} reels={reels} />
      <OccasionCarousel config={config} products={occasionProducts} />
      <CrossLinks current={category} />
    </div>
  );
}
