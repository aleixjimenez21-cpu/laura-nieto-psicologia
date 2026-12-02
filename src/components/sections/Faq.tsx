import { faqHome } from "@/content/faq";
import { questionHref, routes } from "@/content/navigation";
import { Accordion } from "@/components/ui/Accordion";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="faq-title" className="border-t border-line bg-shell/60 py-24 md:py-36">
      <Container grid>
        <div className="col-span-full lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="08">{ui.faqLabel}</SectionLabel>
            <LineReveal id="faq-title" lines={["Lo que suele", "preguntarse antes", "de empezar."]} className="mt-6 font-serif text-heading" />
            <Reveal delay={0.2} className="mt-8">
              <p className="max-w-[30ch] text-small text-muted">¿Tienes otra duda? Puedes escribirnos sin compromiso.</p>
              <TextLink href={questionHref} arrow className="mt-2 text-body">
                {ui.solveDoubt}
              </TextLink>
              <div className="mt-6">
                <TextLink href={routes.preguntas} arrow className="text-small text-muted">
                  {ui.allQuestions}
                </TextLink>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="col-span-full mt-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
          <Accordion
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
