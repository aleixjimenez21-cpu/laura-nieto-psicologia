import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleBySlug, articleHref, articles } from "@/content/articles";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { ArticleView } from "@/components/pages/ArticleView";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleNode, breadcrumbNode, graph, pageMeta } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  return pageMeta({
    title: article.title,
    description: article.lead,
    path: articleHref(article),
    type: "article",
    publishedTime: article.date,
  });
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  const path = articleHref(article);
  return (
    <>
      <JsonLd
        data={graph(
          articleNode({
            headline: article.title,
            description: article.lead,
            path,
            datePublished: article.date,
          }),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: "Blog", path: routes.blog },
            { name: article.listTitle ?? article.title, path },
          ]),
        )}
      />
      <ArticleView article={article} />
    </>
  );
}
