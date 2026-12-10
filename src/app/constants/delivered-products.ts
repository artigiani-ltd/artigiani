import type { StaticImageData } from "next/image";
import squareCloseUp from "../../../public/images/Squares/square-closeup.jpg";
import squareOverall from "../../../public/images/Squares/square-overall.jpg";
import squareSide from "../../../public/images/Squares/square-side.jpg";
import rectangleCloseUp from "../../../public/images/Rectangles/rectangle-closeup.jpg";
import rectangleOverall from "../../../public/images/Rectangles/rectangle-overall.jpg";
import rectangleSide from "../../../public/images/Rectangles/rectangle-side.jpg";
import waveCloseUp from "../../../public/images/Wave 3rd/wave-closeup.jpg";
import waveOverall from "../../../public/images/Wave 3rd/wave-overall.jpg";
import waveSide from "../../../public/images/Wave 3rd/wave-side.jpg";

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
        "Sweeping ridges in close-up.",
        "Twin squares above a vase.",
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
        "A side view above the seating.",
      ],
    ),
  },
  {
    name: "Wave",
    photos: productPhotos(
      [waveCloseUp, waveOverall, waveSide],
      [
        "Curves frame circular details.",
        "The full wave above a low console.",
        "A view of the rippled profile.",
      ],
    ),
  },
];
