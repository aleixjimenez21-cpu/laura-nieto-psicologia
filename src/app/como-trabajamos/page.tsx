import type { Metadata } from "next";
import { routes } from "@/content/navigation";
import { steps } from "@/content/steps";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Paragraphs } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, pageMeta } from "@/lib/seo";

const DESCRIPTION = ui.pages.howWeWork.description;

export const metadata: Metadata = pageMeta({
  title: ui.howWeWork,
  description: DESCRIPTION,
  path: routes.comoTrabajamos,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "HowTo",
            name: ui.pages.howWeWork.howToName,
            description: DESCRIPTION,
            step: steps.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              name: s.title,
              text: s.body.join(" "),
            })),
          },
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.howWeWork, path: routes.comoTrabajamos },
          ]),
        )}
      />

      <PageHero
        label={ui.howWeWork}
        headline={ui.stepsTitle}
        intro={ui.pages.howWeWork.intro}
        trail={[
          { name: ui.home, path: routes.home },
          { name: ui.howWeWork, path: routes.comoTrabajamos },
        ]}
      />

      <section aria-label={ui.pages.howWeWork.phasesLabel} className="pb-20 md:pb-28">
        <Container grid>
          <ol className="col-span-full lg:col-span-10 lg:col-start-2">
            <Divider />
            {steps.map((step) => (
              <li key={step.number}>
                <Reveal className="grid grid-cols-1 gap-x-10 gap-y-5 py-10 md:grid-cols-[6rem_1fr] md:py-14">
                  <p
                    aria-hidden="true"
                    className="font-serif text-[clamp(2.5rem,1.5rem+2.4vw,4rem)] leading-none text-brand-deep tabular"
                  >
                    {step.number}
                  </p>
                  <div>
                    <h2 className="font-serif text-heading">{step.title}</h2>
                    <div className="mt-4 max-w-[56ch]">
                      <Paragraphs items={step.body} />
                    </div>
                  </div>
                </Reveal>
                <Divider />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
