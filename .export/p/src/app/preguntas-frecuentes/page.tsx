import type { Metadata } from "next";
import { faq } from "@/content/faq";
import { questionHref, routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, faqNode, graph, pageMeta } from "@/lib/seo";

const DESCRIPTION = ui.pages.faq.description;

export const metadata: Metadata = pageMeta({
  title: ui.faqLabel,
  description: DESCRIPTION,
  path: routes.preguntas,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          faqNode(faq),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.faqLabel, path: routes.preguntas },
          ]),
        )}
      />

      <PageHero
        label={ui.faqLabel}
        headline={ui.pages.faq.headline}
        trail={[
          { name: ui.home, path: routes.home },
          { name: ui.faqLabel, path: routes.preguntas },
        ]}
        aside={
          <>
            <p className="max-w-[30ch] text-small text-muted">
              {ui.pages.faq.aside}
            </p>
            <TextLink href={questionHref} arrow className="mt-2 text-body">
              {ui.solveDoubt}
            </TextLink>
          </>
        }
      />

      <section aria-label={ui.faqLabel} className="pb-20 md:pb-28">
        <Container grid>
          <Reveal className="col-span-full lg:col-span-8 lg:col-start-2">
            <Accordion
              headingLevel={2}
              numbered
              items={faq.map((f) => ({
                id: f.id,
                title: f.question,
                content: f.answer.map((p) => <p key={p}>{p}</p>),
              }))}
            />
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
