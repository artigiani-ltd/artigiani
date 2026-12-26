import { ArtHero } from "./ArtHero";
import { AboutPreview } from "./AboutPreview";
import { NatureInterpretation } from "./NatureInterpretation";
import { NatureInterior } from "./NatureInterior";
import { collectionHeading } from "../constants/fonts";
import { ScrollReveal } from "./ScrollReveal";
import { CollectionIntro } from "./CollectionIntro";
import { DesignGallery } from "./DesignGallery";
import { ArtissimoCollection } from "./ArtissimoCollection";
import { SpatialApplications } from "./SpatialApplications";
import { AtelierFooter } from "./AtelierFooter";

export function Home({ it }: { it: boolean }) {
  return (
    <div
      className={`${collectionHeading.variable} bg-foreground text-background`}
    >
      <ScrollReveal>
        <main id="main-content">
          <div className="text-foreground">
            <ArtHero it={it} />
            <AboutPreview it={it} />
            <div className="bg-surface">
              <NatureInterpretation it={it} />
              <NatureInterior it={it} />
            </div>
          </div>
          <CollectionIntro it={it} />
          <DesignGallery it={it} />
          <ArtissimoCollection it={it} />
          <SpatialApplications it={it} />
        </main>
        <AtelierFooter it={it} />
      </ScrollReveal>
    </div>
  );
}
