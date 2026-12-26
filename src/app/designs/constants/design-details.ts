import type { StaticImageData } from "next/image";
import type { designs } from "../../constants/designs";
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
import bedroomSketch from "../../../../public/images/master-bedroom-sketch.jpg";
import bedroomFront from "../../../../public/images/bedroom-front.webp";
import bedroomMirrorCrown from "../../../../public/images/master-bedroom-mirror-crown.jpg";

type DesignSlug = (typeof designs)[number]["slug"];

export type ArchitecturalView = {
  image: StaticImageData;
  alt: string;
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
  conceptImage: StaticImageData;
  conceptAlt: string;
  detailsDescription: string;
  views: readonly ArchitecturalView[];
};

export function getDesignDetails(
  it: boolean,
): Record<DesignSlug, DesignDetail> {
  return {
    "living-room": {
      pageTitle: it ? "Soggiorno" : "Living Room",
      category: it
        ? "Residenziale — Soggiorno e zona pranzo"
        : "Residential — Living & dining spaces",
      materials: it
        ? "Mogano scolpito a mano e marmo chiaro"
        : "Hand-Sculpted Mahogany (Mogano) & Light Marble",
      storyTitle: it
        ? "Armonia degli spazi tra mogano e marmo"
        : "Spatial Harmony in Mahogany & Marble",
      summary: it
        ? "Due interventi architettonici conciliano la continuità degli spazi della zona giorno con il calore raffinato delle forme scolpite."
        : "A dual architectural intervention balancing open living flow with refined sculptural warmth.",
      paragraphs: [
        it
          ? "In questo soggiorno il progettista mette in dialogo due interventi architettonici che uniscono l’ampiezza dello spazio aperto alla ricchezza tattile della lavorazione artigianale."
          : "In this living environment, the designer’s vision unfolds through a dual architectural dialogue, uniting spatial openness with rich, tactile craftsmanship.",
        it
          ? "Per dividere l’ambiente senza rinunciare al senso di ariosità, una parete bassa è rivestita con pannelli Artissimo 100 su misura. Lasciato spoglio, il divisorio rischierebbe di apparire brusco o puramente funzionale. I motivi scolpiti nel mogano lo incorniciano e, con il loro ritmo e calore, ne fanno il fulcro della zona conversazione. La luce e lo sguardo restano liberi di attraversare la stanza."
          : "To divide the room without sacrificing its airy spaciousness, a low partition wall is clad in custom Artissimo 100 panels. Left bare, a low divider could feel abrupt or utilitarian; framed in sculpted mahogany motifs, it becomes a warm, rhythmic focal point that anchors the seating area while allowing light and sightlines to travel freely across the room.",
      ],
      closing: it
        ? "Il secondo intervento valorizza la zona pranzo adiacente. Un grande rilievo scultoreo, concepito come uno stemma araldico contemporaneo, è fissato direttamente alla luminosa parete in marmo chiaro. Con un discreto accenno di nobiltà, impreziosisce la pietra naturale senza turbare l’equilibrio delle proporzioni dell’ambiente."
        : 'The second intervention elevates the adjacent dining space. Mounted directly on a luminous light marble wall, a large sculptural crest—conceived as a contemporary "coat of arms"—introduces a subtle, semi-noble presence that enriches the natural stone without overwhelming the room’s serene proportions.',
      conceptImage: livingRoomSketch,
      conceptAlt: it
        ? "Schizzo di progetto a matita e acquerello del soggiorno con il divisorio scultoreo, il divano e la zona pranzo adiacente."
        : "Pencil and watercolor concept sketch of the living room, showing the sculptural partition, sofa, and adjoining dining space.",
      detailsDescription: it
        ? "Studi di dettaglio delle venature del mogano intagliato a mano, della profondità del rilievo e del rapporto spaziale tra soggiorno e zona pranzo."
        : "Close studies of hand-carved mahogany grain, relief depth, and the spatial relationship between living and dining zones.",
      views: [
        {
          // Screenshot crop preserves the reference angle until the original render is supplied.
          image: livingRoomCrest,
          alt: it
            ? "Vista di scorcio dello stemma scolpito in mogano sulla parete di marmo sopra il tavolo da pranzo."
            : "Angled view of the sculptural mahogany crest above the dining table on the marble wall.",
          wide: false,
        },
        {
          image: livingRoomPartition,
          alt: it
            ? "Quattro pannelli in mogano scolpiti a mano nel divisorio basso sopra il divano."
            : "Four hand-sculpted mahogany panels in the low partition above the sofa.",
          wide: true,
        },
        {
          image: livingRoomRelief,
          alt: it
            ? "Vista di scorcio delle linee sinuose del rilievo in mogano e delle venature del legno."
            : "Angled detail of the flowing mahogany relief and timber grain.",
          wide: true,
        },
        {
          image: livingRoomDialogue,
          alt: it
            ? "Sedute del soggiorno accanto alla zona pranzo in marmo."
            : "Living room seating beside the adjoining marble dining space.",
          wide: false,
        },
      ],
    },
    "master-bedroom": {
      pageTitle: it ? "Camera da letto padronale" : "Master Bedroom",
      category: it
        ? "Residenziale — Suite padronale privata"
        : "Residential — Private master suite",
      materials: it
        ? "Noce canaletto scolpito a mano"
        : "Hand-Sculpted Canaletto Walnut Wood",
      conceptImage: bedroomSketch,
      conceptAlt: it
        ? "Schizzo preliminare a matita e acquerello della camera padronale e delle sinuose sculture da parete in noce."
        : "Loose pencil and watercolor concept sketch of the master bedroom and its flowing walnut wall sculptures.",
      detailsDescription: it
        ? "Studi di dettaglio delle venature del noce canaletto scolpito, dello slancio delle fiamme verso l’alto e della cornice su misura dello specchio."
        : "Close studies of carved Canaletto walnut grain, upward flame movement, and bespoke mirror framing.",
      views: [
        {
          image: bedroomMirrorCrown,
          alt: it
            ? "Vista di scorcio della cimasa dello specchio scolpita in noce, sulla parete verde sopra una poltrona coordinata."
            : "Angled view of the sculpted walnut mirror crown on a green wall above a matching armchair.",
          wide: false,
        },
        {
          image: bedroomPerspective,
          alt: it
            ? "Vista prospettica della suite padronale con il rilievo in noce che sale dalla testata e la cimasa scolpita dello specchio."
            : "Master suite perspective showing the ascending walnut headboard relief and sculpted mirror crown.",
          wide: true,
        },
        {
          image: bedroomFront,
          alt: it
            ? "Prospetto frontale del sinuoso rilievo in noce canaletto sopra il letto e le lampade da comodino."
            : "Front elevation of the flowing Canaletto walnut relief above the bed and bedside lamps.",
          wide: true,
        },
        {
          image: bedroomPerspective,
          alt: it
            ? "Particolare della suite con la cimasa in noce dello specchio accanto al letto e alle sedute verdi."
            : "Cropped suite view showing the walnut mirror crown beside the bed and green seating.",
          wide: false,
          position: "[&_img]:object-[35%_center]",
        },
      ],
      storyTitle: it
        ? "Forme ascendenti in noce canaletto"
        : "Ascending Forms in Canaletto Walnut",
      summary: it
        ? "Forme fluide si innalzano sopra il letto e trasformano questo spazio intimo con il calore del legno scolpito."
        : "Fluid forms rise above the bed, transforming a private retreat with sculptural warmth.",
      paragraphs: [
        it
          ? "Pensata per un ambiente dedicato al riposo, l’installazione riprende le linee fluide della collezione Artissimo 100. Le forme scolpite nel legno si innalzano sopra il letto, suggerendo un lieve movimento lungo la parete."
          : "Designed for a space of rest, this installation draws on the flowing lines of the Artissimo 100 collection. Carved wooden forms climb above the bed, creating a quiet sense of movement across the wall.",
        it
          ? "La composizione mette in dialogo la testata con l’architettura della stanza. Le venature naturali e i profili curvi catturano la luce, rivelando la profondità e la trama del legno senza turbare l’equilibrio dei toni riposanti dell’ambiente."
          : "The composition brings the headboard and surrounding architecture into dialogue. Natural grain and curved profiles catch the light, revealing depth and texture without overwhelming the room’s restful palette.",
      ],
      closing: it
        ? "Nell’intreccio di elementi che caratterizza questi interni, il calore delle forme scultoree ritorna nello spazio adiacente e coinvolge la camera in un dialogo continuo tra arte, materiali e vita quotidiana."
        : "Within this layered interior, the warm sculptural language is echoed in the adjoining space, drawing the bedroom into a continuous conversation between art, materials, and everyday living.",
    },
    "hotel-reception": {
      pageTitle: it ? "Reception dell’hotel" : "Hotel Reception",
      conceptImage: receptionSketch,
      conceptAlt: it
        ? "Schizzo di progetto a matita e acquerello della reception dell’hotel, con rilievo verticale in frassino, pareti in marmo bianco e banco in ottone dorato."
        : "Pencil and watercolor architectural concept sketch of the hotel reception, with a vertical ash wood relief, white marble walls, and golden brass counter.",
      category: it
        ? "Ospitalità — Spazi pubblici e commerciali"
        : "Hospitality — Public & commercial spaces",
      materials: it
        ? "Frassino chiaro, marmo bianco e ottone dorato spazzolato"
        : "Light Ash Wood, White Marble & Brushed Golden Brass",
      storyTitle: it
        ? "Lo slancio monumentale della scultura nella hall"
        : "Vertical Grandeur for Hospitality",
      summary: it
        ? "In un residence di New York, un’imponente composizione in frassino chiaro si staglia sullo sfondo di marmo bianco e ottone dorato."
        : "A commanding light ash wood composition set against white marble and golden brass in a New York residence hotel.",
      paragraphs: [
        it
          ? "La versatilità di Artissimo 100 permette di passare con eleganza dalle residenze private ai grandi spazi pubblici. Pensata per la hall principale di un residence di lusso a New York, l’installazione trasforma un’ampia parete di rappresentanza nel segno architettonico distintivo dell’ambiente."
          : "The elegant versatility of Artissimo 100 extends seamlessly from private residences into grand public interiors. Conceived for the main reception hall of a luxury residence hotel in New York, this installation transforms an expansive feature wall into an unforgettable architectural landmark.",
        it
          ? "Dietro il banco scultoreo della reception in ottone dorato, l’ampia superficie luminosa del marmo bianco crea uno sfondo nitido, come in una galleria d’arte, per la slanciata composizione verticale in frassino chiaro."
          : "Behind a sculptural golden brass reception counter, the luminous expanse of white marble provides a crisp, gallery-like backdrop for a soaring vertical composition in light ash wood.",
      ],
      closing: it
        ? "Con uno slancio deciso verso il soffitto, le linee fluide e insolite del rilievo in legno addolciscono il rigore della pietra e del metallo. Accolgono così gli ospiti in un’atmosfera che unisce lo spirito d’avanguardia a un’eleganza senza tempo."
        : "Rising dramatically toward the ceiling, the flowing, unconventional lines of the timber relief soften the formality of stone and metal—welcoming guests with an atmosphere that is both avant-garde and timelessly elegant.",
      detailsDescription: it
        ? "Studi di dettaglio del frassino chiaro scolpito, del ritmo verticale e del dialogo tra marmo bianco e ottone dorato."
        : "Closer studies of sculpted light ash wood, vertical rhythm, and the interplay between white marble and golden brass.",
      views: [
        {
          image: receptionSide,
          alt: it
            ? "Prospetto laterale del rilievo in frassino chiaro sopra il banco scultoreo della reception in ottone dorato."
            : "Side elevation of the light ash relief above a sculptural golden brass reception counter.",
          wide: false,
        },
        {
          image: receptionFront,
          alt: it
            ? "Hall e zona lounge dell’hotel con la monumentale composizione in frassino sul marmo bianco dietro il banco dorato della reception."
            : "Hotel hall and lounge with a monumental ash wood composition on white marble behind the golden reception counter.",
          position: "[&_img]:object-bottom",
          wide: true,
        },
        {
          image: receptionFront,
          alt: it
            ? "Vista ravvicinata della monumentale composizione verticale in frassino chiaro e del marmo bianco venato."
            : "Closer view of the monumental vertical light ash wood composition and veined white marble.",
          position: "[&_img]:object-top [&_img]:scale-150",
          zoomOnHover: false,
          wide: true,
        },
        {
          image: receptionPerspective,
          alt: it
            ? "Dettaglio delle linee sinuose del frassino scolpito, delle ombre del rilievo e del banco in ottone sottostante."
            : "Detail of flowing sculpted ash timber, its relief shadows, and the brass counter below.",
          wide: false,
        },
      ],
    },
  };
}
