import type { StaticImageData } from "next/image";
import bedroomSide from "../../../../public/images/bedroom-side.webp";
import flowerMain from "../../../../public/images/Featured Compositions/flower-main.jpeg";
import hotelSide from "../../../../public/images/hotel-reception-side.webp";
import mirrorCrown from "../../../../public/images/master-bedroom-mirror-crown.jpg";
import rainDropsDrawing from "../../../../public/images/rain-drops-4-drawing.webp";
import rainDrops1 from "../../../../public/images/Featured Compositions/raindrops-1.jpg";
import rainDrops2 from "../../../../public/images/Featured Compositions/raindrops-2.jpg";
import rainDropsMain from "../../../../public/images/Featured Compositions/raindrops-main.jpeg";
import waveDrawing from "../../../../public/images/wave-4b-drawing.webp";
import wave1 from "../../../../public/images/Featured Compositions/wave-1.jpeg";
import waveMain from "../../../../public/images/Featured Compositions/wave-main.jpeg";
import waveCluster1 from "../../../../public/images/Featured Compositions/wave-cluster-1.jpeg";
import waveCluster2 from "../../../../public/images/Featured Compositions/wave-cluster-2.jpeg";
import waveClusterMain from "../../../../public/images/Featured Compositions/wave-cluster-main.jpeg";
import { compositionFamilies } from "../../constants/compositions";

type ArtworkPhoto = {
  image: StaticImageData;
  caption: string;
  position?: string;
  detail?: boolean;
};

type FeaturedDesign = {
  piece: {
    number: string;
    image: StaticImageData;
    millimeters: string;
    inches: string;
  };
  inspirationAlt: string;
  description: string;
  finish?: string;
  artwork: StaticImageData;
  views: readonly [ArtworkPhoto, ArtworkPhoto];
};

export const featuredDesigns: Record<
  (typeof compositionFamilies)[number]["slug"],
  FeaturedDesign
> = {
  flower: {
    piece: compositionFamilies[0].pieces[0],
    inspirationAlt: "A pale pink water lily on a still pond",
    description:
      "Carved petals radiate from a clustered center, forming a layered wood relief.",
    artwork: flowerMain,
    views: [
      {
        image: bedroomSide,
        caption: "Flower relief in an interior",
        position: "center 60%",
      },
      { image: mirrorCrown, caption: "Flower mirror crown up close" },
    ],
  },
  wave: {
    piece: {
      number: "4B",
      image: waveDrawing,
      millimeters: "3515 × 2415",
      inches: "138.4 × 95.08",
    },
    inspirationAlt: "A wave washing over ridged sand",
    description:
      "A vertical relief carved in light ash, with sweeping curves set against white marble and brass.",
    finish: "Light ash",
    artwork: waveMain,
    views: [
      { image: wave1, caption: "Installed artwork, front view" },
      { image: hotelSide, caption: "Installed artwork, side view" },
    ],
  },
  "wave-cluster": {
    piece: compositionFamilies[2].pieces[0],
    inspirationAlt: "Young green leaves curling as they unfurl",
    description:
      "Two wave forms meet in a compact composition, with curved edges brought into relief by the grain of the wood.",
    artwork: waveClusterMain,
    views: [
      {
        image: waveCluster1,
        caption: "Wave Cluster relief in an interior",
      },
      {
        image: waveCluster2,
        caption: "Wave Cluster relief from the side",
      },
    ],
  },
  "rain-drops": {
    piece: {
      number: "4",
      image: rainDropsDrawing,
      millimeters: "2730 × 1800",
      inches: "107.5 × 70.87",
    },
    inspirationAlt: "Dewdrops gathered on the petals of a flower bud",
    description:
      "Rounded modules gather in a diamond-shaped arrangement, with open space between the carved forms.",
    artwork: rainDropsMain,
    views: [
      {
        image: rainDrops1,
        caption: "Rain Drops relief in an interior",
      },
      {
        image: rainDrops2,
        caption: "Rain Drops relief from the side",
      },
    ],
  },
};
