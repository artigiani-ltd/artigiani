import Image from "next/image";
import { editorial } from "../../constants/fonts";
import { executedProjects } from "../constants/executed-projects";

const galleryColumns = {
  featured: "grid-cols-2",
  vip: "grid-cols-2 md:grid-cols-[3fr_1fr_1fr]",
  restaurant: "md:grid-cols-3",
  "mixed-restaurant": "md:grid-cols-[6fr_5fr]",
};

export function ProjectsGallery() {
  return (
    <section aria-labelledby="projects-title" className="mt-20 md:mt-32">
      <h2
        id="projects-title"
        data-reveal
        className="collection-heading text-section-title text-gold"
      >
        Top Executed Projects
      </h2>

      <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
        {executedProjects.map(({ name, location, layout, photos }) => (
          <section
            key={`${name}-${location}`}
            className="border-t border-gold/35 pt-6"
          >
            <header data-reveal className="mb-5 md:mb-6">
              <h3 className="collection-heading text-2xl md:text-3xl">
                {name}
              </h3>
              <p
                className={`${editorial.className} mt-1 text-lg text-linen md:text-xl`}
              >
                {location}
              </p>
            </header>

            <div className={`grid gap-3 md:gap-4 ${galleryColumns[layout]}`}>
              {photos.map(({ src, alt }, index) => {
                const isBasra = layout === "featured" || layout === "vip";
                const isLead = isBasra && index === 0;
                const isVipLandscape = layout === "vip" && index === 1;
                const isPortrait = layout === "vip" && index > 1;
                const isMixedRestaurant = layout === "mixed-restaurant";
                const isRestaurantPortrait =
                  isMixedRestaurant && src.height > src.width;
                const placement = isLead
                  ? "col-span-full"
                  : isVipLandscape
                    ? "col-span-full md:col-span-1"
                    : isRestaurantPortrait
                      ? "md:col-start-2 md:row-span-2 md:row-start-1 md:flex md:flex-col"
                      : "";
                const aspect = isPortrait
                  ? "aspect-[3/5] md:aspect-[16/27]"
                  : isBasra
                    ? "aspect-video"
                    : isMixedRestaurant
                      ? isRestaurantPortrait
                        ? "aspect-[3/4] md:aspect-auto md:flex-1"
                        : "aspect-[3/2]"
                      : "aspect-[4/5]";
                const sizes = isLead
                  ? "(min-width: 1280px) 1184px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
                  : isVipLandscape
                    ? "(min-width: 1280px) 692px, (min-width: 768px) 60vw, calc(100vw - 48px)"
                    : isPortrait
                      ? "(min-width: 1280px) 231px, (min-width: 768px) 20vw, 50vw"
                      : isBasra
                        ? "(min-width: 1280px) 584px, 50vw"
                        : isMixedRestaurant
                          ? isRestaurantPortrait
                            ? "(min-width: 1280px) 531px, (min-width: 768px) 45vw, calc(100vw - 48px)"
                            : "(min-width: 1280px) 637px, (min-width: 768px) 55vw, calc(100vw - 48px)"
                          : "(min-width: 1280px) 384px, (min-width: 768px) 33vw, calc(100vw - 48px)";

                return (
                  <figure
                    key={src.src}
                    data-reveal
                    className={`min-w-0 ${placement}`}
                  >
                    <div className={`relative ${aspect}`}>
                      <Image
                        src={src}
                        alt=""
                        fill
                        className="object-cover"
                        sizes={sizes}
                      />
                    </div>
                    <figcaption className="mt-2 text-sm text-linen">
                      {alt}.
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
