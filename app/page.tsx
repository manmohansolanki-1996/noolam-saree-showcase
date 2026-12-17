import { BrandHero } from "@/components/home/BrandHero";
import { ThreeWorlds } from "@/components/home/ThreeWorlds";
import { FeaturedProductTabs } from "@/components/home/FeaturedProductTabs";
import { FamilyEdit } from "@/components/home/FamilyEdit";
import { NewArrivals } from "@/components/home/NewArrivals";
import { BrandStory } from "@/components/home/BrandStory";
import { CampaignFilm } from "@/components/home/CampaignFilm";
import { StoreFeature } from "@/components/home/StoreFeature";

export default function HomePage() {
  return (
    <div>
      <BrandHero />
      <ThreeWorlds />
      <FeaturedProductTabs />
      <FamilyEdit />
      <NewArrivals />
      <BrandStory />
      <CampaignFilm />
      <StoreFeature />
    </div>
  );
}
