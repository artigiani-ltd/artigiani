import Link from "next/link";
import waveDesign from "../../../public/images/about-us-wave-design.jpg";
import jananImage from "../../../public/images/about-us-janan-portrait.jpg";
import { ArtworkImage } from "./ArtworkImage";

export function AboutPreview({ it }: { it: boolean }) {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-title"
      className="bg-background px-6 py-16 sm:px-10 md:px-[8%] md:py-24 lg:py-32"
    >
      <div className="isolate mx-auto grid max-w-7xl items-center md:grid-cols-[minmax(0,1fr)_min(40%,28rem)] md:gap-8 lg:gap-14 min-[1640px]:max-w-344 min-[1640px]:gap-20">
        <div className="grid grid-cols-[56%_38%_6%] items-start">
          <figure className="col-start-1 col-end-3 row-start-1">
            <ArtworkImage
              src={waveDesign}
              zoomOnHover={false}
              alt={
                it
                  ? "Scultura da parete in legno in un interno residenziale"
                  : "Sculptural wood wall art installed in a residential interior"
              }
              className="aspect-3/2"
              sizes="(min-width: 1640px) 998px, (min-width: 1524px) 913px, (min-width: 1334px) calc(98.75vw - 592.5px), (min-width: 768px) 56.25vw, 117.5vw"
              quality={85}
            />
            <figcaption className="mt-3 max-w-[57%] text-[0.625rem] font-semibold tracking-widest text-gold uppercase">
              Artissimo 100 · {it ? "Serie Wave" : "Wave Design"}
            </figcaption>
          </figure>
          <figure className="z-10 col-start-2 col-end-4 row-start-1 mt-[65%]">
            <ArtworkImage
              src={jananImage}
              zoomOnHover={false}
              alt={
                it
                  ? "Janan Khammo in piedi davanti a onde scolpite nel legno"
                  : "Janan Khammo standing in front of sculpted timber waves"
              }
              className="aspect-4/5 border border-antique-gold [&_img]:p-1"
              sizes="(min-width: 1640px) 373px, (min-width: 1524px) 341px, (min-width: 1334px) calc(36.96vw - 222px), (min-width: 768px) 21vw, 44vw"
            />
          </figure>
        </div>
        <div
          data-reveal
          className="z-10 mx-3 mt-5 bg-foreground px-6 py-8 text-background outline outline-antique-gold/65 -outline-offset-6 sm:mx-8 sm:mt-8 sm:p-10 md:mx-0 md:mt-0 md:p-8 lg:p-12"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] uppercase">
            {it ? "L’artista" : "The Artist"}
          </p>
          <h2
            id="about-preview-title"
            className="collection-heading text-section-title leading-none"
          >
            Janan Khammo
          </h2>
          <div className="mt-8 max-w-sm">
            <h3 className="font-sans text-lg leading-snug font-semibold text-balance">
              {it ? "Dall’architettura all’arte" : "From Architecture to Art"}
            </h3>
            <div className="mt-3 space-y-5 text-body text-background/80">
              <p>
                {it
                  ? "Nelle sue opere, Janan Khammo unisce oltre quarant’anni di esperienza in architettura e design alle sue radici multiculturali."
                  : "He brings over four decades of experience in architecture and design to his art, drawing on his multicultural heritage."}
              </p>
              <p>
                {it
                  ? "Nato a Baghdad da madre italiana e padre iracheno, un noto architetto, è cresciuto a contatto con due ricche tradizioni artistiche e architettoniche che hanno plasmato il suo personale approccio al progetto."
                  : "Born in Baghdad to an Italian mother and a renowned Iraqi architect father, he grew up influenced by two rich artistic and architectural traditions, shaping his unique approach to design."}
              </p>
            </div>
          </div>
          <Link
            href={it ? "/it/chi-siamo" : "/about"}
            className="group mt-4 inline-flex min-h-12 items-center text-xs font-semibold tracking-[0.18em] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
          >
            <span className="relative inline-flex items-center gap-3 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-antique-gold group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-300 motion-safe:after:ease-out">
              {it ? "Scopri di più" : "Read more"}
              <span aria-hidden="true" className="leading-none tracking-normal">
                ↗
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
