import { LoadingImage } from "@/components/images/LoadingImage";
import { editorial } from "../../constants/fonts";
import { getExecutedProjects } from "../constants/executed-projects";

const galleryWidth =
  "(min-width: 64rem) min(calc(87.3vw - 6rem), 70rem), (min-width: 48rem) calc(87.3vw - 4rem), calc(100vw - 5rem)";

export function ProjectsGallery({ it }: { it: boolean }) {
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
        {it ? "Principali progetti realizzati" : "Top Executed Projects"}
      </h2>

      <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
        {getExecutedProjects(it).map((project) => {
          const { name, location, photos } = project;
          const isDubaiProject =
            location ===
            (it ? "Dubai, Emirati Arabi Uniti" : "Dubai, United Arab Emirates");
          const layout = "layout" in project ? project.layout : undefined;
          const gridColumns = isDubaiProject
            ? "grid-cols-3 gap-4"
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
                  const crop =
                    "cropClassName" in photo ? photo.cropClassName : "";
                  const isLead = !isDubaiProject && index === 0;
                  const imageAspect =
                    isLead || src.width >= src.height
                      ? "h-auto"
                      : layout === "portrait-pair"
                        ? "aspect-[9/16] object-cover"
                        : "aspect-[4/5] object-cover";

                  return (
                    <figure
                      key={src.src}
                      data-reveal
                      className={isLead ? "col-span-full" : "overflow-clip"}
                    >
                      <LoadingImage
                        src={src}
                        alt={alt}
                        className={`w-full ${imageAspect} ${crop}`}
                        sizes={isLead ? galleryWidth : `auto, ${galleryWidth}`}
                      />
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
