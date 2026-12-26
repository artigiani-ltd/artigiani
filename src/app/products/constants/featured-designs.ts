import type { StaticImageData } from "next/image";
import bedroomSide from "../../../../public/images/bedroom-side.webp";
import flowerMain from "../../../../public/images/Featured Compositions/flower-main.jpeg";
import flower4cDiningRoom from "../../../../public/images/flower4c-dining-room.jpeg";
import flower4cFlatlay from "../../../../public/images/flower4c-flatlay.jpeg";
import rainDropsSquare from "../../../../public/images/Featured Compositions/rain-drops-1-visualization.webp";
import rainDropsEntryway from "../../../../public/images/raindrops-1-entryway.jpeg";
import rainDrops2 from "../../../../public/images/Featured Compositions/raindrops-2.jpg";
import rainDropsMain from "../../../../public/images/Featured Compositions/raindrops-main.jpeg";
import livingRoom from "../../../../public/images/living-room.webp";
import deliveredWave from "../../../../public/images/Wave 3rd/wave-overall.jpg";
import deliveredWaveSide from "../../../../public/images/Wave 3rd/wave-side.jpg";
import wave1 from "../../../../public/images/Featured Compositions/wave-1.jpeg";
import wave1bFlatlay from "../../../../public/images/wave1b-flatlay.jpeg";
import waveMain from "../../../../public/images/Featured Compositions/wave-main.jpeg";
import waveCluster1 from "../../../../public/images/Featured Compositions/wave-cluster-1.jpeg";
import waveClusterMain from "../../../../public/images/Featured Compositions/wave-cluster-main.jpeg";
import { compositionFamilies } from "../../constants/compositions";

type ArtworkPhoto = {
  image: StaticImageData;
  caption: string;
  position?: string;
  scale?: number;
};

type FeaturedDesign = {
  inspirationAlt: string;
  description: string;
  artwork: StaticImageData;
  artworkCaption?: string;
  views: readonly [ArtworkPhoto, ArtworkPhoto, ArtworkPhoto];
};

export const featuredDesigns: Record<
  (typeof compositionFamilies)[number]["slug"],
  FeaturedDesign
> = {
  flower: {
    inspirationAlt: "A pale pink water lily on a still pond",
    description:
      "Pairs of carved petals form a ring in Flower 1a. In Flower 4c, the tips curl outward around an open center.",
    artwork: flowerMain,
    views: [
      { image: flower4cDiningRoom, caption: "Flower 4c in the dining room" },
      { image: flower4cFlatlay, caption: "Flower 4c flatlay" },
      {
        image: bedroomSide,
        caption: "Flower 1a in the master bedroom",
        position: "40% 70%",
        scale: 1.65,
      },
    ],
  },
  wave: {
    inspirationAlt: "A wave washing over ridged sand",
    description:
      "Wave 4b rises vertically above a reception desk. In the living room, four square panels carry the curves across the wall.",
    artwork: waveMain,
    views: [
      { image: livingRoom, caption: "Wave panels in the living room" },
      { image: wave1, caption: "Wave 4b at reception" },
      { image: wave1bFlatlay, caption: "Wave 1b flatlay" },
    ],
  },
  "wave-cluster": {
    inspirationAlt: "Young green leaves curling as they unfurl",
    description:
      "Two curves meet at the center of Wave Cluster 1b. The wider panel repeats the curves in vertical rows.",
    artwork: waveClusterMain,
    views: [
      {
        image: deliveredWave,
        caption: "Carved Wave panel from a delivered project",
      },
      { image: waveCluster1, caption: "Wave Cluster 1b" },
      {
        image: deliveredWaveSide,
        caption: "Wave panel above a console",
        position: "center 25%",
      },
    ],
  },
  "rain-drops": {
    inspirationAlt: "Dewdrops gathered on the petals of a flower bud",
    description:
      "Staggered rows of carved drops form a square in Rain Drops 1. In Rain Drops 4, the rows taper to a diamond.",
    artwork: rainDropsSquare,
    artworkCaption: "Rain Drops 1",
    views: [
      {
        image: rainDropsEntryway,
        caption: "Rain Drops 1 in an entryway",
      },
      { image: rainDropsMain, caption: "Rain Drops 4" },
      {
        image: rainDrops2,
        caption: "Rain Drops 4 from the side",
      },
    ],
  },
};
