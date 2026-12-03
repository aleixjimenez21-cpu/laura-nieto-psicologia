import type { Metadata } from "next";
import Link from "next/link";
import { articleHref, articles, readingMinutes } from "@/content/articles";
import { routes } from "@/content/navigation";
import { placeholders } from "@/content/site";
import { locale, localeTag } from "@/content/locale";
import { ui } from "@/content/ui";
import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { absUrl, breadcrumbNode, graph, pageMeta } from "@/lib/seo";

const DESCRIPTION = ui.pages.blog.description;

export const metadata: Metadata = pageMeta({
  title: ui.pages.blog.jsonName,
  description: DESCRIPTION,
  path: routes.blog,
});

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat(localeTag[locale], { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "Blog",
            name: ui.resourcesLabel,
            description: DESCRIPTION,
            blogPost: articles.map((a) => ({
              "@type": "BlogPosting",
              headline: a.title,
              description: a.lead,
              url: absUrl(articleHref(a)),
            })),
          },
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: "Blog", path: routes.blog },
          ]),
        )}
      />

      <PageHero
        label={ui.resourcesLabel}
        headline={ui.resourcesTitle}
        intro={ui.pages.blog.intro}
        trail={[
          { name: ui.home, path: routes.home },
          { name: "Blog", path: routes.blog },
        ]}
      />

      <section aria-label={ui.articles} className="pb-20 md:pb-28">
        <Container grid>
          <div className="col-span-full lg:col-span-10 lg:col-start-2">
            <Divider />
            <ol>
              {articles.map((article, i) => (
                <li key={article.slug}>
                  <Reveal>
                    <Link
                      href={articleHref(article)}
                      className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-4 py-7 md:py-9"
                    >
                      <span className="font-sans text-micro text-muted tabular">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-sans text-micro text-brand-deep">
                          {article.category}
                        </span>
                        <span className="mt-2 block font-serif text-[clamp(1.375rem,1.05rem+1.1vw,2.125rem)] leading-[1.16] tracking-[-0.012em] transition-transform duration-700 ease-[var(--ease-calm)] group-hover:translate-x-1.5">
                          <span className="link-quiet">{article.title}</span>
                        </span>
                        <span className="mt-3 block max-w-[58ch] text-small text-muted">
                          {article.lead}
                        </span>
                        <span className="mt-3 block font-sans text-micro text-muted">
                          {article.date ? (
                            <time dateTime={article.date}>{formatDate(article.date)}</time>
                          ) : (
                            <span data-pending="true">{placeholders.date}</span>
                          )}
                          <span aria-hidden="true" className="mx-2 text-line">
                            ·
                          </span>
                          {readingMinutes(article)} min
                        </span>
                      </span>
                      <Arrow className="self-center text-ink transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                  <Divider />
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
