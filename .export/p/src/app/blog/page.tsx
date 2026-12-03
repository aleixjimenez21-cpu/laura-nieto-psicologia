import type { Metadata } from "next";
import { articleHref, articles } from "@/content/articles";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArticleCover } from "@/components/ui/ArticleCover";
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
          <ol className="col-span-full grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, i) => (
              <Reveal as="li" key={article.slug} delay={(i % 3) * 0.06}>
                <ArticleCover article={article} index={i} lead />
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
