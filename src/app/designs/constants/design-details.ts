import type { StaticImageData } from "next/image";
import type { designs } from "../../constants/designs";
import livingRoomPerspective from "../../../../public/images/residence.webp";
import bedroomPerspective from "../../../../public/images/bedroom-side.webp";
import receptionPerspective from "../../../../public/images/wave-gallery.webp";
import receptionFront from "../../../../public/images/hotel-reception-front.webp";
import receptionSide from "../../../../public/images/hotel-reception-side.webp";
import receptionSketch from "../../../../public/images/hotel-reception-sketch-watercolor.png";
import livingRoomSketch from "../../../../public/images/living-room-sketch.png";
import livingRoomCrest from "../../../../public/images/living-room-crest.webp";
import livingRoomPartition from "../../../../public/images/living-room-partition.webp";
import livingRoomRelief from "../../../../public/images/living-room-relief.webp";
import livingRoomDialogue from "../../../../public/images/living-room-dialogue.webp";
import bedroomSketch from "../../../../public/images/master-bedroom-sketch-watercolor.png";
import bedroomFront from "../../../../public/images/bedroom-front.webp";
import bedroomMirrorCrown from "../../../../public/images/master-bedroom-mirror-crown.jpg";

type DesignSlug = (typeof designs)[number]["slug"];

export type ArchitecturalView = {
  image: StaticImageData;
  alt: string;
  caption: string;
  wide: boolean;
  position?: string;
  zoomOnHover?: boolean;
};

type DesignDetail = {
  pageTitle: string;
  category: string;
  materials: string;
  storyTitle: string;
  summary: string;
  paragraphs: readonly string[];
  closing: string;
  perspectiveImage: StaticImageData;
  perspectiveAlt: string;
  conceptImage?: StaticImageData;
  conceptAlt?: string;
  detailsDescription?: string;
  views?: readonly ArchitecturalView[];
};

export const designDetails: Record<DesignSlug, DesignDetail> = {
  "living-room": {
    pageTitle: "Living Room",
    category: "Residential — Living & dining spaces",
    materials: "Hand-Sculpted Mahogany (Mogano) & Light Marble",
    storyTitle: "Spatial Harmony in Mahogany & Marble",
    summary:
      "A dual architectural intervention balancing open living flow with refined sculptural warmth.",
    paragraphs: [
      "In this living environment, the designer’s vision unfolds through a dual architectural dialogue, uniting spatial openness with rich, tactile craftsmanship.",
      "To divide the room without sacrificing its airy spaciousness, a low partition wall is clad in custom Artissimo 100 panels. Left bare, a low divider could feel abrupt or utilitarian; framed in sculpted mahogany motifs, it becomes a warm, rhythmic focal point that anchors the seating area while allowing light and sightlines to travel freely across the room.",
    ],
    closing:
      'The second intervention elevates the adjacent dining space. Mounted directly on a luminous light marble wall, a large sculptural crest—conceived as a contemporary "coat of arms"—introduces a subtle, semi-noble presence that enriches the natural stone without overwhelming the room’s serene proportions.',
    conceptImage: livingRoomSketch,
    conceptAlt:
      "Pencil and watercolor concept sketch of the living room, showing the sculptural partition, sofa, and adjoining dining space.",
    detailsDescription:
      "Close studies of hand-carved mahogany grain, relief depth, and the spatial relationship between living and dining zones.",
    views: [
      {
        // Screenshot crop preserves the reference angle until the original render is supplied.
        image: livingRoomCrest,
        alt: "Angled view of the sculptural mahogany crest above the dining table on the marble wall.",
        caption: 'Fig. 02 — Sculptural crest ("Stemma")',
        wide: false,
      },
      {
        image: livingRoomPartition,
        alt: "Four hand-sculpted mahogany panels in the low partition above the sofa.",
        caption: "Fig. 03 — Low partition elevation in hand-sculpted mahogany",
        wide: true,
      },
      {
        image: livingRoomRelief,
        alt: "Angled detail of the flowing mahogany relief and timber grain.",
        caption: "Fig. 04 — Relief texture & timber grain detail",
        wide: true,
      },
      {
        image: livingRoomDialogue,
        alt: "Living room seating beside the adjoining marble dining space.",
        caption: "Fig. 05 — Living & dining spatial dialogue",
        wide: false,
      },
    ],
    perspectiveImage: livingRoomPerspective,
    perspectiveAlt:
      "An angled view of the living room’s sculptural mahogany panels.",
  },
  "master-bedroom": {
    pageTitle: "Master Bedroom",
    category: "Residential — Private master suite",
    materials: "Hand-Sculpted Canaletto Walnut Wood",
    conceptImage: bedroomSketch,
    conceptAlt:
      "Loose pencil and watercolor concept sketch of the master bedroom and its flowing walnut wall sculptures.",
    detailsDescription:
      "Close studies of carved Canaletto walnut grain, upward flame movement, and bespoke mirror framing.",
    views: [
      {
        image: bedroomMirrorCrown,
        alt: "Angled view of the sculpted walnut mirror crown on a green wall above a matching armchair.",
        caption: "Fig. 02 — Sculpted mirror crown",
        wide: false,
      },
      {
        image: bedroomPerspective,
        alt: "Master suite perspective showing the ascending walnut headboard relief and sculpted mirror crown.",
        caption: "Fig. 03 — Suite perspective: headboard relief & mirror crown",
        wide: true,
      },
      {
        image: bedroomFront,
        alt: "Front elevation of the flowing Canaletto walnut relief above the bed and bedside lamps.",
        caption: "Fig. 04 — Ascending headboard relief",
        wide: true,
      },
      {
        image: bedroomPerspective,
        alt: "Cropped suite view showing the walnut mirror crown beside the bed and green seating.",
        caption: "Fig. 05 — Mirror crown & architectural suite dialogue",
        wide: false,
        position: "[&_img]:object-[35%_center]",
      },
    ],
    storyTitle: "Ascending Forms in Canaletto Walnut",
    summary:
      "Fluid forms rise above the bed, transforming a private retreat with sculptural warmth.",
    paragraphs: [
      "Designed for a space of rest, this installation draws on the flowing lines of the Artissimo 100 collection. Carved wooden forms climb above the bed, creating a quiet sense of movement across the wall.",
      "The composition brings the headboard and surrounding architecture into dialogue. Natural grain and curved profiles catch the light, revealing depth and texture without overwhelming the room’s restful palette.",
    ],
    closing:
      "Within this layered interior, the warm sculptural language is echoed in the adjoining space, drawing the bedroom into a continuous conversation between art, materials, and everyday living.",
    perspectiveImage: bedroomPerspective,
    perspectiveAlt:
      "A master bedroom with walnut wave panels and a flower-shaped mirror.",
  },
  "hotel-reception": {
    pageTitle: "Hotel Reception",
    conceptImage: receptionSketch,
    conceptAlt:
      "Pencil and watercolor architectural concept sketch of the hotel reception, with a vertical ash wood relief, white marble walls, and golden brass counter.",
    category: "Hospitality — Public & commercial spaces",
    materials: "Light Ash Wood, White Marble & Brushed Golden Brass",
    storyTitle: "Vertical Grandeur for Hospitality",
    summary:
      "A commanding light ash wood composition set against white marble and golden brass in a New York residence hotel.",
    paragraphs: [
      "The elegant versatility of Artissimo 100 extends seamlessly from private residences into grand public interiors. Conceived for the main reception hall of a luxury residence hotel in New York, this installation transforms an expansive feature wall into an unforgettable architectural landmark.",
      "Behind a sculptural golden brass reception counter, the luminous expanse of white marble provides a crisp, gallery-like backdrop for a soaring vertical composition in light ash wood.",
    ],
    closing:
      "Rising dramatically toward the ceiling, the flowing, unconventional lines of the timber relief soften the formality of stone and metal—welcoming guests with an atmosphere that is both avant-garde and timelessly elegant.",
    detailsDescription:
      "Closer studies of sculpted light ash wood, vertical rhythm, and the interplay between white marble and golden brass.",
    views: [
      {
        image: receptionSide,
        alt: "Side elevation of the light ash relief above a sculptural golden brass reception counter.",
        caption: "Fig. 02 — Reception elevation",
        wide: false,
      },
      {
        image: receptionFront,
        alt: "Hotel hall and lounge with a monumental ash wood composition on white marble behind the golden reception counter.",
        caption: "Fig. 03 — Hotel hall & lounge perspective",
        position: "[&_img]:object-bottom",
        wide: true,
      },
      {
        image: receptionFront,
        alt: "Closer view of the monumental vertical light ash wood composition and veined white marble.",
        caption: "Fig. 04 — Monumental vertical composition in light ash wood",
        position: "[&_img]:object-top [&_img]:scale-150",
        zoomOnHover: false,
        wide: true,
      },
      {
        image: receptionPerspective,
        alt: "Detail of flowing sculpted ash timber, its relief shadows, and the brass counter below.",
        caption: "Fig. 05 — Sculptural timber detail",
        wide: false,
      },
    ],
    perspectiveImage: receptionFront,
    perspectiveAlt:
      "A sculptural wave installation on marble above a gold reception desk.",
  },
};
