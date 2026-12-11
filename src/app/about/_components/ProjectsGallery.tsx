import Image from "next/image";
import { editorial } from "../../constants/fonts";
import { executedProjects } from "../constants/executed-projects";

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
        {executedProjects.map((project) => {
          const { name, location, photos } = project;
          const isBasraProject = location === "Basra, Iraq";
          const hasPortraitPair =
            "layout" in project && project.layout === "landscape-and-portraits";
          const gridLayout = hasPortraitPair
            ? "gap-x-8 gap-y-10 md:grid-cols-[minmax(0,3.1fr)_repeat(2,minmax(0,1fr))] md:gap-10 lg:gap-14"
            : isBasraProject
              ? "gap-x-6 gap-y-8 md:gap-12"
              : "gap-5 md:gap-8";

          return (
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

              <div className={`grid grid-cols-2 ${gridLayout}`}>
                {photos.map(({ src, alt }, index) => {
                  const isLead = index === 0;
                  const isSecondaryLandscape = hasPortraitPair && index === 1;
                  const isPortrait = hasPortraitPair && index > 1;
                  // A 160:279 portrait matches the height of a 16:9 image in a 3.1× wider column.
                  const imageAspect = isPortrait
                    ? "h-auto md:aspect-[160/279]"
                    : isLead || isBasraProject
                      ? "aspect-video"
                      : "aspect-[4/5]";

                  return (
                    <figure
                      key={src.src}
                      data-reveal
                      className={
                        isLead
                          ? "col-span-full"
                          : isSecondaryLandscape
                            ? "col-span-full md:col-span-1"
                            : undefined
                      }
                    >
                      <Image
                        src={src}
                        alt=""
                        className={`w-full object-cover ${imageAspect}`}
                        sizes={
                          isSecondaryLandscape
                            ? "(min-width: 1280px) 652px, (min-width: 1024px) calc(61vw - 127px), (min-width: 768px) calc(61vw - 107px), calc(100vw - 48px)"
                            : isPortrait
                              ? "(min-width: 1280px) 211px, (min-width: 1024px) calc(20vw - 41px), (min-width: 768px) calc(20vw - 35px), calc(50vw - 40px)"
                              : isLead ||
                                  (!isBasraProject && src.width > src.height)
                                ? "(min-width: 1280px) 1184px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
                                : isBasraProject
                                  ? "(min-width: 1280px) 568px, (min-width: 768px) calc(50vw - 72px), calc(50vw - 36px)"
                                  : "(min-width: 1280px) 576px, (min-width: 768px) calc(50vw - 64px), calc(50vw - 34px)"
                        }
                      />
                      <figcaption
                        className={`mt-2 text-sm text-linen ${hasPortraitPair ? "text-left" : ""}`}
                      >
                        {alt}.
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
