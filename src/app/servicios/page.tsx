import type { Metadata } from "next";
import Link from "next/link";
import { areas } from "@/content/areas";
import { routes } from "@/content/navigation";
import { photos } from "@/content/photos";
import { ui } from "@/content/ui";
import { Arrow } from "@/components/ui/Arrow";
import { Cinema } from "@/components/ui/Cinema";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, LOCAL_SUFFIX, pageMeta, serviceNode } from "@/lib/seo";

const DESCRIPTION = ui.pages.services.description;

export const metadata: Metadata = pageMeta({
  title: ui.pages.services.title + LOCAL_SUFFIX,
  description: DESCRIPTION,
  path: routes.servicios,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: ui.pages.services.title, description: DESCRIPTION, path: routes.servicios }),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.footerServices, path: routes.servicios },
          ]),
        )}
      />

      <PageHero
        label={ui.pages.services.label}
        headline={ui.areasTitle}
        intro={ui.pages.services.intro}
        trail={[
          { name: ui.home, path: routes.home },
          { name: ui.footerServices, path: routes.servicios },
        ]}
      />

      <Container>
        <Cinema
          photo={photos.panoramica}
          ratio="cinema"
          mobileRatio="wide"
          sizes="(min-width: 1440px) 1340px, 100vw"
          treatment="daylight"
          parallax={30}
        />
      </Container>

      <section aria-label={ui.areasLabel} className="py-20 md:py-28">
        <Container grid>
          <div className="col-span-full lg:col-span-10 lg:col-start-2">
            <Divider />
            {areas.map((area) => (
              <Reveal key={area.id}>
                <Link
                  href={area.href}
                  className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-4 py-9 md:grid-cols-[minmax(0,22rem)_1fr_auto] md:gap-x-10 md:py-12"
                >
                  <span className="font-serif text-[clamp(1.75rem,1.1rem+2vw,2.75rem)] leading-[1.1] tracking-[-0.018em] transition-transform duration-700 ease-[var(--ease-calm)] group-hover:translate-x-1.5">
                    <span className="link-quiet">{area.title}</span>
                  </span>
                  <span className="col-span-2 col-start-1 max-w-[56ch] text-body text-muted md:col-span-1 md:col-start-auto">
                    {area.intro}
                    {area.topics.length > 0 && (
                      <span className="mt-3 block font-sans text-micro text-brand-deep">
                        {area.topics.length} {ui.pages.services.topicsCount}
                      </span>
                    )}
                  </span>
                  <Arrow className="col-start-2 row-start-1 justify-self-end text-ink transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1 md:col-start-auto md:self-center" />
                </Link>
                <Divider />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
