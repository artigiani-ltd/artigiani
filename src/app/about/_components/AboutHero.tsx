import { AnimatedWords } from "../../_components/AnimatedWords";
import { LoadingImage } from "@/components/images/LoadingImage";
import jananPortrait from "../../../../public/images/about-us-janan-wide.jpg";
import { editorial } from "../../constants/fonts";
import "./AboutHero.css";

export function AboutHero({ it }: { it: boolean }) {
  const artist = "Janan Khammo";

  return (
    <>
      <header className="pt-16 pb-10 text-center md:pt-28 md:pb-12">
        <p className="about-opening-fade mb-8 text-xs text-center font-semibold tracking-[0.2em] uppercase [--opening-duration:0.9s]">
          {it ? "L’artista" : "The Artist"}
        </p>
        <h1 className="collection-heading text-page-title leading-none">
          <span className="sr-only">{artist}</span>
          <span aria-hidden="true">
            <AnimatedWords
              lines={[artist]}
              letterClassName="about-opening-letter inline-block"
            />
          </span>
        </h1>
        <p
          className={`about-opening-fade ${editorial.className} mt-5 text-item-title leading-tight tracking-normal text-gold text-center [--opening-delay:1.7s] [--opening-duration:0.7s]`}
        >
          {it ? "Dall’architettura all’arte" : "From Architecture to Art"}
        </p>
      </header>
      <div className="about-opening-fade mx-auto max-w-296 [--opening-delay:2.4s] [--opening-duration:1.2s]">
        <LoadingImage
          src={jananPortrait}
          alt={
            it
              ? "Janan Khammo a braccia conserte davanti ai suoi pannelli in legno scolpiti a onde"
              : "Janan Khammo standing with folded arms in front of his sculptural wooden wave panels"
          }
          preload
          className="aspect-square w-full object-cover sm:aspect-2/1"
          sizes="(min-width: 48rem) min(87.3vw, 74rem), calc(100vw - 3rem)"
        />
      </div>
    </>
  );
}
