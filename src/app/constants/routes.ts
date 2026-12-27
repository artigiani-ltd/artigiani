export const routes = {
  home: { en: "/", it: "/it" },
  about: { en: "/about", it: "/it/chi-siamo" },
  products: { en: "/products", it: "/it/collezione" },
  contact: { en: "/contact", it: "/it/contatti" },
  flower: { en: "/products/flower", it: "/it/collezione/flower" },
  wave: { en: "/products/wave", it: "/it/collezione/wave" },
  "wave-cluster": {
    en: "/products/wave-cluster",
    it: "/it/collezione/wave-cluster",
  },
  "rain-drops": { en: "/products/rain-drops", it: "/it/collezione/rain-drops" },
  "living-room": { en: "/designs/living-room", it: "/it/progetti/soggiorno" },
  "master-bedroom": {
    en: "/designs/master-bedroom",
    it: "/it/progetti/camera-da-letto",
  },
  "hotel-reception": {
    en: "/designs/hotel-reception",
    it: "/it/progetti/reception-hotel",
  },
} as const;
export type PageKey = keyof typeof routes;

export function pagePath(key: PageKey, it: boolean) {
  return routes[key][it ? "it" : "en"];
}
