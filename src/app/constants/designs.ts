import livingRoom from "../../../public/images/living-room.webp";
import livingRoomDetail from "../../../public/images/residence.webp";
import bedroom from "../../../public/images/bedroom-front.webp";
import bedroomDetail from "../../../public/images/bedroom-side.webp";
import lobby from "../../../public/images/hotel-reception-front.webp";
import lobbyDetail from "../../../public/images/hotel-reception-side.webp";

export function getDesigns(it: boolean) {
  return [
    {
      number: "01",
      slug: "living-room",
      image: livingRoom,
      imageAlt: it
        ? "Pannelli in legno incorniciati con motivi a onda sopra il divano di un soggiorno luminoso."
        : "Framed wooden wave panels above a sofa in a light-filled living room.",
      detailImage: livingRoomDetail,
      detailAlt: it
        ? "Vista di scorcio dei pannelli scultorei in legno del soggiorno."
        : "An angled view of the living room’s sculptural wood panels.",
      title: it ? "Soggiorno" : "Living Room",
      caption: "Artissimo 100",
      description: it
        ? "I motivi in mogano di Artissimo 100, realizzati a mano, valorizzano una parete divisoria bassa che preserva l’ampiezza dello spazio. Uno stemma scolpito impreziosisce la parete in marmo chiaro della zona pranzo."
        : "Handcrafted Artissimo 100 mahogany motifs elevate a low partition wall to preserve open spaciousness, paired with a sculptural crest adorning the light marble dining wall.",
    },
    {
      number: "02",
      slug: "master-bedroom",
      image: bedroom,
      imageAlt: it
        ? "Sculture da parete in noce dalle linee sinuose disposte sopra il letto."
        : "Flowing walnut wall sculptures arranged above a bed.",
      detailImage: bedroomDetail,
      detailAlt: it
        ? "Camera da letto padronale con pannelli in noce a onde e specchio a forma di fiore."
        : "A master bedroom with walnut wave panels and a flower-shaped mirror.",
      title: it ? "Camera da letto padronale" : "Master Bedroom",
      caption: "Artissimo 100",
      description: it
        ? "Fiamme scolpite nel noce canaletto si slanciano con naturalezza dalla testata verso il soffitto. Una cimasa a rilievo riprende lo stesso motivo nella cornice dello specchio."
        : "Sculpted Canaletto walnut flames rise organically from the headboard toward the ceiling, accompanied by a matching relief crown framing the mirror.",
    },
    {
      number: "03",
      slug: "hotel-reception",
      image: lobby,
      imageAlt: it
        ? "Installazione scultorea a onde sul marmo sopra il banco dorato della reception."
        : "A sculptural wave installation on marble above a gold reception desk.",
      detailImage: lobbyDetail,
      detailAlt: it
        ? "Vista di scorcio della scultura a onde sul marmo accanto al banco dorato della reception."
        : "An angled view of the wave sculpture on marble beside a golden reception desk.",
      title: it ? "Hall dell’hotel" : "Hotel Lobby",
      caption: "Artissimo 100 · Wave 4B",
      description: it
        ? "In un residence di New York, una monumentale scultura verticale in frassino chiaro si innalza sopra un banco in ottone dorato, in armonia con lo sfondo in marmo bianco."
        : "A monumental vertical sculpture in light ash wood rises above a golden brass counter, harmonizing with the white marble backdrop of a New York residence hotel.",
    },
  ] as const;
}

export type DesignSlug = ReturnType<typeof getDesigns>[number]["slug"];
