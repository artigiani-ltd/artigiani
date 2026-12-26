import { pagePath } from "../constants/routes";
import Link from "next/link";
import { CatalogueLink } from "./CatalogueLink";
import { getCompositionFamilies } from "../constants/compositions";
import { editorial } from "../constants/fonts";
import { ArtworkImage } from "./ArtworkImage";

const catalogueLinkClassName =
  "inline-flex min-h-11 items-center text-xs uppercase underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4";

export function ArtissimoCollection({ it }: { it: boolean }) {
  return (
    <section
      id="products"
      aria-labelledby="compositions-title"
      className="scroll-mt-24 px-(--page-gutter) pt-20 pb-8 text-[#7c5f2d] md:pt-[14vw] md:pb-[4vw]"
    >
      <div
        data-reveal
        className="mx-auto mb-14 max-w-3xl text-center md:mb-[6vw]"
      >
        <p className="text-xs uppercase text-center">
          {it ? "Le diverse composizioni" : "Various compositions"}
        </p>
        <h2
          id="compositions-title"
          className="collection-heading mt-8 text-section-title leading-tight text-background"
        >
          {it ? "La collezione Artissimo 100" : "The Artissimo 100 Collection"}
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-center text-body">
          {it
            ? "Le configurazioni modulari sono disponibili in dimensioni standard o su commissione, secondo le specifiche esatte del tuo progetto architettonico."
            : "Modular configurations available in standard dimensions or commissioned to your exact architectural specifications."}
        </p>
        <CatalogueLink
          it={it}
          label={
            it
              ? "Sfoglia tutte le composizioni nel catalogo"
              : "View all compositions in the catalogue"
          }
          className="mt-7 inline-flex min-h-11 items-center border border-[#7c5f2d] px-5 text-[10px] tracking-widest text-[#7c5f2d] uppercase transition-colors hover:bg-[#7c5f2d] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
        >
          {it ? "Scopri tutte le composizioni" : "View all compositions"}
        </CatalogueLink>
      </div>
      <div>
        {getCompositionFamilies(it).map((family, index) => (
          <div
            key={family.name}
            className="grid gap-7 border-t border-[#7c5f2d] py-10 md:grid-cols-[1.6fr_3fr] md:gap-[3vw] md:py-[4.5vw]"
          >
            <div data-reveal>
              <p className={`${editorial.className} text-lg`}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3
                className={`${editorial.className} mt-2 text-[clamp(2.25rem,4.5vw,4rem)] leading-none text-background`}
              >
                <Link
                  className="underline-offset-4 hover:underline"
                  href={pagePath(family.slug, it)}
                >
                  {family.name} ↗
                </Link>
              </h3>
              <p className={`${editorial.className} mt-3 text-xl`}>
                {family.inspiration}
              </p>
              <CatalogueLink
                it={it}
                page={family.cataloguePage}
                label={
                  it
                    ? `Scopri tutte le ${family.count} composizioni della serie ${family.name}`
                    : `View all ${family.count} ${family.name} compositions`
                }
                className={`mt-5 md:mt-[3.5vw] ${catalogueLinkClassName}`}
              >
                {it
                  ? `Scopri tutte le ${family.count} composizioni della serie ${family.name} →`
                  : `View all ${family.count} ${family.name} compositions →`}
              </CatalogueLink>
            </div>
            <div className="grid grid-cols-1 gap-x-5 gap-y-8 min-[480px]:grid-cols-3 md:gap-x-[2vw]">
              {family.pieces.map((piece) => (
                <figure key={piece.number} className="min-w-0">
                  <ArtworkImage
                    zoomOnHover={false}
                    src={piece.image}
                    alt={
                      it
                        ? `Disegno di catalogo della composizione ${family.name} ${piece.number.toUpperCase()}`
                        : `${family.name} composition ${piece.number.toUpperCase()} — catalogue drawing`
                    }
                    className="aspect-square border border-[#7c5f2d] bg-white [&_img]:p-[8%]"
                    fit="contain"
                    sizes="(min-width: 768px) 19vw, (min-width: 480px) 29vw, calc(100vw - 48px)"
                  />
                  <figcaption
                    data-reveal
                    className="mt-4 text-xs leading-relaxed tracking-[0.08em]"
                  >
                    <h4 className="font-semibold uppercase">
                      {it ? "N." : "No."} {piece.number}
                    </h4>
                    <p className="mt-2">{piece.millimeters} mm</p>
                    <p className="mt-1">
                      {it ? piece.inches.replaceAll(".", ",") : piece.inches}{" "}
                      {it ? "pollici" : "in"}
                    </p>
                    <p className="mt-2">
                      {it ? "Prezzo su richiesta" : "Price on request"}
                    </p>
                    <a
                      href={`mailto:info@artigiani.design?subject=${encodeURIComponent(`${it ? "Richiesta di informazioni su Artissimo 100" : "Artissimo 100 inquiry"} — ${family.name} ${piece.number}`)}`}
                      aria-label={
                        it
                          ? `Chiedi informazioni sulla composizione ${family.name} ${piece.number}`
                          : `Inquire about ${family.name} composition ${piece.number}`
                      }
                      className={`mt-2 ${catalogueLinkClassName}`}
                    >
                      {it ? "Richiedi informazioni" : "Inquire"}
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
