function productPhotos(
  folder: string,
  filename: string,
  [closeUp, overall, side]: readonly [string, string, string],
) {
  const base = `/images/${folder}/${filename}`;

  return {
    closeUp: {
      src: `${base}-closeup.jpg`,
      view: "close-up",
      caption: closeUp,
    },
    overall: {
      src: `${base}-overall.jpg`,
      view: "overall view",
      caption: overall,
    },
    side: {
      src: `${base}-side.jpg`,
      view: "side view",
      caption: side,
    },
  };
}

export const deliveredProducts = [
  {
    name: "Squares",
    featured: true,
    photos: productPhotos("Squares", "square", [
      "Sweeping ridges in close-up.",
      "Twin squares above a vase.",
      "The carving seen from the side.",
    ]),
  },
  {
    name: "Rectangle",
    featured: false,
    photos: productPhotos("Rectangles", "rectangle", [
      "Flowing grooves in close-up.",
      "Three panels against dark slats.",
      "A side view above the seating.",
    ]),
  },
  {
    name: "Wave",
    featured: false,
    photos: productPhotos("Wave%203rd", "wave", [
      "Curves frame circular details.",
      "The full wave above a low console.",
      "A view of the rippled profile.",
    ]),
  },
];
