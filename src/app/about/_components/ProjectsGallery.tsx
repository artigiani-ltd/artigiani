import { LoadingImage } from "@/components/images/LoadingImage";
import { editorial } from "../../constants/fonts";
import { executedProjects } from "../constants/executed-projects";

const galleryWidth =
  "(min-width: 64rem) min(calc(87.3vw - 6rem), 70rem), (min-width: 48rem) calc(87.3vw - 4rem), calc(100vw - 5rem)";

export function ProjectsGallery() {
  return (
    <section
      aria-labelledby="projects-title"
      className="mx-auto mt-20 max-w-[76rem] px-4 md:mt-32 md:px-8 lg:px-12"
    >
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
          const isDubaiProject = location === "Dubai, United Arab Emirates";
          const hasPortraitPair =
            "layout" in project && project.layout === "landscape-and-portraits";
          const gridColumns = isDubaiProject
            ? "grid-cols-3 gap-4"
            : hasPortraitPair
              ? "grid-cols-2 gap-8 md:grid-cols-[minmax(0,3.1fr)_repeat(2,minmax(0,1fr))]"
              : "grid-cols-2 gap-8";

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

              <div className={`grid ${gridColumns} md:gap-14 lg:gap-16`}>
                {photos.map((photo, index) => {
                  const { src, alt } = photo;
                  const frameAspectRatio =
                    "frameAspectRatio" in photo
                      ? photo.frameAspectRatio
                      : undefined;
                  const isLead = !isDubaiProject && index === 0;
                  const isSecondaryLandscape = hasPortraitPair && index === 1;
                  const isPortrait = hasPortraitPair && index > 1;
                  const imageAspect =
                    isLead || src.width >= src.height
                      ? "h-auto"
                      : isPortrait
                        ? "h-auto object-cover md:aspect-[160/279]"
                        : "aspect-[4/5] object-cover";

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
                      <LoadingImage
                        src={src}
                        alt=""
                        className={`w-full ${frameAspectRatio ? "h-auto object-cover" : imageAspect}`}
                        style={
                          frameAspectRatio
                            ? { aspectRatio: frameAspectRatio }
                            : undefined
                        }
                        sizes={isLead ? galleryWidth : `auto, ${galleryWidth}`}
                      />
                      <figcaption className="mt-2 text-left text-base leading-relaxed text-linen md:text-lg">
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
