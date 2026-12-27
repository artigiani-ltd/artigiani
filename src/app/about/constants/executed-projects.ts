import basraGovernorateMainlobby1 from "../../../../public/images/Basra Governorate Main Lobby Iraq/basra-governorate-mainlobby-1.jpeg";
import basraGovernorateMainlobby2 from "../../../../public/images/Basra Governorate Main Lobby Iraq/basra-governorate-mainlobby-2.jpeg";
import basraGovernorateMainlobby3 from "../../../../public/images/Basra Governorate Main Lobby Iraq/basra-governorate-mainlobby-3.jpeg";
import basraGovernorateOfficialReception1 from "../../../../public/images/Basra Governorate Official Reception Room/basra-governorate-official-reception-1.jpeg";
import basraGovernorateOfficialReception2 from "../../../../public/images/Basra Governorate Official Reception Room/basra-governorate-official-reception-2.jpeg";
import basraGovernorateOfficialReception3 from "../../../../public/images/Basra Governorate Official Reception Room/basra-governorate-official-reception-3.jpeg";
import basraGovernorateReceptionno21 from "../../../../public/images/Basra Governorate Reception Room 2/basra-governorate-receptionno2-1.jpeg";
import basraGovernorateReceptionno22 from "../../../../public/images/Basra Governorate Reception Room 2/basra-governorate-receptionno2-2.jpeg";
import basraGovernorateReceptionno23 from "../../../../public/images/Basra Governorate Reception Room 2/basra-governorate-receptionno2-3.jpeg";
import basraGovernorateVipReception1 from "../../../../public/images/Basra Governorate VIP Reception Room/bsara-governorate-vip-reception-1.jpeg";
import basraGovernorateVipReception2 from "../../../../public/images/Basra Governorate VIP Reception Room/bsara-governorate-vip-reception-2.jpeg";
import basraGovernorateVipReception3 from "../../../../public/images/Basra Governorate VIP Reception Room/bsara-governorate-vip-reception-3.jpeg";
import samadDubai1 from "../../../../public/images/Samad Restaurant Dubai/samad-dubai-1.jpeg";
import samadDubai2 from "../../../../public/images/Samad Restaurant Dubai/samad-dubai-2.jpeg";
import samadDubai3 from "../../../../public/images/Samad Restaurant Dubai/samad-dubai-3.jpeg";
import samadJeddah1 from "../../../../public/images/Samad Restaurant Jeddah/samad-jeddah-1.jpeg";
import samadJeddah2 from "../../../../public/images/Samad Restaurant Jeddah/samad-jeddah-2.jpeg";
import samadJeddah3 from "../../../../public/images/Samad Restaurant Jeddah/samad-jeddah-3.jpeg";
import shanasheel1 from "../../../../public/images/Shanasheel Restaurant/shanasheel-1.jpeg";
import shanasheel2 from "../../../../public/images/Shanasheel Restaurant/shanasheel-2.jpeg";
import shanasheel3 from "../../../../public/images/Shanasheel Restaurant/shanasheel-3.jpeg";

export function getExecutedProjects(it: boolean) {
  return [
    {
      name: it
        ? "Atrio principale del Governatorato di Bassora"
        : "Basra Governorate Main Lobby",
      location: it ? "Bassora, Iraq" : "Basra, Iraq",
      layout: "portrait-pair",
      photos: [
        {
          src: basraGovernorateMainlobby3,
          alt: it
            ? "Balconi in legno ai lati dell’arco centrale dell’atrio"
            : "Wooden balconies flanking the lobby’s central arch",
        },
        {
          src: basraGovernorateMainlobby2,
          alt: it
            ? "Atrio centrale con lanterne sospese e balconata al piano superiore"
            : "Central lobby with hanging lanterns and an upper balcony",
        },
        {
          src: basraGovernorateMainlobby1,
          alt: it
            ? "Alta finestra a bovindo in legno sopra le porte dell’atrio"
            : "Tall wooden bay window above the lobby doorways",
        },
      ],
    },
    {
      name: it
        ? "Sala dei ricevimenti ufficiali del Governatorato di Bassora"
        : "Basra Governorate Official Reception Room",
      location: it ? "Bassora, Iraq" : "Basra, Iraq",
      layout: "portrait-pair",
      photos: [
        {
          src: basraGovernorateOfficialReception1,
          alt: it
            ? "Sedute della sala ricevimenti di fronte a due poltrone e alla bandiera irachena"
            : "Reception seating facing two armchairs and an Iraqi flag",
        },
        {
          src: basraGovernorateOfficialReception2,
          alt: it
            ? "Divani accanto alle finestre ad arco e a un tavolo intagliato"
            : "Sofas beside arched windows and a carved wooden table",
        },
        {
          src: basraGovernorateOfficialReception3,
          alt: it
            ? "Colonna in legno intagliato accanto a un arco a sesto acuto in mattoni"
            : "Carved wooden column beside a pointed brick arch",
        },
      ],
    },
    {
      name: it
        ? "Seconda sala ricevimenti del Governatorato di Bassora"
        : "Basra Governorate Reception Room 2",
      location: it ? "Bassora, Iraq" : "Basra, Iraq",
      layout: "portrait-pair",
      photos: [
        {
          src: basraGovernorateReceptionno21,
          alt: it
            ? "File di sedute sotto gli archi decorati"
            : "Rows of seats beneath a series of patterned arches",
        },
        {
          src: basraGovernorateReceptionno22,
          alt: it
            ? "Tavoli in legno disposti a stella sotto una lampada a sospensione"
            : "Star-shaped arrangement of wooden tables beneath a pendant light",
        },
        {
          src: basraGovernorateReceptionno23,
          alt: it
            ? "Fila di sedie sotto archi in mattoni e lampade a sospensione"
            : "Row of chairs beneath brick arches and pendant lights",
        },
      ],
    },
    {
      name: it
        ? "Sala di ricevimento VIP del Governatorato di Bassora"
        : "Basra Governorate VIP Reception Room",
      location: it ? "Bassora, Iraq" : "Basra, Iraq",
      layout: "portrait-pair",
      photos: [
        {
          src: basraGovernorateVipReception1,
          alt: it
            ? "Zona salotto con pareti decorate e rosone illuminato sul soffitto"
            : "Seating area with patterned walls and an illuminated ceiling medallion",
        },
        {
          src: basraGovernorateVipReception2,
          alt: it
            ? "Vista della porta e del rosone a soffitto"
            : "View across the room toward the doorway and ceiling medallion",
        },
        {
          src: basraGovernorateVipReception3,
          alt: it
            ? "Divano sotto le opere incorniciate su un pannello a parete con motivi geometrici"
            : "Sofa beneath framed artwork on a geometric wall panel",
        },
      ],
    },
    {
      name: it ? "Ristorante Samad" : "Samad Restaurant",
      location: it ? "Gedda, Arabia Saudita" : "Jeddah, Saudi Arabia",
      layout: "portrait-pair",
      photos: [
        {
          src: samadJeddah3,
          alt: it
            ? "Sedie decorate sotto i balconi in legno"
            : "Patterned chairs beneath timber balconies",
        },
        {
          src: samadJeddah1,
          alt: it
            ? "Un arco in mattoni incornicia il cortile dove si pranza"
            : "A brick arch frames the dining courtyard",
          cropClassName: "origin-top scale-110",
        },
        {
          src: samadJeddah2,
          alt: it
            ? "Fontana del cortile vista dall’alto"
            : "The courtyard fountain from above",
        },
      ],
    },
    {
      name: it ? "Ristorante Samad" : "Samad Restaurant",
      location: it
        ? "Dubai, Emirati Arabi Uniti"
        : "Dubai, United Arab Emirates",
      photos: [
        {
          src: samadDubai1,
          alt: it
            ? "Ingresso ad arco e paravento in legno intagliato"
            : "Arched entry and carved wooden screen",
        },
        {
          src: samadDubai2,
          alt: it
            ? "Balconi in legno sopra la sala da pranzo"
            : "Timber balconies above the dining room",
        },
        {
          src: samadDubai3,
          alt: it
            ? "Vetrata colorata e sedute in legno"
            : "Stained glass window with wood seating",
        },
      ],
    },
    {
      name: it ? "Ristorante Shanasheel" : "Shanasheel Restaurant",
      location: it
        ? "Dubai, Emirati Arabi Uniti"
        : "Dubai, United Arab Emirates",
      photos: [
        {
          src: shanasheel1,
          alt: it
            ? "Ingresso ad arco riccamente ornato con vetri decorati"
            : "Ornate arched entrance with patterned glass",
        },
        {
          src: shanasheel2,
          alt: it
            ? "Corridoio con lanterne e porte intagliate"
            : "Corridor lined with lanterns and carved doors",
        },
        {
          src: shanasheel3,
          alt: it
            ? "Scala con balaustre in legno intagliato e lanterne sospese"
            : "Staircase with carved timber railings and hanging lanterns",
        },
      ],
    },
  ] as const;
}
