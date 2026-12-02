import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { areaById, topicHref } from "@/content/areas";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { TopicPageView } from "@/components/pages/TopicPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, pageMeta, serviceNode } from "@/lib/seo";

const area = areaById("infantil");
type Params = Promise<{ topic: string }>;

export function generateStaticParams() {
  return area.topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = area.topics.find((t) => t.slug === slug);
  if (!topic) return {};
  return pageMeta({
    title: topic.label + " | " + area.title,
    // La primera frase del texto del centro es la mejor descripción posible.
    description: topic.body[0].slice(0, 155).trim(),
    path: topicHref(area, topic),
  });
}

export default async function Page({ params }: { params: Params }) {
  const { topic: slug } = await params;
  const topic = area.topics.find((t) => t.slug === slug);
  if (!topic) notFound();
  const path = topicHref(area, topic);
  return (
    <>
      <JsonLd
        data={graph(
          serviceNode({ name: topic.label, description: topic.lead, path }),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.footerServices, path: routes.servicios },
            { name: area.shortTitle, path: area.href },
            { name: topic.label, path },
          ]),
        )}
      />
      <TopicPageView area={area} topic={topic} />
    </>
  );
}
