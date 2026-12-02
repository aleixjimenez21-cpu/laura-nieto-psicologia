import Link from "next/link";
import type { Area, Topic } from "@/content/areas";
import { topicHref } from "@/content/areas";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { Paragraphs } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";

/**
 * Página de un subtema (p. ej. /adultos/ansiedad-y-estres).
 * Es la unidad de contenido que posiciona: una intención de búsqueda,
 * una URL, el texto íntegro del centro y enlaces al resto del área.
 */
export function TopicPageView({ area, topic }: { area: Area; topic: Topic }) {
  const siblings = area.topics.filter((t) => t.slug !== topic.slug).slice(0, 6);

  return (
    <>
      <PageHero
        label={area.title}
        headline={[topic.label]}
        intro={topic.lead}
        trail={[
          { name: ui.home, path: routes.home },
          { name: ui.footerServices, path: routes.servicios },
          { name: area.shortTitle, path: area.href },
          { name: topic.label, path: topicHref(area, topic) },
        ]}
      />

      <Container grid className="pb-20 md:pb-28">
        <article className="col-span-full md:col-span-7 lg:col-span-6 lg:col-start-2">
          <Paragraphs items={topic.body} />
          <div className="mt-12 border-t border-line pt-8">
            <TextLink href={area.href} arrow className="text-body">
              Volver a {area.title.toLowerCase()}
            </TextLink>
          </div>
        </article>

        {siblings.length > 0 && (
          <Reveal
            delay={0.1}
            className="col-span-full mt-14 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-9 lg:mt-0"
          >
            <div className="lg:sticky lg:top-32">
              <p className="font-sans text-micro text-muted">{ui.alsoInThisArea}</p>
              <ul className="mt-4 border-t border-line">
                {siblings.map((t) => (
                  <li key={t.slug} className="border-b border-line">
                    <Link
                      href={topicHref(area, t)}
                      className="group flex min-h-12 items-center justify-between gap-3 py-3 text-small text-ink-soft transition-colors hover:text-ink"
                    >
                      {t.label}
                      <Arrow className="text-muted opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </Container>

      <CtaBand
        title={ui.topicCtaTitle}
        text={ui.topicCtaText}
      />
    </>
  );
}
