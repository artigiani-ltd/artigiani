import { AnimatedWords } from "../../_components/AnimatedWords";
import { LoadingImage } from "@/components/images/LoadingImage";
import jananPortrait from "../../../../public/images/about-us-janan-wide.jpg";
import { editorial } from "../../constants/fonts";
import "./AboutHero.css";

export function AboutHero() {
  const artist = "Janan Khammo";

  return (
    <>
      <header className="mx-auto max-w-7xl px-6 pt-16 pb-10 text-center md:px-12 md:pt-28 md:pb-12">
        <p className="about-opening-fade mb-8 text-xs font-semibold tracking-[0.2em] uppercase [--opening-duration:0.9s]">
          The Artist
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
          className={`about-opening-fade ${editorial.className} mt-5 text-item-title leading-tight tracking-normal text-gold [--opening-delay:1.7s] [--opening-duration:0.7s]`}
        >
          From Architecture to Art
        </p>
      </header>
      <div className="about-opening-fade mx-auto max-w-7xl px-6 [--opening-delay:2.4s] [--opening-duration:1.2s] md:px-12">
        <LoadingImage
          src={jananPortrait}
          alt="Janan Khammo standing with folded arms in front of his sculptural wooden wave panels"
          loading="eager"
          fetchPriority="high"
          className="aspect-square w-full object-cover sm:aspect-[2/1]"
          sizes="(min-width: 1280px) 1184px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
        />
      </div>
    </>
  );
}
