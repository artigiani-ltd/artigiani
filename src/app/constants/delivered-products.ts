function productPhotos(
  folder: string,
  filename: string,
  [closeUp, overall, side]: readonly [string, string, string],
) {
  const base = `/images/${folder}/${filename}`;

  return [
    {
      src: `${base}-closeup.jpg`,
      view: "close-up",
      caption: closeUp,
      portrait: false,
    },
    {
      src: `${base}-overall.jpg`,
      view: "overall view",
      caption: overall,
      portrait: false,
    },
    {
      src: `${base}-side.jpg`,
      view: "side view",
      caption: side,
      portrait: true,
    },
  ];
}

export const deliveredProducts = [
  {
    name: "Squares",
    photos: productPhotos("Squares", "square", [
      "Sweeping ridges in close-up.",
      "Twin squares above a vase.",
      "The carving seen from the side.",
    ]),
  },
  {
    name: "Rectangle",
    photos: productPhotos("Rectangles", "rectangle", [
      "Flowing grooves in close-up.",
      "Three panels against dark slats.",
      "A side view above the seating.",
    ]),
  },
  {
    name: "Wave",
    photos: productPhotos("Wave%203rd", "wave", [
      "Curves frame circular details.",
      "The full wave above a low console.",
      "A view of the rippled profile.",
    ]),
  },
];
