import { featuredArticles } from "@/content/articles";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { ArticleCover } from "@/components/ui/ArticleCover";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

/**
 * Recursos: tres artículos con portada.
 * ------------------------------------------------------------------
 * Iba antes como una lista de titulares con fecha y flecha. Se leía
 * como un índice y no como un blog: nada indicaba que detrás hubiera
 * piezas largas y escritas. Con portada se entiende de un vistazo, y
 * de paso rompe el bloque de texto corrido que venía arrastrándose
 * desde el principio del acto.
 * ------------------------------------------------------------------
 */
export function Resources() {
  return (
    <section aria-labelledby="resources-title" className="border-t border-line py-24 md:py-36">
      <Container grid>
        <div className="col-span-full md:col-span-6 lg:col-span-7">
          <SectionLabel index="09">{ui.resourcesLabel}</SectionLabel>
          <LineReveal
            id="resources-title"
            lines={ui.resourcesTitle}
            className="font-serif text-title font-[340]"
          />
        </div>
        <Reveal className="col-span-full mt-8 md:col-span-2 md:col-start-7 md:mt-0 md:self-end md:justify-self-end lg:col-span-3 lg:col-start-10">
          <TextLink href={routes.blog} arrow className="text-body">
            {ui.allResources}
          </TextLink>
        </Reveal>

        <ul className="col-span-full mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {featuredArticles.map((article, i) => (
            <Reveal as="li" key={article.slug} delay={i * 0.06}>
              <ArticleCover article={article} index={i} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
