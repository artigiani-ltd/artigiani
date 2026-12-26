import sand from "../../../public/images/sand-inspiration.jpg";
import water from "../../../public/images/water-inspiration.jpg";
import raindrops from "../../../public/images/raindrops-inspiration.webp";
import flowers from "../../../public/images/flower-inspiration.webp";

export function getCollectionInspirations(it: boolean) {
  return [
    {
      name: it ? "Sabbia" : "Sand",
      image: sand,
      alt: it
        ? "Increspature modellate dal vento sulle dune di sabbia del deserto."
        : "Wind-sculpted ripples across desert sand dunes.",
    },
    {
      name: it ? "Acqua" : "Water",
      image: water,
      alt: it
        ? "Vista aerea delle onde dell’oceano che si infrangono su una riva sabbiosa."
        : "An aerial view of ocean waves washing onto a sandy shore.",
    },
    {
      name: it ? "Gocce di pioggia" : "Raindrops",
      image: raindrops,
      alt: it
        ? "Gocce di rugiada ricoprono i delicati petali di un bocciolo."
        : "Dewdrops covering the delicate petals of a flower bud.",
    },
    {
      name: it ? "Fiori" : "Flowers",
      image: flowers,
      alt: it
        ? "Ninfea rosa pallido in fiore sulle acque calme di uno stagno."
        : "A pale pink water lily blooming on a still pond.",
    },
  ];
}
