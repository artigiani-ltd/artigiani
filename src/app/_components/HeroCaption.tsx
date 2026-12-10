import { AnimatedWords } from "./AnimatedWords";
import type { SceneId } from "../constants/hero-scenes";

type HeroCaptionProps = {
  sceneId: SceneId;
  lines: readonly string[];
};

export function HeroCaption({ sceneId, lines }: HeroCaptionProps) {
  return (
    <p className="hero-caption" data-scene={sceneId}>
      <AnimatedWords
        lines={lines}
        lineClassName="hero-caption-line"
        letterClassName="hero-caption-letter"
      />
    </p>
  );
}
