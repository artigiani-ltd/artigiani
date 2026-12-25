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

export const executedProjects = [
  {
    name: "Basra Governorate Main Lobby",
    location: "Basra, Iraq",
    layout: "portrait-pair",
    photos: [
      {
        src: basraGovernorateMainlobby3,
        alt: "Wooden balconies flanking the lobby’s central arch",
      },
      {
        src: basraGovernorateMainlobby2,
        alt: "Central lobby with hanging lanterns and an upper balcony",
      },
      {
        src: basraGovernorateMainlobby1,
        alt: "Tall wooden bay window above the lobby doorways",
      },
    ],
  },
  {
    name: "Basra Governorate Official Reception Room",
    location: "Basra, Iraq",
    layout: "portrait-pair",
    photos: [
      {
        src: basraGovernorateOfficialReception1,
        alt: "Reception seating facing two armchairs and an Iraqi flag",
      },
      {
        src: basraGovernorateOfficialReception2,
        alt: "Sofas beside arched windows and a carved wooden table",
      },
      {
        src: basraGovernorateOfficialReception3,
        alt: "Carved wooden column beside a pointed brick arch",
      },
    ],
  },
  {
    name: "Basra Governorate Reception Room 2",
    location: "Basra, Iraq",
    layout: "portrait-pair",
    photos: [
      {
        src: basraGovernorateReceptionno21,
        alt: "Rows of seats beneath a series of patterned arches",
      },
      {
        src: basraGovernorateReceptionno22,
        alt: "Star-shaped arrangement of wooden tables beneath a pendant light",
      },
      {
        src: basraGovernorateReceptionno23,
        alt: "Row of chairs beneath brick arches and pendant lights",
      },
    ],
  },
  {
    name: "Basra Governorate VIP Reception Room",
    location: "Basra, Iraq",
    layout: "portrait-pair",
    photos: [
      {
        src: basraGovernorateVipReception1,
        alt: "Seating area with patterned walls and an illuminated ceiling medallion",
      },
      {
        src: basraGovernorateVipReception2,
        alt: "View across the room toward the doorway and ceiling medallion",
      },
      {
        src: basraGovernorateVipReception3,
        alt: "Sofa beneath framed artwork on a geometric wall panel",
      },
    ],
  },
  {
    name: "Samad Restaurant",
    location: "Jeddah, Saudi Arabia",
    layout: "portrait-pair",
    photos: [
      {
        src: samadJeddah3,
        alt: "Patterned chairs beneath timber balconies",
      },
      {
        src: samadJeddah1,
        alt: "A brick arch frames the dining courtyard",
        cropClassName: "origin-top scale-110",
      },
      {
        src: samadJeddah2,
        alt: "The courtyard fountain from above",
      },
    ],
  },
  {
    name: "Samad Restaurant",
    location: "Dubai, United Arab Emirates",
    photos: [
      {
        src: samadDubai1,
        alt: "Arched entry and carved wooden screen",
      },
      {
        src: samadDubai2,
        alt: "Timber balconies above the dining room",
      },
      {
        src: samadDubai3,
        alt: "Stained glass window with wood seating",
      },
    ],
  },
  {
    name: "Shanasheel Restaurant",
    location: "Dubai, United Arab Emirates",
    photos: [
      {
        src: shanasheel1,
        alt: "Ornate arched entrance with patterned glass",
      },
      {
        src: shanasheel2,
        alt: "Corridor lined with lanterns and carved doors",
      },
      {
        src: shanasheel3,
        alt: "Staircase with carved timber railings and hanging lanterns",
      },
    ],
  },
] as const;
