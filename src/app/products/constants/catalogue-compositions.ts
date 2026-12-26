import type { StaticImageData } from "next/image";
import flower3 from "../../../../public/images/catalogue/flower-3.webp";
import flower4a from "../../../../public/images/catalogue/flower-4a.webp";
import flower4c from "../../../../public/images/catalogue/flower-4c.webp";
import flower5 from "../../../../public/images/catalogue/flower-5.webp";
import flower6a from "../../../../public/images/catalogue/flower-6a.webp";
import flower6b from "../../../../public/images/catalogue/flower-6b.webp";
import flower6cDrawing from "../../../../public/images/flower-6c-drawing.webp";
import flower6d from "../../../../public/images/catalogue/flower-6d.webp";
import flower6e from "../../../../public/images/catalogue/flower-6e.webp";
import wave1d from "../../../../public/images/catalogue/wave-1d.webp";
import wave1e from "../../../../public/images/catalogue/wave-1e.webp";
import wave1f from "../../../../public/images/catalogue/wave-1f.webp";
import wave2a from "../../../../public/images/catalogue/wave-2a.webp";
import wave2b from "../../../../public/images/catalogue/wave-2b.webp";
import wave2c from "../../../../public/images/catalogue/wave-2c.webp";
import wave2g from "../../../../public/images/catalogue/wave-2g.webp";
import wave2h from "../../../../public/images/catalogue/wave-2h.webp";
import wave2i from "../../../../public/images/catalogue/wave-2i.webp";
import wave3 from "../../../../public/images/catalogue/wave-3.webp";
import wave4a from "../../../../public/images/catalogue/wave-4a.webp";
import wave5a from "../../../../public/images/catalogue/wave-5a.webp";
import wave5b from "../../../../public/images/catalogue/wave-5b.webp";
import wave5c from "../../../../public/images/catalogue/wave-5c.webp";
import waveCluster3d from "../../../../public/images/catalogue/wave-cluster-3d.webp";
import waveCluster4 from "../../../../public/images/catalogue/wave-cluster-4.webp";
import waveCluster5 from "../../../../public/images/catalogue/wave-cluster-5.webp";
import waveCluster6b from "../../../../public/images/catalogue/wave-cluster-6b.webp";
import waveCluster6c from "../../../../public/images/catalogue/wave-cluster-6c.webp";
import waveCluster6d from "../../../../public/images/catalogue/wave-cluster-6d.webp";
import waveCluster6e from "../../../../public/images/catalogue/wave-cluster-6e.webp";
import waveCluster6f from "../../../../public/images/catalogue/wave-cluster-6f.webp";
import waveCluster6h from "../../../../public/images/catalogue/wave-cluster-6h.webp";
import wave4b from "../../../../public/images/wave-4b-drawing.webp";
import rainDrops4 from "../../../../public/images/rain-drops-4-drawing.webp";
import { compositionFamilies } from "../../constants/compositions";

export type CatalogueComposition = {
  number: string;
  image: StaticImageData;
  cataloguePage?: number;
  panelMillimeters?: string;
} & (
  | { millimeters: string; inches: string }
  | { millimeters?: never; inches?: never }
);

export const catalogueCompositions: Record<
  (typeof compositionFamilies)[number]["slug"],
  readonly CatalogueComposition[]
> = {
  flower: [
    compositionFamilies[0].pieces[0],
    compositionFamilies[0].pieces[1],
    compositionFamilies[0].pieces[2],
    {
      number: "3",
      image: flower3,
      millimeters: "2237 × 2237",
      inches: "88.07 × 88.07",
    },
    {
      number: "4a",
      image: flower4a,
      millimeters: "1620 × 1655",
      inches: "63.78 × 65.16",
    },
    {
      number: "4c",
      image: flower4c,
      millimeters: "2125 × 2125",
      inches: "83.66 × 83.66",
    },
    {
      number: "5",
      image: flower5,
      millimeters: "1505 × 1630",
      inches: "59.25 × 64.17",
    },
    {
      number: "6a",
      image: flower6a,
      millimeters: "2245 × 1750",
      inches: "88.39 × 68.90",
    },
    {
      number: "6b",
      image: flower6b,
      millimeters: "1925 × 1750",
      inches: "75.79 × 68.90",
    },
    {
      number: "6c",
      image: flower6cDrawing,
      millimeters: "2310 × 2280",
      inches: "90.94 × 89.76",
    },
    {
      number: "6d",
      image: flower6d,
      millimeters: "2400 × 1750",
      inches: "94.49 × 68.90",
    },
    {
      number: "6e",
      image: flower6e,
      millimeters: "2135 × 2125",
      inches: "84.06 × 83.66",
    },
  ],
  wave: [
    ...compositionFamilies[1].pieces.map((piece) => ({
      ...piece,
      panelMillimeters: "1040 × 1040",
    })),
    {
      number: "1d",
      image: wave1d,
      panelMillimeters: "1040 × 1040",
      millimeters: "2130 × 2130",
      inches: "83.86 × 83.86",
    },
    {
      number: "1e",
      image: wave1e,
      panelMillimeters: "1040 × 1040",
      millimeters: "2130 × 2130",
      inches: "83.86 × 83.86",
    },
    {
      number: "1f",
      image: wave1f,
      panelMillimeters: "1040 × 1040",
      millimeters: "2130 × 2130",
      inches: "83.86 × 83.86",
    },
    {
      number: "2a",
      image: wave2a,
      millimeters: "4970 × 1700",
      inches: "195.7 × 66.93",
    },
    {
      number: "2b",
      image: wave2b,
      millimeters: "5010 × 1700",
      inches: "197.2 × 66.93",
    },
    {
      number: "2c",
      image: wave2c,
      millimeters: "4800 × 1700",
      inches: "189.0 × 66.93",
    },
    {
      number: "2g",
      image: wave2g,
      millimeters: "5010 × 1700",
      inches: "197.2 × 66.93",
    },
    {
      number: "2h",
      image: wave2h,
      millimeters: "2400 × 3645",
      inches: "94.49 × 143.5",
    },
    {
      number: "2i",
      image: wave2i,
      millimeters: "2400 × 3300",
      inches: "94.49 × 129.9",
    },
    {
      number: "3",
      image: wave3,
      cataloguePage: 4,
      millimeters: "8145 × 2700",
      inches: "320.7 × 106.3",
    },
    {
      number: "4a",
      image: wave4a,
      cataloguePage: 4,
      millimeters: "5316 × 3599",
      inches: "209.3 × 141.7",
    },
    {
      number: "4b",
      image: wave4b,
      cataloguePage: 4,
      millimeters: "3515 × 2415",
      inches: "138.4 × 95.08",
    },
    {
      number: "5a",
      image: wave5a,
      cataloguePage: 4,
      millimeters: "2423 × 645",
      inches: "95.39 × 25.39",
    },
    {
      number: "5b",
      image: wave5b,
      cataloguePage: 4,
      panelMillimeters: "645 × 1210",
      millimeters: "1945 × 1210",
      inches: "76.57 × 47.64",
    },
    {
      number: "5c",
      image: wave5c,
      cataloguePage: 4,
      millimeters: "3571 × 1270",
      inches: "140.6 × 50.00",
    },
  ],
  "wave-cluster": [
    compositionFamilies[2].pieces[0],
    compositionFamilies[2].pieces[1],
    compositionFamilies[2].pieces[2],
    {
      number: "3d",
      image: waveCluster3d,
      millimeters: "1112 × 1112",
      inches: "43.78 × 43.78",
    },
    {
      number: "4",
      image: waveCluster4,
      millimeters: "1340 × 1340",
      inches: "52.76 × 52.76",
    },
    {
      number: "5",
      image: waveCluster5,
      millimeters: "1395 × 1395",
      inches: "54.92 × 54.92",
    },
    { number: "6b", image: waveCluster6b, cataloguePage: 5 },
    { number: "6c", image: waveCluster6c, cataloguePage: 5 },
    { number: "6d", image: waveCluster6d, cataloguePage: 5 },
    { number: "6e", image: waveCluster6e, cataloguePage: 5 },
    { number: "6f", image: waveCluster6f, cataloguePage: 5 },
    { number: "6h", image: waveCluster6h, cataloguePage: 5 },
  ],
  "rain-drops": [
    ...compositionFamilies[3].pieces,
    {
      number: "4",
      image: rainDrops4,
      millimeters: "2730 × 1800",
      inches: "107.5 × 70.87",
    },
  ],
};
