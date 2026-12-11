import { LoadingImage } from "@/components/images/LoadingImage";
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
        {executedProjects.map(({ name, location, photos }) => (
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

            <div className="grid grid-cols-2 gap-5 md:gap-8">
              {photos.map(({ src, alt }, index) => {
                const isLead = index === 0;

                return (
                  <figure
                    key={src.src}
                    data-reveal
                    className={isLead ? "col-span-full" : undefined}
                  >
                    <LoadingImage
                      src={src}
                      alt=""
                      className={`w-full object-cover ${isLead ? "aspect-video" : "aspect-[4/5]"}`}
                      sizes={
                        isLead || src.width > src.height
                          ? "(min-width: 1280px) 1184px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"
                          : "(min-width: 1280px) 576px, (min-width: 768px) calc(50vw - 64px), calc(50vw - 34px)"
                      }
                    />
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
