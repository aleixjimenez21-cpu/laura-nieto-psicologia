import { faqHome } from "@/content/faq";
import { questionHref, routes } from "@/content/navigation";
import { Accordion } from "@/components/ui/Accordion";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

/**
 * Las preguntas, en oscuro.
 * ------------------------------------------------------------------
 * Iba en claro, como casi todo lo que tiene alrededor, y por eso se
 * leía como un bloque más de texto: justo el punto del recorrido en
 * el que alguien lleva ya mucho rato leyendo y necesita que cambie
 * algo. Pasarlo a fondo oscuro hace dos cosas a la vez: corta la
 * sucesión de apartados claros y le da peso a la parte donde se
 * resuelven las dudas que de verdad frenan a la gente (precio,
 * duración, qué pasa en la primera sesión).
 *
 * Las preguntas van numeradas y en serif grande. Con el numeral se
 * leen como el sumario de una pieza impresa; sin él, como un
 * desplegable de centro de ayuda. Es la misma diferencia que separa
 * esta web de las demás del sector.
 * ------------------------------------------------------------------
 */
export function Faq() {
  return (
    <section
      id="preguntas"
      data-tone="night"
      aria-labelledby="faq-title"
      className="on-night grain bg-night py-24 text-night-paper md:py-36"
    >
      <Container grid>
        <div className="col-span-full lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="07" tone="night">
              {ui.faqLabel}
            </SectionLabel>
            <LineReveal
              id="faq-title"
              lines={ui.faqHomeTitle}
              className="font-serif text-heading font-[330] text-night-paper"
            />
            <Reveal delay={0.2} className="mt-8">
              <p className="max-w-[30ch] text-small text-night-muted">
                {ui.pages.faq.aside}
              </p>
              <TextLink href={questionHref} arrow className="mt-2 text-body text-night-paper">
                {ui.solveDoubt}
              </TextLink>
              <div className="mt-6">
                <TextLink href={routes.preguntas} arrow className="text-small text-night-muted">
                  {ui.allQuestions}
                </TextLink>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="col-span-full mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
          <Accordion
            tone="night"
            numbered
            items={faqHome.map((f) => ({
              id: f.id,
              title: f.question,
              content: f.answer.map((p) => <p key={p}>{p}</p>),
            }))}
          />
        </div>
      </Container>
    </section>
  );
}
