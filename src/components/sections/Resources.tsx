import Link from "next/link";
import { articleHref, featuredArticles, readingMinutes } from "@/content/articles";
import { routes } from "@/content/navigation";
import { placeholders } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";
import { locale, localeTag } from "@/content/locale";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat(localeTag[locale], { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );

/** Listado editorial de recursos: número, categoría, título, dato y flecha. */
export function Resources() {
  return (
    <section aria-labelledby="resources-title" className="border-t border-line py-24 md:py-36">
      <Container grid>
        <div className="col-span-full md:col-span-6 lg:col-span-7">
          <SectionLabel index="07">{ui.resourcesLabel}</SectionLabel>
          <LineReveal
            id="resources-title"
            lines={ui.resourcesTitle}
            className="mt-6 font-serif text-title font-[340]"
          />
        </div>
        <Reveal className="col-span-full mt-8 md:col-span-2 md:col-start-7 md:mt-0 md:self-end md:justify-self-end lg:col-span-3 lg:col-start-10">
          <TextLink href={routes.blog} arrow className="text-body">
            {ui.allResources}
          </TextLink>
        </Reveal>

        <div className="col-span-full mt-14 md:mt-20">
          <Divider />
          <ol>
            {featuredArticles.map((article, i) => (
              <li key={article.slug}>
                <Link
                  href={articleHref(article)}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-7 md:grid-cols-[3rem_11rem_1fr_9rem_2rem] md:gap-x-6 md:py-9"
                >
                  <span className="font-sans text-micro text-muted tabular">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-sans text-micro text-sage-deep">{article.category}</span>
                  <span className="col-span-3 col-start-1 font-serif text-[clamp(1.375rem,1.05rem+1.1vw,2.125rem)] leading-[1.18] tracking-[-0.01em] transition-transform duration-700 ease-[var(--ease-calm)] group-hover:translate-x-1.5 md:col-span-1 md:col-start-auto">
                    <span className="link-quiet">{article.listTitle ?? article.title}</span>
                  </span>
                  <span className="col-span-2 col-start-1 font-sans text-micro text-muted md:col-span-1 md:col-start-auto md:text-right">
                    {article.date ? (
                      <time dateTime={article.date}>{formatDate(article.date)}</time>
                    ) : (
                      /* TODO(DATOS REALES): fecha en src/content/articles.ts */
                      <span data-pending="true">{placeholders.date}</span>
                    )}
                    <span aria-hidden="true" className="mx-2 text-line">
                      ·
                    </span>
                    {readingMinutes(article)} min
                  </span>
                  <Arrow className="col-start-3 row-start-1 justify-self-end text-ink transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1 md:col-start-auto md:row-start-auto" />
                </Link>
                <Divider />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
