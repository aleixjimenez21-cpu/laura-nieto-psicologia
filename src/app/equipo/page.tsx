import type { Metadata } from "next";
import { routes } from "@/content/navigation";
import { photos } from "@/content/photos";
import { placeholders, site } from "@/content/site";
import { centre, laura } from "@/content/team";
import { ui } from "@/content/ui";
import { Cinema } from "@/components/ui/Cinema";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Pending } from "@/components/ui/Pending";
import { Paragraphs } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, organizationNode, pageMeta } from "@/lib/seo";

const DESCRIPTION = ui.pages.team.description;

export const metadata: Metadata = pageMeta({
  title: ui.pages.team.title,
  description: DESCRIPTION,
  path: routes.equipo,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationNode(),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.pages.team.title, path: routes.equipo },
          ]),
        )}
      />

      <PageHero
        label={centre.label}
        headline={centre.headline}
        intro={ui.pages.team.intro}
        trail={[
          { name: ui.home, path: routes.home },
          { name: ui.pages.team.title, path: routes.equipo },
        ]}
      />

      <Container>
        <Cinema
          photo={photos.salaEspera}
          ratio="cinema"
          mobileRatio="wide"
          sizes="(min-width: 1440px) 1340px, 100vw"
          treatment="daylight"
          parallax={30}
        />
      </Container>

      <section aria-label={ui.pages.team.aboutLabel} className="py-20 md:py-28">
        <Container grid>
          <div className="col-span-full md:col-span-7 lg:col-span-6 lg:col-start-2">
            <Paragraphs items={centre.body} />
          </div>
        </Container>
      </section>

      {/* Laura */}
      <section id="laura" aria-labelledby="laura-title" className="border-t border-line py-20 md:py-28">
        <Container grid className="gap-y-0">
          <div className="col-span-3 md:col-span-4 lg:col-span-4 lg:col-start-2 lg:row-span-2">
            <Reveal y={0}>
              <Cinema
                photo={photos.laura}
                ratio="portrait"
                sizes="(min-width: 1024px) 32vw, 75vw"
                treatment="daylight"
                parallax={28}
              />
            </Reveal>
            <Reveal delay={0.1} className="mt-5">
              <p className="font-serif text-lead">{site.professional.name}</p>
              <p className="mt-1 font-sans text-small text-muted">{site.professional.role}</p>
              {/* TODO(DATOS REALES): nº de colegiada en src/content/site.ts */}
              <p className="mt-3 font-sans text-micro text-muted">
                {ui.pages.team.collegiateNo}{" "}
                <Pending
                  value={site.professional.collegiateNumber}
                  placeholder={placeholders.collegiate}
                />
              </p>
            </Reveal>
          </div>

          <div className="col-span-full mt-12 md:col-span-7 md:col-start-2 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <SectionLabel>{laura.label}</SectionLabel>
            <LineReveal
              as="h2"
              id="laura-title"
              lines={laura.quote}
              className="mt-6 font-serif text-[clamp(1.875rem,1.1rem+2.4vw,3.25rem)] leading-[1.08] tracking-[-0.02em] font-[330]"
            />
            <div className="mt-9">
              <Paragraphs items={laura.body} />
            </div>

            <Reveal delay={0.15} className="mt-10">
              <p className="font-sans text-micro text-muted">
                {ui.approachesLabel}
              </p>
              <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-6">
                {laura.approaches.map((a) => (
                  <li key={a} className="border-b border-line py-3 text-small text-ink-soft">
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand title={ui.pages.team.ctaTitle} />
    </>
  );
}
