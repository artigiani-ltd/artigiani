import { AtelierFooter } from "../_components/AtelierFooter";
import { collectionHeading } from "../constants/fonts";
import { ScrollReveal } from "../_components/ScrollReveal";
import { AboutHero } from "./_components/AboutHero";
import { ProjectsGallery } from "./_components/ProjectsGallery";

export function AboutPage({ it }: { it: boolean }) {
  return (
    <div className={collectionHeading.variable}>
      <ScrollReveal>
        <main
          id="main-content"
          className="px-(--page-gutter) pt-(--navbar-height)"
        >
          <AboutHero it={it} />
          <article className="py-14 md:pt-24 md:pb-28">
            <p
              data-reveal
              className="collection-heading mx-auto max-w-3xl border-l-4 border-gold pl-6 text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.3] tracking-[-0.015em] md:pl-10"
            >
              {it
                ? "L’architetto e designer Janan Khammo unisce oltre quarant’anni di esperienza in architettura alla creatività artistica e a un peculiare patrimonio multiculturale. Nato a Baghdad da madre italiana e padre iracheno, un noto architetto, è cresciuto a contatto con due ricche tradizioni artistiche e architettoniche che hanno plasmato il suo personale approccio al progetto."
                : "Architect and designer Janan Khammo brings together over four decades of architectural experience, artistic creativity, and a distinctive multicultural heritage. Born in Baghdad to an Italian mother and a renowned Iraqi architect father, he grew up influenced by two rich artistic and architectural traditions, shaping his unique approach to design."}
            </p>
            <div className="mx-auto mt-14 grid max-w-5xl gap-10 text-body text-linen md:mt-20 md:grid-cols-3 md:gap-[6%]">
              <section data-reveal aria-labelledby="education-title">
                <h2
                  id="education-title"
                  className="mb-6 border-b border-gold/35 pb-4 text-sm text-gold uppercase"
                >
                  {it ? "Formazione" : "Education"}
                </h2>
                <p>
                  {it
                    ? "Dopo aver conseguito la laurea e il master in architettura all’Università di Baghdad, Khammo si è distinto nel campo dell’architettura e della progettazione d’interni, firmando progetti di rilievo in tutto il Medio Oriente."
                    : "A graduate of the University of Baghdad, where he obtained his Bachelor's and Master's degrees in Architecture, Khammo has established a distinguished career in architectural and interior design, with notable projects across the Middle East."}
                </p>
              </section>
              <section data-reveal aria-labelledby="philosophy-title">
                <h2
                  id="philosophy-title"
                  className="mb-6 border-b border-gold/35 pb-4 text-sm text-gold uppercase"
                >
                  {it ? "Filosofia" : "Philosophy"}
                </h2>
                <p>
                  {it
                    ? "Nel corso della sua carriera Khammo ha sempre concepito l’architettura come una disciplina artistica in cui identità culturale, proporzioni, materiali e sapienza artigiana si fondono per creare spazi di carattere, capaci di suscitare emozioni."
                    : "Throughout his career, Khammo has approached architecture as an artistic discipline, where cultural identity, proportion, materials, and craftsmanship come together to create spaces with character and emotion."}
                </p>
              </section>
              <section data-reveal aria-labelledby="artigiani-design-title">
                <h2
                  id="artigiani-design-title"
                  className="mb-6 border-b border-gold/35 pb-4 text-sm text-gold uppercase"
                >
                  Artigiani.Design
                </h2>
                <p>
                  {it
                    ? "Da questa visione nasce Artigiani.Design, un progetto artistico italiano che estende la ricerca di Khammo dagli edifici e dagli interni all’arte decorativa contemporanea."
                    : "This philosophy eventually inspired the creation of Artigiani.Design, an Italian artistic venture that extends his architectural vision beyond buildings and interiors into the world of contemporary decorative art."}
                </p>
              </section>
            </div>
            <ProjectsGallery it={it} />
          </article>
        </main>
        <AtelierFooter it={it} />
      </ScrollReveal>
    </div>
  );
}
