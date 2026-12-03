import Link from "next/link";
import type { Article } from "@/content/articles";
import { articleHref, articles, readingMinutes } from "@/content/articles";
import { locale, localeTag } from "@/content/locale";
import { ui } from "@/content/ui";
import { routes } from "@/content/navigation";
import { placeholders } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat(localeTag[locale], { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );

/** Entrada del blog: columna de lectura estrecha y datos al margen. */
export function ArticleView({ article }: { article: Article }) {
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <header className="pb-12 pt-28 md:pb-16 md:pt-36 lg:pt-44">
        <Container grid>
          <div className="col-span-full lg:col-span-8 lg:col-start-2">
            <Breadcrumbs
              trail={[
                { name: ui.home, path: routes.home },
                { name: "Blog", path: routes.blog },
                { name: article.listTitle ?? article.title, path: articleHref(article) },
              ]}
            />
            <p className="mt-7 flex flex-wrap items-center gap-x-3 font-sans text-micro text-muted">
              <span className="text-brand-deep">{article.category}</span>
              <span aria-hidden="true" className="text-line">
                ·
              </span>
              {article.date ? (
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              ) : (
                /* TODO(DATOS REALES): fecha en src/content/articles.ts */
                <span data-pending="true">{placeholders.date}</span>
              )}
              <span aria-hidden="true" className="text-line">
                ·
              </span>
              <span>{readingMinutes(article)} min de lectura</span>
            </p>
            <LineReveal
              as="h1"
              trigger="mount"
              lines={[article.title]}
              className="mt-5 font-serif text-[clamp(1.875rem,1.2rem+2.4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] font-[335]"
            />
            <Reveal as="p" delay={0.2} className="mt-6 max-w-[52ch] text-lead text-ink-soft">
              {article.lead}
            </Reveal>
          </div>
        </Container>
      </header>

      <Container grid className="pb-20 md:pb-28">
        <article className="col-span-full md:col-span-7 lg:col-span-6 lg:col-start-2">
          <Prose blocks={article.body} />
        </article>

        <Reveal
          delay={0.1}
          className="col-span-full mt-14 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-9 lg:mt-2"
        >
          <div className="lg:sticky lg:top-32">
            {article.related.length > 0 && (
              <>
                <p className="font-sans text-micro text-muted">{ui.related}</p>
                <ul className="mt-4 border-t border-line">
                  {article.related.map((href) => (
                    <li key={href} className="border-b border-line">
                      <Link
                        href={href}
                        className="group flex min-h-12 items-center justify-between gap-3 py-3 text-small text-ink-soft transition-colors hover:text-ink"
                      >
                        {labelFor(href)}
                        <Arrow className="text-muted opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-8 text-micro text-muted">
              Este contenido es informativo y no sustituye una valoración profesional
              individualizada.
            </p>
          </div>
        </Reveal>
      </Container>

      {more.length > 0 && (
        <section aria-labelledby="more-articles" className="border-t border-line py-16 md:py-20">
          <Container grid>
            <h2 id="more-articles" className="col-span-full font-serif text-heading lg:col-span-4">
              Seguir leyendo
            </h2>
            <ul className="col-span-full mt-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
              {more.map((a) => (
                <li key={a.slug} className="border-t border-line last:border-b">
                  <Link
                    href={articleHref(a)}
                    className="group flex items-baseline justify-between gap-6 py-5"
                  >
                    <span className="font-serif text-subhead leading-snug">
                      <span className="link-quiet">{a.listTitle ?? a.title}</span>
                    </span>
                    <Arrow className="shrink-0 transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  );
}

/** Etiqueta legible para los enlaces relacionados a partir de su ruta. */
function labelFor(href: string): string {
  const map: Record<string, string> = {
    "/como-trabajamos": ui.howWeWork,
    "/contacto": ui.bookAppointment,
  };
  if (map[href]) return map[href];
  const last = href.split("/").filter(Boolean).pop() ?? href;
  const text = last.replace(/-/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
