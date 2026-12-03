import Link from "next/link";
import type { Area } from "@/content/areas";
import { topicHref } from "@/content/areas";
import { ui } from "@/content/ui";
import { routes } from "@/content/navigation";
import { photos } from "@/content/photos";
import { Arrow } from "@/components/ui/Arrow";
import { Cinema } from "@/components/ui/Cinema";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Paragraphs } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";

/**
 * Página de un área (adultos, infantil, pareja, online).
 * Cada subtema es un enlace a su propia página indexable, con su
 * resumen: así el listado sirve tanto a la persona que explora como
 * al enlazado interno.
 */
export function AreaPageView({ area }: { area: Area }) {
  const trail = [
    { name: ui.home, path: routes.home },
    { name: ui.footerServices, path: routes.servicios },
    { name: area.title, path: area.href },
  ];

  return (
    <>
      <PageHero
        label={ui.areasLabel}
        headline={area.headline}
        intro={area.intro}
        trail={trail}
        aside={
          area.topics.length > 0 ? (
            <p className="font-sans text-micro text-muted">
              {area.topics.length} áreas de trabajo · Presencial y online
            </p>
          ) : (
            <p className="font-sans text-micro text-muted">Videollamada · Adolescentes y adultos</p>
          )
        }
      />

      <Container>
        <Cinema
          photo={
            area.id === "online"
              ? photos.sesionOnline
              : area.id === "adultos"
                ? photos.panoramica
                : photos.salaEspera
          }
          ratio="cinema"
          mobileRatio="wide"
          sizes="(min-width: 1440px) 1340px, 100vw"
          treatment="daylight"
          parallax={30}
        />
      </Container>

      {area.topics.length > 0 ? (
        <section aria-label={"Áreas de " + area.title} className="py-20 md:py-28">
          <Container grid>
            <div className="col-span-full lg:col-span-10 lg:col-start-2">
              <Divider />
              <ul>
                {area.topics.map((topic, i) => (
                  <li key={topic.slug}>
                    <Link
                      href={topicHref(area, topic)}
                      className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 py-7 md:py-8"
                    >
                      <span className="font-sans text-micro text-muted tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-serif text-[clamp(1.375rem,1.05rem+1.1vw,2rem)] leading-[1.2] tracking-[-0.01em] transition-transform duration-700 ease-[var(--ease-calm)] group-hover:translate-x-1.5">
                          <span className="link-quiet">{topic.label}</span>
                        </span>
                        <span className="mt-2 block max-w-[52ch] text-small text-muted">
                          {topic.lead}
                        </span>
                      </span>
                      <Arrow className="self-center text-ink transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
                    </Link>
                    <Divider />
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      ) : (
        <section aria-label={area.title} className="py-20 md:py-28">
          <Container grid>
            <div className="col-span-full md:col-span-7 lg:col-span-6 lg:col-start-2">
              {area.body && <Paragraphs items={area.body} />}
            </div>
            {area.notes && (
              <Reveal className="col-span-full md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-9">
                <p className="font-sans text-micro text-muted">{ui.onlineSummary}</p>
                <ul className="mt-4 border-t border-line">
                  {area.notes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 border-b border-line py-3.5 text-small text-ink-soft"
                    >
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                      {note}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}
