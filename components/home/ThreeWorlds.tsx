import { SectionHeading } from "@/components/shared/SectionHeading";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ThreeWorldsStage } from "./ThreeWorldsStage";

export function ThreeWorlds() {
  return (
    <section className="bg-ivory px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading eyebrow="THE NOOLAM WORLD" title="Three worlds of" accent="NOOLAM" align="center" />
        </ScrollReveal>
        <div className="mt-8">
          <ThreeWorldsStage />
        </div>
      </div>
    </section>
  );
}
