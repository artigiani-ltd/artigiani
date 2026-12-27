// CloudFront Functions, viewer request, JavaScript runtime 2.0.
const redirects = {
  "/en/artigiani-design-en": "/",
  "/prodotti": "/it/collezione",
  "/contatti": "/it/contatti",
  "/en/contacts": "/contact",
  "/artissimo-100-flower-design": "/it/collezione/flower",
  "/en/artissimo-100-flower-design-en": "/products/flower",
  "/artissimo-100-wave-design": "/it/collezione/wave",
  "/en/artissimo-100-wave": "/products/wave",
  "/artissimo-100-wave-cluster-design": "/it/collezione/wave-cluster",
  "/en/artissimo-100-wave-cluster": "/products/wave-cluster",
  "/artissimo-100-rain-drops-design": "/it/collezione/rain-drops",
  "/en/artissimo-100-rain-drops": "/products/rain-drops",
  "/artissimo100-living-room": "/it/progetti/soggiorno",
  "/en/artissimo-100-living-room": "/designs/living-room",
  "/artissimo-100-master-bedroom-2": "/it/progetti/camera-da-letto",
  "/en/artissimo-100-master-bedroom": "/designs/master-bedroom",
  "/artissimo-100-hotel-reception": "/it/progetti/reception-hotel",
  "/en/artissimo-100-hotel-reception-2": "/designs/hotel-reception",
  "/sitemap_index.xml": "/sitemap.xml",
  "/page-sitemap.xml": "/sitemap.xml",
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- CloudFront invokes this global entry point.
function handler(event) {
  const request = event.request;
  const destination = redirects[request.uri.replace(/\/$/, "")];
  if (!destination || (request.method !== "GET" && request.method !== "HEAD"))
    return request;
  const query = [];
  for (const key of Object.keys(request.querystring)) {
    const field = request.querystring[key];
    for (const item of field.multiValue || [field])
      query.push(key + "=" + item.value);
  }
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: {
      location: {
        value: destination + (query.length ? "?" + query.join("&") : ""),
      },
    },
  };
}
