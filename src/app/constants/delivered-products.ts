import type { StaticImageData } from "next/image";
import squareCloseUp from "../../../public/images/Squares/square-side.jpeg";
import squareOverall from "../../../public/images/Squares/square-overall.jpeg";
import squareSide from "../../../public/images/Squares/square-side.jpg";
import rectangleCloseUp from "../../../public/images/Rectangles/rectangle-closeup.jpeg";
import rectangleOverall from "../../../public/images/Rectangles/rectangle-overall.jpeg";
import rectangleSide from "../../../public/images/Rectangles/rectangle-side.jpeg";
import waveCloseUp from "../../../public/images/Wave 3rd/wave-closeup.jpeg";
import waveOverall from "../../../public/images/Wave 3rd/wave-overall.jpg";
import waveSide from "../../../public/images/Wave 3rd/wave-side.jpeg";

function productPhotos(
  [closeUpImage, overallImage, sideImage]: readonly [
    StaticImageData,
    StaticImageData,
    StaticImageData,
  ],
  [closeUp, overall, side]: readonly [string, string, string],
) {
  return {
    closeUp: {
      src: closeUpImage,
      view: "close-up",
      caption: closeUp,
    },
    overall: {
      src: overallImage,
      view: "overall view",
      caption: overall,
    },
    side: {
      src: sideImage,
      view: "side view",
      caption: side,
    },
  };
}

export const deliveredProducts = [
  {
    name: "Squares",
    photos: productPhotos(
      [squareCloseUp, squareOverall, squareSide],
      [
        "Entryway view framed through timber doors.",
        "Twin wave reliefs in close-up.",
        "The carving seen from the side.",
      ],
    ),
  },
  {
    name: "Rectangle",
    photos: productPhotos(
      [rectangleCloseUp, rectangleOverall, rectangleSide],
      [
        "Flowing grooves in close-up.",
        "Three panels against dark slats.",
        "Flowing grooves in close-up.",
      ],
    ),
  },
  {
    name: "Wave",
    photos: productPhotos(
      [waveCloseUp, waveOverall, waveSide],
      [
        "Layered wood curves with fine inlaid rims.",
        "Sculpted wood waves framing circular cutouts.",
        "A view of the rippled profile.",
      ],
    ),
  },
];
