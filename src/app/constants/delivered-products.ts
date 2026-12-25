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
  closeUpImage: StaticImageData,
  overallImage: StaticImageData,
  sideImage: StaticImageData,
) {
  return {
    closeUp: {
      src: closeUpImage,
      view: "close-up",
    },
    overall: {
      src: overallImage,
      view: "overall view",
    },
    side: {
      src: sideImage,
      view: "side view",
    },
  };
}

export const deliveredProducts = [
  {
    name: "Squares",
    photos: productPhotos(squareCloseUp, squareOverall, squareSide),
  },
  {
    name: "Rectangle",
    photos: productPhotos(rectangleCloseUp, rectangleOverall, rectangleSide),
  },
  {
    name: "Wave",
    photos: productPhotos(waveCloseUp, waveOverall, waveSide),
  },
];
