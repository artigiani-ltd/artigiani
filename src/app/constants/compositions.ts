import flower1a from "../../../public/images/flower-composition-1.png";
import flower1b from "../../../public/images/flower-composition-2.png";
import flower2 from "../../../public/images/flower-composition-3.png";
import flowerSymbol from "../../../public/images/Design Symbols/flower-symbol.jpeg";
import waveSymbol from "../../../public/images/Design Symbols/wave-symbol.jpeg";
import waveClusterSymbol from "../../../public/images/Design Symbols/wave-cluster-symbol.jpeg";
import raindropSymbol from "../../../public/images/Design Symbols/raindrop-symbol.jpeg";
import wave1a from "../../../public/images/wave-composition-1.png";
import wave1b from "../../../public/images/wave-composition-2.png";
import wave1c from "../../../public/images/wave-composition-3.png";
import cluster1b from "../../../public/images/wave-cluster-composition-1.png";
import cluster1c from "../../../public/images/wave-cluster-composition-2.png";
import cluster3c from "../../../public/images/wave-cluster-composition-3.png";
import rainDrops1 from "../../../public/images/rain-drops-composition-1.png";
import rainDrops2 from "../../../public/images/rain-drops-composition-2.png";
import rainDrops3 from "../../../public/images/rain-drops-composition-3.png";

export function getCompositionFamilies(it: boolean) {
  return [
    {
      name: "Flower",
      slug: "flower",
      heroImage: flowerSymbol,
      inspiration: it ? "Ispirata alla ninfea" : "Inspired by the water lily",
      description: it
        ? "Forme simili a petali si aprono dal centro verso l’esterno, come una ninfea che si schiude sulla superficie di uno stagno."
        : "Petal-like forms open outward from the center, echoing the way a water lily spreads across the surface of a pond.",
      count: 12,
      cataloguePage: 1,
      pieces: [
        {
          number: "1a",
          image: flower1a,
          millimeters: "1530 × 2025",
          inches: "60.24 × 79.72",
        },
        {
          number: "1b",
          image: flower1b,
          millimeters: "1535 × 1535",
          inches: "60.43 × 60.43",
        },
        {
          number: "2",
          image: flower2,
          millimeters: "2237 × 2237",
          inches: "88.07 × 88.07",
        },
      ],
    },
    {
      name: "Wave",
      slug: "wave",
      heroImage: waveSymbol,
      inspiration: it
        ? "Ispirata alla sabbia e al mare"
        : "Inspired by sand and sea",
      description: it
        ? "Ampie curve seguono il ritmo dell’acqua che scorre sulla sabbia e ne riprendono il movimento in una composizione scultorea da parete."
        : "Sweeping curves trace the rhythm of water moving across sand, carrying that motion into a sculptural wall composition.",
      count: 18,
      cataloguePage: 3,
      pieces: [
        {
          number: "1a",
          image: wave1a,
          millimeters: "2130 × 2130",
          inches: "83.86 × 83.86",
        },
        {
          number: "1b",
          image: wave1b,
          millimeters: "2130 × 2130",
          inches: "83.86 × 83.86",
        },
        {
          number: "1c",
          image: wave1c,
          millimeters: "2130 × 2130",
          inches: "83.86 × 83.86",
        },
      ],
    },
    {
      name: "Wave Cluster",
      slug: "wave-cluster",
      heroImage: waveClusterSymbol,
      inspiration: it
        ? "Ispirata alle foglie che si schiudono"
        : "Inspired by unfurling leaves",
      description: it
        ? "Le forme curve si raccolgono in gruppi, come le giovani foglie che, crescendo, si avvolgono e si schiudono."
        : "Curved forms gather in clusters, tracing the way young leaves curl and open as they grow.",
      count: 12,
      cataloguePage: 5,
      pieces: [
        {
          number: "1b",
          image: cluster1b,
          millimeters: "1467 × 600",
          inches: "57.76 × 23.62",
        },
        {
          number: "1c",
          image: cluster1c,
          millimeters: "1517 × 791",
          inches: "59.72 × 31.14",
        },
        {
          number: "3c",
          image: cluster3c,
          millimeters: "1340 × 1340",
          inches: "52.76 × 52.76",
        },
      ],
    },
    {
      name: "Rain Drops",
      slug: "rain-drops",
      heroImage: raindropSymbol,
      inspiration: it
        ? "Ispirata alla rugiada sui petali"
        : "Inspired by dew on petals",
      description: it
        ? "Le forme arrotondate evocano gocce di rugiada che si posano sui petali. Lo spazio tra una goccia e l’altra dà forma a ogni composizione."
        : "Rounded forms recall drops of dew settling on petals, with the space between them shaping each arrangement.",
      count: 4,
      cataloguePage: 2,
      pieces: [
        {
          number: "1",
          image: rainDrops1,
          millimeters: "1990 × 1800",
          inches: "78.35 × 70.87",
        },
        {
          number: "2",
          image: rainDrops2,
          millimeters: "1800 × 2400",
          inches: "70.87 × 94.49",
        },
        {
          number: "3",
          image: rainDrops3,
          millimeters: "2400 × 2075",
          inches: "94.49 × 81.69",
        },
      ],
    },
  ] as const;
}
export const compositionFamilies = getCompositionFamilies(false);
