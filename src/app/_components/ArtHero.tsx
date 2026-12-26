import { LoadingImage } from "@/components/images/LoadingImage";
import { getScenes } from "../constants/hero-scenes";
import { HeroCaption } from "./HeroCaption";
import { HeroPlayback } from "./HeroPlayback";

export function ArtHero({ it }: { it: boolean }) {
  return (
    <HeroPlayback it={it}>
      <h1 id="hero-title" className="sr-only">
        {it
          ? "Sculture da parete in legno su misura di Artigiani"
          : "Bespoke wooden wall sculptures by Artigiani"}
      </h1>
      <p className="sr-only">
        {it
          ? "Un’interpretazione astratta e preziosa della natura. Due rilievi incorniciati, con venature sinuose del legno e accenti di blu, in bianco e nero e a colori naturali."
          : "An abstract and luxurious interpretation of nature. Two framed sculptural reliefs with flowing wood grain and blue accents, shown in monochrome and natural color."}
      </p>

      <div className="hero-copy">
        <div className="hero-captions" aria-hidden="true">
          {getScenes(it).map(({ id, lines }) => (
            <HeroCaption key={id} sceneId={id} lines={lines} />
          ))}
        </div>
      </div>

      <div className="hero-artwork" aria-hidden="true">
        {getScenes(it).map(({ id, image }) => (
          <div key={id} className="hero-art-scene" data-scene={id}>
            <LoadingImage
              className="hero-panel"
              src={image}
              alt=""
              loading="eager"
              fetchPriority={id === "nature" ? "low" : "high"}
              sizes="(max-width: 1023px) calc(90vw - 100px), (max-width: 1919px) 48vw, 60vw"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </HeroPlayback>
  );
}
